import React from 'react';
import { rnd } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { Stars, Rays, Foreground } from '../../engine/kit';
import { PALETTE, FONTS } from '../../brand';
import type { Layer } from './render';

export const DARK = '#121019';
export const SPACE_BG = '#080614';

/** Parse shot number and layer from `render.tsx` id (`${seg.id}${layer}`). */
export const parseShotId = (id: string): { num: number; layer: Layer } => {
  const m = id.match(/(\d+)(far|mid|near)$/);
  return {
    num: m ? Number(m[1]) : 1,
    layer: (m?.[2] as Layer | undefined) ?? 'mid',
  };
};

/** Full-frame deep space far backdrop sized generously for camera pans and zooms up to 1.8x in both aspects. */
export const SpaceVoidFar: React.FC<{
  t: number;
  W: number;
  H: number;
  seed: number;
  starCount?: number;
  starOpacity?: number;
  nebulaTint?: string;
  nebulaOpacity?: number;
}> = ({ t, W, H, seed, starCount = 44, starOpacity = 0.52, nebulaTint, nebulaOpacity = 0.16 }) => (
  <g>
    <rect x={-W} y={-H} width={W * 3} height={H * 3} fill={SPACE_BG} />
    {nebulaTint ? (
      <g opacity={nebulaOpacity}>
        <ellipse
          cx={W * 0.65 + Math.sin(t / 45) * 18}
          cy={H * 0.38 + Math.cos(t / 55) * 12}
          rx={W * 0.48}
          ry={H * 0.28}
          fill={nebulaTint}
        />
        <ellipse
          cx={W * 0.28 + Math.cos(t / 50) * 14}
          cy={H * 0.52}
          rx={W * 0.36}
          ry={H * 0.22}
          fill={nebulaTint}
          opacity={0.6}
        />
      </g>
    ) : null}
    <Stars seed={seed} x0={-W * 0.6} y0={-H * 0.6} w={W * 2.2} h={H * 1.9} t={t} n={starCount} o={starOpacity} />
  </g>
);

/** Blurred foreground silhouettes locked strictly to frame edges and low ground corners (never over Pip or text). */
export const EdgeSilhouettesNear: React.FC<{
  t: number;
  W: number;
  H: number;
  ground: number;
  kind?: 'rocks' | 'wisps' | 'debris' | 'filaments';
  tint?: string;
}> = ({ t, W, H, ground, kind = 'rocks', tint = '#06040D' }) => {
  const drift = Math.sin(t / 32) * 10;
  const edgeW = W * 0.085;
  if (kind === 'wisps' || kind === 'filaments') {
    const col = kind === 'filaments' ? '#19224D' : '#111632';
    return (
      <Foreground blur={9}>
        <g opacity={0.65}>
          <ellipse cx={-30 + drift} cy={H * 0.58} rx={edgeW * 1.2} ry={H * 0.22} fill={col} />
          <ellipse cx={W + 30 - drift} cy={H * 0.62} rx={edgeW * 1.2} ry={H * 0.24} fill={col} />
          <path d={`M -160 ${ground + 35} Q ${edgeW * 0.6} ${ground - 20} ${edgeW * 1.15} ${H + 120} L -160 ${H + 120} Z`} fill={tint} />
          <path d={`M ${W + 160} ${ground + 30} Q ${W - edgeW * 0.6} ${ground - 18} ${W - edgeW * 1.15} ${H + 120} L ${W + 160} ${H + 120} Z`} fill={tint} />
        </g>
      </Foreground>
    );
  }
  if (kind === 'debris') {
    return (
      <Foreground blur={7}>
        <g opacity={0.78}>
          <polygon points={`${-90},${ground + 40} ${edgeW * 0.65},${ground - 15} ${edgeW * 0.95},${H + 90} -90,${H + 90}`} fill={tint} />
          <polygon points={`${W + 90},${ground + 30} ${W - edgeW * 0.65},${ground - 22} ${W - edgeW * 0.95},${H + 90} ${W + 90},${H + 90}`} fill={tint} />
          <circle cx={edgeW * 0.45 + drift} cy={H * 0.52} r={9} fill="#FF7B54" opacity={0.45} />
          <circle cx={W - edgeW * 0.45 - drift} cy={H * 0.48} r={11} fill="#F2B33D" opacity={0.42} />
        </g>
      </Foreground>
    );
  }
  return (
    <Foreground blur={7}>
      <g opacity={0.85}>
        <path
          d={`M -180 ${ground + 48} L ${edgeW * 0.5} ${ground - 24} L ${edgeW * 1.02} ${ground + 26} L ${edgeW * 1.1} ${H + 120} L -180 ${H + 120} Z`}
          fill={tint}
        />
        <path
          d={`M ${W + 180} ${ground + 42} L ${W - edgeW * 0.55} ${ground - 28} L ${W - edgeW * 1.02} ${ground + 28} L ${W - edgeW * 1.08} ${H + 120} L ${W + 180} ${H + 120} Z`}
          fill={tint}
        />
      </g>
    </Foreground>
  );
};

/** Pristine glowing blue-white galaxy bubble for tinygalaxy, shadow, cosmicweb, bigpic. */
export const GalaxyBubble: React.FC<{
  x: number;
  y: number;
  rx?: number;
  ry?: number;
  t: number;
  seed?: number;
  starCount?: number;
  o?: number;
  haloColor?: string;
}> = ({ x, y, rx = 86, ry = 60, t, seed = 41, starCount = 42, o = 1, haloColor = '#7EB8FF' }) => {
  const rot = Math.sin(t / 55) * 6 - 12;
  const pulse = 1 + 0.03 * Math.sin(t / 13);
  return (
    <g transform={`translate(${x} ${y})`} opacity={o}>
      <Glow x={0} y={0} r={rx * 1.95} kind="cool" o={0.55 + 0.1 * Math.sin(t / 12)} />
      <Rays x={0} y={0} t={t} len={rx * 2.8} n={8} o={0.075} color="#CFE4FF" />
      <g transform={`rotate(${rot}) scale(${pulse})`}>
        <ellipse cx={0} cy={0} rx={rx} ry={ry} fill="#141F45" opacity={0.85} stroke={DARK} strokeWidth={4} />
        <ellipse cx={0} cy={0} rx={rx - 2} ry={ry - 2} fill="none" stroke={haloColor} strokeWidth={2.6} opacity={0.78} />
        <ellipse cx={0} cy={0} rx={rx * 0.58} ry={ry * 0.55} fill="#253F7A" opacity={0.65} />
        {Array.from({ length: starCount }).map((_, i) => {
          const ang = rnd(seed, i) * Math.PI * 2;
          const dist = Math.sqrt(rnd(seed + 1, i)) * 0.84;
          const sx = Math.cos(ang) * rx * dist;
          const sy = Math.sin(ang) * ry * dist;
          const tw = 0.5 + 0.5 * Math.sin(t / (7 + (i % 5)) + i * 1.4);
          return (
            <circle
              key={i}
              cx={sx}
              cy={sy}
              r={1 + rnd(seed + 2, i) * 1.8}
              fill={i % 6 === 0 ? '#FFF3D1' : '#EAF4FF'}
              opacity={0.45 + 0.55 * tw}
            />
          );
        })}
      </g>
    </g>
  );
};

/** Crowded multi-arm spiral galaxy with gold core and dark Jump-style arm contours. */
export const SpiralGalaxyArt: React.FC<{
  x: number;
  y: number;
  rx?: number;
  ry?: number;
  t: number;
  seed?: number;
}> = ({ x, y, rx = 380, ry = 175, t, seed = 88 }) => {
  const rot = -15 + Math.sin(t / 70) * 3;
  const k = rx / 380;
  return (
    <g transform={`translate(${x} ${y})`}>
      <Glow x={0} y={0} r={rx * 0.85} kind="warm" o={0.74} />
      <Glow x={0} y={0} r={rx * 1.05} kind="cool" o={0.34} />
      <Rays x={0} y={0} t={t} len={rx * 1.25} n={12} o={0.11} color="#FFE4A6" />
      <g transform={`rotate(${rot}) scale(${k})`}>
        {/* Outer dusty disc */}
        <ellipse cx={0} cy={0} rx={360} ry={162} fill="#1E204B" opacity={0.82} stroke={DARK} strokeWidth={4} />
        {/* Four sweeping spiral arms */}
        {[0, 90, 180, 270].map((a, idx) => (
          <g key={a} transform={`rotate(${a})`}>
            <path
              d="M 18 0 C 95 -62, 220 -64, 330 -14 C 245 -32, 130 -24, 36 16 Z"
              fill={idx % 2 === 0 ? '#6C94FF' : '#F2B33D'}
              opacity={0.75}
              stroke={DARK}
              strokeWidth={3.5}
              strokeLinejoin="round"
            />
          </g>
        ))}
        {/* Dense stars packed along disk */}
        {Array.from({ length: 130 }).map((_, i) => {
          const ang = rnd(seed, i) * Math.PI * 2;
          const dist = Math.pow(rnd(seed + 1, i), 0.72);
          const sx = Math.cos(ang + dist * 2.2) * 335 * dist;
          const sy = Math.sin(ang + dist * 2.2) * 145 * dist;
          const tw = 0.5 + 0.5 * Math.sin(t / (6 + (i % 6)) + i);
          const col = i % 3 === 0 ? '#FFE29C' : i % 3 === 1 ? '#D6E8FF' : '#FFFDF5';
          return <circle key={i} cx={sx} cy={sy} r={1.2 + rnd(seed + 2, i) * 2.3} fill={col} opacity={0.45 + 0.55 * tw} />;
        })}
        {/* Blazing gold bulge */}
        <ellipse cx={0} cy={0} rx={68} ry={34} fill="#F2B33D" stroke={DARK} strokeWidth={4} />
        <ellipse cx={0} cy={0} rx={36} ry={18} fill="#FFF3C8" />
      </g>
    </g>
  );
};

/** Periodic-style chemistry tile with dark outline and brand typography. */
export const PeriodicTile: React.FC<{
  x: number;
  y: number;
  symbol: string;
  atomic: string;
  color?: string;
  dim?: boolean;
  scale?: number;
}> = ({ x, y, symbol, atomic, color = PALETTE.gold, dim = false, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={dim ? 0.25 : 1}>
    <rect x={-36} y={-40} width={72} height={80} rx={11} fill={PALETTE.pill} stroke={DARK} strokeWidth={4} />
    <rect
      x={-34}
      y={-38}
      width={68}
      height={76}
      rx={9}
      fill="none"
      stroke={color}
      strokeWidth={2.5}
      strokeDasharray={dim ? '5 5' : undefined}
    />
    <text x={-24} y={-16} fontFamily={FONTS.ui} fontSize={14} fill={PALETTE.sky}>
      {atomic}
    </text>
    <text x={0} y={18} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={32} fill={PALETTE.cream}>
      {symbol}
    </text>
  </g>
);

/** Blazing quasar with accretion disc and twin relativistic jets (no face). */
export const QuasarArt: React.FC<{ x: number; y: number; size?: number; angle?: number; t: number }> = ({
  x,
  y,
  size = 1,
  angle = -26,
  t,
}) => {
  const pulse = 1 + 0.06 * Math.sin(t / 7);
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <Glow x={0} y={0} r={160} kind="warm" o={0.8} />
      <Glow x={0} y={0} r={96} kind="cool" o={0.5} />
      <Rays x={0} y={0} t={t} len={260} n={10} o={0.16} color="#FFE4A8" />
      <g transform={`rotate(${angle})`}>
        <g transform={`scale(1 ${pulse})`}>
          <path d="M -8 0 L -24 -180 L 24 -180 L 8 0 Z" fill="#9ED6FF" opacity={0.45} />
          <path d="M -3 0 L -9 -150 L 9 -150 L 3 0 Z" fill="#FFF9E6" opacity={0.75} />
          <path d="M -8 0 L -24 180 L 24 180 L 8 0 Z" fill="#9ED6FF" opacity={0.45} />
          <path d="M -3 0 L -9 150 L 9 150 L 3 0 Z" fill="#FFF9E6" opacity={0.75} />
        </g>
        <ellipse cx={0} cy={0} rx={64} ry={17} fill="#B85627" stroke={DARK} strokeWidth={4} />
        <ellipse cx={0} cy={0} rx={42} ry={11} fill="#F2B33D" stroke={DARK} strokeWidth={3.5} />
        <circle cx={0} cy={0} r={13} fill="#06040C" stroke="#FFF0BE" strokeWidth={2.5} />
      </g>
    </g>
  );
};
