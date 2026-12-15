import React from 'react';
import { clamp, lerp, easeOut, rnd } from '../../engine/anim';
import { Glow, LightVeil, Dust, Cone } from '../../engine/light';
import { Rays, Foreground } from '../../engine/kit';
import { GroundPlane, BrandLabel, BrandChip, PALETTE } from '../../brand';

export const H39 = {
  bg: '#140614',
  bgDeep: '#0B030C',
  plumFar: '#1D0920',
  plumMid: '#2D1032',
  plumLight: '#471B4D',
  plumBorder: '#6D2E74',
  ink: '#0A030C',
  ground: '#1C081F',
  groundAlt: '#230B27',
  groundRim: '#F2C2D4',
  heart: '#E63B5A',
  heartDeep: '#9D1D38',
  heartHi: '#FF7590',
  heartRim: '#FFD8E2',
  cream: PALETTE.cream,
  gold: PALETTE.gold,
  orange: PALETTE.orange,
  red: PALETTE.red,
  cyan: PALETTE.cyan,
  sky: PALETTE.sky,
  green: PALETTE.green,
} as const;

/** Strip layer suffix so far/mid/near of the same shot share one deterministic seed. */
export const shotKey = (id: string) => id.replace(/(far|mid|near)$/, '');

export const shotSeed = (id: string) => {
  const k = shotKey(id);
  let h = 17;
  for (let i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) % 9973;
  return h;
};

export const shotVariant = (sp: Record<string, unknown>, id: string, count: number): number => {
  if (typeof sp.variant === 'number') return Math.abs(Math.floor(sp.variant)) % count;
  const key = sp.mode ?? sp.focus ?? sp.mood;
  if (typeof key === 'string') {
    let h = 0;
    for (let i = 0; i < key.length; i++) h = (h * 33 + key.charCodeAt(i)) % 997;
    return h % count;
  }
  const m = /\d+/.exec(shotKey(id));
  return (m ? Number(m[0]) : shotSeed(id)) % count;
};

/** Organic two-peak lub-dub heartbeat curve in 0..1. */
export const beatPulse = (t: number, period = 36, phase = 0): number => {
  const u = (((t + phase) % period) + period) % period / period;
  const lub = Math.exp(-Math.pow((u - 0.14) / 0.048, 2));
  const dub = 0.68 * Math.exp(-Math.pow((u - 0.28) / 0.056, 2));
  return clamp(lub + dub);
};

export const frameMetrics = (W: number, H: number) => {
  const vert = H > W;
  const u = Math.min(W, H) / 1080;
  const cx = vert ? W * 0.5 : W * 0.58;
  const cy = vert ? H * 0.475 : H * 0.44;
  return { vert, u, cx, cy };
};

export const HEART_PATH =
  'M 0 100 C -14 91 -104 37 -104 -28 C -104 -72 -68 -96 -36 -96 C -15 -96 -2 -82 0 -68 C 2 -82 15 -96 36 -96 C 68 -96 104 -72 104 -28 C 104 37 14 91 0 100 Z';

/** Flat-vector heart prop/scenery (no face, dark 4px outline, pale rim, optional twist bands). */
export const HeartVector: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  rot?: number;
  sx?: number;
  sy?: number;
  fill?: string;
  shade?: string;
  rim?: string;
  strokeWidth?: number;
  twistPhase?: number;
  glow?: boolean;
  opacity?: number;
}> = ({
  x = 0,
  y = 0,
  scale = 1,
  rot = 0,
  sx = 1,
  sy = 1,
  fill = H39.heart,
  shade = H39.heartDeep,
  rim = H39.heartRim,
  strokeWidth = 4,
  twistPhase,
  glow = false,
  opacity = 1,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale * sx} ${scale * sy})`} opacity={opacity}>
    {glow ? <Glow x={0} y={-4} r={145} kind="red" o={0.5} /> : null}
    <path d={HEART_PATH} fill={fill} stroke={H39.ink} strokeWidth={strokeWidth} strokeLinejoin="round" />
    {/* Volumetric lower-right crescent shadow */}
    <path
      d="M 36 -92 C 66 -92 100 -69 100 -28 C 100 34 15 86 0 96 C 34 52 54 10 52 -32 C 50 -62 32 -84 18 -90 Z"
      fill={shade}
      opacity={0.48}
    />
    {/* Optional helical twist ribbons */}
    {twistPhase !== undefined ? (
      <g opacity={0.45}>
        {[-1, 0, 1].map((i) => {
          const dy = i * 32 + Math.sin(twistPhase + i) * 6;
          return (
            <path
              key={i}
              d={`M -72 ${dy - 24} Q 0 ${dy + 22} 72 ${dy - 14}`}
              fill="none"
              stroke={H39.heartRim}
              strokeWidth={3.5}
              strokeLinecap="round"
            />
          );
        })}
      </g>
    ) : null}
    {/* Pale upper-left rim arc */}
    <path
      d="M -78 -34 C -78 -64 -54 -78 -32 -76"
      fill="none"
      stroke={rim}
      strokeWidth={5.5}
      strokeLinecap="round"
      opacity={0.88}
    />
    <circle cx={-75} cy={-16} r={3.5} fill={rim} opacity={0.8} />
  </g>
);

/** Concentric expanding heartbeat rings (pure function of t). */
export const PulseRings: React.FC<{
  x: number;
  y: number;
  t: number;
  rMin?: number;
  rMax?: number;
  n?: number;
  period?: number;
  color?: string;
  o?: number;
  strokeWidth?: number;
}> = ({ x, y, t, rMin = 80, rMax = 520, n = 4, period = 72, color = H39.heartHi, o = 0.28, strokeWidth = 3 }) => (
  <g transform={`translate(${x} ${y})`}>
    {Array.from({ length: n }).map((_, i) => {
      const u = (((t / period + i / n) % 1) + 1) % 1;
      const e = easeOut(u);
      const r = lerp(rMin, rMax, e);
      const op = o * (1 - u) * Math.min(1, u * 6);
      return (
        <circle
          key={i}
          cx={0}
          cy={0}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          opacity={op}
        />
      );
    })}
  </g>
);

/** Animated ECG waveform with scrolling QRS spikes and a glowing pulse bead. */
export const EcgTrace: React.FC<{
  x0: number;
  x1: number;
  y: number;
  t: number;
  amp?: number;
  beatW?: number;
  color?: string;
  beadColor?: string;
  speed?: number;
  o?: number;
  irreg?: number;
}> = ({
  x0,
  x1,
  y,
  t,
  amp = 54,
  beatW = 240,
  color = H39.gold,
  beadColor = H39.cream,
  speed = 2.8,
  o = 0.85,
  irreg = 0,
}) => {
  const sample = (x: number, idx: number) => {
    const phase = (((x - t * speed) % beatW) + beatW) % beatW / beatW;
    const j = irreg > 0 ? Math.sin(idx * 1.7 + t * 0.1) * irreg * 12 : 0;
    let dy = 0;
    if (phase > 0.14 && phase < 0.24) {
      dy = -0.18 * amp * Math.sin(((phase - 0.14) / 0.1) * Math.PI);
    } else if (phase >= 0.32 && phase < 0.38) {
      dy = 0.2 * amp * Math.sin(((phase - 0.32) / 0.06) * Math.PI);
    } else if (phase >= 0.38 && phase < 0.45) {
      dy = -amp * Math.sin(((phase - 0.38) / 0.07) * Math.PI);
    } else if (phase >= 0.45 && phase < 0.51) {
      dy = 0.34 * amp * Math.sin(((phase - 0.45) / 0.06) * Math.PI);
    } else if (phase >= 0.6 && phase < 0.74) {
      dy = -0.25 * amp * Math.sin(((phase - 0.6) / 0.14) * Math.PI);
    }
    return y + dy + j;
  };
  const steps = 64;
  let d = '';
  for (let i = 0; i <= steps; i++) {
    const px = lerp(x0, x1, i / steps);
    const py = sample(px, i);
    d += `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)} `;
  }
  const beadU = (((t * 0.012) % 1) + 1) % 1;
  const bx = lerp(x0, x1, beadU);
  const by = sample(bx, Math.round(beadU * steps));
  return (
    <g opacity={o}>
      <path d={d} fill="none" stroke={color} strokeWidth={11} opacity={0.18} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={H39.ink} strokeWidth={6} opacity={0.65} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={color} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
      <Glow x={bx} y={by} r={34} kind="warm" o={0.75} />
      <circle cx={bx} cy={by} r={6} fill={beadColor} stroke={H39.ink} strokeWidth={2.5} />
    </g>
  );
};

/** Safe haze band with unique gradient id (unlike kit Haze which keys only by y). */
export const HazeBand: React.FC<{ id: string; W: number; y: number; h?: number; color?: string; o?: number }> = ({
  id,
  W,
  y,
  h = 240,
  color = '#6D234A',
  o = 0.34,
}) => (
  <g>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={color} stopOpacity={0} />
        <stop offset="50%" stopColor={color} stopOpacity={o} />
        <stop offset="100%" stopColor={color} stopOpacity={0} />
      </linearGradient>
    </defs>
    <rect x={-1400} y={y - h / 2} width={W + 2800} height={h} fill={`url(#${id})`} />
  </g>
);

/** Deep plum-black far backdrop with unique gradient, distant stars, pulse rings and slow rays. */
export const PlumFarBackdrop: React.FC<{
  id: string;
  t: number;
  W: number;
  H: number;
  topColor?: string;
  botColor?: string;
  rayColor?: string;
  rayO?: number;
  rings?: boolean;
}> = ({
  id,
  t,
  W,
  H,
  topColor = '#0D0410',
  botColor = '#210924',
  rayColor = '#FF9AB5',
  rayO = 0.09,
  rings = true,
}) => {
  const { cx, cy } = frameMetrics(W, H);
  const seed = shotSeed(id);
  return (
    <g>
      <defs>
        <linearGradient id={`h39_${id}_bg`} x1="0" y1={-400} x2="0" y2={H + 200} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={topColor} />
          <stop offset="65%" stopColor={H39.bg} />
          <stop offset="100%" stopColor={botColor} />
        </linearGradient>
      </defs>
      <rect x={-1400} y={-1500} width={W + 2800} height={H + 3000} fill={`url(#h39_${id}_bg)`} />
      {/* Twinkling background motes */}
      {Array.from({ length: 48 }).map((_, i) => {
        const sx = -400 + rnd(seed, i) * (W + 800);
        const sy = -300 + rnd(seed + 3, i) * (H + 400);
        const tw = 0.45 + 0.55 * Math.sin(t / (8 + rnd(seed + 5, i) * 8) + i);
        return (
          <circle
            key={i}
            cx={sx}
            cy={sy}
            r={1 + rnd(seed + 7, i) * 1.8}
            fill={i % 4 === 0 ? H39.gold : H39.cream}
            opacity={0.45 * tw}
          />
        );
      })}
      <Rays x={cx} y={cy - H * 0.06} t={t} len={Math.max(W, H) * 1.2} n={12} o={rayO} color={rayColor} />
      {rings ? <PulseRings x={cx} y={cy} t={t} rMin={110} rMax={Math.max(W, H) * 0.65} n={4} period={90} color={H39.heartHi} o={0.18} /> : null}
    </g>
  );
};

/** Mid-layer grounded floor plane with pale rim, shadow band, and perspective grid ticks. */
export const StageGround: React.FC<{
  W: number;
  ground: number;
  fill?: string;
  rim?: string;
  gridColor?: string;
}> = ({ W, ground, fill = H39.ground, rim = H39.groundRim, gridColor = '#4E1D56' }) => (
  <g>
    <GroundPlane y={ground} fill={fill} rim={rim} />
    <rect x={-1400} y={ground + 4} width={W + 2800} height={38} fill={H39.bgDeep} opacity={0.38} />
    {Array.from({ length: 13 }).map((_, i) => {
      const gx = (i - 2) * (W / 8);
      return (
        <line
          key={i}
          x1={gx}
          y1={ground + 4}
          x2={W * 0.5 + (gx - W * 0.5) * 1.65}
          y2={ground + 520}
          stroke={gridColor}
          strokeWidth={2}
          opacity={0.28}
        />
      );
    })}
  </g>
);

/** Final contrast pass for mid layer: LightVeil + drifting Dust (keeps Pip drawn later bright). */
export const MidAtmosphere: React.FC<{
  id: string;
  t: number;
  W: number;
  H: number;
  lights: [number, number, number][];
  veil?: number;
  dust?: number;
}> = ({ id, t, W, H, lights, veil = 0.44, dust = 34 }) => (
  <g>
    <LightVeil id={`h39_${id}_veil`} lights={lights} o={veil} />
    <Dust t={t} seed={shotSeed(id) + 41} x0={-100} y0={80} w={W + 200} h={H - 160} n={dust} o={0.55} />
  </g>
);

/** Near-layer blurred foreground silhouettes strictly at outer corners/edges, never over Pip or text. */
export const NearFraming: React.FC<{
  id: string;
  t: number;
  W: number;
  H: number;
  ground: number;
  kind?: 'arch' | 'console' | 'organic' | 'stars';
  accent?: string;
}> = ({ id, t, W, H, ground, kind = 'arch', accent = H39.plumBorder }) => {
  const vert = H > W;
  const sway = Math.sin(t / 28) * 6;
  const leftW = vert ? 92 : 150;
  const rightX = W - (vert ? 92 : 150);
  return (
    <g>
      <Foreground blur={6}>
        {kind === 'console' ? (
          <>
            <polygon points={`-180,${H + 120} -180,${ground + 48} ${leftW},${ground + 68} ${leftW + 40},${H + 120}`} fill={H39.bgDeep} />
            <polygon points={`${rightX - 30},${H + 120} ${rightX},${ground + 68} ${W + 180},${ground + 48} ${W + 180},${H + 120}`} fill={H39.bgDeep} />
          </>
        ) : kind === 'organic' ? (
          <>
            <path d={`M -160 ${H + 80} Q ${leftW * 1.1} ${ground + 40 + sway} ${leftW + 20} ${H + 80} Z`} fill={H39.bgDeep} />
            <path d={`M ${rightX - 20} ${H + 80} Q ${rightX} ${ground + 36 - sway} ${W + 160} ${H + 80} Z`} fill={H39.bgDeep} />
          </>
        ) : (
          <>
            <path d={`M -180 ${H + 100} L -180 ${vert ? ground + 20 : 280} Q ${leftW * 0.45} ${ground + 50 + sway} ${leftW + 30} ${H + 100} Z`} fill={H39.bgDeep} />
            <path d={`M ${W + 180} ${H + 100} L ${W + 180} ${vert ? ground + 20 : 280} Q ${W - leftW * 0.45} ${ground + 50 - sway} ${rightX - 30} ${H + 100} Z`} fill={H39.bgDeep} />
          </>
        )}
      </Foreground>
      {/* Subtle pale rim edge on outer bottom silhouette */}
      <path
        d={`M -120 ${ground + 62 + sway * 0.4} Q ${leftW * 0.6} ${ground + 72} ${leftW + 18} ${H + 40}`}
        fill="none"
        stroke={accent}
        strokeWidth={2.5}
        opacity={0.35}
      />
      <Dust t={t} seed={shotSeed(id) + 97} x0={0} y0={ground - 60} w={W} h={H - ground + 100} n={14} o={0.38} />
    </g>
  );
};

export { Glow, Cone, Rays, BrandLabel, BrandChip };
