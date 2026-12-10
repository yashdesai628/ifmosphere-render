import React from 'react';
import { clamp, easeOut, rnd } from '../../engine/anim';
import { Glow, Dust } from '../../engine/light';
import { Rays, Stars } from '../../engine/kit';
import { GroundPlane, PALETTE } from '../../brand';

export const OUTLINE = '#121019';
export const STROKE_W = 4;

/** Stable per-shot seed shared across far/mid/near layers of the same segment. */
export const shotSeed = (id: string): number => {
  const base = id.replace(/(far|mid|near)$/, '');
  let h = 17;
  for (let i = 0; i < base.length; i++) {
    h = (h * 31 + base.charCodeAt(i)) % 9973;
  }
  return h;
};

/** Responsive hero anchor placed clear of text slots (top/bottom) and Pip's ground zone. */
export const heroAnchor = (W: number, H: number) => {
  const vert = H > W;
  const scale = Math.min(W, H) / 1080;
  return {
    vert,
    scale,
    hx: vert ? 0.5 * W : 0.67 * W,
    hy: vert ? 0.45 * H : 0.44 * H,
  };
};

type SkyFarProps = {
  id: string;
  t: number;
  W: number;
  H: number;
  seed: number;
  tintTop?: string;
  tintMid?: string;
  tintBot?: string;
  rayColor?: string;
  rayO?: number;
  starN?: number;
  goldN?: number;
  rayX?: number;
  rayY?: number;
};

/** Deep #080614 void with multi-size stars, subtle nebula wash, and slow light rays. */
export const SpaceSkyFar: React.FC<SkyFarProps> = ({
  id,
  t,
  W,
  H,
  seed,
  tintTop = '#080614',
  tintMid = '#10122A',
  tintBot = '#191A3B',
  rayColor = '#DCE6FF',
  rayO = 0.08,
  starN = 110,
  goldN = 18,
  rayX,
  rayY,
}) => {
  const { hx, hy } = heroAnchor(W, H);
  const rx = rayX ?? hx;
  const ry = rayY ?? hy;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}sky`} x1="0" y1={-0.6 * H} x2="0" y2={1.2 * H} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={tintTop} />
          <stop offset="58%" stopColor={tintMid} />
          <stop offset="100%" stopColor={tintBot} />
        </linearGradient>
      </defs>
      <rect x={-1.2 * W} y={-1.2 * H} width={3.4 * W} height={3.4 * H} fill={`url(#${id}sky)`} />
      <Stars seed={seed + 11} x0={-0.9 * W} y0={-0.9 * H} w={2.8 * W} h={2.8 * H} t={t} n={starN} o={0.85} />
      {Array.from({ length: goldN }).map((_, i) => {
        const sx = -0.7 * W + rnd(seed + 41, i) * 2.4 * W;
        const sy = -0.7 * H + rnd(seed + 53, i) * 2.2 * H;
        const tw = 0.55 + 0.45 * Math.sin(t / (9 + (i % 5) * 2) + i * 1.9);
        const sr = 2.2 + rnd(seed + 67, i) * 2.4;
        return (
          <circle
            key={i}
            cx={sx}
            cy={sy}
            r={sr}
            fill={i % 2 === 0 ? PALETTE.gold : PALETTE.cream}
            opacity={0.75 * tw}
          />
        );
      })}
      <Rays x={rx} y={ry} t={t} len={Math.max(W, H) * 1.4} o={rayO} color={rayColor} />
    </g>
  );
};

type FloorProps = {
  ground: number;
  W: number;
  fill: string;
  rim?: string;
  shadowX?: number;
  accentLine?: string;
  opacity?: number;
};

/** Mid-layer ground plane aligned to props.ground with pale rim, grid hints, and focal shadow. */
export const SpaceFloor: React.FC<FloorProps> = ({
  ground,
  W,
  fill,
  rim = '#D5DCF0',
  shadowX,
  accentLine,
  opacity = 1,
}) => (
  <g opacity={opacity}>
    <GroundPlane y={ground} fill={fill} rim={rim} />
    <g opacity={0.28} stroke={accentLine ?? rim} strokeWidth={2}>
      {[-0.4, -0.1, 0.2, 0.5, 0.8, 1.1, 1.4].map((k, i) => (
        <line key={i} x1={k * W} y1={ground + 4} x2={(k - 0.12) * W} y2={ground + 420} />
      ))}
      <line x1={-1.2 * W} y1={ground + 52} x2={2.2 * W} y2={ground + 52} strokeDasharray="18 22" />
    </g>
    {shadowX !== undefined ? (
      <ellipse cx={shadowX} cy={ground + 26} rx={165} ry={18} fill="#04030A" opacity={0.48} />
    ) : null}
  </g>
);

type BhDiscProps = {
  id: string;
  cx: number;
  cy: number;
  r: number;
  t: number;
  rimColor?: string;
  bloomKind?: 'cool' | 'warm' | 'red';
  bloomO?: number;
  ringColor?: string;
  rippleO?: number;
};

/** Pitch-black dormant black hole disc with 4 px dark outline, thin pale lensing rim, and quiet bloom. */
export const BlackHoleDisc: React.FC<BhDiscProps> = ({
  id,
  cx,
  cy,
  r,
  t,
  rimColor = '#DCE6FF',
  bloomKind = 'cool',
  bloomO = 0.2,
  ringColor = '#566494',
  rippleO = 0.28,
}) => {
  const breath = 1 + 0.012 * Math.sin(t / 22);
  const rot = t * 0.18;
  return (
    <g transform={`translate(${cx} ${cy})`}>
      {bloomO > 0 ? <Glow x={0} y={0} r={r * 2.3} kind={bloomKind} o={bloomO} /> : null}
      {[1.32, 1.62].map((m, i) => {
        const pulse = m + 0.03 * Math.sin(t / 18 - i * 1.4);
        return (
          <circle
            key={i}
            r={r * pulse}
            fill="none"
            stroke={ringColor}
            strokeWidth={2}
            strokeDasharray={i === 0 ? '28 18' : '12 24'}
            opacity={rippleO * (1 - i * 0.35)}
            transform={`rotate(${rot * (i === 0 ? 1 : -0.7)})`}
          />
        );
      })}
      <circle
        r={r * breath}
        fill="#020106"
        stroke={OUTLINE}
        strokeWidth={STROKE_W}
      />
      <circle
        r={Math.max(4, r * breath - 2.5)}
        fill="none"
        stroke={rimColor}
        strokeWidth={2}
        opacity={0.78}
      />
      <path
        d={`M ${-r * 0.72} ${-r * 0.48} A ${r * 0.88} ${r * 0.88} 0 0 1 ${r * 0.45} ${-r * 0.74}`}
        fill="none"
        stroke={`url(#${id}rimArc)`}
        strokeWidth={2.5}
        opacity={0.6}
      />
      <defs>
        <linearGradient id={`${id}rimArc`} x1="-1" y1="-1" x2="1" y2="0">
          <stop offset="0%" stopColor={rimColor} stopOpacity={0.9} />
          <stop offset="100%" stopColor={rimColor} stopOpacity={0} />
        </linearGradient>
      </defs>
    </g>
  );
};

type DarkPanelProps = {
  x: number;
  y: number;
  w: number;
  h: number;
  t: number;
  accent?: string;
  children: React.ReactNode;
};

/** Flat-vector observatory/telemetry panel with 4 px outline, corner bolts, and subtle entrance pop. */
export const DarkPanel: React.FC<DarkPanelProps> = ({
  x,
  y,
  w,
  h,
  t,
  accent = PALETTE.sky,
  children,
}) => {
  const s = 0.96 + 0.04 * easeOut(clamp(t / 10));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect
        x={-w / 2 + 10}
        y={-h / 2 + 12}
        width={w}
        height={h}
        rx={22}
        fill="#04030A"
        opacity={0.5}
      />
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={22}
        fill="#101228"
        stroke={OUTLINE}
        strokeWidth={STROKE_W}
      />
      <rect
        x={-w / 2 + 10}
        y={-h / 2 + 10}
        width={w - 20}
        height={h - 20}
        rx={15}
        fill="#151936"
        stroke={accent}
        strokeWidth={2}
        opacity={0.55}
      />
      {[
        [-w / 2 + 24, -h / 2 + 24],
        [w / 2 - 24, -h / 2 + 24],
        [-w / 2 + 24, h / 2 - 24],
        [w / 2 - 24, h / 2 - 24],
      ].map(([bx, by], i) => (
        <circle key={i} cx={bx} cy={by} r={4.5} fill={accent} opacity={0.55} />
      ))}
      {children}
    </g>
  );
};

type NearEdgeProps = {
  t: number;
  W: number;
  H: number;
  ground: number;
  seed: number;
  kind?: 'rock' | 'console' | 'caliper';
  dustColor?: string;
};

/** Near-layer framing kept strictly at outer frame edges and below Pip/text safe zones, plus drifting dust. */
export const EdgeSilhouettesNear: React.FC<NearEdgeProps> = ({
  t,
  W,
  H,
  ground,
  seed,
  kind = 'rock',
  dustColor,
}) => {
  const vert = H > W;
  const edgeX = vert ? 0.075 * W : 0.095 * W;
  const baseY = vert ? Math.max(ground + 70, 0.78 * H) : ground + 35;
  const blink = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t / 12));

  return (
    <g>
      <Dust t={t} seed={seed + 71} x0={-0.1 * W} y0={0} w={1.2 * W} h={H} n={26} o={0.34} />
      {dustColor ? (
        <circle cx={0.05 * W} cy={baseY - 12} r={3} fill={dustColor} opacity={blink} />
      ) : null}
      {kind === 'rock' ? (
        <g>
          <polygon
            points={`${-0.3 * W},${H + 400} ${-0.3 * W},${baseY - 40} ${edgeX * 0.45},${baseY - 68} ${edgeX},${baseY + 20} ${edgeX * 1.15},${H + 400}`}
            fill="#0A0816"
            stroke="#1D1A33"
            strokeWidth={STROKE_W}
          />
          <polygon
            points={`${W * 1.3},${H + 400} ${W * 1.3},${baseY - 50} ${W - edgeX * 0.55},${baseY - 76} ${W - edgeX},${baseY + 18} ${W - edgeX * 1.15},${H + 400}`}
            fill="#0A0816"
            stroke="#1D1A33"
            strokeWidth={STROKE_W}
          />
        </g>
      ) : kind === 'console' ? (
        <g>
          <path
            d={`M ${-0.3 * W} ${H + 400} L ${-0.3 * W} ${baseY - 40} L ${edgeX} ${baseY + 8} L ${edgeX * 1.05} ${H + 400} Z`}
            fill="#0B0B1B"
            stroke="#24294A"
            strokeWidth={STROKE_W}
          />
          <circle cx={edgeX * 0.55} cy={baseY + 4} r={5} fill={PALETTE.cyan} opacity={blink} />
          <path
            d={`M ${W * 1.3} ${H + 400} L ${W * 1.3} ${baseY - 45} L ${W - edgeX} ${baseY + 12} L ${W - edgeX * 1.05} ${H + 400} Z`}
            fill="#0B0B1B"
            stroke="#24294A"
            strokeWidth={STROKE_W}
          />
          <circle cx={W - edgeX * 0.55} cy={baseY + 6} r={5} fill={PALETTE.gold} opacity={blink} />
        </g>
      ) : (
        <g>
          <path
            d={`M ${-0.3 * W} ${baseY - 50} L ${edgeX * 0.78} ${baseY - 50} L ${edgeX * 0.78} ${H + 350} L ${-0.3 * W} ${H + 350} Z`}
            fill="#090917"
            stroke="#262C4D"
            strokeWidth={STROKE_W}
          />
          <path
            d={`M ${W * 1.3} ${baseY - 50} L ${W - edgeX * 0.78} ${baseY - 50} L ${W - edgeX * 0.78} ${H + 350} L ${W * 1.3} ${H + 350} Z`}
            fill="#090917"
            stroke="#262C4D"
            strokeWidth={STROKE_W}
          />
        </g>
      )}
    </g>
  );
};
