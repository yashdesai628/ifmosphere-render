import React from 'react';
import { clamp, lerp, backOut, rnd } from '../../engine/anim';
import { Glow, LightVeil, Dust } from '../../engine/light';
import { Stars, Rays } from '../../engine/kit';
import { GroundPlane, PALETTE, FONTS } from '../../brand';
import { SNAKE_PAL, OUTLINE } from './props';

/** Extract numeric shot index from id like "S12mid" -> 12. */
export const shotNum = (id: string): number => {
  const m = /S(\d+)/.exec(id);
  return m ? parseInt(m[1], 10) : 1;
};

/** Read a variant parameter from sp or derive a consistent index from shot id. */
export const spStr = (sp: Record<string, unknown>, k: string, fallback = ''): string =>
  typeof sp[k] === 'string' ? (sp[k] as string) : fallback;

export const spNum = (sp: Record<string, unknown>, k: string, fallback = 0): number =>
  typeof sp[k] === 'number' ? (sp[k] as number) : fallback;

/** Safe-area layout geometry adapting cleanly to 16:9 (1920x1080) and 9:16 (1080x1920). */
export const heroLayout = (W: number, H: number, ground: number) => {
  const vert = H > W;
  const cx = vert ? W * 0.48 : W * 0.5;
  const skyTop = vert ? 425 : 235;
  const skyBot = ground - (vert ? 260 : 250);
  const hy = (skyTop + skyBot) * 0.5;
  const hSpan = skyBot - skyTop;
  const wSpan = vert ? W * 0.82 : W * 0.82;
  const unit = Math.min(wSpan, hSpan);
  return { vert, cx, skyTop, skyBot, hy, hSpan, wSpan, unit };
};

export type SkyTheme = 'dawn' | 'space' | 'night' | 'stage' | 'ocean' | 'ash' | 'fire' | 'plain' | 'red' | 'steam' | 'flash';

const SKY_STOPS: Record<SkyTheme, [string, string, string]> = {
  dawn: ['#080614', '#1D183D', '#7C3E38'],
  space: ['#05040D', '#080614', '#0E0D24'],
  night: ['#070718', '#0D1330', '#1A264E'],
  stage: ['#080614', '#110E24', '#1B1636'],
  ocean: ['#06162B', '#0D2C4D', '#164570'],
  ash: ['#16131A', '#2B2328', '#523D36'],
  fire: ['#1C090C', '#4D1412', '#9A2E1B'],
  plain: ['#0A1019', '#162432', '#2C4246'],
  red: ['#17050A', '#3B0A16', '#691322'],
  steam: ['#191E2A', '#353F52', '#647285'],
  flash: ['#4A2218', '#A64D28', '#FFD088'],
};

/** Full-bleed sky gradient + twinkling stars + optional rays/glow covering beyond camera zoom & pan. */
export const SkyBackdrop: React.FC<{
  id: string;
  W: number;
  H: number;
  t: number;
  theme?: SkyTheme;
  stars?: number;
  rayPos?: [number, number];
  rayColor?: string;
  rayOpacity?: number;
}> = ({ id, W, H, t, theme = 'space', stars = 90, rayPos, rayColor = '#FFE2B0', rayOpacity = 0.12 }) => {
  const [c0, c1, c2] = SKY_STOPS[theme];
  return (
    <g>
      <defs>
        <linearGradient id={`${id}sky`} x1="0" y1={-H * 0.4} x2="0" y2={H * 0.9} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={c0} />
          <stop offset="56%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </linearGradient>
      </defs>
      <rect x={-1800} y={-1800} width={W + 3600} height={H + 3600} fill={`url(#${id}sky)`} />
      {stars > 0 ? <Stars seed={17 + shotNum(id)} x0={-800} y0={-800} w={W + 1600} h={H + 1000} t={t} n={stars} o={0.85} /> : null}
      {rayPos ? <Rays x={rayPos[0]} y={rayPos[1]} t={t} color={rayColor} o={rayOpacity} len={Math.max(W, H) * 1.4} /> : null}
    </g>
  );
};

/** Smooth horizontal haze band with unique gradient id. */
export const HazeBand: React.FC<{ id: string; y: number; W: number; h?: number; color?: string; o?: number }> = ({
  id, y, W, h = 240, color = SNAKE_PAL.dawnRim, o = 0.3,
}) => (
  <g>
    <defs>
      <linearGradient id={`${id}hz`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={color} stopOpacity={0} />
        <stop offset="50%" stopColor={color} stopOpacity={o} />
        <stop offset="100%" stopColor={color} stopOpacity={0} />
      </linearGradient>
    </defs>
    <rect x={-1600} y={y - h / 2} width={W + 3200} height={h} fill={`url(#${id}hz)`} />
  </g>
);

/** Distant ridged hills / silhouette plane behind GroundPlane. */
export const FarHills: React.FC<{ y: number; W: number; fill: string; rim?: string; seed?: number; amp?: number }> = ({
  y, W, fill, rim, seed = 11, amp = 75,
}) => {
  const pts: string[] = [`M -1400 ${y + 40}`];
  const step = 180;
  let idx = 0;
  for (let x = -1400; x <= W + 1400; x += step) {
    const h = amp * (0.35 + 0.65 * rnd(seed, idx));
    pts.push(`L ${x} ${y - h}`);
    idx++;
  }
  pts.push(`L ${W + 1400} ${y + 40} Z`);
  return (
    <g>
      <path d={pts.join(' ')} fill={fill} />
      {rim ? <path d={pts.slice(0, -1).join(' ')} fill="none" stroke={rim} strokeWidth={2.5} opacity={0.4} /> : null}
    </g>
  );
};

/** Tiny town silhouettes along ground line, flanking edges so Pip's zone stays clean and readable. */
export const TinyTown: React.FC<{ ground: number; W: number; t: number; lit?: boolean; flooded?: boolean }> = ({
  ground, W, t, lit = true, flooded = false,
}) => {
  const bldgs: [number, number, number, boolean][] = [
    [0.05, 58, 52, true],
    [0.1, 44, 78, false],
    [0.145, 62, 64, true],
    [0.195, 38, 42, false],
    [0.74, 52, 68, true],
    [0.79, 44, 92, false],
    [0.84, 66, 56, true],
    [0.9, 50, 74, false],
    [0.945, 42, 46, true],
  ];
  return (
    <g>
      {bldgs.map(([xf, bw, bh, pitched], i) => {
        const bx = xf * W - bw / 2;
        const by = ground - bh;
        const winFlicker = 0.6 + 0.4 * Math.sin(t * 0.08 + i * 2.1);
        return (
          <g key={i}>
            <rect x={bx} y={by} width={bw} height={bh + 6} fill="#141122" stroke={SNAKE_PAL.outline} strokeWidth={3} />
            {pitched ? (
              <polygon
                points={`${bx - 5},${by} ${bx + bw / 2},${by - 22} ${bx + bw + 5},${by}`}
                fill="#1D1830"
                stroke={SNAKE_PAL.outline}
                strokeWidth={3}
              />
            ) : null}
            {lit && i % 2 === 0 ? (
              <g opacity={winFlicker}>
                <rect x={bx + 10} y={by + 12} width={9} height={11} rx={1.5} fill={SNAKE_PAL.dawnGold} />
                <rect x={bx + bw - 19} y={by + 12} width={9} height={11} rx={1.5} fill={SNAKE_PAL.dawnGold} />
              </g>
            ) : null}
          </g>
        );
      })}
      {flooded ? (
        <rect x={-1200} y={ground - 28} width={W + 2400} height={60} fill={SNAKE_PAL.oceanBright} opacity={0.48} />
      ) : null}
    </g>
  );
};

/** Colossal coiled snake mass hanging in the sky (NO face!). */
export const SkyCoilCanopy: React.FC<{
  W: number;
  H: number;
  bottomY: number;
  t: number;
  id: string;
  descend?: number;
  burning?: boolean;
  fullCover?: boolean;
}> = ({ W, H, bottomY, t, id, descend = 0, burning = false, fullCover = false }) => {
  const drop = descend * (18 + 12 * Math.sin(t * 0.05));
  const sway = Math.sin(t * 0.04) * 14;
  const bands = fullCover ? 6 : 4;
  const bandStep = H > W ? 115 : 88;
  const baseY = bottomY + drop;

  return (
    <g transform={`translate(${sway} 0)`}>
      <defs>
        <linearGradient id={`${id}coilg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={SNAKE_PAL.scaleDark} />
          <stop offset="65%" stopColor={SNAKE_PAL.scaleDeep} />
          <stop offset="100%" stopColor={burning ? SNAKE_PAL.moltenOrange : SNAKE_PAL.scaleMid} />
        </linearGradient>
      </defs>
      {/* Massive dome silhouette */}
      <path
        d={`M -600 -400 L ${W + 600} -400 L ${W + 600} ${baseY - 70} Q ${W * 0.5} ${baseY + 85} -600 ${baseY - 70} Z`}
        fill={`url(#${id}coilg)`}
        stroke={SNAKE_PAL.outline}
        strokeWidth={OUTLINE + 1}
      />
      {/* Overlapping thick cylindrical coil loops */}
      {Array.from({ length: bands }).map((_, i) => {
        const cy = baseY - i * bandStep;
        const curve = 68 - i * 8;
        const sShift = (i % 2 === 0 ? 1 : -1) * Math.sin(t * 0.045 + i) * 12;
        return (
          <g key={i} transform={`translate(${sShift} 0)`}>
            <path
              d={`M -500 ${cy - 48} Q ${W * 0.5} ${cy + curve} ${W + 500} ${cy - 48}`}
              fill="none"
              stroke={SNAKE_PAL.outline}
              strokeWidth={10}
              opacity={0.75}
            />
            <path
              d={`M -500 ${cy - 44} Q ${W * 0.5} ${cy + curve + 4} ${W + 500} ${cy - 44}`}
              fill="none"
              stroke={i === 0 ? (burning ? SNAKE_PAL.moltenGold : SNAKE_PAL.dawnRim) : SNAKE_PAL.scaleBright}
              strokeWidth={i === 0 ? 4.5 : 3}
              opacity={i === 0 ? 0.85 : 0.42}
            />
            {/* Repeating scale diamonds along each coil */}
            {Array.from({ length: 14 }).map((__, k) => {
              const sx = (k / 13) * (W + 300) - 150;
              const u = (sx - W * 0.5) / (W * 0.5 + 500);
              const sy = cy - 48 + curve * (1 - u * u) * 0.9 - 28;
              return (
                <polygon
                  key={k}
                  points={`${sx},${sy - 18} ${sx + 24},${sy} ${sx},${sy + 18} ${sx - 24},${sy}`}
                  fill={i % 2 === 0 ? SNAKE_PAL.scaleBright : SNAKE_PAL.scaleMid}
                  opacity={0.28}
                  stroke={SNAKE_PAL.outline}
                  strokeWidth={2}
                />
              );
            })}
          </g>
        );
      })}
      {/* Ominous rim glow at lower belly */}
      <Glow x={W * 0.5} y={baseY + 20} r={W * 0.45} kind={burning ? 'red' : 'warm'} o={burning ? 0.5 : 0.28} />
    </g>
  );
};

/** Animated glowing vector arrow from (x1,y1) to (x2,y2). */
export const GravityArrow: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  t: number;
  color?: string;
  w?: number;
}> = ({ x1, y1, x2, y2, t, color = PALETTE.cyan, w = 8 }) => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
  const len = Math.hypot(dx, dy);
  const pulse = 0.65 + 0.35 * Math.sin(t * 0.18);
  const travel = ((t * 2.2) % 36) / Math.max(40, len);
  const px = lerp(x1, x2, 0.2 + travel * 0.5);
  const py = lerp(y1, y2, 0.2 + travel * 0.5);

  return (
    <g opacity={pulse}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={SNAKE_PAL.outline} strokeWidth={w + 5} strokeLinecap="round" />
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={w} strokeLinecap="round" />
      <g transform={`translate(${x2} ${y2}) rotate(${ang})`}>
        <polygon points={`10,0 -18,-14 -12,0 -18,14`} fill={color} stroke={SNAKE_PAL.outline} strokeWidth={3} strokeLinejoin="round" />
      </g>
      <circle cx={px} cy={py} r={w * 0.75} fill="#FFF" opacity={0.8} />
    </g>
  );
};

/** Reusable dark card / diagram panel with 4px outline and colored rim. */
export const CardPanel: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  t: number;
  color?: string;
  title?: string;
  children?: React.ReactNode;
}> = ({ x, y, w, h, t, color = PALETTE.gold, title, children }) => {
  const s = backOut(clamp(t / 7));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={24} fill={SNAKE_PAL.cardBg} stroke={SNAKE_PAL.outline} strokeWidth={OUTLINE + 2} />
      <rect x={-w / 2 + 5} y={-h / 2 + 5} width={w - 10} height={h - 10} rx={20} fill="none" stroke={color} strokeWidth={2.5} opacity={0.78} />
      {title ? (
        <text x={0} y={-h / 2 + 42} textAnchor="middle" fontFamily={FONTS.ui} fontSize={24} letterSpacing={3} fill={color}>
          {title}
        </text>
      ) : null}
      {children}
    </g>
  );
};

/** Clean prehistoric dinosaur silhouette (no face/eye detail!). */
export const DinoSil: React.FC<{ x: number; y: number; s?: number; flip?: boolean; fill?: string }> = ({
  x, y, s = 1, flip = false, fill = '#1E1B2B',
}) => (
  <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
    <path
      d="M -120 0 Q -80 -12 -52 -32 L -36 -92 Q -28 -118 -8 -122 L 16 -122 Q 24 -114 14 -102 L -14 -96 L -22 -42 Q 15 -55 48 -42 Q 72 -30 85 0 L 68 0 L 62 -18 L 46 0 L 28 0 L 32 -22 Q 0 -16 -24 -18 L -34 0 L -50 0 L -44 -20 Q -84 -10 -120 0 Z"
      fill={fill}
      stroke={SNAKE_PAL.outline}
      strokeWidth={OUTLINE}
      strokeLinejoin="round"
    />
  </g>
);

/** Standard mid-layer stage ground + LightVeil + drifting Dust. */
export const StageMidBase: React.FC<{
  id: string;
  W: number;
  H: number;
  ground: number;
  t: number;
  groundFill?: string;
  rim?: string;
  hillsFill?: string;
  lights?: [number, number, number][];
  veil?: number;
  dust?: number;
}> = ({
  id, W, H, ground, t, groundFill = '#1D1836', rim = '#8DA4D0', hillsFill, lights, veil = 0.28, dust = 34,
}) => (
  <g>
    {hillsFill ? <FarHills y={ground} W={W} fill={hillsFill} rim={rim} /> : null}
    <GroundPlane y={ground} fill={groundFill} rim={rim} />
    <LightVeil id={`${id}veil`} lights={lights ?? [[W * 0.5, ground * 0.55, Math.max(W, H) * 0.45]]} o={veil} />
    {dust > 0 ? <Dust t={t} seed={71 + shotNum(id)} x0={-100} y0={0} w={W + 200} h={H} n={dust} o={0.45} /> : null}
  </g>
);

export type NearKind =
  | 'rooftops'
  | 'trees'
  | 'stars'
  | 'ground'
  | 'bubbles'
  | 'waves'
  | 'ferns'
  | 'sparks'
  | 'rocks'
  | 'boats'
  | 'branches'
  | 'street'
  | 'grass'
  | 'clouds'
  | 'embers'
  | 'streaks'
  | 'shockring'
  | 'peaks'
  | 'earthlimb'
  | 'lava'
  | 'debris'
  | 'pulse'
  | 'cells'
  | 'heat';

/** Edge-only foreground silhouettes for the `near` parallax layer; never obscures Pip or text slots. */
export const NearEdge: React.FC<{ kind: NearKind; W: number; H: number; ground: number; t: number; id: string }> = ({
  kind, W, H, ground, t, id,
}) => {
  const sway = Math.sin(t * 0.05) * 6;

  if (kind === 'stars') {
    return (
      <g>
        <Stars seed={301 + shotNum(id)} x0={-200} y0={-200} w={W + 400} h={H + 400} t={t} n={26} o={0.7} />
      </g>
    );
  }
  if (kind === 'ground') {
    return (
      <g>
        <rect x={-1200} y={ground + 55} width={W + 2400} height={H} fill="#090714" opacity={0.55} />
      </g>
    );
  }
  if (kind === 'rooftops') {
    return (
      <g fill="#0A0816" stroke={SNAKE_PAL.outline} strokeWidth={4}>
        <polygon points={`-200,${H + 200} -200,${ground + 30} ${W * 0.08},${ground - 12} ${W * 0.14},${ground + 60} ${W * 0.14},${H + 200}`} />
        <polygon points={`${W * 0.87},${H + 200} ${W * 0.87},${ground + 45} ${W * 0.94},${ground - 18} ${W + 200},${ground + 25} ${W + 200},${H + 200}`} />
      </g>
    );
  }
  if (kind === 'trees' || kind === 'ferns' || kind === 'grass' || kind === 'branches') {
    const col = kind === 'ferns' ? '#0C261E' : '#0B1218';
    return (
      <g transform={`translate(${sway} 0)`} fill={col} stroke={SNAKE_PAL.outline} strokeWidth={3.5}>
        <path d={`M -160 ${H + 100} L -160 ${ground - 90} Q ${W * 0.08} ${ground - 40} ${W * 0.11} ${ground + 90} L ${W * 0.11} ${H + 100} Z`} />
        <path d={`M ${W + 160} ${H + 100} L ${W + 160} ${ground - 110} Q ${W * 0.92} ${ground - 55} ${W * 0.89} ${ground + 90} L ${W * 0.89} ${H + 100} Z`} />
      </g>
    );
  }
  if (kind === 'rocks' || kind === 'peaks' || kind === 'lava') {
    const col = kind === 'lava' ? '#2A0E0C' : '#0E0D18';
    return (
      <g fill={col} stroke={SNAKE_PAL.outline} strokeWidth={4}>
        <polygon points={`-150,${H + 100} -80,${ground - 30} ${W * 0.11},${ground + 48} ${W * 0.14},${H + 100}`} />
        <polygon points={`${W * 0.86},${H + 100} ${W * 0.9},${ground + 25} ${W + 90},${ground - 42} ${W + 150},${H + 100}`} />
      </g>
    );
  }
  if (kind === 'bubbles' || kind === 'cells') {
    const fill = kind === 'cells' ? '#B82B3A' : '#8CE2FF';
    return (
      <g>
        {Array.from({ length: 14 }).map((_, i) => {
          const left = i % 2 === 0;
          const bx = left ? W * (0.03 + rnd(12, i) * 0.09) : W * (0.88 + rnd(13, i) * 0.09);
          const by = ((H - t * (1.2 + rnd(14, i) * 1.6) + rnd(15, i) * H) % H + H) % H;
          const br = 8 + rnd(16, i) * 18;
          return <circle key={i} cx={bx} cy={by} r={br} fill={fill} opacity={0.35} stroke={SNAKE_PAL.outline} strokeWidth={2.5} />;
        })}
      </g>
    );
  }
  if (kind === 'waves' || kind === 'boats') {
    return (
      <g transform={`translate(${Math.sin(t * 0.08) * 18} 0)`}>
        <path
          d={`M -300 ${ground + 95} Q ${W * 0.25} ${ground + 48} ${W * 0.5} ${ground + 90} T ${W + 300} ${ground + 80} L ${W + 300} ${H + 200} L -300 ${H + 200} Z`}
          fill="#07192E"
          stroke={SNAKE_PAL.oceanFoam}
          strokeWidth={3}
          opacity={0.85}
        />
        {kind === 'boats' ? (
          <g transform={`translate(${W * 0.1} ${ground + 52}) rotate(${Math.sin(t * 0.09) * 5})`}>
            <polygon points="-40,0 40,0 26,22 -28,22" fill="#182234" stroke={SNAKE_PAL.outline} strokeWidth={3} />
          </g>
        ) : null}
      </g>
    );
  }
  if (kind === 'sparks' || kind === 'embers') {
    return (
      <g style={{ mixBlendMode: 'screen' }}>
        {Array.from({ length: 18 }).map((_, i) => {
          const sx = i % 2 === 0 ? W * (0.02 + rnd(21, i) * 0.1) : W * (0.88 + rnd(22, i) * 0.1);
          const sy = ((H - t * (2.5 + rnd(23, i) * 2.5) + rnd(24, i) * H) % H + H) % H;
          return <circle key={i} cx={sx} cy={sy} r={3 + rnd(25, i) * 4} fill={SNAKE_PAL.moltenGold} opacity={0.75} />;
        })}
      </g>
    );
  }
  if (kind === 'streaks') {
    return (
      <g opacity={0.35}>
        {Array.from({ length: 8 }).map((_, i) => {
          const sideX = i % 2 === 0 ? W * 0.06 : W * 0.94;
          const sy = ((t * 14 + i * 160) % (H + 200)) - 100;
          return <line key={i} x1={sideX} y1={sy} x2={sideX} y2={sy + 90} stroke="#A8D8FF" strokeWidth={4} strokeLinecap="round" />;
        })}
      </g>
    );
  }
  if (kind === 'debris' || kind === 'clouds' || kind === 'earthlimb' || kind === 'shockring') {
    return (
      <g>
        <ellipse cx={W * 0.07} cy={H * 0.65 + sway} rx={90} ry={28} fill="#141326" opacity={0.55} />
        <ellipse cx={W * 0.93} cy={H * 0.72 - sway} rx={95} ry={30} fill="#141326" opacity={0.55} />
      </g>
    );
  }
  if (kind === 'pulse' || kind === 'heat') {
    const col = kind === 'pulse' ? SNAKE_PAL.moltenRed : SNAKE_PAL.moltenOrange;
    return (
      <g opacity={0.45}>
        <line x1={0} y1={H - 36} x2={W} y2={H - 36} stroke={col} strokeWidth={4} strokeDasharray="16 14" strokeDashoffset={-t * 4} />
      </g>
    );
  }
  // street
  return (
    <g fill="#0A0914" stroke={SNAKE_PAL.outline} strokeWidth={3}>
      <rect x={-200} y={ground + 68} width={W + 400} height={H} />
      <rect x={W * 0.05} y={ground - 180} width={14} height={260} />
      <rect x={W * 0.93} y={ground - 180} width={14} height={260} />
    </g>
  );
};
