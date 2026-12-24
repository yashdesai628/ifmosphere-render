// Shared set helpers, parallax framing, sky/ground primitives, and shot-context parsing for sunoff7.
import React from 'react';
import { PALETTE, FONTS, BrandLabel } from '../../brand';
import { Glow, LightVeil, Dust, Cone } from '../../engine/light';
import { Stars, Rays } from '../../engine/kit';
import { clamp, rnd, easeOut } from '../../engine/anim';

export const LINE_DARK = '#121019';
export const FROST_CREAM = '#E8F4FA';
export const FROST_ICE = '#C6E7F5';
export const FROST_CYAN = '#7CD6E8';
export const FROST_SLATE = '#24344D';
export const TORCH_AMBER = '#FF8A3D';
export const TORCH_GOLD = '#FFD36E';

export interface ShotCtx {
  segId: string;
  shotNum: number;
  vert: boolean;
  pipXFrac: number;
  pipX: number;
  heroX: number;
  heroY: number;
  heroSide: 1 | -1;
  sc: number;
  variant: string;
}

/** Parse shot id and sp overrides so every set positions hero props clear of Pip and text slots. */
export const parseShot = (id: string, sp: Record<string, unknown>, W: number, H: number): ShotCtx => {
  const segId = id.replace(/(far|mid|near)$/, '');
  const m = segId.match(/\d+/);
  const shotNum = m ? parseInt(m[0], 10) : 1;
  const vert = H > W;
  const pipXFrac = typeof sp.pipX === 'number' ? sp.pipX : 0.28 + ((shotNum - 1) % 7) * 0.06;
  const pipX = pipXFrac * W;
  const heroSide: 1 | -1 = pipXFrac <= 0.46 ? 1 : -1;
  const heroX = vert ? 0.48 * W : (heroSide === 1 ? 0.75 * W : 0.23 * W);
  const heroY = vert ? 0.42 * H : 0.48 * H;
  const sc = Math.min(W, H) / 1080;
  const variant = String(sp.variant ?? segId);
  return { segId, shotNum, vert, pipXFrac, pipX, heroX, heroY, heroSide, sc, variant };
};

/** Full-frame dark sky gradient extending well beyond camera pan/zoom bounds for both 16:9 and 9:16. */
export const DarkSky: React.FC<{
  id: string;
  top?: string;
  mid?: string;
  horizon?: string;
  ground: number;
  t: number;
  seed?: number;
  starsN?: number;
  starO?: number;
}> = ({ id, top = PALETTE.space, mid = '#0E1228', horizon = '#1A2442', ground, t, seed = 41, starsN = 130, starO = 0.88 }) => (
  <g>
    <defs>
      <linearGradient id={`${id}sky`} x1="0" y1="-1200" x2="0" y2={ground + 80} gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor={top} />
        <stop offset="65%" stopColor={mid} />
        <stop offset="100%" stopColor={horizon} />
      </linearGradient>
    </defs>
    <rect x={-1400} y={-1500} width={4800} height={4600} fill={`url(#${id}sky)`} />
    {starsN > 0 ? <Stars seed={seed} x0={-1100} y0={-1200} w={4200} h={ground + 1200} t={t} n={starsN} o={starO} /> : null}
  </g>
);

/** Diagonal Milky Way nebula band + micro-star cluster for starry noon skies. */
export const MilkyWay: React.FC<{ W: number; ground: number; t: number; seed?: number; o?: number }> = ({
  W, ground, t, seed = 91, o = 0.24,
}) => (
  <g opacity={o}>
    {Array.from({ length: 18 }).map((_, i) => {
      const k = i / 17;
      const x = -200 + k * (W + 400);
      const y = ground * (0.72 - k * 0.65) + Math.sin(i * 1.4) * 35;
      return (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={110 + rnd(seed, i) * 130}
          fill={i % 2 === 0 ? '#3E548E' : '#533B7E'}
          opacity={0.18 + 0.08 * Math.sin(t / 24 + i)}
        />
      );
    })}
    {Array.from({ length: 70 }).map((_, i) => {
      const k = rnd(seed + 3, i);
      const spread = (rnd(seed + 4, i) - 0.5) * 260;
      const x = -150 + k * (W + 300);
      const y = ground * (0.72 - k * 0.65) + spread;
      const tw = 0.4 + 0.6 * Math.sin(t / 9 + i);
      return <circle key={`m${i}`} cx={x} cy={y} r={0.9 + rnd(seed + 5, i) * 1.6} fill={FROST_CREAM} opacity={0.75 * tw} />;
    })}
  </g>
);

/** Ground plane with pale frost/horizon rim line and subtle texture slabs. */
export const WorldGround: React.FC<{
  ground: number;
  fill?: string;
  rim?: string;
  frost?: number;
  seed?: number;
}> = ({ ground, fill = FROST_SLATE, rim = FROST_ICE, frost = 0.5, seed = 17 }) => (
  <g>
    <rect x={-1400} y={ground} width={4800} height={2400} fill={fill} />
    <line x1={-1400} y1={ground} x2={3400} y2={ground} stroke={rim} strokeWidth={4} opacity={0.75} />
    {frost > 0 ? (
      <g opacity={0.35 * frost}>
        {Array.from({ length: 16 }).map((_, i) => {
          const x = -500 + i * 240 + rnd(seed, i) * 60;
          const w = 90 + rnd(seed + 1, i) * 130;
          const y = ground + 12 + (i % 3) * 28;
          return <rect key={i} x={x} y={y} width={w} height={8} rx={4} fill={FROST_CREAM} />;
        })}
      </g>
    ) : null}
  </g>
);

/** Distant town skyline silhouettes along horizon with optional lit windows and frost roofs. */
export const TownHorizon: React.FC<{
  ground: number;
  seed?: number;
  fill?: string;
  litWindows?: boolean;
  frostRim?: string;
  t?: number;
}> = ({ ground, seed = 23, fill = '#151B30', litWindows = false, frostRim, t = 0 }) => {
  const blds: { x: number; w: number; h: number }[] = [];
  let cx = -700;
  let idx = 0;
  while (cx < 2700) {
    const w = 90 + rnd(seed, idx) * 140;
    const h = 75 + rnd(seed + 1, idx) * 155;
    blds.push({ x: cx, w, h });
    cx += w + 8;
    idx++;
  }
  return (
    <g>
      {blds.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={ground - b.h} width={b.w} height={b.h + 4} fill={fill} stroke={LINE_DARK} strokeWidth={3.5} />
          {frostRim ? <line x1={b.x} y1={ground - b.h} x2={b.x + b.w} y2={ground - b.h} stroke={frostRim} strokeWidth={4} opacity={0.85} /> : null}
          {litWindows
            ? Array.from({ length: 4 }).map((_, k) => {
                const wx = b.x + 18 + (k % 2) * (b.w * 0.44);
                const wy = ground - b.h + 22 + Math.floor(k / 2) * 34;
                const on = rnd(seed + 9, i * 4 + k) > 0.35;
                if (!on || wy + 18 > ground - 10) return null;
                const flk = 0.78 + 0.22 * Math.sin(t / 12 + i + k);
                return <rect key={k} x={wx} y={wy} width={18} height={22} rx={2} fill={TORCH_GOLD} opacity={0.85 * flk} />;
              })
            : null}
        </g>
      ))}
    </g>
  );
};

/** Outlined streetlamp with glowing cone and warm halo. */
export const StreetLamp: React.FC<{ x: number; ground: number; h?: number; t: number; on?: boolean; coneO?: number }> = ({
  x, ground, h = 360, t, on = true, coneO = 0.24,
}) => {
  const flk = on ? 0.92 + 0.08 * Math.sin(t / 7 + x * 0.01) : 0;
  return (
    <g transform={`translate(${x} ${ground})`}>
      <ellipse cx={0} cy={4} rx={26} ry={6} fill="#000" opacity={0.35} />
      <path d={`M 0 0 L 0 ${-h} Q 0 ${-h - 24} 28 ${-h - 24} L 54 ${-h - 24}`} fill="none" stroke={LINE_DARK} strokeWidth={13} strokeLinecap="round" />
      <path d={`M 0 0 L 0 ${-h} Q 0 ${-h - 24} 28 ${-h - 24} L 54 ${-h - 24}`} fill="none" stroke="#3B425E" strokeWidth={6} strokeLinecap="round" />
      <rect x={42} y={-h - 32} width={34} height={16} rx={5} fill="#25293C" stroke={LINE_DARK} strokeWidth={3.5} />
      {on ? (
        <g opacity={flk}>
          <circle cx={59} cy={-h - 14} r={10} fill={TORCH_GOLD} />
          <Cone d={`M 42 ${-h - 16} L 76 ${-h - 16} L 210 10 L -90 10 Z`} o={coneO} />
          <Glow x={59} y={-h - 14} r={170} o={0.55} />
        </g>
      ) : null}
    </g>
  );
};

/** Continuous drifting snowflakes / ice specks that wrap cleanly around W x H. */
export const SnowDriftParticles: React.FC<{ t: number; W: number; H: number; seed?: number; n?: number; wind?: number; o?: number }> = ({
  t, W, H, seed = 67, n = 38, wind = 0.6, o = 0.7,
}) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const sp = 0.6 + rnd(seed, i) * 0.9;
      const x = ((((rnd(seed + 1, i) * (W + 400) + t * wind * 2.2 * sp + Math.sin(t / 14 + i) * 18) % (W + 400)) + (W + 400)) % (W + 400)) - 200;
      const y = ((((rnd(seed + 2, i) * (H + 200) + t * 1.4 * sp) % (H + 200)) + (H + 200)) % (H + 200)) - 100;
      return <circle key={i} cx={x} cy={y} r={2 + rnd(seed + 3, i) * 3.2} fill={FROST_CREAM} opacity={o * (0.4 + 0.6 * rnd(seed + 4, i))} />;
    })}
  </g>
);

/** Near-layer silhouetted rooftops pinned strictly to outer bottom corners so Pip and text remain unobstructed. */
export const RooftopsNear: React.FC<{ W: number; H: number; ground: number; rimColor?: string }> = ({
  W, H, ground, rimColor = '#566A94',
}) => {
  const yBase = Math.max(ground + 55, H * 0.79);
  return (
    <g>
      <path d={`M -400 ${H + 500} L -400 ${yBase - 40} L ${W * 0.08} ${yBase - 95} L ${W * 0.19} ${yBase + 35} L ${W * 0.24} ${H + 500} Z`} fill="#0D0C18" stroke={LINE_DARK} strokeWidth={4} />
      <path d={`M -400 ${yBase - 40} L ${W * 0.08} ${yBase - 95} L ${W * 0.19} ${yBase + 35}`} fill="none" stroke={rimColor} strokeWidth={3.5} opacity={0.65} />
      <rect x={W * 0.04} y={yBase - 140} width={28} height={60} fill="#0D0C18" stroke={LINE_DARK} strokeWidth={3.5} />
      <path d={`M ${W * 0.78} ${H + 500} L ${W * 0.83} ${yBase + 25} L ${W * 0.94} ${yBase - 105} L ${W + 400} ${yBase - 30} L ${W + 400} ${H + 500} Z`} fill="#0D0C18" stroke={LINE_DARK} strokeWidth={4} />
      <path d={`M ${W * 0.83} ${yBase + 25} L ${W * 0.94} ${yBase - 105} L ${W + 400} ${yBase - 30}`} fill="none" stroke={rimColor} strokeWidth={3.5} opacity={0.65} />
    </g>
  );
};

/** Near-layer sculpted snowdrifts along bottom corners and foreground lip. */
export const SnowDriftsNear: React.FC<{ W: number; H: number; ground: number }> = ({ W, H, ground }) => {
  const yb = ground + 95;
  return (
    <g>
      <path d={`M -400 ${H + 500} L -400 ${yb - 80} Q ${W * 0.07} ${yb - 135} ${W * 0.18} ${yb + 20} L ${W * 0.25} ${H + 500} Z`} fill="#192844" stroke={LINE_DARK} strokeWidth={4} />
      <path d={`M -400 ${yb - 80} Q ${W * 0.07} ${yb - 135} ${W * 0.18} ${yb + 20}`} fill="none" stroke={FROST_ICE} strokeWidth={4} opacity={0.75} />
      <path d={`M ${W * 0.76} ${H + 500} L ${W * 0.82} ${yb + 15} Q ${W * 0.93} ${yb - 125} ${W + 400} ${yb - 75} L ${W + 400} ${H + 500} Z`} fill="#192844" stroke={LINE_DARK} strokeWidth={4} />
      <path d={`M ${W * 0.82} ${yb + 15} Q ${W * 0.93} ${yb - 125} ${W + 400} ${yb - 75}`} fill="none" stroke={FROST_ICE} strokeWidth={4} opacity={0.75} />
      <rect x={-400} y={ground + 135} width={W + 800} height={H} fill="#10182C" />
      <line x1={-400} y1={ground + 135} x2={W + 400} y2={ground + 135} stroke={FROST_CYAN} strokeWidth={3} opacity={0.45} />
    </g>
  );
};

/** Near-layer foreground edge floor + dark corner stones/blocks for GroundPlane sets. */
export const GroundEdgeNear: React.FC<{ W: number; H: number; ground: number; tint?: string; rim?: string }> = ({
  W, H, ground, tint = '#121526', rim = '#536287',
}) => (
  <g>
    <rect x={-400} y={ground + 135} width={W + 800} height={H + 400} fill={tint} />
    <line x1={-400} y1={ground + 135} x2={W + 400} y2={ground + 135} stroke={rim} strokeWidth={3.5} opacity={0.55} />
    <polygon points={`-120,${H + 100} -20,${ground + 55} ${W * 0.11},${ground + 100} ${W * 0.16},${H + 100}`} fill="#0B0B14" stroke={LINE_DARK} strokeWidth={4} />
    <polygon points={`${W * 0.84},${H + 100} ${W * 0.9},${ground + 95} ${W + 40},${ground + 48} ${W + 120},${H + 100}`} fill="#0B0B14" stroke={LINE_DARK} strokeWidth={4} />
  </g>
);

/** Near-layer jagged ice chunks or icicle corners. */
export const IceCornersNear: React.FC<{ W: number; H: number; ground: number; topIcicles?: boolean }> = ({
  W, H, ground, topIcicles = false,
}) => (
  <g>
    <polygon points={`-120,${H + 150} 10,${ground + 10} ${W * 0.12},${ground + 70} ${W * 0.17},${H + 150}`} fill="#20395C" stroke={LINE_DARK} strokeWidth={4} />
    <polyline points={`10,${ground + 10} ${W * 0.12},${ground + 70}`} fill="none" stroke={FROST_CREAM} strokeWidth={3.5} opacity={0.75} />
    <polygon points={`${W * 0.82},${H + 150} ${W * 0.88},${ground + 65} ${W * 0.99},${ground + 5} ${W + 120},${H + 150}`} fill="#20395C" stroke={LINE_DARK} strokeWidth={4} />
    <polyline points={`${W * 0.88},${ground + 65} ${W * 0.99},${ground + 5}`} fill="none" stroke={FROST_CREAM} strokeWidth={3.5} opacity={0.75} />
    {topIcicles ? (
      <g opacity={0.88}>
        <polygon points={`-40,-40 55,-40 25,135 5,-40`} fill={FROST_ICE} stroke={LINE_DARK} strokeWidth={3.5} />
        <polygon points={`50,-40 120,-40 92,95`} fill={FROST_CYAN} stroke={LINE_DARK} strokeWidth={3.5} />
        <polygon points={`${W - 130},-40 ${W - 55},-40 ${W - 95},105`} fill={FROST_CYAN} stroke={LINE_DARK} strokeWidth={3.5} />
        <polygon points={`${W - 60},-40 ${W + 40},-40 ${W - 22},145`} fill={FROST_ICE} stroke={LINE_DARK} strokeWidth={3.5} />
      </g>
    ) : null}
  </g>
);

/** Near-layer sweeping orbital ring corners for outer-space sets. */
export const OrbitRingNear: React.FC<{ W: number; H: number }> = ({ W, H }) => (
  <g>
    <path d={`M -220 ${H * 0.86} Q ${W * 0.5} ${H * 1.12} ${W + 220} ${H * 0.86} L ${W + 220} ${H + 300} L -220 ${H + 300} Z`} fill="#090A14" stroke={LINE_DARK} strokeWidth={4} />
    <path d={`M -220 ${H * 0.86} Q ${W * 0.5} ${H * 1.12} ${W + 220} ${H * 0.86}`} fill="none" stroke="#4F6696" strokeWidth={4} opacity={0.65} />
  </g>
);

/** Large black or gold Sun hero disc with rotating corona and dark 4px outline. */
export const SunDiscArt: React.FC<{
  x: number;
  y: number;
  r: number;
  t: number;
  black?: boolean;
  coronaPulse?: number;
  reignite?: number;
}> = ({ x, y, r, t, black = true, coronaPulse = 0, reignite = 0 }) => {
  const rot = t * 0.14;
  const gScale = 1 + 0.03 * Math.sin(t / 12);
  return (
    <g transform={`translate(${x} ${y})`}>
      <Glow x={0} y={0} r={r * (2.3 + reignite * 0.8)} kind="warm" o={black ? 0.5 + reignite * 0.4 : 0.85} />
      <Rays x={0} y={0} t={t} len={r * 4.2} n={16} o={black ? 0.14 + reignite * 0.16 : 0.24} color={PALETTE.gold} />
      <g transform={`rotate(${rot}) scale(${gScale})`}>
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * 360;
          const h = r * (0.14 + 0.07 * Math.sin(t / 8 + i * 1.7));
          return (
            <path
              key={i}
              transform={`rotate(${a})`}
              d={`M ${-r * 0.11} ${-r + 4} Q 0 ${-r - h} ${r * 0.11} ${-r + 4} Z`}
              fill={black ? PALETTE.gold : TORCH_GOLD}
              opacity={black ? 0.72 + coronaPulse * 0.2 : 0.9}
            />
          );
        })}
      </g>
      <circle cx={0} cy={0} r={r + 8} fill="none" stroke={PALETTE.gold} strokeWidth={black ? 7 : 10} opacity={0.82} />
      <circle cx={0} cy={0} r={r} fill={black ? '#090710' : PALETTE.gold} stroke={LINE_DARK} strokeWidth={4} />
      {black && reignite > 0 ? (
        <circle cx={0} cy={0} r={r * easeOut(reignite)} fill={TORCH_GOLD} opacity={0.95} />
      ) : null}
      {black && coronaPulse > 0 ? (
        <circle cx={0} cy={0} r={r * 0.45} fill={TORCH_AMBER} opacity={0.18 * coronaPulse * (0.7 + 0.3 * Math.sin(t / 6))} />
      ) : null}
      {!black ? (
        <circle cx={-r * 0.25} cy={-r * 0.25} r={r * 0.65} fill="#FFF5CE" opacity={0.28} />
      ) : null}
    </g>
  );
};

/** Grounded flaming expedition torch stand (illuminates Pip cleanly on Frame 0). */
export const GroundTorch: React.FC<{ x: number; ground: number; t: number; scale?: number }> = ({
  x, ground, t, scale = 1,
}) => {
  const flk = Math.sin(t / 2.6) * 0.1 + Math.cos(t / 4.1) * 0.08;
  return (
    <g transform={`translate(${x} ${ground}) scale(${scale})`}>
      <ellipse cx={0} cy={4} rx={36} ry={8} fill="#000" opacity={0.4} />
      <path d="M -28 2 L 28 2 L 10 -18 L -10 -18 Z" fill="#2E2B3D" stroke={LINE_DARK} strokeWidth={4} />
      <rect x={-7} y={-195} width={14} height={180} rx={5} fill="#4E352B" stroke={LINE_DARK} strokeWidth={4} />
      <path d="M -20 -195 L 20 -195 L 14 -175 L -14 -175 Z" fill={PALETTE.gold} stroke={LINE_DARK} strokeWidth={3.5} />
      <Glow x={0} y={-225} r={210} kind="warm" o={0.78 + flk} />
      <Cone d="M -22 -208 L 22 -208 L 150 20 L -150 20 Z" o={0.22 + flk * 0.5} />
      <g transform={`translate(0 -198) scale(${1 + flk * 0.5} ${1 - flk * 0.7})`}>
        <path d="M 0 -66 C 24 -38 26 -10 0 0 C -26 -10 -24 -38 0 -66 Z" fill={TORCH_AMBER} stroke={LINE_DARK} strokeWidth={3.5} />
        <path d="M 0 -46 C 14 -26 14 -8 0 -2 C -14 -8 -14 -26 0 -46 Z" fill={TORCH_GOLD} />
        <circle cx={0} cy={-16} r={7} fill="#FFF7D6" />
      </g>
      <Dust t={t} seed={311} x0={-80} y0={-320} w={160} h={160} n={14} o={0.65} />
    </g>
  );
};

/** Compact frost-rimmed world badge already visible on frame 0 when frameZero=true. */
export const WorldSign: React.FC<{ x: number; y: number; t: number; title: string; sub?: string; color?: string; frameZero?: boolean }> = ({
  x, y, t, title, sub, color = PALETTE.gold, frameZero = false,
}) => {
  const s = frameZero ? 1 : easeOut(clamp(t / 7));
  const w = Math.max(210, Math.max(title.length * 22, (sub?.length ?? 0) * 18) + 48);
  const h = sub ? 88 : 58;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} fill="#121124" opacity={0.94} stroke={color} strokeWidth={3.5} />
      <text y={sub ? -6 : 10} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={28} fill={color} letterSpacing={2}>
        {title}
      </text>
      {sub ? (
        <text y={26} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.cream} letterSpacing={2}>
          {sub}
        </text>
      ) : null}
    </g>
  );
};

/** Standard dark contrast veil + slow ambient dust pass. */
export const AtmospherePass: React.FC<{
  id: string;
  lights: [number, number, number][];
  t: number;
  W: number;
  H: number;
  veilO?: number;
  dustO?: number;
  seed?: number;
}> = ({ id, lights, t, W, H, veilO = 0.34, dustO = 0.45, seed = 88 }) => (
  <g>
    <LightVeil id={`${id}veil`} lights={lights} o={veilO} />
    <Dust t={t} seed={seed} x0={-100} y0={0} w={W + 200} h={H} n={34} o={dustO} />
  </g>
);

export { BrandLabel };
