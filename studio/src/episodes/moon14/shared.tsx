// Shared flat-vector scenery helpers for episode moon14 (Jump style: 3.5-4 px dark outlines, soft bloom, depth planes).
// Scenery and celestial bodies only — never draws characters, faces, eyes or mouths.
import React from 'react';
import { PALETTE, FONTS } from '../../brand';
import { Glow, Dust } from '../../engine/light';
import { Stars, Rays } from '../../engine/kit';
import { clamp, easeOut, rnd } from '../../engine/anim';

export const INK = '#12101C';
export const NAVY_TOP = '#070512';
export const NAVY_MID = '#0F1630';
export const NAVY_HORIZON = '#1E2C52';
export const MOON_BASE = '#E9EFFA';
export const MOON_SHADE = '#B8C8E4';
export const MOON_MARIA = '#96AAD0';
export const MOON_CRATER = '#7D92BD';
export const SEA_DEEP = '#0B2F40';
export const SEA_MID = '#144D63';
export const SEA_LIGHT = '#237A8E';
export const SEA_FOAM = '#9AE8DF';
export const SNOW_BASE = '#D7E2F4';
export const SNOW_SHADE = '#9CB1D4';

/** Stable hash from a shot id (ignoring far/mid/near suffix so layers of one shot stay aligned). */
export const shotHash = (id: string): number => {
  const base = id.replace(/(far|mid|near)$/, '');
  let h = 2166136261;
  for (let i = 0; i < base.length; i++) {
    h ^= base.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h) % 997;
};

/** Format an integer with comma separators. */
export const fmtInt = (n: number): string => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');

/** Count-up helper using easeOut over the first `dur` fraction of the shot. */
export const countUp = (p: number, from: number, to: number, dur = 0.65): number =>
  from + (to - from) * easeOut(clamp(p / dur));

/** Full-bleed night sky gradient covering zoomed/panned cameras in both 16:9 and 9:16. */
export const SkyWash: React.FC<{
  id: string;
  W: number;
  H: number;
  top?: string;
  mid?: string;
  bottom?: string;
  t: number;
  seed: number;
  starCount?: number;
  starOpacity?: number;
  moonWash?: { x: number; y: number; r: number; o?: number };
}> = ({
  id, W, H, top = NAVY_TOP, mid = NAVY_MID, bottom = NAVY_HORIZON,
  t, seed, starCount = 110, starOpacity = 0.88, moonWash,
}) => (
  <g>
    <defs>
      <linearGradient id={`${id}skyg`} x1="0" y1={-H * 0.6} x2="0" y2={H * 1.1} gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor={top} />
        <stop offset="58%" stopColor={mid} />
        <stop offset="100%" stopColor={bottom} />
      </linearGradient>
    </defs>
    <rect x={-W} y={-H} width={W * 3} height={H * 3} fill={`url(#${id}skyg)`} />
    {starCount > 0 ? (
      <Stars seed={seed} x0={-W * 0.5} y0={-H * 0.5} w={W * 2} h={H * 1.5} t={t} n={starCount} o={starOpacity} />
    ) : null}
    {moonWash ? (
      <Glow x={moonWash.x} y={moonWash.y} r={moonWash.r} kind="cool" o={moonWash.o ?? 0.42} />
    ) : null}
  </g>
);

/** Ground plane with pale moonlight rim line and subtle layered tonal strips. */
export const FloorPlane: React.FC<{
  W: number;
  H: number;
  ground: number;
  fill: string;
  rim?: string;
  subFill?: string;
  snow?: boolean;
}> = ({ W, H, ground, fill, rim = '#D5E2FA', subFill, snow = false }) => (
  <g>
    <rect x={-W} y={ground} width={W * 3} height={H * 2} fill={fill} />
    {subFill ? <rect x={-W} y={ground + 52} width={W * 3} height={H * 2} fill={subFill} opacity={0.45} /> : null}
    {snow ? (
      <path
        d={`M ${-W} ${ground} Q ${W * 0.15} ${ground - 14} ${W * 0.42} ${ground + 4} T ${W * 1.1} ${ground - 6} T ${W * 2} ${ground + 8} L ${W * 2} ${ground + 34} L ${-W} ${ground + 34} Z`}
        fill={SNOW_BASE}
        opacity={0.22}
      />
    ) : null}
    <line x1={-W} y1={ground} x2={W * 2} y2={ground} stroke={rim} strokeWidth={3.5} opacity={0.72} />
  </g>
);

/** Crisp flat-vector Full Moon orb with soft bloom, slow optional rays, lunar maria and outlined craters. */
export const MoonOrb: React.FC<{
  x: number;
  y: number;
  r: number;
  t: number;
  id: string;
  rays?: boolean;
  rayOpacity?: number;
  warm?: boolean;
  glowScale?: number;
  glowOpacity?: number;
  outline?: number;
  detail?: number;
}> = ({
  x, y, r, t, id, rays = false, rayOpacity = 0.13, warm = false,
  glowScale = 2.6, glowOpacity = 0.62, outline = 4, detail = 1,
}) => {
  const pulse = 1 + 0.035 * Math.sin(t / 16);
  const baseCol = warm ? '#FBE7C2' : MOON_BASE;
  const shadeCol = warm ? '#DFBE8C' : MOON_SHADE;
  const mariaCol = warm ? '#C7A06B' : MOON_MARIA;
  const craterCol = warm ? '#B18854' : MOON_CRATER;
  const rayCol = warm ? '#FFE5B4' : '#DCE8FF';
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <clipPath id={`${id}mclip`}>
          <circle cx={0} cy={0} r={r} />
        </clipPath>
      </defs>
      <Glow x={0} y={0} r={r * glowScale * pulse} kind={warm ? 'warm' : 'cool'} o={glowOpacity * (0.9 + 0.1 * Math.sin(t / 19))} />
      {rays ? <Rays x={0} y={0} t={t} len={Math.max(1100, r * 6)} n={14} o={rayOpacity} color={rayCol} /> : null}
      <circle cx={0} cy={0} r={r} fill={baseCol} />
      <g clipPath={`url(#${id}mclip)`}>
        {/* Soft limb shading on lower-right */}
        <circle cx={r * 0.22} cy={r * 0.2} r={r * 1.02} fill={shadeCol} opacity={0.38} />
        <circle cx={-r * 0.16} cy={-r * 0.18} r={r * 0.96} fill={baseCol} opacity={0.82} />
        {/* Lunar maria (dark basaltic plains — purely geological shapes) */}
        <ellipse cx={-r * 0.26} cy={-r * 0.18} rx={r * 0.34} ry={r * 0.24} transform="rotate(-18)" fill={mariaCol} opacity={0.55 * detail} />
        <ellipse cx={r * 0.24} cy={-r * 0.12} rx={r * 0.28} ry={r * 0.32} transform="rotate(14)" fill={mariaCol} opacity={0.48 * detail} />
        <ellipse cx={r * 0.08} cy={r * 0.26} rx={r * 0.36} ry={r * 0.2} transform="rotate(-8)" fill={mariaCol} opacity={0.42 * detail} />
        <ellipse cx={-r * 0.35} cy={r * 0.22} rx={r * 0.2} ry={r * 0.15} fill={mariaCol} opacity={0.36 * detail} />
        {/* Outlined impact craters with pale inner rim */}
        <g opacity={0.85 * detail}>
          <circle cx={-r * 0.34} cy={-r * 0.28} r={r * 0.11} fill={craterCol} stroke={INK} strokeWidth={Math.max(1.8, outline * 0.55)} opacity={0.65} />
          <path d={`M ${-r * 0.41} ${-r * 0.22} A ${r * 0.09} ${r * 0.09} 0 0 0 ${-r * 0.27} ${-r * 0.35}`} fill="none" stroke="#FFFFFF" strokeWidth={2} opacity={0.55} />
          <circle cx={r * 0.32} cy={r * 0.18} r={r * 0.14} fill={craterCol} stroke={INK} strokeWidth={Math.max(1.8, outline * 0.55)} opacity={0.58} />
          <circle cx={-r * 0.05} cy={r * 0.42} r={r * 0.085} fill={craterCol} stroke={INK} strokeWidth={Math.max(1.6, outline * 0.45)} opacity={0.62} />
          <circle cx={r * 0.18} cy={-r * 0.44} r={r * 0.065} fill={craterCol} stroke={INK} strokeWidth={Math.max(1.5, outline * 0.45)} opacity={0.55} />
          <circle cx={-r * 0.48} cy={r * 0.08} r={r * 0.06} fill={craterCol} stroke={INK} strokeWidth={Math.max(1.4, outline * 0.4)} opacity={0.5} />
          {/* Tycho-like bright ejecta rays at lower left */}
          <g stroke="#FFFFFF" strokeWidth={1.6} opacity={0.28}>
            <line x1={-r * 0.05} y1={r * 0.42} x2={-r * 0.32} y2={r * 0.05} />
            <line x1={-r * 0.05} y1={r * 0.42} x2={r * 0.22} y2={r * 0.04} />
            <line x1={-r * 0.05} y1={r * 0.42} x2={-r * 0.46} y2={r * 0.52} />
          </g>
        </g>
        {/* Bright sunlit upper-left crescent rim */}
        <path
          d={`M ${-r * 0.72} ${r * 0.55} A ${r * 0.92} ${r * 0.92} 0 0 1 ${r * 0.55} ${-r * 0.72}`}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth={Math.max(2.5, r * 0.03)}
          strokeLinecap="round"
          opacity={0.72}
        />
      </g>
      <circle cx={0} cy={0} r={r} fill="none" stroke={INK} strokeWidth={outline} />
    </g>
  );
};

/** Clean flat-vector Earth globe (deep ocean, teal/green landmasses, atmospheric halo, dark outline). */
export const EarthOrb: React.FC<{ x: number; y: number; r: number; t: number; id: string; bulge?: number }> = ({
  x, y, r, t, id, bulge = 0,
}) => {
  const drift = ((t * 0.25) % (r * 2.2)) - r * 1.1;
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <clipPath id={`${id}eclip`}>
          <circle cx={0} cy={0} r={r} />
        </clipPath>
      </defs>
      <Glow x={0} y={0} r={r * 2.1} kind="cool" o={0.45} />
      {bulge > 0 ? (
        <ellipse
          cx={0}
          cy={0}
          rx={r * (1 + bulge * 0.32)}
          ry={r * (1 - bulge * 0.04)}
          fill="#2FB7A6"
          opacity={0.34 + 0.06 * Math.sin(t / 11)}
          stroke="#7FE3D6"
          strokeWidth={3}
        />
      ) : null}
      <circle cx={0} cy={0} r={r} fill="#185C7A" />
      <g clipPath={`url(#${id}eclip)`}>
        <g transform={`translate(${drift * 0.25} 0)`}>
          <path d={`M ${-r * 0.7} ${-r * 0.4} Q ${-r * 0.2} ${-r * 0.65} ${r * 0.15} ${-r * 0.2} Q ${-r * 0.1} ${r * 0.15} ${-r * 0.55} ${r * 0.05} Z`} fill="#3E9B72" stroke={INK} strokeWidth={2.5} />
          <path d={`M ${r * 0.12} ${r * 0.05} Q ${r * 0.65} ${-r * 0.15} ${r * 0.78} ${r * 0.42} Q ${r * 0.35} ${r * 0.72} ${r * 0.04} ${r * 0.45} Z`} fill="#49AD7E" stroke={INK} strokeWidth={2.5} />
          <path d={`M ${-r * 0.45} ${r * 0.36} Q ${-r * 0.1} ${r * 0.28} ${-r * 0.05} ${r * 0.72} L ${-r * 0.55} ${r * 0.68} Z`} fill="#3E9B72" stroke={INK} strokeWidth={2.5} />
        </g>
        {/* Soft cloud ribbons */}
        <rect x={-r * 0.8 + Math.sin(t / 35) * 10} y={-r * 0.55} width={r * 0.9} height={r * 0.12} rx={r * 0.06} fill="#EAF4FF" opacity={0.45} />
        <rect x={-r * 0.1 - Math.sin(t / 40) * 10} y={r * 0.18} width={r * 0.85} height={r * 0.11} rx={r * 0.055} fill="#EAF4FF" opacity={0.38} />
        {/* Night-side shadow crescent */}
        <path d={`M ${r * 0.18} ${-r * 1.1} A ${r * 1.05} ${r * 1.05} 0 0 1 ${r * 0.18} ${r * 1.1} L ${r * 1.2} ${r * 1.1} L ${r * 1.2} ${-r * 1.1} Z`} fill="#070816" opacity={0.42} />
      </g>
      <circle cx={0} cy={0} r={r} fill="none" stroke="#7FE3D6" strokeWidth={2.5} opacity={0.55} />
      <circle cx={0} cy={0} r={r} fill="none" stroke={INK} strokeWidth={4} />
    </g>
  );
};

/** Falling/drifting winter snow & silver dust motes. */
export const SnowMotes: React.FC<{
  t: number;
  seed: number;
  x0: number;
  y0: number;
  w: number;
  h: number;
  n?: number;
  o?: number;
  color?: string;
  speed?: number;
}> = ({ t, seed, x0, y0, w, h, n = 42, o = 0.7, color = '#E8F0FF', speed = 1 }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const sp = (0.55 + rnd(seed + 2, i) * 0.9) * speed;
      const x = x0 + ((((rnd(seed, i) * w + Math.sin(t / 24 + i * 1.3) * 24 + t * 0.45 * sp) % w) + w) % w);
      const y = y0 + ((((rnd(seed + 1, i) * h + t * 1.4 * sp) % h) + h) % h);
      const r = 1.6 + rnd(seed + 3, i) * 3.1;
      const tw = 0.55 + 0.45 * Math.sin(t / 12 + i * 2.1);
      return <circle key={i} cx={x} cy={y} r={r} fill={color} opacity={o * tw} />;
    })}
  </g>
);

/** Procedural row of flat-vector winter houses & rooftops with chimneys, snow trim and warm lit windows. */
export const RooftopRow: React.FC<{
  W: number;
  ground: number;
  seed: number;
  t: number;
  fill?: string;
  roofFill?: string;
  snow?: boolean;
  warmWindows?: boolean;
  scale?: number;
  yOffset?: number;
  gapCenter?: boolean;
}> = ({
  W, ground, seed, t, fill = '#1A203A', roofFill = '#273157',
  snow = true, warmWindows = true, scale = 1, yOffset = 0, gapCenter = false,
}) => {
  const baseY = ground + yOffset;
  const count = 14;
  const step = (W * 1.6) / count;
  return (
    <g>
      {Array.from({ length: count }).map((_, i) => {
        const bx = -W * 0.3 + i * step;
        const bw = step * (0.78 + rnd(seed, i) * 0.34);
        const bh = (85 + rnd(seed + 1, i) * 145) * scale;
        const gable = (38 + rnd(seed + 2, i) * 58) * scale;
        if (gapCenter && Math.abs(bx + bw / 2 - W * 0.5) < W * 0.12) return null;
        const hasChimney = rnd(seed + 3, i) > 0.38;
        const cx = bx + bw * (0.22 + rnd(seed + 4, i) * 0.55);
        const flick = 0.88 + 0.12 * Math.sin(t / 14 + i * 2.7);
        const cols = bw > 130 ? 3 : 2;
        return (
          <g key={i}>
            {hasChimney ? (
              <g>
                <rect x={cx} y={baseY - bh - gable * 0.78} width={18 * scale} height={gable * 0.65} fill={roofFill} stroke={INK} strokeWidth={3.5} />
                {/* Subtle rising chimney wisp */}
                <circle
                  cx={cx + 9 * scale + Math.sin(t / 18 + i) * 10}
                  cy={baseY - bh - gable * 0.9 - ((t * 1.1 + i * 19) % 44)}
                  r={7 * scale}
                  fill="#B8C8E4"
                  opacity={0.18 * (1 - (((t * 1.1 + i * 19) % 44) / 44))}
                />
              </g>
            ) : null}
            <rect x={bx} y={baseY - bh} width={bw} height={bh + 18} fill={fill} stroke={INK} strokeWidth={4} />
            <polygon
              points={`${bx - 10},${baseY - bh + 2} ${bx + bw * 0.5},${baseY - bh - gable} ${bx + bw + 10},${baseY - bh + 2}`}
              fill={roofFill}
              stroke={INK}
              strokeWidth={4}
              strokeLinejoin="round"
            />
            {snow ? (
              <path
                d={`M ${bx - 10} ${baseY - bh + 2} L ${bx + bw * 0.5} ${baseY - bh - gable} L ${bx + bw + 10} ${baseY - bh + 2}`}
                fill="none"
                stroke={SNOW_BASE}
                strokeWidth={5.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={0.85}
              />
            ) : null}
            {warmWindows ? (
              Array.from({ length: cols }).map((__, c) => {
                const wx = bx + bw * ((c + 0.65) / (cols + 0.3)) - 10 * scale;
                const wy = baseY - bh + 24 * scale;
                const lit = rnd(seed + 7, i * 5 + c) > 0.28;
                return (
                  <g key={c}>
                    <rect
                      x={wx}
                      y={wy}
                      width={20 * scale}
                      height={26 * scale}
                      rx={3}
                      fill={lit ? '#FFD07A' : '#11162B'}
                      stroke={INK}
                      strokeWidth={2.5}
                      opacity={lit ? flick : 0.85}
                    />
                    {lit ? <Glow x={wx + 10 * scale} y={wy + 13 * scale} r={34 * scale} kind="warm" o={0.22 * flick} /> : null}
                  </g>
                );
              })
            ) : null}
          </g>
        );
      })}
    </g>
  );
};

/** Foreground (`near` layer) dark silhouettes strictly hugging the far left & right frame edges. */
export const EdgeSilhouettes: React.FC<{
  W: number;
  H: number;
  ground: number;
  t: number;
  kind?: 'pines' | 'roofs' | 'rocks' | 'stars' | 'orbit';
}> = ({ W, H, ground, t, kind = 'pines' }) => {
  const sway = Math.sin(t / 28) * 5;
  if (kind === 'stars') {
    return (
      <g opacity={0.75}>
        <Dust t={t} seed={91} x0={-W * 0.1} y0={0} w={W * 0.16} h={H} n={14} o={0.55} />
        <Dust t={t} seed={92} x0={W * 0.92} y0={0} w={W * 0.18} h={H} n={14} o={0.55} />
      </g>
    );
  }
  if (kind === 'orbit') {
    return (
      <g fill="none" opacity={0.35}>
        <ellipse cx={W * 0.5} cy={H * 0.5} rx={W * 0.68} ry={H * 0.56} stroke="#7FA8E8" strokeWidth={3} strokeDasharray="16 20" strokeDashoffset={-t * 0.8} />
        <Dust t={t} seed={95} x0={0} y0={0} w={W * 0.14} h={H} n={10} o={0.5} />
        <Dust t={t} seed={96} x0={W * 0.86} y0={0} w={W * 0.14} h={H} n={10} o={0.5} />
      </g>
    );
  }
  if (kind === 'rocks') {
    return (
      <g>
        <path
          d={`M ${-W * 0.2} ${H * 1.15} L ${-W * 0.2} ${ground - 35} L ${W * 0.05} ${ground - 20} L ${W * 0.12} ${ground + 38} L ${W * 0.16} ${H * 1.15} Z`}
          fill="#090D1A"
          stroke={INK}
          strokeWidth={4}
        />
        <path
          d={`M ${W * 1.2} ${H * 1.15} L ${W * 1.2} ${ground - 55} L ${W * 0.94} ${ground - 30} L ${W * 0.88} ${ground + 35} L ${W * 0.84} ${H * 1.15} Z`}
          fill="#090D1A"
          stroke={INK}
          strokeWidth={4}
        />
        <path d={`M ${W * 0.05} ${ground - 20} L ${W * 0.12} ${ground + 38}`} stroke="#5FD1C4" strokeWidth={2.5} opacity={0.45} />
        <path d={`M ${W * 0.94} ${ground - 30} L ${W * 0.88} ${ground + 35}`} stroke="#5FD1C4" strokeWidth={2.5} opacity={0.45} />
      </g>
    );
  }
  if (kind === 'roofs') {
    return (
      <g>
        <polygon
          points={`${-W * 0.15},${H * 1.15} ${-W * 0.15},${ground - 130} ${W * 0.06},${ground - 190} ${W * 0.13},${ground + 45} ${W * 0.13},${H * 1.15}`}
          fill="#090916"
          stroke={INK}
          strokeWidth={4}
        />
        <polygon
          points={`${W * 1.15},${H * 1.15} ${W * 1.15},${ground - 150} ${W * 0.94},${ground - 210} ${W * 0.87},${ground + 45} ${W * 0.87},${H * 1.15}`}
          fill="#090916"
          stroke={INK}
          strokeWidth={4}
        />
        <line x1={W * 0.06} y1={ground - 190} x2={W * 0.13} y2={ground + 45} stroke="#A8C0E8" strokeWidth={3} opacity={0.35} />
        <line x1={W * 0.94} y1={ground - 210} x2={W * 0.87} y2={ground + 45} stroke="#A8C0E8" strokeWidth={3} opacity={0.35} />
      </g>
    );
  }
  // pines (default)
  return (
    <g>
      <g transform={`translate(${W * 0.03} ${ground + 60}) rotate(${sway * 0.28})`}>
        <polygon points="-95,120 0,-290 95,120" fill="#090C18" stroke={INK} strokeWidth={4} />
        <polygon points="-110,160 10,-160 110,160" fill="#0C1122" stroke={INK} strokeWidth={4} />
      </g>
      <g transform={`translate(${W * 0.97} ${ground + 60}) rotate(${-sway * 0.25})`}>
        <polygon points="-95,120 0,-310 95,120" fill="#090C18" stroke={INK} strokeWidth={4} />
        <polygon points="-115,160 -10,-170 115,160" fill="#0C1122" stroke={INK} strokeWidth={4} />
      </g>
    </g>
  );
};

/** Multi-plane animated teal ocean waves with shimmering moonlight reflection column. */
export const OceanWaves: React.FC<{
  W: number;
  H: number;
  waterY: number;
  t: number;
  moonX: number;
  surge?: number;
}> = ({ W, H, waterY, t, moonX, surge = 0 }) => {
  const y = waterY - surge;
  const wavePath = (amp: number, freq: number, phase: number, dy: number) => {
    let d = `M ${-W * 0.5} ${y + dy}`;
    for (let x = -W * 0.5; x <= W * 1.5; x += 60) {
      const wy = y + dy + Math.sin(x * freq + phase) * amp;
      d += ` L ${x} ${wy.toFixed(1)}`;
    }
    d += ` L ${W * 1.5} ${H * 1.8} L ${-W * 0.5} ${H * 1.8} Z`;
    return d;
  };
  return (
    <g>
      <path d={wavePath(8, 0.011, t * 0.08, -14)} fill={SEA_DEEP} stroke={INK} strokeWidth={3.5} />
      <path d={wavePath(10, 0.014, -t * 0.1 + 1.2, 16)} fill={SEA_MID} stroke={INK} strokeWidth={3.5} />
      <path d={wavePath(12, 0.017, t * 0.13 + 2.4, 52)} fill={SEA_LIGHT} stroke={INK} strokeWidth={3.5} />
      {/* Moonlight reflection shimmer */}
      {Array.from({ length: 7 }).map((_, i) => {
        const rw = (95 - i * 8) * (0.85 + 0.15 * Math.sin(t / 9 + i));
        const rx = moonX + Math.sin(t / 12 + i * 1.5) * 14;
        const ry = y + 8 + i * 24;
        return <rect key={i} x={rx - rw / 2} y={ry} width={rw} height={5} rx={3} fill="#E4EEFF" opacity={0.48 - i * 0.05} />;
      })}
      {/* Foam highlight line */}
      <line x1={-W * 0.5} y1={y - 12} x2={W * 1.5} y2={y - 12} stroke={SEA_FOAM} strokeWidth={3} opacity={0.42} />
    </g>
  );
};

/** Small in-world mono sign card (respects STYLE LOCK: FONTS.ui + PALETTE colors only). */
export const WorldCard: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  title?: string;
  value?: string;
  accent?: string;
  scale?: number;
}> = ({ x, y, w, h, title, value, accent = PALETTE.gold, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill="#121528" stroke={INK} strokeWidth={4} />
    <rect x={-w / 2 + 5} y={-h / 2 + 5} width={w - 10} height={h - 10} rx={12} fill="none" stroke={accent} strokeWidth={2.5} opacity={0.85} />
    {title ? (
      <text y={value ? -h * 0.16 : 8} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={PALETTE.cream} letterSpacing={2}>
        {title}
      </text>
    ) : null}
    {value ? (
      <text y={h * 0.25} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={38} fill={accent}>
        {value}
      </text>
    ) : null}
  </g>
);
