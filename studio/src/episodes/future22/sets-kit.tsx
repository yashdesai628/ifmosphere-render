// Shared layered set stage builders and recurring visual primitives for Future22.
// Ensures every set implements far/mid/near depth layers, >=3 mid tonal planes, pale rim floor, LightVeil, and both 16:9 & 9:16 framing.
import React from 'react';
import { clamp, lerp, easeOut, backOut, rnd } from '../../engine/anim';
import { Glow, LightVeil, Dust, Cone } from '../../engine/light';
import { Stars, Rays, DuskSky, NightSky, Bokeh, Skyline } from '../../engine/kit';
import { BrandChip, BrandLabel, GroundPlane, PALETTE, FONTS } from '../../brand';
import type { SetProps } from './render';

export const C = {
  bg: '#080614',
  navy: '#0D0A1E',
  slate: '#1A1635',
  panel: '#231E44',
  ink: '#121019',
  cyan: '#39E5FF',
  gold: '#F2B33D',
  amber: '#FFB15A',
  red: '#FF4D5A',
  teal: '#2FB7A6',
  cream: '#F6EFE3',
  rim: '#C8D8F8',
  grey: '#A8B2C8',
};

export type FarTheme = 'navy' | 'earth' | 'dusk' | 'cabin' | 'rings' | 'dawn';
export type NearTheme = 'dust' | 'stars' | 'leaves' | 'bokeh' | 'streaks' | 'gantry' | 'vr';

export const layoutFor = (W: number, H: number, ground: number, side: 'left' | 'right' = 'right') => {
  const vert = H > W;
  const k = Math.min(W, H) / 1080;
  return {
    vert,
    k,
    hx: vert ? W * 0.5 : side === 'left' ? W * 0.23 : W * 0.77,
    hy: vert ? H * 0.43 : H * 0.51,
    gx: vert ? (side === 'left' ? W * 0.2 : W * 0.8) : side === 'left' ? W * 0.18 : W * 0.8,
    ground,
  };
};

/** Far depth layer: sky, stars, slow light rays, distant Earth/skyline/rings, plus sp.tod/sp.alarm overrides. */
export const FarLayer: React.FC<{
  pr: SetProps;
  theme: FarTheme;
  earthR?: number;
  ringsColor?: string;
}> = ({ pr, theme, earthR = 54, ringsColor = C.cyan }) => {
  const { t, W, H, ground, id, sp } = pr;
  const tod = (sp.tod as string | undefined) ?? theme;
  const alarm = Boolean(sp.alarm) || Boolean(sp.damage);
  const bright = (sp.light as number | undefined) ?? 1;
  const x0 = -1600;
  const y0 = -1600;
  const w = W + 3200;
  const h = H + 3200;
  const vert = H > W;
  const sx = vert ? W * 0.78 : W * 0.76;
  const sy = vert ? H * 0.22 : H * 0.26;

  return (
    <g>
      {tod === 'dusk' ? (
        <DuskSky id={`${id}dusk`} x0={x0} y0={y0} w={w} h={h} horizonY={ground} red={alarm ? 0.6 : 0} />
      ) : tod === 'dawn' ? (
        <g>
          <defs>
            <linearGradient id={`${id}dawn`} x1="0" y1={-400} x2="0" y2={ground + 80} gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#09071A" />
              <stop offset="55%" stopColor="#26173B" />
              <stop offset="100%" stopColor="#944732" />
            </linearGradient>
          </defs>
          <rect x={x0} y={y0} width={w} height={h} fill={`url(#${id}dawn)`} />
        </g>
      ) : tod === 'earth' || tod === 'navy' ? (
        <NightSky id={`${id}night`} x0={x0} y0={y0} w={w} h={h} horizonY={ground + 180} />
      ) : (
        <rect x={x0} y={y0} width={w} height={h} fill={C.bg} />
      )}

      <Stars seed={41 + id.length * 7} x0={-1200} y0={-1200} w={W + 2400} h={ground + 1100} t={t} n={115} o={0.85 * bright} />

      {tod === 'navy' || tod === 'dawn' ? (
        <g>
          <Glow x={sx} y={sy} r={340} kind={alarm ? 'red' : tod === 'dawn' ? 'warm' : 'cool'} o={0.45 * bright} />
          <Rays x={sx} y={sy} t={t} len={2200} n={14} o={0.14 * bright} color={tod === 'dawn' ? C.amber : '#A6C8FF'} />
        </g>
      ) : null}

      {tod === 'earth' ? (
        <g transform={`translate(${vert ? W * 0.22 : W * 0.19} ${vert ? H * 0.22 : H * 0.28})`}>
          <Glow x={0} y={0} r={earthR * 3.1} kind="cool" o={0.52 * bright} />
          <circle r={earthR} fill="#1E5EA8" stroke={C.ink} strokeWidth={3.5} />
          <path d={`M ${-earthR * 0.5} ${-earthR * 0.2} Q 0 ${-earthR * 0.45} ${earthR * 0.3} ${earthR * 0.1} Q ${-earthR * 0.1} ${earthR * 0.4} ${-earthR * 0.5} ${-earthR * 0.2} Z`} fill={C.teal} opacity={0.85} />
          <circle r={earthR} fill="none" stroke={C.cyan} strokeWidth={2.5} opacity={0.6} />
        </g>
      ) : null}

      {tod === 'dusk' ? (
        <g opacity={0.75}>
          <Skyline y={ground + 10} seed={83} color="#1A1132" h={vert ? 190 : 145} />
        </g>
      ) : null}

      {tod === 'cabin' ? (
        <g>
          {/* Ship bulkhead wall frames and twin viewport panes */}
          <rect x={-1200} y={-1200} width={W + 2400} height={H + 2400} fill="#0B0E1D" opacity={0.65} />
          {[-0.25, 0.25, 0.75, 1.25].map((fx, i) => (
            <g key={i} transform={`translate(${W * fx} ${vert ? H * 0.36 : H * 0.34})`}>
              <rect x={-180} y={-130} width={360} height={260} rx={28} fill="#070A18" stroke="#2D3759" strokeWidth={10} />
              <Stars seed={200 + i} x0={-165} y0={-115} w={330} h={230} t={t} n={24} o={0.9} />
            </g>
          ))}
        </g>
      ) : null}

      {tod === 'rings' ? (
        <g transform={`translate(${W * 0.5} ${vert ? H * 0.43 : H * 0.47})`}>
          <Glow x={0} y={0} r={420} kind={alarm ? 'red' : 'cool'} o={0.32 * bright} />
          {[190, 290, 390, 500].map((rr, i) => (
            <circle
              key={i}
              r={rr * (vert ? 0.85 : 1)}
              fill="none"
              stroke={i % 2 === 0 ? ringsColor : C.gold}
              strokeWidth={2.5}
              opacity={0.22 - i * 0.03}
              strokeDasharray={i % 2 === 0 ? '18 14' : '6 10'}
              transform={`rotate(${t * (i % 2 === 0 ? 0.16 : -0.12)})`}
            />
          ))}
        </g>
      ) : null}

      {alarm ? (
        <rect x={x0} y={y0} width={w} height={h} fill={C.red} opacity={0.07 + 0.04 * Math.sin(t / 6)} />
      ) : null}
    </g>
  );
};

/** Mid depth layer wrapper: back architectural plane, shot hero children, pale-rim ground plane, and LightVeil. */
export const MidLayer: React.FC<{
  pr: SetProps;
  floorColor?: string;
  rimColor?: string;
  backBandColor?: string;
  lights?: [number, number, number][];
  veil?: number;
  children?: React.ReactNode;
}> = ({
  pr,
  floorColor = '#181430',
  rimColor = C.rim,
  backBandColor = '#120E24',
  lights,
  veil = 0.34,
  children,
}) => {
  const { W, H, ground, id, t, sp } = pr;
  const vert = H > W;
  const poolLights: [number, number, number][] = lights ?? (vert
    ? [[W * 0.5, H * 0.42, 660], [W * 0.5, H * 0.68, 620]]
    : [[W * 0.3, H * 0.54, 720], [W * 0.74, H * 0.52, 720]]);
  const damaged = Boolean(sp.damage);
  return (
    <g>
      {/* Plane 1: back architectural sill / distant plateau horizon */}
      <path
        d={`M -1400 ${ground} L -600 ${ground - 90} L 200 ${ground - 55} L 920 ${ground - 110} L 1650 ${ground - 60} L 2600 ${ground - 95} L 3400 ${ground} Z`}
        fill={backBandColor}
        opacity={0.78}
      />
      {/* Plane 3: flat ground plane with pale rim line */}
      <GroundPlane y={ground} fill={floorColor} rim={rimColor} />
      {/* Subtle floor perspective lines */}
      <g opacity={0.14} stroke={rimColor} strokeWidth={2}>
        {[-0.2, 0.2, 0.5, 0.8, 1.2].map((fx, i) => (
          <line key={i} x1={W * fx} y1={ground} x2={W * (0.5 + (fx - 0.5) * 1.9)} y2={H + 500} />
        ))}
      </g>
      {/* Plane 2: hero mid-stage props & diagrams */}
      {children}
      {damaged ? (
        <path
          d={`M ${W * 0.12} ${ground + 20} L ${W * 0.28} ${ground + 65} L ${W * 0.44} ${ground + 35}`}
          stroke={C.red}
          strokeWidth={3.5}
          fill="none"
          opacity={0.55 + 0.2 * Math.sin(t / 5)}
        />
      ) : null}
      <LightVeil id={`${id}veil`} lights={poolLights} o={veil} />
    </g>
  );
};

/** Near foreground edge layer: dust motes, edge streaks, leaves, bokeh, or gantry silhouettes kept clear of center & Pip. */
export const NearLayer: React.FC<{ pr: SetProps; theme: NearTheme }> = ({ pr, theme }) => {
  const { t, W, H, id } = pr;
  const edgeW = W * 0.11;
  return (
    <g>
      {theme === 'dust' || theme === 'streaks' ? <Dust t={t} seed={91 + id.length} x0={-80} y0={40} w={W + 160} h={H - 80} n={34} o={0.52} /> : null}
      {theme === 'streaks' ? (
        <g opacity={0.45}>
          {[0.05, 0.94].map((fx, i) => {
            const x = W * fx;
            const y = ((t * (14 + i * 5) + i * 400) % (H + 300)) - 150;
            return <line key={i} x1={x} y1={y} x2={x} y2={y + 130} stroke={C.cyan} strokeWidth={3} strokeLinecap="round" />;
          })}
        </g>
      ) : null}
      {theme === 'stars' ? (
        <g>
          <Stars seed={311 + id.length} x0={-120} y0={40} w={edgeW + 100} h={H - 80} t={t} n={18} o={0.85} />
          <Stars seed={411 + id.length} x0={W - edgeW} y0={40} w={edgeW + 100} h={H - 80} t={t} n={18} o={0.85} />
        </g>
      ) : null}
      {theme === 'leaves' ? (
        <g>
          {Array.from({ length: 10 }).map((_, i) => {
            const leftSide = i % 2 === 0;
            const bx = leftSide ? rnd(19, i) * edgeW : W - rnd(23, i) * edgeW;
            const by = ((rnd(29, i) * H + t * (2.5 + (i % 3))) % (H + 120)) - 60;
            return (
              <ellipse
                key={i}
                cx={bx + Math.sin(t / 12 + i) * 18}
                cy={by}
                rx={11}
                ry={5}
                transform={`rotate(${t * 2 + i * 35} ${bx} ${by})`}
                fill={i % 3 === 0 ? C.amber : '#D96B43'}
                stroke={C.ink}
                strokeWidth={2}
                opacity={0.75}
              />
            );
          })}
        </g>
      ) : null}
      {theme === 'bokeh' ? (
        <g opacity={0.7}>
          <Bokeh seed={501 + id.length} n={5} x0={-40} y0={H * 0.15} w={edgeW} h={H * 0.75} t={t} o={0.25} />
          <Bokeh seed={601 + id.length} n={5} x0={W - edgeW} y0={H * 0.15} w={edgeW + 40} h={H * 0.75} t={t} o={0.25} />
        </g>
      ) : null}
      {theme === 'gantry' ? (
        <g fill="#070511" opacity={0.88}>
          <rect x={-160} y={-200} width={edgeW * 0.7 + 160} height={H + 400} />
          <rect x={W - edgeW * 0.7} y={-200} width={edgeW * 0.7 + 160} height={H + 400} />
        </g>
      ) : null}
      {theme === 'vr' ? (
        <g stroke={C.cyan} strokeWidth={2.5} opacity={0.45}>
          <path d={`M ${edgeW * 0.4} ${H * 0.18} L ${edgeW * 0.4} ${H * 0.88}`} strokeDasharray="12 10" />
          <path d={`M ${W - edgeW * 0.4} ${H * 0.18} L ${W - edgeW * 0.4} ${H * 0.88}`} strokeDasharray="12 10" />
        </g>
      ) : null}
    </g>
  );
};

/** Glowing warm/violet house doorway on porch with optional faceless twin coat silhouette. */
export const DoorwayTwinVisual: React.FC<{
  t: number;
  x: number;
  ground: number;
  k: number;
  aged?: boolean;
  empty?: boolean;
  stranger?: boolean;
}> = ({ t, x, ground, k, aged = false, empty = false, stranger = false }) => {
  const glowCol = stranger ? '#9E6BFF' : C.amber;
  const pop = backOut(clamp(t / 9));
  return (
    <g transform={`translate(${x} ${ground}) scale(${k * pop})`}>
      <Glow x={0} y={-150} r={240} kind={stranger ? 'cool' : 'warm'} o={0.5} />
      {/* House facade slice */}
      <rect x={-118} y={-320} width={236} height={320} rx={6} fill="#1B1732" stroke={C.ink} strokeWidth={4} />
      <polygon points="-132,-318 0,-395 132,-318" fill="#131024" stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
      {/* Warm or violet doorway threshold */}
      <rect x={-56} y={-236} width={112} height={236} rx={4} fill={glowCol} stroke={C.ink} strokeWidth={4} opacity={0.92} />
      <Cone d="M -56 0 L 56 0 L 145 140 L -145 140 Z" o={stranger ? 0.16 : 0.34} />
      {/* Porch step */}
      <rect x={-86} y={-14} width={172} height={16} rx={3} fill="#2A2447" stroke={C.ink} strokeWidth={3.5} />
      {/* Faceless coat silhouette (aged twin has gentle stoop & cane silhouette; never Pip-like) */}
      {!empty ? (
        <g transform={`translate(${aged ? -6 : 4} 0)`}>
          <path
            d={
              aged
                ? 'M -24 0 L -22 -136 C -22 -156 -12 -166 2 -166 C 14 -166 20 -154 18 -136 L 26 0 Z'
                : 'M -20 0 L -20 -152 C -20 -170 -10 -180 0 -180 C 10 -180 20 -170 20 -152 L 20 0 Z'
            }
            fill="#120F20"
            stroke={C.ink}
            strokeWidth={3.5}
          />
          <ellipse cx={aged ? 4 : 0} cy={aged ? -178 : -196} rx={15} ry={17} fill="#120F20" stroke={C.ink} strokeWidth={3} />
          <path
            d={aged ? 'M -20 -140 C -18 -160 -8 -166 2 -166' : 'M -18 -155 C -16 -174 -8 -180 0 -180'}
            stroke={glowCol}
            strokeWidth={3}
            fill="none"
            opacity={0.75}
          />
          {aged ? <line x1={26} y1={-82} x2={34} y2={0} stroke="#C8C4D8" strokeWidth={4} strokeLinecap="round" /> : null}
        </g>
      ) : null}
    </g>
  );
};

/** Relativistic speed or gamma circular dial gauge. */
export const GaugeVisual: React.FC<{
  t: number;
  p: number;
  x: number;
  y: number;
  k: number;
  pct: number;
  valueText: string;
  subText: string;
  accent?: string;
}> = ({ t, p, x, y, k, pct, valueText, subText, accent = C.cyan }) => {
  const pop = backOut(clamp(t / 9));
  const sweep = easeOut(clamp(p * 1.4)) * pct;
  const ang = lerp(-130, 130, clamp(sweep / 100));
  return (
    <g transform={`translate(${x} ${y}) scale(${k * pop})`}>
      <Glow x={0} y={0} r={210} kind={accent === C.red ? 'red' : 'cool'} o={0.45} />
      <circle r={138} fill="#120F28" stroke={C.ink} strokeWidth={4.5} />
      <path d="M -98 76 A 118 118 0 1 1 98 76" fill="none" stroke="#282348" strokeWidth={18} strokeLinecap="round" />
      <path
        d="M -98 76 A 118 118 0 1 1 98 76"
        fill="none"
        stroke={accent}
        strokeWidth={14}
        strokeLinecap="round"
        strokeDasharray={`${(sweep / 100) * 510} 600`}
      />
      <line x1={0} y1={0} x2={0} y2={-94} transform={`rotate(${ang + Math.sin(t / 3) * (pct > 95 ? 1.8 : 0.4)})`} stroke={C.red} strokeWidth={6} strokeLinecap="round" />
      <circle r={12} fill={C.gold} stroke={C.ink} strokeWidth={3.5} />
      <text y={44} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={32} fill={PALETTE.gold}>
        {valueText}
      </text>
      <text y={74} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.cream} letterSpacing={2}>
        {subText}
      </text>
    </g>
  );
};

/** Count-up gold/cyan card anchored in world space. */
export const CounterCard: React.FC<{
  t: number;
  p: number;
  x: number;
  y: number;
  k: number;
  from: number;
  to: number;
  decimals?: number;
  suffix: string;
  label: string;
  color?: string;
}> = ({ t, p, x, y, k, from, to, decimals = 1, suffix, label, color = C.gold }) => {
  const pop = backOut(clamp(t / 8));
  const val = lerp(from, to, easeOut(clamp(p * 1.35)));
  return (
    <g transform={`translate(${x} ${y}) scale(${k * pop})`}>
      <Glow x={0} y={0} r={190} kind={color === C.red ? 'red' : color === C.cyan ? 'cool' : 'warm'} o={0.42} />
      <rect x={-160} y={-68} width={320} height={136} rx={18} fill="#14102B" stroke={C.ink} strokeWidth={4.5} />
      <rect x={-152} y={-60} width={304} height={120} rx={14} fill="none" stroke={color} strokeWidth={3} opacity={0.85} />
      <text y={-18} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.cream} letterSpacing={3}>
        {label}
      </text>
      <text y={36} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={48} fill={color === C.cyan ? PALETTE.cyan : color === C.red ? PALETTE.red : PALETTE.gold}>
        {`${val.toFixed(decimals)}${suffix}`}
      </text>
    </g>
  );
};

/** Animated comparison bar pair (e.g. 1 YR ship vs 22.4 YRS Earth). */
export const CompareBars: React.FC<{
  t: number;
  p: number;
  x: number;
  y: number;
  k: number;
  leftVal: number;
  rightVal: number;
  leftLabel: string;
  rightLabel: string;
  maxVal?: number;
}> = ({ t, p, x, y, k, leftVal, rightVal, leftLabel, rightLabel, maxVal = 24 }) => {
  const pop = backOut(clamp(t / 9));
  const grow = easeOut(clamp(p * 1.3));
  const h1 = Math.max(26, (leftVal / maxVal) * 240 * grow);
  const h2 = Math.max(26, (rightVal / maxVal) * 240 * grow);
  return (
    <g transform={`translate(${x} ${y}) scale(${k * pop})`}>
      <rect x={-155} y={-160} width={310} height={310} rx={18} fill="#120F26" stroke={C.ink} strokeWidth={4} />
      <line x1={-120} y1={95} x2={120} y2={95} stroke={C.rim} strokeWidth={3} opacity={0.5} />
      <rect x={-95} y={95 - h1} width={66} height={h1} rx={8} fill={C.cyan} stroke={C.ink} strokeWidth={3.5} />
      <rect x={28} y={95 - h2} width={66} height={h2} rx={8} fill={C.gold} stroke={C.ink} strokeWidth={3.5} />
      <BrandLabel x={-62} y={130} t={t} text={leftLabel} size={22} color={PALETTE.cyan} />
      <BrandLabel x={61} y={130} t={t} text={rightLabel} size={22} color={PALETTE.gold} />
    </g>
  );
};

/** Glowing spacetime / gamma plot card with easeOut animated curve. */
export const CurveBoard: React.FC<{
  t: number;
  p: number;
  x: number;
  y: number;
  k: number;
  label: string;
  peakText: string;
  explosive?: boolean;
}> = ({ t, p, x, y, k, label, peakText, explosive = true }) => {
  const pop = backOut(clamp(t / 9));
  const prog = easeOut(clamp(p * 1.35));
  return (
    <g transform={`translate(${x} ${y}) scale(${k * pop})`}>
      <Glow x={40} y={-20} r={220} kind="cool" o={0.35} />
      <rect x={-185} y={-145} width={370} height={290} rx={18} fill="#110E24" stroke={C.ink} strokeWidth={4.5} />
      {/* Subtle grid */}
      {[-80, -20, 40].map((gy, i) => (
        <line key={i} x1={-145} y1={gy} x2={145} y2={gy} stroke="#28234A" strokeWidth={2} />
      ))}
      <path d="M -145 -105 L -145 95 L 150 95" stroke={C.rim} strokeWidth={3.5} fill="none" />
      <path
        d={explosive ? 'M -140 86 Q 10 80 65 25 Q 110 -35 128 -105' : 'M -140 86 Q -20 68 130 12'}
        fill="none"
        stroke={C.gold}
        strokeWidth={6}
        strokeLinecap="round"
        strokeDasharray={`${prog * 440} 460`}
      />
      <circle cx={lerp(-140, 128, prog)} cy={explosive ? lerp(86, -105, prog * prog) : lerp(86, 12, prog)} r={9} fill={C.red} stroke={C.ink} strokeWidth={3} />
      <BrandChip x={-45} y={-110} t={t} text={label} color={PALETTE.cyan} />
      <BrandChip x={78} y={-68} t={t} text={peakText} color={PALETTE.gold} />
    </g>
  );
};

/** Glowing oscilloscope / ECG / signal waveform bezel. */
export const WaveMonitor: React.FC<{ t: number; x: number; y: number; k: number; label: string; color?: string; bpm?: boolean }> = ({
  t,
  x,
  y,
  k,
  label,
  color = C.cyan,
  bpm = true,
}) => {
  const pop = backOut(clamp(t / 8));
  const scan = ((t * 7) % 240) - 120;
  return (
    <g transform={`translate(${x} ${y}) scale(${k * pop})`}>
      <Glow x={0} y={0} r={175} kind="cool" o={0.38} />
      <rect x={-165} y={-100} width={330} height={200} rx={16} fill="#0D1024" stroke={C.ink} strokeWidth={4.5} />
      <rect x={-145} y={-74} width={290} height={132} rx={10} fill="#070A18" stroke={color} strokeWidth={2.5} />
      <path
        d={
          bpm
            ? 'M -135 0 L -75 0 L -58 -42 L -42 36 L -24 -12 L 35 0 L 52 -42 L 68 36 L 86 -12 L 135 0'
            : 'M -135 0 Q -95 -36 -55 0 T 25 0 T 105 0 L 135 0'
        }
        fill="none"
        stroke={color}
        strokeWidth={4.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={scan} cy={0} r={7} fill={C.cream} opacity={0.9} />
      <text y={84} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.gold} letterSpacing={2}>
        {label}
      </text>
    </g>
  );
};

/** Heavy outlined vault padlock over a glowing ring (e.g. "PAST LOCKED"). */
export const PadlockVisual: React.FC<{ t: number; x: number; y: number; k: number; label: string }> = ({ t, x, y, k, label }) => {
  const pop = backOut(clamp(t / 9));
  return (
    <g transform={`translate(${x} ${y}) scale(${k * pop})`}>
      <Glow x={0} y={0} r={170} kind="red" o={0.42} />
      <circle r={116} fill="none" stroke={C.cyan} strokeWidth={4} strokeDasharray="10 8" opacity={0.5} transform={`rotate(${t * 0.4})`} />
      <path d="M -38 -24 L -38 -66 A 38 38 0 0 1 38 -66 L 38 -24" fill="none" stroke="#9AA7C7" strokeWidth={16} strokeLinecap="round" />
      <path d="M -38 -24 L -38 -66 A 38 38 0 0 1 38 -66 L 38 -24" fill="none" stroke={C.ink} strokeWidth={4} strokeLinecap="round" />
      <rect x={-64} y={-28} width={128} height={96} rx={14} fill="#252142" stroke={C.ink} strokeWidth={4.5} />
      <circle cx={0} cy={12} r={12} fill={C.red} stroke={C.ink} strokeWidth={3} />
      <polygon points="-6,18 6,18 9,42 -9,42" fill={C.red} stroke={C.ink} strokeWidth={2.5} />
      <BrandChip x={0} y={96} t={t} text={label} color={PALETTE.red} />
    </g>
  );
};

/** Clean orbital ring system with moving satellite/ship blips. */
export const OrbitRingSystem: React.FC<{
  t: number;
  x: number;
  y: number;
  k: number;
  count?: number;
  chipText?: string;
  chipColor?: string;
}> = ({ t, x, y, k, count = 3, chipText, chipColor = PALETTE.cyan }) => {
  const pop = backOut(clamp(t / 9));
  return (
    <g transform={`translate(${x} ${y}) scale(${k * pop})`}>
      <Glow x={0} y={0} r={180} kind="cool" o={0.45} />
      <circle r={54} fill="#1E5EA8" stroke={C.ink} strokeWidth={4} />
      <path d="M -26 -14 Q 6 -32 24 8 Q -6 28 -26 -14 Z" fill={C.teal} />
      <ellipse rx={155} ry={62} transform="rotate(-18)" fill="none" stroke={C.cyan} strokeWidth={3.5} opacity={0.75} />
      <ellipse rx={125} ry={48} transform="rotate(22)" fill="none" stroke={C.gold} strokeWidth={2.5} opacity={0.55} />
      {Array.from({ length: count }).map((_, i) => {
        const ang = t * 0.03 + (i * Math.PI * 2) / count;
        const sx = Math.cos(ang) * 155;
        const sy = Math.sin(ang) * 62;
        return (
          <g key={i} transform={`rotate(-18) translate(${sx} ${sy})`}>
            <rect x={-12} y={-7} width={24} height={14} rx={3} fill={C.gold} stroke={C.ink} strokeWidth={2.5} />
            <rect x={-26} y={-3} width={12} height={6} fill={C.cyan} />
            <rect x={14} y={-3} width={12} height={6} fill={C.cyan} />
          </g>
        );
      })}
      {chipText ? <BrandChip x={0} y={118} t={t} text={chipText} color={chipColor} /> : null}
    </g>
  );
};

/** Helper to compose any 3-layer set concisely with guaranteed far/mid/near separation. */
export const makeSet = (
  far: FarTheme,
  near: NearTheme,
  midDraw: (pr: SetProps) => React.ReactNode,
  opts: { floor?: string; rim?: string; veil?: number; earthR?: number } = {},
): React.FC<SetProps> => (pr) => {
  if (pr.layer === 'far') return <FarLayer pr={pr} theme={far} earthR={opts.earthR} />;
  if (pr.layer === 'near') return <NearLayer pr={pr} theme={near} />;
  return (
    <MidLayer pr={pr} floorColor={opts.floor} rimColor={opts.rim} veil={opts.veil}>
      {midDraw(pr)}
    </MidLayer>
  );
};
