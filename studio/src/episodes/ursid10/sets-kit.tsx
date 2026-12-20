import React from 'react';
import { clamp, lerp, easeOut, rnd } from '../../engine/anim';
import { Glow, Dust, LightVeil } from '../../engine/light';
import { Stars, Rays } from '../../engine/kit';
import { GroundPlane, PALETTE, FONTS } from '../../brand';

export const INK = '#121019';
export const DEEP_NAVY = '#080614';

/** Deterministic numeric seed from a shot/layer id so repeated sets vary per shot. */
export const hashId = (id: string): number => {
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) % 9973;
};

/** Shot prefix helper: checks if id begins with any listed shot prefix (e.g. 'S109'). */
export const isShot = (id: string, ...prefixes: string[]): boolean =>
  prefixes.some((p) => {
    if (!id.startsWith(p)) return false;
    const next = id.charAt(p.length);
    return next === '' || next === 'f' || next === 'm' || next === 'n';
  });

export const spBool = (sp: Record<string, unknown>, key: string, fallback: boolean): boolean =>
  typeof sp[key] === 'boolean' ? (sp[key] as boolean) : fallback;

export const spNum = (sp: Record<string, unknown>, key: string, fallback: number): number =>
  typeof sp[key] === 'number' && Number.isFinite(sp[key] as number) ? (sp[key] as number) : fallback;

export const spStr = (sp: Record<string, unknown>, key: string, fallback: string): string =>
  typeof sp[key] === 'string' ? (sp[key] as string) : fallback;

/** Generous overscan box covering both 16:9 and 9:16 under camera pan/zoom up to 1.8x. */
export const skyBox = (W: number, H: number) => ({
  x0: -Math.round(W * 0.75),
  y0: -Math.round(H * 0.9),
  w: Math.round(W * 2.5),
  h: Math.round(H * 2.8),
});

/** Responsive hero coordinates keeping clear of top/bottom text slots and Pip's area. */
export const heroLayout = (W: number, H: number, ground: number) => {
  const vert = H > W;
  return {
    vert,
    // Upper-right hero anchor (below top text, right of Pip in 16:9, open mid-sky in 9:16)
    hxR: vert ? 0.68 * W : 0.795 * W,
    hyR: vert ? 0.44 * H : 0.41 * H,
    // Upper-left hero anchor
    hxL: vert ? 0.28 * W : 0.17 * W,
    hyL: vert ? 0.43 * H : 0.4 * H,
    // Constellation / sky-diagram band (above Pip, below top title)
    skyX: vert ? 0.34 * W : 0.37 * W,
    skyY: vert ? 0.35 * H : 0.33 * H,
    // Horizon hill scale
    hillBase: ground,
  };
};

/** Deep navy sky base with slow subtle nebula / horizon glow and twinkling stars. */
export const DeepSkyFar: React.FC<{
  id: string;
  t: number;
  W: number;
  H: number;
  ground: number;
  seed: number;
  topColor?: string;
  midColor?: string;
  horizonColor?: string;
  starCount?: number;
  starOpacity?: number;
  rays?: { x: number; y: number; color?: string; o?: number };
  milkyWay?: boolean;
}> = ({
  id,
  t,
  W,
  H,
  ground,
  seed,
  topColor = DEEP_NAVY,
  midColor = '#0E142D',
  horizonColor = '#1B2850',
  starCount = 110,
  starOpacity = 0.88,
  rays,
  milkyWay = false,
}) => {
  const box = skyBox(W, H);
  return (
    <g>
      <defs>
        <linearGradient id={`${id}grad`} x1="0" y1={box.y0} x2="0" y2={ground + 240} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={topColor} />
          <stop offset="62%" stopColor={midColor} />
          <stop offset="100%" stopColor={horizonColor} />
        </linearGradient>
      </defs>
      <rect x={box.x0} y={box.y0} width={box.w} height={box.h} fill={`url(#${id}grad)`} />
      {milkyWay ? (
        <g opacity={0.22}>
          <path
            d={`M ${-0.2 * W} ${0.75 * ground} Q ${0.42 * W} ${0.35 * ground} ${1.2 * W} ${-0.15 * H} L ${1.35 * W} ${0.08 * H} Q ${0.55 * W} ${0.55 * ground} ${-0.1 * W} ${0.95 * ground} Z`}
            fill="#566EA8"
          />
          <path
            d={`M ${-0.1 * W} ${0.78 * ground} Q ${0.45 * W} ${0.42 * ground} ${1.2 * W} ${-0.05 * H}`}
            stroke="#8BA4E2"
            strokeWidth={38}
            fill="none"
            opacity={0.3}
          />
        </g>
      ) : null}
      <Stars
        seed={seed}
        x0={-0.35 * W}
        y0={-0.35 * H}
        w={1.7 * W}
        h={ground + 0.5 * H}
        t={t}
        n={starCount}
        o={starOpacity}
      />
      {rays ? <Rays x={rays.x} y={rays.y} t={t} len={Math.max(W, H) * 1.15} color={rays.color ?? '#DCE6FF'} o={rays.o ?? 0.14} /> : null}
    </g>
  );
};

/** Near-full / gibbous silver Moon orb with non-face craters, 4px dark outline, and pulsing cool glow. */
export const MoonOrb: React.FC<{
  uid: string;
  x: number;
  y: number;
  r: number;
  t: number;
  phase?: number; // 0.85..1.0
  glow?: number;
  halo?: boolean;
  alpha?: number;
}> = ({ uid, x, y, r, t, phase = 0.92, glow = 0.85, halo = true, alpha = 1 }) => {
  const pulse = 1 + 0.045 * Math.sin(t / 18);
  const shadowShift = lerp(r * 0.65, r * 2.4, clamp((phase - 0.5) * 2));
  return (
    <g transform={`translate(${x} ${y})`} opacity={alpha}>
      <defs>
        <clipPath id={`${uid}clip`}>
          <circle cx={0} cy={0} r={r} />
        </clipPath>
        <radialGradient id={`${uid}wash`}>
          <stop offset="0%" stopColor="#DCE8FF" stopOpacity={0.55 * glow} />
          <stop offset="48%" stopColor="#9AB5EB" stopOpacity={0.2 * glow} />
          <stop offset="100%" stopColor="#5D7CC2" stopOpacity={0} />
        </radialGradient>
      </defs>
      {halo ? <circle cx={0} cy={0} r={r * 3.1 * pulse} fill={`url(#${uid}wash)`} style={{ mixBlendMode: 'screen' }} /> : null}
      <Glow x={0} y={0} r={r * 2.2 * pulse} kind="cool" o={0.62 * glow} />
      {halo ? (
        <circle
          cx={0}
          cy={0}
          r={r * (1.18 + 0.03 * Math.sin(t / 15))}
          fill="none"
          stroke="#CFE0FF"
          strokeWidth={2.5}
          opacity={0.28 * glow}
        />
      ) : null}
      <g clipPath={`url(#${uid}clip)`}>
        <circle cx={0} cy={0} r={r} fill="#E7EEFC" />
        {/* Soft upper-left illuminated crescent & lower-right maria patches (asymmetric, non-face) */}
        <path
          d={`M ${-r * 0.55} ${-r * 0.35} Q ${-r * 0.1} ${-r * 0.62} ${r * 0.28} ${-r * 0.36} Q ${r * 0.12} ${-r * 0.05} ${-r * 0.32} ${-r * 0.08} Z`}
          fill="#C7D4EE"
          opacity={0.7}
        />
        <ellipse cx={r * 0.34} cy={r * 0.22} rx={r * 0.28} ry={r * 0.19} transform={`rotate(-18 ${r * 0.34} ${r * 0.22})`} fill="#BECCE8" opacity={0.75} />
        <ellipse cx={-r * 0.42} cy={r * 0.44} rx={r * 0.18} ry={r * 0.11} transform={`rotate(24 ${-r * 0.42} ${r * 0.44})`} fill="#C2D0EC" opacity={0.65} />
        {/* Scattered small impact craters */}
        <circle cx={r * 0.16} cy={-r * 0.52} r={r * 0.075} fill="#B2C2E2" />
        <circle cx={r * 0.52} cy={-r * 0.18} r={r * 0.055} fill="#AFBFD8" />
        <circle cx={-r * 0.58} cy={r * 0.06} r={r * 0.09} fill="#B4C4E2" />
        <circle cx={r * 0.04} cy={r * 0.56} r={r * 0.08} fill="#AABBD9" />
        <circle cx={-r * 0.14} cy={r * 0.26} r={r * 0.045} fill="#B7C6E4" />
        {/* Phase shadow along left/dark limb when < 0.99 */}
        {phase < 0.99 ? (
          <circle cx={-shadowShift} cy={0} r={r * 1.08} fill="#2A385C" opacity={0.55} />
        ) : null}
        {/* Pale sunlit limb highlight */}
        <circle cx={-r * 0.04} cy={-r * 0.03} r={r * 0.96} fill="none" stroke="#FFFFFF" strokeWidth={5} opacity={0.35} />
      </g>
      <circle cx={0} cy={0} r={r} fill="none" stroke={INK} strokeWidth={4} />
    </g>
  );
};

/**
 * Cyclic meteor streaks fanning out from (rx, ry).
 * Phased so several streaks are already mid-flight at t = 0 (Frame 0 reads immediately!).
 */
export const MeteorStreaks: React.FC<{
  uid: string;
  rx: number;
  ry: number;
  t: number;
  seed: number;
  count: number;
  minDist?: number;
  maxDist?: number;
  angleMin?: number;
  angleMax?: number;
  bright?: number;
  color?: string;
  tailLen?: number;
  speedScale?: number;
}> = ({
  uid,
  rx,
  ry,
  t,
  seed,
  count,
  minDist = 90,
  maxDist = 640,
  angleMin = 10,
  angleMax = 175,
  bright = 0.85,
  color = '#FFD875',
  tailLen = 130,
  speedScale = 1,
}) => (
  <g>
    <defs>
      <linearGradient id={`${uid}m`} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor={color} stopOpacity={0} />
        <stop offset="70%" stopColor={color} stopOpacity={0.75} />
        <stop offset="100%" stopColor="#FFFDF5" stopOpacity={1} />
      </linearGradient>
    </defs>
    {Array.from({ length: count }).map((_, i) => {
      const cycle = 58 + rnd(seed + 1, i) * 44;
      const phase0 = (i / Math.max(1, count)) * cycle + rnd(seed + 2, i) * 19;
      const u = (((t * speedScale + phase0) % cycle) + cycle) % cycle / cycle;
      // Show active flight during 0..0.72 of cycle; at t=0 staggered phase0 ensures ~half are active
      if (u > 0.72) return null;
      const p = easeOut(u / 0.72);
      const env = Math.sin(Math.PI * (u / 0.72));
      const deg = lerp(angleMin, angleMax, rnd(seed + 3, i));
      const rad = (deg * Math.PI) / 180;
      const startD = minDist + rnd(seed + 4, i) * 90;
      const travel = maxDist * (0.65 + 0.55 * rnd(seed + 5, i));
      const headD = startD + travel * p;
      const len = tailLen * (0.6 + 0.65 * rnd(seed + 6, i)) * (0.45 + 0.55 * env);
      const tailD = Math.max(startD * 0.7, headD - len);
      const hx = rx + Math.cos(rad) * headD;
      const hy = ry + Math.sin(rad) * headD;
      const tx = rx + Math.cos(rad) * tailD;
      const ty = ry + Math.sin(rad) * tailD;
      const w = (2.6 + 2.2 * bright) * (0.6 + 0.4 * env);
      const op = clamp(bright * (0.35 + 0.65 * env));
      return (
        <g key={i} opacity={op}>
          <line x1={tx} y1={ty} x2={hx} y2={hy} stroke={INK} strokeWidth={w + 4} strokeLinecap="round" opacity={0.45 * bright} />
          <line x1={tx} y1={ty} x2={hx} y2={hy} stroke={color} strokeWidth={w} strokeLinecap="round" />
          <circle cx={hx} cy={hy} r={w * 1.15} fill="#FFFDF4" stroke={INK} strokeWidth={1.8} />
          {bright > 0.55 ? <Glow x={hx} y={hy} r={22 * bright} kind="warm" o={0.5 * env} /> : null}
        </g>
      );
    })}
  </g>
);

/** Ursa Minor (Little Dipper) constellation with pulsing gold Kochab and Polaris. */
export const LittleDipperGraph: React.FC<{
  cx: number;
  cy: number;
  scale: number;
  t: number;
  highlightKochab?: boolean;
  showBearOutline?: boolean;
  labels?: boolean;
}> = ({ cx, cy, scale, t, highlightKochab = true, showBearOutline = false, labels = false }) => {
  // Normalized Dipper coordinates around (0, 0)
  const pts: { name: string; x: number; y: number; r: number; gold?: boolean }[] = [
    { name: 'POLARIS', x: -165, y: -62, r: 7.5 },
    { name: 'YILDUN', x: -102, y: -42, r: 4.5 },
    { name: 'URODELUS', x: -42, y: -12, r: 4.8 },
    { name: 'AKHFA', x: 18, y: 12, r: 5 },
    { name: 'ANWAR', x: 42, y: 66, r: 4.5 },
    { name: 'PHERKAD', x: 118, y: 58, r: 6.2 },
    { name: 'KOCHAB', x: 112, y: -18, r: 8.5, gold: true },
  ];
  const edges: [number, number][] = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 6],
    [6, 3],
  ];
  const kochab = pts[6];
  const polaris = pts[0];
  const pulse = 1 + 0.14 * Math.sin(t / 10);

  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      {showBearOutline ? (
        <path
          d="M -178 -74 L -90 -58 L 16 -24 L 122 -36 L 148 16 L 132 76 L 34 80 L -16 32 L -118 -26 Z"
          fill="#4A90E2"
          opacity={0.14}
          stroke="#72B6FF"
          strokeWidth={2.5}
          strokeDasharray="8 6"
        />
      ) : null}
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={pts[a].x}
          y1={pts[a].y}
          x2={pts[b].x}
          y2={pts[b].y}
          stroke="#8FB4F5"
          strokeWidth={2.4}
          strokeDasharray="6 6"
          opacity={0.62 + 0.14 * Math.sin(t / 16 + i)}
        />
      ))}
      {highlightKochab ? (
        <g transform={`translate(${kochab.x} ${kochab.y})`}>
          <Glow x={0} y={0} r={44 * pulse} kind="warm" o={0.65} />
          <circle cx={0} cy={0} r={20 * pulse} fill="none" stroke={PALETTE.gold} strokeWidth={2.5} opacity={0.65} />
        </g>
      ) : null}
      <Glow x={polaris.x} y={polaris.y} r={32} kind="cool" o={0.5} />
      {pts.map((pt, i) => {
        const tw = 0.85 + 0.15 * Math.sin(t / 9 + i * 1.3);
        return (
          <g key={pt.name} transform={`translate(${pt.x} ${pt.y}) scale(${tw})`}>
            <circle r={pt.r} fill={pt.gold && highlightKochab ? PALETTE.gold : '#F4F7FF'} stroke={INK} strokeWidth={2.5} />
          </g>
        );
      })}
      {labels ? (
        <g>
          <text x={polaris.x} y={polaris.y - 20} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.sky} letterSpacing={2}>
            POLARIS
          </text>
          <text x={kochab.x + 12} y={kochab.y - 24} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.gold} letterSpacing={2}>
            KOCHAB
          </text>
        </g>
      ) : null}
    </g>
  );
};

/** Multi-plane winter snow hills + GroundPlane with pale moonlight/frost rim. */
export const SnowHills: React.FC<{
  W: number;
  ground: number;
  backFill?: string;
  midFill?: string;
  groundFill?: string;
  rimColor?: string;
}> = ({
  W,
  ground,
  backFill = '#121830',
  midFill = '#1A2444',
  groundFill = '#222E54',
  rimColor = '#C7D6FA',
}) => (
  <g>
    {/* Back horizon ridge */}
    <path
      d={`M -1200 ${ground} L -820 ${ground - 95} Q -320 ${ground - 130} 180 ${ground - 68} Q 680 ${ground - 25} 1120 ${ground - 105} Q 1620 ${ground - 155} 2140 ${ground - 70} L 3200 ${ground - 95} L 3200 ${ground + 80} L -1200 ${ground + 80} Z`}
      fill={backFill}
      stroke={INK}
      strokeWidth={3.5}
    />
    {/* Mid snowy slope */}
    <path
      d={`M -1200 ${ground + 20} Q -400 ${ground - 65} 240 ${ground - 36} Q 780 ${ground - 8} 1380 ${ground - 46} Q 1860 ${ground - 72} 2520 ${ground - 20} L 3200 ${ground + 20} L 3200 ${ground + 90} L -1200 ${ground + 90} Z`}
      fill={midFill}
      stroke={rimColor}
      strokeWidth={3}
      strokeOpacity={0.42}
    />
    <GroundPlane y={ground} fill={groundFill} rim={rimColor} />
  </g>
);

/** Near-layer silhouetted pine trees anchored strictly at outer left/right edges so Pip & text stay clean. */
export const PineEdges: React.FC<{
  W: number;
  H: number;
  ground: number;
  t: number;
  fill?: string;
  rim?: string;
}> = ({ W, H, ground, t, fill = '#070611', rim = '#6882BA' }) => {
  const vert = H > W;
  const swayL = Math.sin(t / 28) * 2.2;
  const swayR = Math.sin(t / 31 + 1.4) * 2.2;
  const leftTrees = vert
    ? [
        { x: -18, y: ground + 30, s: 1.05 },
        { x: 58, y: ground + 42, s: 0.78 },
      ]
    : [
        { x: 20, y: ground + 25, s: 1.25 },
        { x: 118, y: ground + 35, s: 0.9 },
      ];
  const rightTrees = vert
    ? [
        { x: W + 18, y: ground + 30, s: 1.08 },
        { x: W - 56, y: ground + 42, s: 0.75 },
      ]
    : [
        { x: W - 24, y: ground + 25, s: 1.28 },
        { x: W - 124, y: ground + 35, s: 0.88 },
      ];

  const renderPine = (tx: number, ty: number, sc: number, sway: number, key: string) => (
    <g key={key} transform={`translate(${tx} ${ty}) scale(${sc}) rotate(${sway} 0 0)`}>
      <path
        d="M 0 -240 L -42 -150 L -22 -150 L -64 -75 L -34 -75 L -82 5 L 82 5 L 34 -75 L 64 -75 L 22 -150 L 42 -150 Z"
        fill={fill}
        stroke={rim}
        strokeWidth={2.5}
        strokeOpacity={0.35}
      />
    </g>
  );

  return (
    <g>
      {leftTrees.map((tr, i) => renderPine(tr.x, tr.y, tr.s, swayL, `pl${i}`))}
      {rightTrees.map((tr, i) => renderPine(tr.x, tr.y, tr.s, swayR, `pr${i}`))}
    </g>
  );
};

/** Near-layer blurred edge dust / snow specs strictly along the outer margins. */
export const SpaceEdgeDust: React.FC<{ W: number; H: number; t: number; seed: number; color?: string }> = ({
  W,
  H,
  t,
  seed,
  color = '#C7D6FA',
}) => (
  <g>
    {Array.from({ length: 14 }).map((_, i) => {
      const side = i % 2 === 0 ? 0.05 : 0.95;
      const x = side * W + (rnd(seed, i) - 0.5) * 0.1 * W + Math.sin(t / 24 + i) * 14;
      const y = ((((rnd(seed + 1, i) * H + t * (0.4 + rnd(seed + 2, i) * 0.6)) % H) + H) % H);
      const r = 2 + rnd(seed + 3, i) * 4.5;
      return <circle key={i} cx={x} cy={y} r={r} fill={color} opacity={0.22 + 0.18 * Math.sin(t / 12 + i)} />;
    })}
  </g>
);

/** Two-lobed icy Comet 8P/Tuttle nucleus + coma + curved dust tail & straight ion tail. */
export const CometNucleus: React.FC<{
  uid: string;
  x: number;
  y: number;
  scale: number;
  t: number;
  angle?: number;
  tail?: number;
}> = ({ uid, x, y, scale, t, angle = -22, tail = 1 }) => {
  const pulse = 1 + 0.06 * Math.sin(t / 14);
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
      <defs>
        <linearGradient id={`${uid}dust`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFE7A8" stopOpacity={0.85} />
          <stop offset="55%" stopColor="#F2B33D" stopOpacity={0.35} />
          <stop offset="100%" stopColor="#F2B33D" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${uid}ion`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8BF0FF" stopOpacity={0.82} />
          <stop offset="100%" stopColor="#4298FF" stopOpacity={0} />
        </linearGradient>
      </defs>
      {tail > 0 ? (
        <g transform={`scale(${tail} 1)`}>
          {/* Straight cyan ion tail */}
          <path d="M 10 -14 L 380 -56 L 380 -8 L 10 10 Z" fill={`url(#${uid}ion)`} />
          {/* Curved warm dust tail */}
          <path d="M 6 -16 Q 190 -8 390 65 L 360 120 Q 170 42 4 22 Z" fill={`url(#${uid}dust)`} />
          {/* Crumbs shedding from nucleus */}
          {Array.from({ length: 12 }).map((_, i) => {
            const u = (((t * 0.9 + i * 11) % 96) / 96);
            const px = 28 + u * 290;
            const py = u * u * 72 + (rnd(41, i) - 0.5) * 28;
            return <circle key={i} cx={px} cy={py} r={2.2 + rnd(42, i) * 3} fill={i % 3 === 0 ? '#8BF0FF' : '#FFD980'} opacity={1 - u} />;
          })}
        </g>
      ) : null}
      <Glow x={0} y={0} r={95 * pulse} kind="cool" o={0.7} />
      {/* Contact-binary bilobed nucleus */}
      <path
        d="M -42 -12 C -46 -32 -22 -42 -6 -28 C 2 -20 8 -20 16 -26 C 34 -38 54 -22 48 0 C 52 24 30 38 14 26 C 4 20 -4 20 -12 28 C -28 40 -48 20 -42 -12 Z"
        fill="#399BA8"
        stroke={INK}
        strokeWidth={4}
      />
      {/* Sunlit icy ridge */}
      <path d="M -36 -10 C -34 -24 -18 -30 -8 -20 C 6 -14 22 -28 38 -18" fill="none" stroke="#BDF8FF" strokeWidth={4} strokeLinecap="round" opacity={0.78} />
      <circle cx={-20} cy={6} r={7} fill="#256775" />
      <circle cx={24} cy={8} r={6} fill="#256775" />
      <circle cx={2} cy={-4} r={4.5} fill="#256775" />
    </g>
  );
};

/** Brand-styled Earth globe with 4px dark outline, oceans, flat continents, and cyan atmosphere glow. */
export const EarthGlobe: React.FC<{
  uid: string;
  x: number;
  y: number;
  r: number;
  t: number;
  tilt?: number;
  southDim?: boolean;
}> = ({ uid, x, y, r, t, tilt = 23.5, southDim = false }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
    <defs>
      <clipPath id={`${uid}earth`}>
        <circle cx={0} cy={0} r={r} />
      </clipPath>
    </defs>
    <Glow x={0} y={0} r={r * 1.85} kind="cool" o={0.52} />
    {/* Thin glowing atmosphere shell */}
    <circle cx={0} cy={0} r={r + 8} fill="none" stroke="#72D6FF" strokeWidth={6} opacity={0.45 + 0.1 * Math.sin(t / 14)} />
    <g clipPath={`url(#${uid}earth)`}>
      <circle cx={0} cy={0} r={r} fill="#2462A8" />
      {/* Stylized flat continents slowly drifting */}
      <g transform={`translate(${Math.sin(t / 90) * 10} 0)`}>
        <path d={`M ${-r * 0.65} ${-r * 0.55} Q ${-r * 0.2} ${-r * 0.68} ${-r * 0.05} ${-r * 0.25} Q ${-r * 0.3} ${-r * 0.05} ${-r * 0.6} ${-r * 0.15} Z`} fill="#49A86E" stroke={INK} strokeWidth={2.5} />
        <path d={`M ${r * 0.15} ${-r * 0.52} Q ${r * 0.62} ${-r * 0.48} ${r * 0.72} ${-r * 0.06} Q ${r * 0.38} ${r * 0.1} ${r * 0.18} ${-r * 0.12} Z`} fill="#54B87A" stroke={INK} strokeWidth={2.5} />
        <path d={`M ${-r * 0.32} ${r * 0.12} Q ${-r * 0.05} ${r * 0.18} ${-r * 0.12} ${r * 0.62} Q ${-r * 0.38} ${r * 0.52} ${-r * 0.38} ${r * 0.25} Z`} fill="#49A86E" stroke={INK} strokeWidth={2.5} />
        <path d={`M ${r * 0.22} ${r * 0.26} Q ${r * 0.55} ${r * 0.24} ${r * 0.48} ${r * 0.55} Q ${r * 0.2} ${r * 0.58} ${r * 0.22} ${r * 0.26} Z`} fill="#54B87A" stroke={INK} strokeWidth={2.5} />
      </g>
      {/* Polar cap */}
      <ellipse cx={0} cy={-r * 0.88} rx={r * 0.48} ry={r * 0.18} fill="#EAF2FF" />
      {southDim ? <rect x={-r} y={0} width={r * 2} height={r} fill="#090D1C" opacity={0.62} /> : null}
      {/* Night-side limb shadow */}
      <path d={`M ${r * 0.25} ${-r} A ${r} ${r} 0 0 1 ${r * 0.25} ${r} A ${r * 0.65} ${r} 0 0 0 ${r * 0.25} ${-r} Z`} fill="#070B1A" opacity={0.38} />
    </g>
    <circle cx={0} cy={0} r={r} fill="none" stroke={INK} strokeWidth={4} />
  </g>
);

/** Brand-styled banded Jupiter with Great Red Spot and orbiting Galilean moon dots. */
export const JupiterGlobe: React.FC<{ uid: string; x: number; y: number; r: number; t: number }> = ({ uid, x, y, r, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <defs>
      <clipPath id={`${uid}jup`}>
        <circle cx={0} cy={0} r={r} />
      </clipPath>
    </defs>
    <Glow x={0} y={0} r={r * 1.95} kind="warm" o={0.55} />
    <g clipPath={`url(#${uid}jup)`}>
      <circle cx={0} cy={0} r={r} fill="#E4BA86" />
      <rect x={-r} y={-r * 0.62} width={r * 2} height={r * 0.24} fill="#C67D52" />
      <rect x={-r} y={-r * 0.26} width={r * 2} height={r * 0.16} fill="#F2D9B3" />
      <rect x={-r} y={r * 0.04} width={r * 2} height={r * 0.26} fill="#B86644" />
      <rect x={-r} y={r * 0.42} width={r * 2} height={r * 0.22} fill="#8D513B" />
      <ellipse
        cx={r * 0.24 + Math.sin(t / 45) * r * 0.12}
        cy={r * 0.22}
        rx={r * 0.22}
        ry={r * 0.12}
        fill="#D9533F"
        stroke={INK}
        strokeWidth={2.5}
      />
      <path d={`M ${r * 0.35} ${-r} A ${r} ${r} 0 0 1 ${r * 0.35} ${r} A ${r * 0.7} ${r} 0 0 0 ${r * 0.35} ${-r} Z`} fill="#100A14" opacity={0.42} />
    </g>
    <circle cx={0} cy={0} r={r} fill="none" stroke={INK} strokeWidth={4} />
    {/* Orbiting Galilean moons */}
    {[1.32, 1.56].map((f, i) => {
      const a = t * (0.04 - i * 0.015) + i * 2.4;
      const mx = Math.cos(a) * r * f;
      const my = Math.sin(a) * r * f * 0.28;
      return <circle key={i} cx={mx} cy={my} r={5 - i} fill="#FFE9BF" stroke={INK} strokeWidth={2} />;
    })}
  </g>
);

/** Classic observatory dome silhouette with open sky slit and warm flickering status lamp. */
export const ObservatorySilhouette: React.FC<{ x: number; y: number; scale: number; t: number }> = ({ x, y, scale, t }) => {
  const lamp = 0.55 + 0.45 * Math.sin(t * 0.45);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x={-95} y={-90} width={190} height={94} fill="#141830" stroke={INK} strokeWidth={4} />
      <path d="M -95 -90 A 95 92 0 0 1 95 -90 Z" fill="#1B2140" stroke={INK} strokeWidth={4} />
      {/* Open observing slit */}
      <path d="M -18 -90 L -14 -178 Q 0 -184 14 -178 L 18 -90 Z" fill="#090814" stroke={INK} strokeWidth={3} />
      {/* Telescope barrel peeking out */}
      <line x1={0} y1={-125} x2={-38} y2={-196} stroke="#415282" strokeWidth={13} strokeLinecap="round" />
      <line x1={0} y1={-125} x2={-38} y2={-196} stroke={INK} strokeWidth={4} strokeLinecap="round" opacity={0.45} />
      {/* Warm flickering interior status lamp */}
      <circle cx={42} cy={-48} r={7} fill="#FFAA4D" opacity={lamp} />
      <Glow x={42} y={-48} r={34} kind="warm" o={0.5 * lamp} />
    </g>
  );
};

/** Cozy snow-roofed winter house with glowing warm windows and animated Christmas lights. */
export const CozyHouse: React.FC<{
  x: number;
  y: number;
  scale: number;
  t: number;
  seed?: number;
  showTree?: boolean;
}> = ({ x, y, scale, t, seed = 11, showTree = true }) => {
  const lightCols = ['#FFD86B', '#FF6859', '#4CE0B3', '#7BC8FF'];
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Chimney & drifting smoke puffs */}
      <rect x={44} y={-195} width={28} height={60} fill="#25213A" stroke={INK} strokeWidth={4} />
      {[0, 1, 2].map((i) => {
        const u = (((t * 0.015 + i * 0.33 + rnd(seed, i) * 0.2) % 1) + 1) % 1;
        return (
          <circle
            key={i}
            cx={58 + Math.sin(t / 18 + i) * 10 + u * 22}
            cy={-206 - u * 75}
            r={8 + u * 12}
            fill="#8EA2CE"
            opacity={0.38 * (1 - u)}
          />
        );
      })}
      {/* Main house wall */}
      <rect x={-96} y={-124} width={192} height={128} fill="#232038" stroke={INK} strokeWidth={4} />
      {/* Pitched roof + snow cap */}
      <polygon points="-118,-118 0,-206 118,-118" fill="#171529" stroke={INK} strokeWidth={4} />
      <path d="M -118 -118 L 0 -206 L 118 -118 Q 70 -106 0 -116 Q -70 -106 -118 -118 Z" fill="#DDE6FA" stroke={INK} strokeWidth={3.5} />
      {/* Warm glowing windows */}
      <rect x={-68} y={-92} width={48} height={50} rx={6} fill="#FFD06E" stroke={INK} strokeWidth={3.5} />
      <line x1={-44} y1={-92} x2={-44} y2={-42} stroke={INK} strokeWidth={3} />
      <line x1={-68} y1={-67} x2={-20} y2={-67} stroke={INK} strokeWidth={3} />
      <Glow x={-44} y={-67} r={70} kind="warm" o={0.55} />

      <rect x={16} y={-92} width={56} height={58} rx={6} fill="#FFB957" stroke={INK} strokeWidth={3.5} />
      {showTree ? (
        <g transform="translate(44 -42)">
          <polygon points="0,-38 -18,-6 18,-6" fill="#1D5E46" stroke={INK} strokeWidth={2} />
          <circle cx={0} cy={-40} r={4} fill="#FFF2A8" />
        </g>
      ) : null}
      <Glow x={44} y={-64} r={74} kind="warm" o={0.5} />

      {/* String of twinkling holiday lights along eaves */}
      {Array.from({ length: 9 }).map((_, i) => {
        const lx = -96 + i * 24;
        const tw = 0.45 + 0.55 * Math.sin(t / 7 + i * 1.4);
        const col = lightCols[(i + seed) % lightCols.length];
        return (
          <g key={i}>
            <circle cx={lx} cy={-111} r={4.5} fill={col} opacity={tw} stroke={INK} strokeWidth={1.5} />
          </g>
        );
      })}
    </g>
  );
};

/** Brand-styled animated numeric counter card with easeOut climb and pulsing status dot. */
export const CounterCard: React.FC<{
  x: number;
  y: number;
  t: number;
  p: number;
  from: number;
  to: number;
  label: string;
  suffix?: string;
  prefix?: string;
  accent?: string;
  textColor?: string;
  scale?: number;
}> = ({
  x,
  y,
  t,
  p,
  from,
  to,
  label,
  suffix = '',
  prefix = '',
  accent = PALETTE.gold,
  textColor = PALETTE.gold,
  scale = 1,
}) => {
  const val = Math.round(lerp(from, to, easeOut(clamp(p / 0.65))));
  const pulse = 0.55 + 0.45 * Math.sin(t / 9);
  const w = Math.max(250, (`${prefix}${to}${suffix}`.length * 46) + 90);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <Glow x={0} y={0} r={140} kind="warm" o={0.28} />
      <rect x={-w / 2} y={-68} width={w} height={136} rx={22} fill="#12162E" stroke={INK} strokeWidth={4} />
      <rect x={-w / 2 + 4} y={-64} width={w - 8} height={128} rx={18} fill="none" stroke={accent} strokeWidth={3} opacity={0.85} />
      <circle cx={-w / 2 + 26} cy={-38} r={6} fill={accent} opacity={pulse} />
      <text x={8} y={-31} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.cream} letterSpacing={2.5}>
        {label}
      </text>
      <text x={0} y={36} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={62} fill={textColor}>
        {`${prefix}${val}${suffix}`}
      </text>
    </g>
  );
};

/** Standard mid-layer finishing pass: LightVeil + drifting Dust motes. */
export const VeilAndDust: React.FC<{
  id: string;
  lights: [number, number, number][];
  veil?: number;
  t: number;
  W: number;
  H: number;
  seed: number;
  dustCount?: number;
  dustOpacity?: number;
}> = ({ id, lights, veil = 0.4, t, W, H, seed, dustCount = 34, dustOpacity = 0.5 }) => (
  <g>
    <LightVeil id={`${id}veil`} lights={lights} o={veil} />
    <Dust t={t} seed={seed} x0={-0.15 * W} y0={0.08 * H} w={1.3 * W} h={0.84 * H} n={dustCount} o={dustOpacity} />
  </g>
);
