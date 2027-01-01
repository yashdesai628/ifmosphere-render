import React from 'react';
import { rnd } from '../../engine/anim';
import { Stars, Rays, Haze, Bokeh } from '../../engine/kit';
import { Glow, LightVeil, Dust } from '../../engine/light';
import { GroundPlane, PALETTE } from '../../brand';
import type { SetProps } from './render';
import { OUTLINE } from './scene-parts';

export type BiomeKind =
  | 'moonForest'
  | 'duskAlarm'
  | 'starMeadow'
  | 'navySpeed'
  | 'radarStage'
  | 'dawnClearing';

export interface BiomeOpts {
  accent?: string;
  redAlarm?: number;
  moonX?: number;
  sunX?: number;
  farEyes?: boolean;
  veil?: number;
  groundFill?: string;
  rim?: string;
  seed?: number;
}

/**
 * Computes safe hero placement coordinates in BOTH 16:9 (1920x1080) and 9:16 (1080x1920).
 * Keeps center/top text slots (16:9 y<230, y>930; 9:16 y 250-650 & 1250-1480) and Pip's area unobstructed.
 */
export const heroPos = (
  W: number,
  H: number,
  ground: number,
  pipXHint = 0.34,
  mode: 'ground' | 'air' = 'air',
): { x: number; y: number; s: number; vert: boolean } => {
  const vert = H > W;
  if (vert) {
    if (mode === 'ground') {
      const gx = pipXHint <= 0.45 ? W * 0.74 : W * 0.24;
      return { x: gx, y: ground, s: 0.84, vert };
    }
    return { x: W * 0.49, y: H * 0.43, s: 1.05, vert };
  }
  const hx = pipXHint <= 0.48 ? W * 0.75 : W * 0.23;
  const hy = mode === 'ground' ? ground : H * 0.54;
  return { x: hx, y: hy, s: 1, vert };
};

/** Continuous animated speed streaks across the midground sky/ground. */
export const SpeedLines: React.FC<{
  t: number;
  W: number;
  H: number;
  seed?: number;
  n?: number;
  color?: string;
  o?: number;
  dir?: 1 | -1;
}> = ({ t, W, H, seed = 41, n = 14, color = '#5FD2E8', o = 0.34, dir = -1 }) => (
  <g opacity={o}>
    {Array.from({ length: n }).map((_, i) => {
      const y = H * (0.28 + rnd(seed, i) * 0.48);
      const len = 110 + rnd(seed + 1, i) * 260;
      const spd = 16 + rnd(seed + 2, i) * 22;
      const span = W + 600;
      const raw = (rnd(seed + 3, i) * span + dir * t * spd) % span;
      const x = ((raw + span) % span) - 300;
      return (
        <line
          key={i}
          x1={x}
          y1={y}
          x2={x + len}
          y2={y}
          stroke={color}
          strokeWidth={2.5 + rnd(seed + 4, i) * 2.5}
          strokeLinecap="round"
        />
      );
    })}
  </g>
);

/** Tree silhouette row spanning well beyond W for camera parallax & pan. */
const TreeRidge: React.FC<{
  W: number;
  ground: number;
  seed: number;
  color: string;
  rim?: string;
  minH: number;
  maxH: number;
  step?: number;
  gapCenter?: number;
  gapWidth?: number;
}> = ({ W, ground, seed, color, rim, minH, maxH, step = 110, gapCenter, gapWidth = 260 }) => {
  const x0 = -W * 0.6;
  const x1 = W * 1.6;
  const trees: React.ReactNode[] = [];
  let idx = 0;
  for (let x = x0; x <= x1; x += step) {
    if (gapCenter !== undefined && Math.abs(x - gapCenter) < gapWidth) {
      idx++;
      continue;
    }
    const h = minH + rnd(seed, idx) * (maxH - minH);
    const w = step * (0.55 + rnd(seed + 1, idx) * 0.42);
    const jx = x + (rnd(seed + 2, idx) - 0.5) * 28;
    trees.push(
      <g key={idx} transform={`translate(${jx} ${ground + 8})`}>
        <polygon points={`0,${-h} ${-w},${0} ${w},${0}`} fill={color} />
        <polygon points={`0,${-h * 1.12} ${-w * 0.72},${-h * 0.35} ${w * 0.72},${-h * 0.35}`} fill={color} />
        {rim ? (
          <line x1={0} y1={-h * 1.12} x2={-w * 0.72} y2={-h * 0.35} stroke={rim} strokeWidth={2.5} opacity={0.32} />
        ) : null}
      </g>,
    );
    idx++;
  }
  return <g>{trees}</g>;
};

const FarBiome: React.FC<{
  kind: BiomeKind;
  p: SetProps;
  opts: BiomeOpts;
}> = ({ kind, p, opts }) => {
  const { W, H, ground, t, id } = p;
  const seed = opts.seed ?? 73;
  const skyX = -W * 0.7;
  const skyY = -H * 0.8;
  const skyW = W * 2.4;
  const skyH = H * 2.6;

  if (kind === 'moonForest') {
    const mx = (opts.moonX ?? 0.78) * W;
    const my = H * 0.28;
    return (
      <g>
        <defs>
          <linearGradient id={`${id}fsky`} x1="0" y1={skyY} x2="0" y2={ground} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#080614" />
            <stop offset="55%" stopColor="#101833" />
            <stop offset="100%" stopColor="#1D3849" />
          </linearGradient>
        </defs>
        <rect x={skyX} y={skyY} width={skyW} height={skyH} fill={`url(#${id}fsky)`} />
        <Stars seed={seed} x0={skyX} y0={skyY} w={skyW} h={ground - skyY} t={t} n={110} o={0.85} />
        <Glow x={mx} y={my} r={240} kind="cool" o={0.45} />
        <Rays x={mx} y={my} t={t} color="#DCEBFF" o={0.1} len={Math.max(W, H) * 1.1} />
        <circle cx={mx} cy={my} r={46} fill="#F4EFE6" stroke={OUTLINE} strokeWidth={3} />
        <TreeRidge W={W} ground={ground} seed={seed + 5} color="#0D1F2D" minH={H * 0.22} maxH={H * 0.44} step={96} />
      </g>
    );
  }

  if (kind === 'duskAlarm') {
    const sx = (opts.sunX ?? 0.24) * W;
    const sy = ground - H * 0.24;
    return (
      <g>
        <defs>
          <linearGradient id={`${id}dsky`} x1="0" y1={skyY} x2="0" y2={ground} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#180C2A" />
            <stop offset="52%" stopColor="#4F1E3B" />
            <stop offset="86%" stopColor="#B8523A" />
            <stop offset="100%" stopColor="#E68D53" />
          </linearGradient>
        </defs>
        <rect x={skyX} y={skyY} width={skyW} height={skyH} fill={`url(#${id}dsky)`} />
        {(opts.redAlarm ?? 0.35) > 0 ? (
          <rect x={skyX} y={skyY} width={skyW} height={skyH} fill="#881224" opacity={(opts.redAlarm ?? 0.35) * 0.4} />
        ) : null}
        <Glow x={sx} y={sy} r={260} kind="warm" o={0.5} />
        <Rays x={sx} y={sy} t={t} color="#FFD2A6" o={0.14} len={Math.max(W, H)} />
        <circle cx={sx} cy={sy} r={42} fill="#FFD699" />
        <TreeRidge W={W} ground={ground} seed={seed + 7} color="#261229" minH={H * 0.18} maxH={H * 0.36} step={94} />
      </g>
    );
  }

  if (kind === 'starMeadow') {
    return (
      <g>
        <defs>
          <linearGradient id={`${id}msky`} x1="0" y1={skyY} x2="0" y2={ground} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#070816" />
            <stop offset="60%" stopColor="#10213A" />
            <stop offset="100%" stopColor="#1E4654" />
          </linearGradient>
        </defs>
        <rect x={skyX} y={skyY} width={skyW} height={skyH} fill={`url(#${id}msky)`} />
        <Stars seed={seed} x0={skyX} y0={skyY} w={skyW} h={ground - skyY} t={t} n={125} o={0.9} />
        <path
          d={`M ${skyX} ${ground} Q ${W * 0.25} ${ground - H * 0.12} ${W * 0.55} ${ground - H * 0.05} T ${skyX + skyW} ${ground}`}
          fill="#122B3B"
        />
        <Haze y={ground - 30} h={220} o={0.22} />
      </g>
    );
  }

  if (kind === 'navySpeed') {
    return (
      <g>
        <defs>
          <linearGradient id={`${id}nsky`} x1="0" y1={skyY} x2="0" y2={ground} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#060612" />
            <stop offset="62%" stopColor="#0B132B" />
            <stop offset="100%" stopColor="#13293D" />
          </linearGradient>
        </defs>
        <rect x={skyX} y={skyY} width={skyW} height={skyH} fill={`url(#${id}nsky)`} />
        <Stars seed={seed} x0={skyX} y0={skyY} w={skyW} h={ground - skyY} t={t} n={95} o={0.78} />
        <TreeRidge W={W} ground={ground} seed={seed + 11} color="#0D1D2C" minH={H * 0.26} maxH={H * 0.48} step={88} />
      </g>
    );
  }

  if (kind === 'radarStage') {
    const rx = W * 0.52;
    const ry = H > W ? H * 0.44 : H * 0.52;
    const accent = opts.accent ?? PALETTE.cyan;
    return (
      <g>
        <rect x={skyX} y={skyY} width={skyW} height={skyH} fill={PALETTE.space} />
        <Stars seed={seed} x0={skyX} y0={skyY} w={skyW} h={skyH} t={t} n={65} o={0.45} />
        <g transform={`translate(${rx} ${ry})`} opacity={0.24}>
          {[140, 260, 390, 540, 710].map((r, i) => (
            <circle
              key={r}
              cx={0}
              cy={0}
              r={r + Math.sin(t / 18 + i) * 6}
              fill="none"
              stroke={i % 2 === 0 ? accent : PALETTE.gold}
              strokeWidth={2}
              strokeDasharray={i % 2 === 0 ? undefined : '10 14'}
            />
          ))}
        </g>
      </g>
    );
  }

  // dawnClearing
  const dsx = (opts.sunX ?? 0.52) * W;
  const dsy = ground - H * 0.16;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}csky`} x1="0" y1={skyY} x2="0" y2={ground} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10152E" />
          <stop offset="48%" stopColor="#2A385C" />
          <stop offset="82%" stopColor="#8F5548" />
          <stop offset="100%" stopColor="#E4A76D" />
        </linearGradient>
      </defs>
      <rect x={skyX} y={skyY} width={skyW} height={skyH} fill={`url(#${id}csky)`} />
      <Glow x={dsx} y={dsy} r={300} kind="warm" o={0.55} />
      <Rays x={dsx} y={dsy} t={t} color="#FFE5B8" o={0.16} len={Math.max(W, H) * 1.1} />
      <circle cx={dsx} cy={dsy} r={48} fill="#FFE8BC" />
      <TreeRidge W={W} ground={ground} seed={seed + 13} color="#1C2738" minH={H * 0.2} maxH={H * 0.42} step={98} gapCenter={dsx} gapWidth={160} />
    </g>
  );
};

const NearBiome: React.FC<{
  kind: BiomeKind;
  p: SetProps;
  opts: BiomeOpts;
}> = ({ kind, p, opts }) => {
  const { W, H, ground, t } = p;
  const seed = opts.seed ?? 91;
  const sway = Math.sin(t / 22) * 3.5;

  const dust = (
    <Dust
      t={t}
      seed={seed}
      x0={-W * 0.1}
      y0={H * 0.08}
      w={W * 1.2}
      h={ground - H * 0.05}
      n={kind === 'radarStage' ? 22 : 34}
      o={0.45}
    />
  );

  if (kind === 'radarStage') {
    return (
      <g>
        <Bokeh seed={seed} n={8} x0={-W * 0.15} y0={H * 0.1} w={W * 0.22} h={H * 0.75} t={t} o={0.16} />
        <Bokeh seed={seed + 4} n={8} x0={W * 0.92} y0={H * 0.1} w={W * 0.22} h={H * 0.75} t={t} o={0.16} />
        {dust}
      </g>
    );
  }

  if (kind === 'moonForest') {
    return (
      <g>
        {/* Pine boughs at extreme left & right frame corners only */}
        <g transform={`translate(${-W * 0.04} ${H * 0.08}) rotate(${sway})`}>
          <path d="M -120 -30 L 130 28 L 70 84 L -120 40 Z" fill="#070A16" stroke={OUTLINE} strokeWidth={3.5} />
          <path d="M -120 40 L 95 96 L 20 144 L -120 110 Z" fill="#0B1324" stroke={OUTLINE} strokeWidth={3.5} />
        </g>
        <g transform={`translate(${W * 1.04} ${H * 0.08}) rotate(${-sway})`}>
          <path d="M 120 -30 L -130 28 L -70 84 L 120 40 Z" fill="#070A16" stroke={OUTLINE} strokeWidth={3.5} />
          <path d="M 120 40 L -95 96 L -20 144 L 120 110 Z" fill="#0B1324" stroke={OUTLINE} strokeWidth={3.5} />
        </g>
        {dust}
      </g>
    );
  }

  if (kind === 'duskAlarm' || kind === 'navySpeed') {
    const col = kind === 'duskAlarm' ? '#12081B' : '#060A16';
    return (
      <g>
        {/* Foreground fern/grass silhouettes strictly at extreme outer corners */}
        {[-0.02, 0.03, 0.07, 0.93, 0.97, 1.02].map((fx, i) => (
          <path
            key={i}
            d={`M ${fx * W - 26} ${H + 140} Q ${fx * W + sway * 3} ${ground + 10} ${fx * W + (i < 3 ? 28 : -28)} ${ground - 90 - (i % 2) * 35} Q ${fx * W + 12} ${ground + 20} ${fx * W + 24} ${H + 140} Z`}
            fill={col}
          />
        ))}
        {dust}
      </g>
    );
  }

  // starMeadow or dawnClearing: drifting spores/leaves at outer borders
  return (
    <g>
      {Array.from({ length: 12 }).map((_, i) => {
        const left = i % 2 === 0;
        const xBase = left ? W * (0.02 + rnd(seed, i) * 0.09) : W * (0.89 + rnd(seed, i) * 0.09);
        const y = ((rnd(seed + 1, i) * H + t * (1.8 + rnd(seed + 2, i) * 2)) % (H + 120)) - 60;
        const rot = t * 1.4 + i * 38;
        return (
          <ellipse
            key={i}
            cx={xBase + Math.sin(t / 14 + i) * 14}
            cy={y}
            rx={11}
            ry={5}
            transform={`rotate(${rot} ${xBase} ${y})`}
            fill={kind === 'dawnClearing' ? '#A46442' : '#35888A'}
            opacity={0.58}
          />
        );
      })}
      {dust}
    </g>
  );
};

/**
 * Full 3-layer set shell. Call once per set component, passing `mid` children for that shot's hero story elements.
 * Automatically renders far parallax, mid background planes + ground + hero children + LightVeil, and near edge silhouettes.
 */
export const LayeredSet: React.FC<{
  props: SetProps;
  kind: BiomeKind;
  opts?: BiomeOpts;
  mid?: React.ReactNode;
}> = ({ props, kind, opts = {}, mid }) => {
  const { layer, W, H, ground, t, id } = props;
  const seed = opts.seed ?? 53;

  if (layer === 'far') return <FarBiome kind={kind} p={props} opts={opts} />;
  if (layer === 'near') return <NearBiome kind={kind} p={props} opts={opts} />;

  // Mid tonal planes + ground + shot hero layer + contrast veil
  const groundPal: Record<BiomeKind, { fill: string; rim: string; back: string }> = {
    moonForest: { fill: '#122933', rim: '#8CC6CE', back: '#0B1A26' },
    duskAlarm: { fill: '#231227', rim: '#F5A872', back: '#1B0E22' },
    starMeadow: { fill: '#13313B', rim: '#9AE2DE', back: '#0D212B' },
    navySpeed: { fill: '#0F182D', rim: '#5FD2E8', back: '#0A1222' },
    radarStage: { fill: '#131027', rim: '#5FD2E8', back: '#0E0B1E' },
    dawnClearing: { fill: '#1D2D34', rim: '#F7D58B', back: '#152129' },
  };
  const pal = groundPal[kind];
  const groundFill = opts.groundFill ?? pal.fill;
  const rim = opts.rim ?? pal.rim;
  const lightX = W > H ? W * 0.72 : W * 0.5;
  const lightY = H > W ? H * 0.44 : H * 0.5;
  const pipPoolX = W * 0.42;
  const pipPoolY = ground - 160;

  return (
    <g>
      {/* Plane 1: Mid-back treeline / structural framing */}
      {kind !== 'radarStage' ? (
        <TreeRidge
          W={W}
          ground={ground}
          seed={seed + 29}
          color={pal.back}
          rim={rim}
          minH={H * 0.14}
          maxH={H * 0.28}
          step={150}
          gapCenter={W * 0.5}
          gapWidth={W * 0.36}
        />
      ) : null}

      {/* Faint glowing predator eyes deep in dark woods when requested */}
      {opts.farEyes ? (
        <g transform={`translate(${W * 0.84} ${ground - H * 0.16})`}>
          <Glow x={0} y={0} r={42} kind="red" o={0.6 + 0.2 * Math.sin(t / 8)} />
          <circle cx={-9} cy={0} r={3.5} fill={PALETTE.red} />
          <circle cx={9} cy={0} r={3.5} fill={PALETTE.red} />
        </g>
      ) : null}

      {/* Plane 2: Ground plane with crisp pale rim */}
      <GroundPlane y={ground} fill={groundFill} rim={rim} />

      {/* Dawn clearing diagonal shadows */}
      {kind === 'dawnClearing' ? (
        <g opacity={0.22}>
          <polygon points={`${-W * 0.2},${ground} ${W * 0.25},${ground} ${W * 0.12},${ground + 400} ${-W * 0.4},${ground + 400}`} fill="#060812" />
          <polygon points={`${W * 0.84},${ground} ${W * 1.15},${ground} ${W * 1.35},${ground + 400} ${W * 0.96},${ground + 400}`} fill="#060812" />
        </g>
      ) : null}

      {/* Optional red alarm pulse across mid */}
      {kind === 'duskAlarm' ? (
        <Glow x={W * 0.82} y={ground - H * 0.24} r={240} kind="red" o={0.22 + 0.12 * Math.sin(t / 9)} />
      ) : null}

      {/* Plane 3: Shot-specific hero props, diagrams, counters, deer */}
      {mid}

      {/* Contrast veil darkening outer edges while leaving Pip & hero stage vivid */}
      <LightVeil
        id={`${id}veil`}
        lights={[
          [pipPoolX, pipPoolY, Math.max(W, H) * 0.46],
          [lightX, lightY, Math.max(W, H) * 0.48],
        ]}
        o={opts.veil ?? 0.34}
      />
    </g>
  );
};
