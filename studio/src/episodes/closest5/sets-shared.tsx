import React from 'react';
import { GroundPlane, PALETTE } from '../../brand';
import { rnd } from '../../engine/anim';
import { Stars } from '../../engine/kit';
import type { Layer } from './render';

export const INK = '#121019';
export const INK_WARM = '#161224';

export type SceneLayout = {
  vert: boolean;
  cx: number;
  leftX: number;
  rightX: number;
  heroY: number;
  upperY: number;
  s: number;
  skyTop: number;
  skyLeft: number;
  skyW: number;
  skyH: number;
};

/** Responsive coordinates keeping 16:9 and 9:16 clear of Pip (x 0.28..0.64) and safe text slots. */
export const layoutFor = (W: number, H: number): SceneLayout => {
  const vert = H > W;
  return {
    vert,
    cx: vert ? 0.48 * W : 0.5 * W,
    leftX: vert ? 0.26 * W : 0.17 * W,
    rightX: vert ? 0.72 * W : 0.81 * W,
    heroY: vert ? 0.44 * H : 0.45 * H,
    upperY: vert ? 0.39 * H : 0.34 * H,
    s: vert ? 0.88 : 1.0,
    skyTop: -1500,
    skyLeft: -1400,
    skyW: W + 2800,
    skyH: H + 3000,
  };
};

/** Deterministic shot metadata & variant extraction from seg id + sp overrides. */
export const shotMeta = (id: string, sp: Record<string, unknown>) => {
  const m = /^S(\d+)/.exec(id);
  const num = m ? parseInt(m[1], 10) : 1;
  const variant = typeof sp.variant === 'string' ? sp.variant : '';
  const light = typeof sp.light === 'string' ? sp.light : '';
  return { num, variant, light, seed: num * 41 + 17 };
};

/** Full-bleed dark space sky with stars reaching far outside zoomed 16:9 and 9:16 bounds. */
export const DeepSpaceFar: React.FC<{
  t: number;
  W: number;
  H: number;
  seed: number;
  id: string;
  topCol?: string;
  botCol?: string;
}> = ({ t, W, H, seed, id, topCol = '#06040F', botCol = '#0F1630' }) => {
  const L = layoutFor(W, H);
  return (
    <g>
      <defs>
        <linearGradient id={`${id}spg`} x1="0" y1={-400} x2="0" y2={H + 400} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={topCol} />
          <stop offset="100%" stopColor={botCol} />
        </linearGradient>
      </defs>
      <rect x={L.skyLeft} y={L.skyTop} width={L.skyW} height={L.skyH} fill={`url(#${id}spg)`} />
      <Stars seed={seed} x0={-900} y0={-1200} w={W + 1800} h={H + 1800} t={t} n={120} o={0.88} />
    </g>
  );
};

/** Full-bleed gradient sky covering generous zoom/pan margins in both aspects. */
export const GradientSky: React.FC<{
  id: string;
  W: number;
  H: number;
  stops: [string, string][];
  horizonY?: number;
}> = ({ id, W, H, stops, horizonY }) => {
  const L = layoutFor(W, H);
  const hy = horizonY ?? H * 0.8;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}gsky`} x1="0" y1={-300} x2="0" y2={hy + 80} gradientUnits="userSpaceOnUse">
          {stops.map(([off, col], i) => (
            <stop key={i} offset={off} stopColor={col} />
          ))}
        </linearGradient>
      </defs>
      <rect x={L.skyLeft} y={L.skyTop} width={L.skyW} height={L.skyH} fill={`url(#${id}gsky)`} />
    </g>
  );
};

/** Drifting icy snowflakes & frost crystals across the winter scene. */
export const SnowField: React.FC<{
  t: number;
  seed: number;
  W: number;
  H: number;
  n?: number;
  wind?: number;
  o?: number;
}> = ({ t, seed, W, H, n = 44, wind = 0.8, o = 0.78 }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const sp = 0.55 + rnd(seed + 1, i) * 0.9;
      const x = (((rnd(seed, i) * (W + 400) + t * wind * 2.1 * sp + Math.sin(t / 18 + i) * 28) % (W + 400)) + (W + 400)) % (W + 400) - 200;
      const y = (((rnd(seed + 2, i) * (H + 200) + t * 1.9 * sp) % (H + 200)) + (H + 200)) % (H + 200) - 100;
      const tw = 0.55 + 0.45 * Math.sin(t / 7 + i * 2.3);
      const r = 1.8 + rnd(seed + 3, i) * 3.2;
      return i % 5 === 0 ? (
        <g key={i} transform={`translate(${x} ${y}) rotate(${t * 0.9 + i * 30})`} opacity={o * tw} stroke="#EAF4FF" strokeWidth={1.8}>
          <line x1={-r * 1.7} y1={0} x2={r * 1.7} y2={0} />
          <line x1={0} y1={-r * 1.7} x2={0} y2={r * 1.7} />
        </g>
      ) : (
        <circle key={i} cx={x} cy={y} r={r} fill={i % 3 === 0 ? '#B8E8FF' : '#F6EFE3'} opacity={o * tw} />
      );
    })}
  </g>
);

/** Foreground edge-only curved orbit arc or snow/rock frame pieces for near layer (never over Pip or text). */
export const NearOrbitEdge: React.FC<{ W: number; H: number; ground: number; t: number; color?: string }> = ({
  W,
  H,
  ground,
  t,
  color = '#24345C',
}) => {
  const drift = Math.sin(t / 24) * 10;
  return (
    <g>
      <path
        d={`M ${-220 + drift} ${ground + 75} Q ${W * 0.5} ${ground + 210} ${W + 220 + drift} ${ground + 75} L ${W + 400} ${H + 600} L ${-400} ${H + 600} Z`}
        fill="#050712"
        opacity={0.78}
      />
      <path
        d={`M ${-220 + drift} ${ground + 75} Q ${W * 0.5} ${ground + 210} ${W + 220 + drift} ${ground + 75}`}
        fill="none"
        stroke={color}
        strokeWidth={4}
        opacity={0.6}
      />
    </g>
  );
};

/** Foreground edge snow drifts / roof eaves kept strictly at frame flanks. */
export const NearCornerSilhouettes: React.FC<{ W: number; H: number; ground: number; fill?: string; rim?: string }> = ({
  W,
  H,
  ground,
  fill = '#0B1224',
  rim = '#7BB6E6',
}) => (
  <g>
    <path
      d={`M -350 ${ground - 35} Q ${W * 0.04} ${ground - 5} ${W * 0.13} ${ground + 135} L ${W * 0.15} ${H + 400} L -350 ${H + 400} Z`}
      fill={fill}
      stroke={rim}
      strokeWidth={3}
      opacity={0.92}
    />
    <path
      d={`M ${W + 350} ${ground - 45} Q ${W * 0.96} ${ground - 5} ${W * 0.87} ${ground + 135} L ${W * 0.85} ${H + 400} L ${W + 350} ${H + 400} Z`}
      fill={fill}
      stroke={rim}
      strokeWidth={3}
      opacity={0.92}
    />
  </g>
);

/** Standard dark stage ground plane with pale rim and soft shadow oval. */
export const StageFloor: React.FC<{ ground: number; fill?: string; rim?: string; W?: number }> = ({
  ground,
  fill = '#10152B',
  rim = '#7C92CC',
}) => <GroundPlane y={ground} fill={fill} rim={rim} />;

/** Helper to render only the requested depth layer cleanly. */
export const byLayer = (layer: Layer, far: React.ReactNode, mid: React.ReactNode, near: React.ReactNode) => {
  if (layer === 'far') return <>{far}</>;
  if (layer === 'mid') return <>{mid}</>;
  return <>{near}</>;
};

/** Clean dark-outlined rounded card container for mid-layer graphic diagrams. */
export const DiagramCard: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  border?: string;
  fill?: string;
  children?: React.ReactNode;
}> = ({ x, y, w, h, border = PALETTE.sky, fill = '#111730', children }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2 + 5} y={-h / 2 + 8} width={w} height={h} rx={20} fill="#04050B" opacity={0.55} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={20} fill={fill} stroke={INK} strokeWidth={4} />
    <rect x={-w / 2 + 5} y={-h / 2 + 5} width={w - 10} height={h - 10} rx={16} fill="none" stroke={border} strokeWidth={2.5} opacity={0.78} />
    {children}
  </g>
);
