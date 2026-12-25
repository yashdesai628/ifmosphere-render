import React from 'react';
import { clamp, lerp, backOut, rnd } from '../../engine/anim';
import { Glow, LightVeil, Dust } from '../../engine/light';
import { Stars, Rays, NightSky, Skyline } from '../../engine/kit';
import { GroundPlane } from '../../brand';

export const EP = {
  space: '#080614',
  nightTop: '#070918',
  nightMid: '#0F1A36',
  nightHorizon: '#1D335B',
  brightTop: '#112244',
  brightMid: '#234678',
  brightHorizon: '#4374AB',
  iceLight: '#F0F7FF',
  iceMid: '#CBE6FB',
  iceShade: '#76B2DF',
  iceDeep: '#3E79AA',
  crackDark: '#7C3224',
  crackRed: '#B64E38',
  crackGlow: '#F5855B',
  moonLight: '#C9D0DE',
  moonMid: '#949DB2',
  moonDark: '#636D82',
  earthBlue: '#2A6FE8',
  earthDeep: '#1847A3',
  earthGreen: '#3EC280',
  gold: '#FFB84D',
  warmBulb: '#FFE29B',
  cyan: '#70E6FF',
  coral: '#FF5A4A',
  outline: '#121019',
  roofDark: '#131222',
  roofMid: '#1F2038',
  roofLit: '#323A5C',
  shadow: '#060510',
  seaTop: '#1C5189',
  seaDeep: '#0B2347',
  mud: '#4F3C35',
  mudWet: '#362926',
  stageFloor: '#1B192E',
  stageRim: '#8498C8',
} as const;

export const shotNum = (id: string): number => {
  const m = id.match(/\d+/);
  return m ? parseInt(m[0], 10) : 1;
};

export const shotSeed = (id: string, offset = 0): number => shotNum(id) * 17 + 41 + offset;

export const isHeroShot = (id: string): boolean => /^S1(far|mid|near)?$/.test(id);

export const spNum = (sp: Record<string, unknown>, key: string, fallback: number): number => {
  const v = sp[key];
  return typeof v === 'number' && Number.isFinite(v) ? v : fallback;
};

export const spStr = (sp: Record<string, unknown>, key: string, fallback: string): string => {
  const v = sp[key];
  return typeof v === 'string' && v.length > 0 ? v : fallback;
};

export const spBool = (sp: Record<string, unknown>, key: string, fallback = false): boolean => {
  const v = sp[key];
  return typeof v === 'boolean' ? v : fallback;
};

export const heroPop = (t: number, minScale = 0.92): number => lerp(minScale, 1, backOut(clamp(t / 9)));

export const elemPop = (t: number, delay = 0): number => (t < delay ? 0 : backOut(clamp((t - delay) / 8)));

export type SceneLayout = {
  vert: boolean;
  u: number;
  heroX: number;
  heroY: number;
  stageY: number;
  leftX: number;
  rightX: number;
};

/** Responsive geometry keeping Pip (0.28..0.64 W at ground) and text slots clear in 16:9 and 9:16. */
export const sceneLayout = (W: number, H: number): SceneLayout => {
  const vert = H > W;
  return {
    vert,
    u: Math.min(W, H) / 1080,
    heroX: vert ? W * 0.54 : W * 0.76,
    heroY: vert ? H * 0.44 : H * 0.40,
    stageY: vert ? H * 0.45 : H * 0.47,
    leftX: vert ? W * 0.27 : W * 0.19,
    rightX: vert ? W * 0.73 : W * 0.80,
  };
};

/** Europa icy cracked sphere with red-brown lineae, cyan terminator, 4 px dark outline, and soft glow. */
export const EuropaSphere: React.FC<{
  id: string;
  cx: number;
  cy: number;
  r: number;
  t: number;
  glare?: number;
  crackGlow?: number;
  rays?: boolean;
  eclipse?: number;
  melt?: number;
  rot?: number;
}> = ({ id, cx, cy, r, t, glare = 1, crackGlow = 0.5, rays = true, eclipse = 0, melt = 0, rot = 0 }) => {
  const pulse = 0.88 + 0.12 * Math.sin(t / 15);
  const cPulse = 0.55 + 0.45 * Math.sin(t / 12 + 0.8);
  const gScale = glare * (1 - 0.78 * eclipse) * pulse;
  const k = r / 120;
  return (
    <g>
      {gScale > 0.08 ? <Glow x={cx} y={cy} r={r * 2.8} kind="cool" o={0.55 * gScale} /> : null}
      {rays && gScale > 0.15 ? <Rays x={cx} y={cy} t={t} len={r * 7.5} n={14} o={0.14 * gScale} color="#D8F2FF" /> : null}
      {eclipse > 0.1 ? <Glow x={cx} y={cy} r={r * 2.2} kind="red" o={0.48 * eclipse} /> : null}
      <defs>
        <clipPath id={`${id}clip`}>
          <circle cx={cx} cy={cy} r={r} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}clip)`}>
        <circle cx={cx} cy={cy} r={r} fill={EP.iceLight} />
        {/* Glacial terminator shading */}
        <circle cx={cx - r * 0.28} cy={cy - r * 0.18} r={r * 1.04} fill="none" stroke={EP.iceMid} strokeWidth={r * 0.24} opacity={0.5} />
        <path
          d={`M ${cx - r * 0.42} ${cy - r * 1.1} A ${r * 1.08} ${r * 1.08} 0 0 1 ${cx - r * 0.36} ${cy + r * 1.1} L ${cx - r * 1.2} ${cy + r * 1.2} L ${cx - r * 1.2} ${cy - r * 1.2} Z`}
          fill={EP.iceShade}
          opacity={0.58}
        />
        <g transform={`translate(${cx} ${cy}) rotate(${rot + Math.sin(t / 90) * 1.5}) scale(${k})`}>
          {/* Red-brown lineae ridges */}
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M -126 -42 Q -38 -18 52 24 T 130 58" stroke={EP.crackDark} strokeWidth={7} opacity={0.85} />
            <path d="M -110 38 Q -18 -8 82 -52 L 132 -68" stroke={EP.crackRed} strokeWidth={5.5} opacity={0.9} />
            <path d="M -52 -124 Q -10 -34 22 44 T 42 126" stroke={EP.crackDark} strokeWidth={6} opacity={0.82} />
            <path d="M -88 -82 Q 8 -58 96 6" stroke={EP.crackRed} strokeWidth={4} opacity={0.8} />
            <path d="M -105 84 Q -24 52 68 88" stroke={EP.crackRed} strokeWidth={4.5} opacity={0.82} />
            <path d="M 30 -116 Q 62 -28 24 68" stroke={EP.crackDark} strokeWidth={3.8} opacity={0.75} />
            <path d="M -128 -42 Q -38 -18 52 24 T 130 58" stroke={EP.crackGlow} strokeWidth={2.5} opacity={crackGlow * cPulse} />
            <path d="M -110 38 Q -18 -8 82 -52" stroke={EP.crackGlow} strokeWidth={2} opacity={crackGlow * cPulse * 0.85} />
          </g>
          {/* Chaos terrain mottled patch */}
          <ellipse cx={-28} cy={46} rx={26} ry={16} fill={EP.crackRed} opacity={0.28} />
          <ellipse cx={42} cy={-38} rx={20} ry={12} fill={EP.iceDeep} opacity={0.24} />
        </g>
        {/* Specular highlight crescent */}
        <path
          d={`M ${cx + r * 0.16} ${cy - r * 0.82} A ${r * 0.84} ${r * 0.84} 0 0 1 ${cx + r * 0.82} ${cy - r * 0.12}`}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth={Math.max(3, 5 * k)}
          strokeLinecap="round"
          opacity={0.75}
        />
        {/* Eclipse red umbra sweep */}
        {eclipse > 0.01 ? (
          <circle
            cx={lerp(cx - r * 2.1, cx + r * 0.08, eclipse)}
            cy={cy}
            r={r * 1.18}
            fill="#6A141D"
            opacity={0.78 * Math.min(1, eclipse * 1.2)}
          />
        ) : null}
        {/* Melting surface vapour tint */}
        {melt > 0.01 ? (
          <circle cx={cx} cy={cy} r={r} fill={EP.cyan} opacity={0.18 * melt} />
        ) : null}
      </g>
      {/* Vapour halo when melting */}
      {melt > 0.05 ? (
        <circle
          cx={cx}
          cy={cy}
          r={r * (1.08 + 0.05 * Math.sin(t / 10))}
          fill="none"
          stroke={EP.cyan}
          strokeWidth={4}
          opacity={0.35 * melt}
        />
      ) : null}
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={EP.outline} strokeWidth={4} />
    </g>
  );
};

/** Grey cratered Moon sphere (or dashed swap ghost when ghost=true). */
export const MoonSphere: React.FC<{
  id: string;
  cx: number;
  cy: number;
  r: number;
  ghost?: boolean;
  t?: number;
}> = ({ id, cx, cy, r, ghost = false, t = 0 }) => {
  const k = r / 120;
  if (ghost) {
    const fade = 0.34 + 0.08 * Math.sin(t / 16);
    return (
      <g opacity={fade}>
        <circle cx={cx} cy={cy} r={r} fill="#1C233D" stroke="#92A6D8" strokeWidth={3.5} strokeDasharray="14 10" />
        <g transform={`translate(${cx} ${cy}) scale(${k})`} fill="#3E4B72" opacity={0.65}>
          <circle cx={-38} cy={-26} r={24} />
          <circle cx={34} cy={18} r={30} />
          <circle cx={-12} cy={46} r={16} />
        </g>
      </g>
    );
  }
  return (
    <g>
      <Glow x={cx} y={cy} r={r * 1.9} kind="cool" o={0.22} />
      <defs>
        <clipPath id={`${id}mc`}>
          <circle cx={cx} cy={cy} r={r} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}mc)`}>
        <circle cx={cx} cy={cy} r={r} fill={EP.moonLight} />
        <path
          d={`M ${cx - r * 0.45} ${cy - r * 1.1} A ${r * 1.05} ${r * 1.05} 0 0 1 ${cx - r * 0.38} ${cy + r * 1.1} L ${cx - r * 1.2} ${cy + r * 1.2} L ${cx - r * 1.2} ${cy - r * 1.2} Z`}
          fill={EP.moonMid}
          opacity={0.68}
        />
        <g transform={`translate(${cx} ${cy}) scale(${k})`}>
          {/* Maria & craters */}
          <ellipse cx={-36} cy={-22} rx={36} ry={28} fill={EP.moonDark} opacity={0.42} />
          <ellipse cx={26} cy={-38} rx={24} ry={18} fill={EP.moonDark} opacity={0.34} />
          {[
            [-46, -18, 18],
            [28, -32, 14],
            [42, 30, 24],
            [-14, 48, 15],
            [-68, 34, 11],
            [8, 6, 10],
          ].map(([x, y, cr], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r={cr} fill={EP.moonDark} opacity={0.55} />
              <path
                d={`M ${x - cr * 0.72} ${y + cr * 0.38} A ${cr} ${cr} 0 0 0 ${x + cr * 0.72} ${y + cr * 0.38}`}
                fill="none"
                stroke="#E4E9F4"
                strokeWidth={2}
                opacity={0.55}
              />
            </g>
          ))}
        </g>
      </g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={EP.outline} strokeWidth={4} />
    </g>
  );
};

/** Earth globe with rotating landmass band, clouds, and optional axial tilt pole. */
export const EarthSphere: React.FC<{
  id: string;
  cx: number;
  cy: number;
  r: number;
  t: number;
  tiltDeg?: number;
  showAxis?: boolean;
}> = ({ id, cx, cy, r, t, tiltDeg = 23.4, showAxis = false }) => {
  const k = r / 120;
  const shift = ((t * 1.4) % 260) - 130;
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${tiltDeg})`}>
      <Glow x={0} y={0} r={r * 2.1} kind="cool" o={0.38} />
      {showAxis ? (
        <g>
          <line x1={0} y1={-r * 1.45} x2={0} y2={r * 1.45} stroke={EP.gold} strokeWidth={5} strokeLinecap="round" />
          <circle cx={0} cy={-r * 1.45} r={8} fill={EP.gold} stroke={EP.outline} strokeWidth={3} />
          <circle cx={0} cy={r * 1.45} r={8} fill={EP.gold} stroke={EP.outline} strokeWidth={3} />
        </g>
      ) : null}
      <defs>
        <clipPath id={`${id}ec`}>
          <circle cx={0} cy={0} r={r} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}ec)`}>
        <circle cx={0} cy={0} r={r} fill={EP.earthBlue} />
        <g transform={`scale(${k})`}>
          {[-260, 0, 260].map((off, idx) => (
            <g key={idx} transform={`translate(${shift + off} 0)`}>
              <path d="M -78 -56 Q -32 -76 8 -42 Q 22 -8 -16 14 Q -52 10 -78 -56 Z" fill={EP.earthGreen} stroke={EP.outline} strokeWidth={2.5} />
              <path d="M 32 -22 Q 82 -34 94 16 Q 68 62 34 46 Q 16 14 32 -22 Z" fill={EP.earthGreen} stroke={EP.outline} strokeWidth={2.5} />
              <path d="M -54 34 Q -12 22 4 56 Q -24 86 -58 64 Z" fill={EP.earthGreen} stroke={EP.outline} strokeWidth={2.5} />
              <ellipse cx={-20} cy={-64} rx={42} ry={8} fill="#FFFFFF" opacity={0.48} />
              <ellipse cx={48} cy={22} rx={36} ry={7} fill="#FFFFFF" opacity={0.4} />
            </g>
          ))}
          {/* Polar caps */}
          <ellipse cx={0} cy={-114} rx={68} ry={20} fill={EP.iceLight} opacity={0.92} />
          <ellipse cx={0} cy={114} rx={62} ry={18} fill={EP.iceLight} opacity={0.92} />
          {/* Night crescent */}
          <path d="M -52 -130 A 130 130 0 0 1 -46 130 L -140 140 L -140 -140 Z" fill={EP.earthDeep} opacity={0.58} />
        </g>
      </g>
      <circle cx={0} cy={0} r={r} fill="none" stroke={EP.cyan} strokeWidth={3} opacity={0.5} />
      <circle cx={0} cy={0} r={r} fill="none" stroke={EP.outline} strokeWidth={4} />
    </g>
  );
};

/** Full-frame deep space far layer with twinkle stars & generous pan margins. */
export const SpaceFar: React.FC<{ id: string; t: number; seed?: number; W: number; H: number; stars?: number }> = ({
  id, t, seed = 41, W, H, stars = 130,
}) => (
  <g data-layer-id={id}>
    <rect x={-1400} y={-1600} width={W + 2800} height={H + 3200} fill={EP.space} />
    <Stars seed={seed} x0={-1100} y0={-1300} w={W + 2200} h={H + 2600} t={t} n={stars} o={0.88} />
  </g>
);

/** Full-frame night/bright-night far sky with horizon glow and stars. */
export const NightFar: React.FC<{
  id: string;
  t: number;
  W: number;
  H: number;
  ground: number;
  seed?: number;
  bright?: number;
  starOpacity?: number;
}> = ({ id, t, W, H, ground, seed = 71, bright = 0.65, starOpacity = 0.72 }) => (
  <g>
    <NightSky id={`${id}ns`} x0={-1400} y0={-1600} w={W + 2800} h={H + 3200} horizonY={ground} />
    {bright > 0 ? (
      <rect
        x={-1400}
        y={-1600}
        width={W + 2800}
        height={H + 3200}
        fill="#2C5694"
        opacity={0.42 * bright}
      />
    ) : null}
    <Stars seed={seed} x0={-1100} y0={-1300} w={W + 2200} h={ground + 1300} t={t} n={110} o={starOpacity} />
    <Skyline y={ground} seed={seed + 9} color="#121A34" h={115} />
  </g>
);

/** Street buildings + rooftop row in mid layer + crisp shadows cast away from Europa. */
export const RooftopRow: React.FC<{
  W: number;
  ground: number;
  seed?: number;
  lit?: number;
  europaRim?: boolean;
  shadowDir?: number;
}> = ({ W, ground, seed = 19, lit = 0.6, europaRim = true, shadowDir = -1 }) => {
  const buildings = [-320, -110, 90, 290, 520, 760, 1020, 1270, 1520, 1760, 1990];
  return (
    <g>
      {buildings.map((bx, i) => {
        const bw = 150 + rnd(seed, i) * 90;
        const bh = 155 + rnd(seed + 1, i) * 165;
        const x = (bx / 1920) * W;
        const topY = ground - bh;
        const gable = i % 3 === 0;
        return (
          <g key={i}>
            {/* Sharp midnight shadow cast away from Europa */}
            <polygon
              points={`${x},${ground} ${x + bw},${ground} ${x + bw + shadowDir * 120},${ground + 65} ${x + shadowDir * 120},${ground + 65}`}
              fill={EP.shadow}
              opacity={0.55}
            />
            {gable ? (
              <polygon
                points={`${x - 8},${topY} ${x + bw / 2},${topY - 58} ${x + bw + 8},${topY}`}
                fill={EP.roofMid}
                stroke={EP.outline}
                strokeWidth={4}
              />
            ) : null}
            <rect x={x} y={topY} width={bw} height={bh} fill={EP.roofDark} stroke={EP.outline} strokeWidth={4} />
            {europaRim ? (
              <line x1={x + 4} y1={topY + 2} x2={x + bw - 4} y2={topY + 2} stroke={EP.cyan} strokeWidth={3.5} opacity={0.58} />
            ) : null}
            {/* Windows */}
            {[0, 1].map((row) =>
              [0, 1].map((col) => {
                const winLit = rnd(seed + 5, i * 4 + row * 2 + col) > 0.45;
                return (
                  <rect
                    key={`${row}${col}`}
                    x={x + 24 + col * (bw * 0.44)}
                    y={topY + 32 + row * 48}
                    width={24}
                    height={30}
                    rx={3}
                    fill={winLit ? EP.warmBulb : '#0D1020'}
                    opacity={winLit ? 0.5 + 0.35 * lit : 0.9}
                    stroke={EP.outline}
                    strokeWidth={2.5}
                  />
                );
              }),
            )}
          </g>
        );
      })}
      <GroundPlane y={ground} fill="#1B223C" rim={europaRim ? '#A8DBFF' : '#7385B0'} />
    </g>
  );
};

/** Edge-only foreground rooftop silhouettes in `near` layer — strictly outside Pip and text slots. */
export const RooftopEdgeNear: React.FC<{ W: number; H: number; ground: number }> = ({ W, H, ground }) => {
  const edgeW = Math.max(120, W * 0.095);
  return (
    <g opacity={0.94}>
      <polygon
        points={`-600,${H + 400} -600,${ground - 130} ${edgeW * 0.6},${ground - 170} ${edgeW},${ground - 55} ${edgeW * 1.1},${H + 400}`}
        fill="#070611"
        stroke={EP.outline}
        strokeWidth={4}
      />
      <polygon
        points={`${W + 600},${H + 400} ${W + 600},${ground - 150} ${W - edgeW * 0.55},${ground - 190} ${W - edgeW},${ground - 40} ${W - edgeW * 1.1},${H + 400}`}
        fill="#070611"
        stroke={EP.outline}
        strokeWidth={4}
      />
    </g>
  );
};

/** Dark stage far backdrop with subtle radial spotlight glow. */
export const StageFar: React.FC<{ id: string; t: number; W: number; H: number; seed?: number; accent?: string }> = ({
  id, t, W, H, seed = 29, accent = EP.cyan,
}) => (
  <g>
    <defs>
      <radialGradient id={`${id}sg`} cx="50%" cy="42%" r="62%">
        <stop offset="0%" stopColor="#1D2242" />
        <stop offset="60%" stopColor="#0E1024" />
        <stop offset="100%" stopColor={EP.space} />
      </radialGradient>
    </defs>
    <rect x={-1400} y={-1600} width={W + 2800} height={H + 3200} fill={`url(#${id}sg)`} />
    <Stars seed={seed} x0={-1000} y0={-1200} w={W + 2000} h={H * 0.72 + 1200} t={t} n={55} o={0.35} />
    <Rays x={W * 0.5} y={H * 0.22} t={t} len={1700} n={10} o={0.07} color={accent} />
  </g>
);

/** Stage ground plane in mid layer plus safe edge-curb shadow markers in near layer. */
export const StageMidGround: React.FC<{ ground: number; W: number; accent?: string }> = ({ ground, W, accent = EP.stageRim }) => (
  <g>
    <GroundPlane y={ground} fill={EP.stageFloor} rim={accent} />
    <ellipse cx={W * 0.5} cy={ground + 24} rx={W * 0.36} ry={18} fill="#4C649E" opacity={0.14} />
  </g>
);

export const StageEdgeNear: React.FC<{ W: number; H: number; ground: number }> = ({ W, H, ground }) => (
  <g opacity={0.85}>
    <polygon
      points={`-400,${H + 400} -400,${ground + 135} ${W * 0.11},${ground + 150} ${W * 0.13},${H + 400}`}
      fill="#06050E"
      stroke={EP.outline}
      strokeWidth={3.5}
    />
    <polygon
      points={`${W + 400},${H + 400} ${W + 400},${ground + 135} ${W * 0.89},${ground + 150} ${W * 0.87},${H + 400}`}
      fill="#06050E"
      stroke={EP.outline}
      strokeWidth={3.5}
    />
  </g>
);

/** Outer-edge foreground silhouettes for space sets (subtle orbital ring ticks & corner dust specks). */
export const SpaceEdgeNear: React.FC<{ W: number; H: number; t: number; seed?: number; color?: string }> = ({
  W, H, t, seed = 83, color = '#B8DCFF',
}) => (
  <g>
    {Array.from({ length: 14 }).map((_, i) => {
      const left = i % 2 === 0;
      const x = left ? rnd(seed, i) * W * 0.11 : W * 0.89 + rnd(seed, i) * W * 0.11;
      const y = ((rnd(seed + 1, i) * H + t * (0.4 + rnd(seed + 2, i) * 0.5)) % H);
      const r = 2 + rnd(seed + 3, i) * 3.5;
      return <circle key={i} cx={x} cy={y} r={r} fill={color} opacity={0.28 + 0.25 * Math.sin(t / 12 + i)} />;
    })}
  </g>
);

/** Outer-edge ice chunks in `near` layer for glacial/Europa close-up sets. */
export const IceEdgeNear: React.FC<{ W: number; H: number; ground: number }> = ({ W, H, ground }) => (
  <g>
    <polygon
      points={`-300,${H + 300} -300,${ground - 60} ${W * 0.08},${ground - 95} ${W * 0.11},${ground + 25} ${W * 0.12},${H + 300}`}
      fill="#10213E"
      stroke={EP.outline}
      strokeWidth={4}
    />
    <polygon
      points={`${W + 300},${H + 300} ${W + 300},${ground - 80} ${W * 0.91},${ground - 110} ${W * 0.89},${ground + 20} ${W * 0.88},${H + 300}`}
      fill="#10213E"
      stroke={EP.outline}
      strokeWidth={4}
    />
  </g>
);

/** Shared coast far layer with sky gradient, distant cliffs, and lighthouse beam. */
export const CoastFar: React.FC<{ id: string; t: number; W: number; H: number; ground: number; dawn?: boolean }> = ({
  id, t, W, H, ground, dawn = false,
}) => (
  <g>
    <defs>
      <linearGradient id={`${id}cf`} x1="0" y1={-400} x2="0" y2={ground} gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor={dawn ? '#121936' : EP.nightTop} />
        <stop offset="55%" stopColor={dawn ? '#2B3F6E' : EP.brightMid} />
        <stop offset="100%" stopColor={dawn ? '#6C84AE' : EP.brightHorizon} />
      </linearGradient>
    </defs>
    <rect x={-1400} y={-1600} width={W + 2800} height={H + 3200} fill={`url(#${id}cf)`} />
    <Stars seed={63} x0={-1000} y0={-1200} w={W + 2000} h={ground * 0.7 + 1200} t={t} n={50} o={dawn ? 0.35 : 0.65} />
    {/* Far headland */}
    <path
      d={`M -1200 ${ground - 20} L -1200 ${ground - 110} Q ${W * 0.22} ${ground - 150} ${W * 0.45} ${ground - 55} Q ${W * 0.72} ${ground - 115} ${W + 1200} ${ground - 65} L ${W + 1200} ${ground - 20} Z`}
      fill="#172745"
    />
  </g>
);

/** Wooden dock posts at left/right outer edges in `near` layer for coastal sets. */
export const CoastPostsNear: React.FC<{ W: number; H: number; ground: number }> = ({ W, H, ground }) => (
  <g>
    <rect x={-10} y={ground - 170} width={W * 0.065} height={H - ground + 500} rx={6} fill="#14111E" stroke={EP.outline} strokeWidth={4} />
    <rect x={W - W * 0.055} y={ground - 190} width={W * 0.065} height={H - ground + 500} rx={6} fill="#14111E" stroke={EP.outline} strokeWidth={4} />
  </g>
);

/** Standard contrast LightVeil + floating Dust wrapper for mid layer. */
export const ScenePolish: React.FC<{
  id: string;
  t: number;
  W: number;
  H: number;
  lights: [number, number, number][];
  veil?: number;
  dust?: number;
  seed?: number;
}> = ({ id, t, W, H, lights, veil = 0.28, dust = 32, seed = 109 }) => (
  <g>
    <LightVeil id={`${id}lv`} lights={lights} o={veil} />
    <Dust t={t} seed={seed} x0={60} y0={120} w={W - 120} h={H - 180} n={dust} o={0.48} />
  </g>
);
