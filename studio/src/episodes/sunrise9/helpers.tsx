import React from 'react';
import { clamp, lerp, easeInOut, easeOut, backOut, rnd } from '../../engine/anim';
import { Glow, Dust, LightVeil, Cone } from '../../engine/light';
import { Stars, Rays, Haze } from '../../engine/kit';
import { PALETTE, FONTS, GroundPlane } from '../../brand';

export const C = {
  bg: '#080614',
  indigo0: '#0A0920',
  indigo1: '#131336',
  indigo2: '#1E204E',
  slate: '#2A2F5E',
  tealDark: '#133140',
  tealMid: '#1F5162',
  tealRim: '#62D6C9',
  frost: '#CFE5FF',
  cream: '#F6EFE3',
  creamShade: '#D7D0C5',
  gold: '#FFD166',
  amber: '#FF9B42',
  orange: '#FF703B',
  red: '#E84A5F',
  sky: '#7CC6FF',
  cyan: '#5CE6E6',
  green: '#5AE39A',
  card: '#100E22',
  cardAlt: '#171530',
  ink: '#121019',
  stone: '#6B748A',
  stoneDark: '#3A4154',
};

export const INK = C.ink;
export const SW = 3.8;

/** Deterministic shot metadata from `id` (strips far/mid/near suffix so all 3 layers agree). */
export const shotMeta = (id: string, sp?: Record<string, unknown>) => {
  const base = id.replace(/(far|mid|near)$/, '');
  const m = base.match(/(\d+)/);
  const num = m ? parseInt(m[1], 10) : 1;
  let h = 2166136261;
  for (let i = 0; i < base.length; i++) {
    h ^= base.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const seed = Math.abs(h % 997) + 17;
  const variant = num % 5;
  const spNum = (k: string, def: number) => (typeof sp?.[k] === 'number' ? (sp[k] as number) : def);
  const spStr = (k: string, def: string) => (typeof sp?.[k] === 'string' ? (sp[k] as string) : def);
  return { base, num, seed, variant, spNum, spStr };
};

/** Responsive hero anchor keeping clear of Pip (x: 0.28..0.64 on ground) and text slots in both 16:9 and 9:16. */
export const layoutOf = (W: number, H: number, ground: number) => {
  const vert = H > W;
  // 16:9: Pip stands around x 540..1230, ground 864; top text <230, bottom >930.
  // Hero sits cleanly right-of-center (x=0.76*W, y=0.52*H) or wide back-band (y=0.47*H).
  // 9:16: Top/mid text 330..800, Pip on ground 1420 (head ~1160); hero sits in clean band y=0.53*H..0.60*H or centered cleanly at y=970.
  return {
    vert,
    s: Math.min(W, H) / 1080,
    // Primary focal prop / diagram anchor
    hx: vert ? W * 0.56 : W * 0.77,
    hy: vert ? H * 0.53 : H * 0.53,
    // Wide center-back diagram anchor (for charts/timelines/orbits spanning behind Pip)
    cx: vert ? W * 0.52 : W * 0.58,
    cy: vert ? H * 0.52 : H * 0.50,
    // Horizon line (usually aligns with or slightly above ground)
    horizon: vert ? ground - 60 : ground - 28,
    ground,
  };
};

/** Generous full-bleed sky gradient covering pan/zoom up to 1.8x in both 16:9 and 9:16. */
export const SkyGrad: React.FC<{
  id: string;
  top: string;
  mid: string;
  bot: string;
  W: number;
  H: number;
  horizonY: number;
}> = ({ id, top, mid, bot, W, H, horizonY }) => (
  <g>
    <defs>
      <linearGradient id={id} x1="0" y1={-H * 0.6} x2="0" y2={horizonY + 120} gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor={top} />
        <stop offset="58%" stopColor={mid} />
        <stop offset="100%" stopColor={bot} />
      </linearGradient>
    </defs>
    <rect x={-1600} y={-1600} width={W + 3200} height={H + 3200} fill={`url(#${id})`} />
  </g>
);

/** Drifting frost/ice sparkles — crisp diamond glints in pre-dawn winter air. */
export const FrostMotes: React.FC<{
  t: number;
  seed: number;
  W: number;
  H: number;
  n?: number;
  color?: string;
  o?: number;
}> = ({ t, seed, W, H, n = 26, color = C.frost, o = 0.65 }) => (
  <g style={{ mixBlendMode: 'screen' }}>
    {Array.from({ length: n }).map((_, i) => {
      const sp = 0.35 + rnd(seed + 1, i) * 0.85;
      const x = ((rnd(seed, i) * (W + 400) - 200 + Math.sin((t / 28) * sp + i) * 24 + t * 0.28 * sp) % (W + 400) + (W + 400)) % (W + 400) - 200;
      const y = ((rnd(seed + 2, i) * (H + 200) - 100 + t * 0.45 * sp) % (H + 200) + (H + 200)) % (H + 200) - 100;
      const tw = 0.35 + 0.65 * Math.sin(t / 10 + i * 2.3);
      const r = 2 + rnd(seed + 3, i) * 3.2;
      return (
        <g key={i} transform={`translate(${x} ${y})`} opacity={o * tw}>
          <path d={`M 0 ${-r * 1.5} L ${r * 0.45} ${-r * 0.45} L ${r * 1.5} 0 L ${r * 0.45} ${r * 0.45} L 0 ${r * 1.5} L ${-r * 0.45} ${r * 0.45} L ${-r * 1.5} 0 L ${-r * 0.45} ${-r * 0.45} Z`} fill={color} />
        </g>
      );
    })}
  </g>
);

/** Layered winter rooftops silhouette with frost rims and glowing warm windows. */
export const WinterRooftops: React.FC<{
  y: number;
  W: number;
  seed: number;
  fill?: string;
  rim?: string;
  lit?: boolean;
  t?: number;
  hScale?: number;
}> = ({ y, W, seed, fill = '#121329', rim = C.frost, lit = true, t = 0, hScale = 1 }) => {
  const houses: { x: number; w: number; h: number; gable: boolean; chim: boolean }[] = [];
  let x = -520;
  let i = 0;
  while (x < W + 620) {
    const w = 90 + rnd(seed, i) * 120;
    const h = (55 + rnd(seed + 1, i) * 115) * hScale;
    houses.push({ x, w, h, gable: rnd(seed + 2, i) > 0.38, chim: rnd(seed + 3, i) > 0.5 });
    x += w - 8;
    i++;
  }
  return (
    <g>
      {houses.map((b, k) => {
        const top = y - b.h;
        const peak = b.gable ? top - 34 * hScale : top;
        const d = b.gable
          ? `M ${b.x} ${y + 30} L ${b.x} ${top} L ${b.x + b.w * 0.5} ${peak} L ${b.x + b.w} ${top} L ${b.x + b.w} ${y + 30} Z`
          : `M ${b.x} ${y + 30} L ${b.x} ${top} L ${b.x + b.w} ${top} L ${b.x + b.w} ${y + 30} Z`;
        const rimD = b.gable
          ? `M ${b.x} ${top} L ${b.x + b.w * 0.5} ${peak} L ${b.x + b.w} ${top}`
          : `M ${b.x} ${top} L ${b.x + b.w} ${top}`;
        const flick = 0.65 + 0.35 * Math.sin(t / 24 + k * 1.9);
        return (
          <g key={k}>
            {b.chim ? (
              <rect x={b.x + b.w * 0.72} y={peak - 22 * hScale} width={16} height={36 * hScale} fill={fill} stroke={INK} strokeWidth={3} />
            ) : null}
            <path d={d} fill={fill} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
            <path d={rimD} fill="none" stroke={rim} strokeWidth={3} opacity={0.42} strokeLinecap="round" />
            {lit && rnd(seed + 4, k) > 0.42 ? (
              <g>
                <rect x={b.x + b.w * 0.25} y={top + 20 * hScale} width={16} height={22 * hScale} rx={2} fill={C.gold} opacity={0.48 * flick} />
                {b.w > 130 ? (
                  <rect x={b.x + b.w * 0.58} y={top + 20 * hScale} width={16} height={22 * hScale} rx={2} fill={C.amber} opacity={0.36 * flick} />
                ) : null}
              </g>
            ) : null}
          </g>
        );
      })}
    </g>
  );
};

/** Edge-only foreground framing for the `near` parallax layer — never overlaps Pip or text slots. */
export const NearEdges: React.FC<{
  kind: 'window' | 'rooftop' | 'snow' | 'space' | 'bezel';
  W: number;
  H: number;
  t: number;
  accent?: string;
}> = ({ kind, W, H, t, accent = C.frost }) => {
  const sway = Math.sin(t / 34) * 4;
  if (kind === 'window') {
    return (
      <g>
        <rect x={-320} y={-280} width={380} height={H + 560} fill="#090814" stroke={INK} strokeWidth={4} />
        <rect x={W - 60} y={-280} width={380} height={H + 560} fill="#090814" stroke={INK} strokeWidth={4} />
        <path d={`M 56 0 Q 92 ${110 + sway} 64 210 L 56 210 Z`} fill={accent} opacity={0.14} />
        <path d={`M ${W - 56} 0 Q ${W - 94} ${120 - sway} ${W - 64} 230 L ${W - 56} 230 Z`} fill={accent} opacity={0.14} />
        <rect x={-320} y={H - 54} width={W + 640} height={320} fill="#0D0C1C" stroke={INK} strokeWidth={4} />
        <line x1={-320} y1={H - 54} x2={W + 320} y2={H - 54} stroke={accent} strokeWidth={3} opacity={0.35} />
      </g>
    );
  }
  if (kind === 'rooftop') {
    return (
      <g>
        <path d={`M -340 ${H + 220} L -340 ${H - 180} L 90 ${H - 120} L 155 ${H + 220} Z`} fill="#090815" stroke={INK} strokeWidth={4} />
        <path d={`M -40 ${H - 138} L 90 ${H - 120}`} stroke={accent} strokeWidth={3.5} opacity={0.45} />
        <path d={`M ${W + 340} ${H + 220} L ${W + 340} ${H - 210} L ${W - 110} ${H - 135} L ${W - 175} ${H + 220} Z`} fill="#090815" stroke={INK} strokeWidth={4} />
        <rect x={W - 92} y={H - 235} width={44} height={95} fill="#090815" stroke={INK} strokeWidth={4} />
        <path d={`M ${W - 110} ${H - 135} L ${W + 80} ${H - 165}`} stroke={accent} strokeWidth={3.5} opacity={0.45} />
      </g>
    );
  }
  if (kind === 'space') {
    return (
      <g>
        <path
          d={`M -260 ${H * 0.88} Q ${W * 0.14} ${H * 0.96 + sway} ${W * 0.28} ${H + 220}`}
          fill="none"
          stroke={accent}
          strokeWidth={4}
          strokeDasharray="16 14"
          opacity={0.38}
        />
        <path
          d={`M ${W + 260} ${H * 0.16} Q ${W * 0.88} ${H * 0.08 - sway} ${W * 0.76} -220`}
          fill="none"
          stroke={C.gold}
          strokeWidth={4}
          strokeDasharray="14 14"
          opacity={0.35}
        />
        <circle cx={64} cy={H - 86 + sway} r={5} fill={C.frost} opacity={0.7} />
        <circle cx={W - 72} cy={98 - sway} r={6} fill={C.gold} opacity={0.75} />
      </g>
    );
  }
  if (kind === 'bezel') {
    return (
      <g>
        <path d={`M -260 -260 L 110 -260 L 42 74 L -260 110 Z`} fill="#090816" stroke={INK} strokeWidth={4} />
        <path d={`M ${W + 260} -260 L ${W - 110} -260 L ${W - 42} 74 L ${W + 260} 110 Z`} fill="#090816" stroke={INK} strokeWidth={4} />
        <path d={`M -260 ${H + 260} L 130 ${H + 260} L 68 ${H - 64} L -260 ${H - 96} Z`} fill="#090816" stroke={INK} strokeWidth={4} />
        <path d={`M ${W + 260} ${H + 260} L ${W - 130} ${H + 260} L ${W - 68} ${H - 64} L ${W + 260} ${H - 96} Z`} fill="#090816" stroke={INK} strokeWidth={4} />
        <circle cx={42} cy={H - 68} r={6} fill={accent} opacity={0.55 + 0.35 * Math.sin(t / 12)} />
        <circle cx={W - 42} cy={H - 68} r={6} fill={accent} opacity={0.55 + 0.35 * Math.cos(t / 12)} />
      </g>
    );
  }
  // snow
  return (
    <g>
      <path d={`M -340 ${H + 220} Q 30 ${H - 110 + sway} 210 ${H + 140} Z`} fill="#10152B" stroke={INK} strokeWidth={4} />
      <path d={`M -200 ${H - 42 + sway * 0.5} Q 40 ${H - 86 + sway} 150 ${H + 20}`} fill="none" stroke={accent} strokeWidth={3.5} opacity={0.5} />
      <path d={`M ${W + 340} ${H + 220} Q ${W - 40} ${H - 125 - sway} ${W - 220} ${H + 140} Z`} fill="#10152B" stroke={INK} strokeWidth={4} />
      <path d={`M ${W + 200} ${H - 52 - sway * 0.5} Q ${W - 40} ${H - 96 - sway} ${W - 155} ${H + 20}`} fill="none" stroke={accent} strokeWidth={3.5} opacity={0.5} />
    </g>
  );
};

/** Reusable high-craft vector Earth globe with continents, terminator shadow, 23.4° axis rod, atmosphere glow (no face). */
export const EarthGlobe: React.FC<{
  x: number;
  y: number;
  r: number;
  tilt?: number;
  rot?: number;
  axis?: boolean;
  sunDir?: 1 | -1;
  snowCap?: boolean;
}> = ({ x, y, r, tilt = 23.4, rot = 0, axis = true, sunDir = 1, snowCap = true }) => {
  const clipId = `ec_${Math.round(x)}_${Math.round(y)}_${Math.round(r)}`;
  const shift = ((rot % 360) / 360) * r * 1.8;
  return (
    <g transform={`translate(${x} ${y})`}>
      <Glow x={0} y={0} r={r * 2.1} kind="cool" o={0.35} />
      <g transform={`rotate(${tilt})`}>
        {axis ? (
          <g>
            <line x1={0} y1={-r * 1.48} x2={0} y2={r * 1.48} stroke={C.cyan} strokeWidth={3.5} strokeDasharray="8 6" opacity={0.9} />
            <circle cx={0} cy={-r * 1.48} r={5.5} fill={C.cyan} stroke={INK} strokeWidth={2.5} />
            <circle cx={0} cy={r * 1.48} r={5.5} fill={C.cyan} stroke={INK} strokeWidth={2.5} />
          </g>
        ) : null}
        <defs>
          <clipPath id={clipId}>
            <circle cx={0} cy={0} r={r} />
          </clipPath>
        </defs>
        <circle cx={0} cy={0} r={r} fill="#1E568F" />
        <g clipPath={`url(#${clipId})`}>
          {/* Continents drifting with rotation */}
          <g transform={`translate(${shift - r * 0.9} 0)`} fill="#3FA67A" stroke="#163F3B" strokeWidth={2.5}>
            <path d={`M ${-r * 0.35} ${-r * 0.42} Q ${r * 0.05} ${-r * 0.56} ${r * 0.34} ${-r * 0.25} Q ${r * 0.42} ${r * 0.04} ${r * 0.1} ${r * 0.22} Q ${-r * 0.25} ${r * 0.1} ${-r * 0.35} ${-r * 0.42} Z`} />
            <path d={`M ${r * 0.72} ${-r * 0.35} Q ${r * 1.15} ${-r * 0.44} ${r * 1.32} ${-r * 0.08} Q ${r * 1.1} ${r * 0.28} ${r * 0.78} ${r * 0.14} Z`} />
            <path d={`M ${r * 1.55} ${-r * 0.45} Q ${r * 1.95} ${-r * 0.5} ${r * 2.1} ${-r * 0.12} Q ${r * 1.8} ${r * 0.18} ${r * 1.55} ${-r * 0.45} Z`} />
          </g>
          {snowCap ? (
            <ellipse cx={0} cy={-r * 0.94} rx={r * 0.65} ry={r * 0.24} fill={C.cream} opacity={0.9} />
          ) : null}
          {/* Latitude equator dashed line */}
          <ellipse cx={0} cy={0} rx={r * 1.02} ry={r * 0.18} fill="none" stroke={C.gold} strokeWidth={2.5} strokeDasharray="6 5" opacity={0.65} />
          {/* Night terminator shadow */}
          <path
            d={
              sunDir > 0
                ? `M 0 ${-r} A ${r} ${r} 0 0 0 0 ${r} A ${r * 0.45} ${r} 0 0 1 0 ${-r} Z`
                : `M 0 ${-r} A ${r} ${r} 0 0 1 0 ${r} A ${r * 0.45} ${r} 0 0 0 0 ${-r} Z`
            }
            fill="#070718"
            opacity={0.58}
          />
        </g>
        <circle cx={0} cy={0} r={r} fill="none" stroke={C.frost} strokeWidth={3} opacity={0.55} />
        <circle cx={0} cy={0} r={r} fill="none" stroke={INK} strokeWidth={SW} />
      </g>
    </g>
  );
};

/** Precision vector analogue clock dial (no face, pure horology). */
export const ClockDial: React.FC<{
  x: number;
  y: number;
  r: number;
  hourDeg: number;
  minDeg: number;
  secDeg?: number;
  rimColor?: string;
  faceColor?: string;
  glow?: number;
  digital?: string;
}> = ({ x, y, r, hourDeg, minDeg, secDeg, rimColor = C.gold, faceColor = C.cream, glow = 0.45, digital }) => (
  <g transform={`translate(${x} ${y})`}>
    {glow > 0 ? <Glow x={0} y={0} r={r * 2.1} kind="warm" o={glow} /> : null}
    <circle r={r + 12} fill="#1E2040" stroke={INK} strokeWidth={SW} />
    <circle r={r + 5} fill={rimColor} stroke={INK} strokeWidth={3} />
    <circle r={r} fill={faceColor} stroke={INK} strokeWidth={SW} />
    {/* Subtle inner shadow crescent */}
    <path d={`M ${-r * 0.85} ${-r * 0.45} A ${r} ${r} 0 0 0 ${r * 0.72} ${r * 0.65} A ${r * 0.94} ${r * 0.94} 0 0 1 ${-r * 0.85} ${-r * 0.45} Z`} fill="#B9B2C8" opacity={0.35} />
    {/* 12 hour ticks */}
    {Array.from({ length: 12 }).map((_, i) => {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
      const major = i % 3 === 0;
      const r0 = r * (major ? 0.74 : 0.83);
      const r1 = r * 0.92;
      return (
        <line
          key={i}
          x1={Math.cos(a) * r0}
          y1={Math.sin(a) * r0}
          x2={Math.cos(a) * r1}
          y2={Math.sin(a) * r1}
          stroke={INK}
          strokeWidth={major ? 5 : 2.8}
          strokeLinecap="round"
        />
      );
    })}
    {/* Hour hand */}
    <g transform={`rotate(${hourDeg})`}>
      <line x1={0} y1={10} x2={0} y2={-r * 0.52} stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <line x1={0} y1={8} x2={0} y2={-r * 0.5} stroke="#282B4B" strokeWidth={4} strokeLinecap="round" />
    </g>
    {/* Minute hand */}
    <g transform={`rotate(${minDeg})`}>
      <line x1={0} y1={14} x2={0} y2={-r * 0.74} stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <line x1={0} y1={10} x2={0} y2={-r * 0.72} stroke={C.orange} strokeWidth={3} strokeLinecap="round" />
    </g>
    {/* Second hand */}
    {secDeg !== undefined ? (
      <g transform={`rotate(${secDeg})`}>
        <line x1={0} y1={22} x2={0} y2={-r * 0.82} stroke={C.red} strokeWidth={3} strokeLinecap="round" />
      </g>
    ) : null}
    <circle r={9} fill={C.gold} stroke={INK} strokeWidth={3.5} />
    {/* Digital inset badge below dial if provided */}
    {digital ? (
      <g transform={`translate(0 ${r + 44})`}>
        <rect x={-96} y={-24} width={192} height={48} rx={12} fill={C.card} stroke={rimColor} strokeWidth={3.2} />
        <text y={10} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={30} fill={PALETTE.gold} letterSpacing={2}>
          {digital}
        </text>
      </g>
    ) : null}
  </g>
);

/** Clean dark-navy data card container with 4px outline and top accent bar. */
export const PanelCard: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  accent?: string;
  children?: React.ReactNode;
}> = ({ x, y, w, h, accent = C.gold, children }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill={C.card} opacity={0.94} stroke={INK} strokeWidth={4.5} />
    <rect x={-w / 2 + 2} y={-h / 2 + 2} width={w - 4} height={h - 4} rx={16} fill="none" stroke={accent} strokeWidth={2.5} opacity={0.7} />
    {children}
  </g>
);

export { clamp, lerp, easeInOut, easeOut, backOut, rnd, Glow, Dust, LightVeil, Cone, Stars, Rays, Haze, GroundPlane, PALETTE, FONTS };
