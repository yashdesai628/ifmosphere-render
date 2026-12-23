import React from 'react';
import { BrandChip, FONTS, GroundPlane, PALETTE } from '../../brand';
import { clamp, easeInOut, easeOut, lerp } from '../../engine/anim';
import { Rays } from '../../engine/kit';
import { Cone, Dust, Glow, LightVeil } from '../../engine/light';
import { CoatProp, CounterProp, EarthProp, SunProp, ThermoProp } from './props';
import type { SetProps } from './render';
import {
  DeepSpaceFar,
  DiagramCard,
  GradientSky,
  INK,
  NearCornerSilhouettes,
  NearOrbitEdge,
  SnowField,
  StageFloor,
  byLayer,
  layoutFor,
  shotMeta,
} from './sets-shared';

/** 17. Compare set: unequal comparison bars (3%, 7% vs 50%, speeds, seasons). */
const CompareSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const L = layoutFor(W, H);
  const { num, seed } = shotMeta(id, sp);
  const y = L.vert ? 0.44 * H : 0.34 * H;
  const cw = L.vert ? 760 : 820;
  const ch = L.vert ? 270 : 196;
  const grow = easeOut(clamp(p / 0.55));
  const mode = num === 78 ? 'speed' : num === 89 || num === 90 ? 'seasons' : 'tilt';

  const rows: { label: string; pct: number; val: string; col: string }[] =
    mode === 'speed'
      ? [
          { label: 'JULY SPEED', pct: 0.72, val: '29.3 KM/S', col: PALETTE.sky },
          { label: 'JAN SPEED', pct: 0.88, val: '30.3 KM/S', col: PALETTE.gold },
          { label: 'BOOST', pct: 0.25, val: '+1.0 KM/S', col: PALETTE.orange },
        ]
      : mode === 'seasons'
        ? [
            { label: 'WINTER (N)', pct: 0.62, val: '89 DAYS', col: PALETTE.cyan },
            { label: 'AUTUMN (N)', pct: 0.68, val: '90 DAYS', col: PALETTE.sky },
            { label: 'SUMMER (N)', pct: 0.88, val: '94 DAYS', col: PALETTE.orange },
          ]
        : [
            { label: 'DISTANCE', pct: 0.08, val: '3%', col: PALETTE.cyan },
            { label: 'SUNLIGHT', pct: 0.16, val: '7%', col: PALETTE.gold },
            { label: 'TILT SWING', pct: 0.92, val: '~50%', col: PALETTE.orange },
          ];

  return byLayer(
    layer,
    <DeepSpaceFar t={t} W={W} H={H} seed={seed} id={id} topCol="#070513" botCol="#131834" />,
    <g>
      <DiagramCard x={L.cx} y={y} w={cw} h={ch} border={PALETTE.gold} fill="#10152B">
        {rows.map((r, i) => {
          const ry = (i - 1) * (L.vert ? 72 : 52);
          const barMax = cw - 390;
          const bw = Math.max(18, barMax * r.pct * grow);
          return (
            <g key={i} transform={`translate(${-cw / 2 + 30} ${ry})`}>
              <text x={0} y={8} fontFamily={FONTS.ui} fontWeight={700} fontSize={20} fill={PALETTE.cream}>
                {r.label}
              </text>
              <rect x={185} y={-14} width={barMax} height={26} rx={10} fill="#1B2342" />
              <rect x={185} y={-14} width={bw} height={26} rx={10} fill={r.col} stroke={INK} strokeWidth={3} />
              <text x={185 + barMax + 20} y={8} fontFamily={FONTS.ui} fontWeight={700} fontSize={22} fill={r.col}>
                {r.val}
              </text>
            </g>
          );
        })}
      </DiagramCard>

      <StageFloor ground={ground} fill="#10152B" rim="#7C92CC" />
      <Dust t={t} seed={seed + 3} x0={100} y0={160} w={W - 200} h={ground - 160} n={26} o={0.45} />
      <LightVeil id={`${id}lv`} lights={[[L.cx, y, 420], [L.cx, ground - 150, 440]]} o={0.34} />
    </g>,
    <NearCornerSilhouettes W={W} H={H} ground={ground} fill="#080B1A" rim="#485B94" />,
  );
};

/** 18. Light spread set: diverging rays and 1x1 vs 2x2 inverse-square grid squares. */
const LightspreadSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, sp, id }) => {
  const L = layoutFor(W, H);
  const { seed } = shotMeta(id, sp);
  const y = L.vert ? 0.44 * H : 0.36 * H;
  const sunX = L.vert ? 0.16 * W : 0.15 * W;
  const sq1X = L.vert ? 0.44 * W : 0.44 * W;
  const sq2X = L.vert ? 0.78 * W : 0.8 * W;
  const sq1 = L.vert ? 54 : 62;
  const sq2 = sq1 * 2;

  return byLayer(
    layer,
    <DeepSpaceFar t={t} W={W} H={H} seed={seed} id={id} />,
    <g>
      {/* Diverging beam rays */}
      <polygon
        points={`${sunX},${y} ${sq2X + 40},${y - sq2 * 0.7} ${sq2X + 40},${y + sq2 * 0.7}`}
        fill={PALETTE.gold}
        opacity={0.14}
      />
      {[-0.65, -0.32, 0, 0.32, 0.65].map((k, i) => (
        <line
          key={i}
          x1={sunX}
          y1={y}
          x2={sq2X + 40}
          y2={y + k * sq2}
          stroke={PALETTE.gold}
          strokeWidth={3}
          strokeDasharray="12 10"
          strokeDashoffset={-t * 1.4}
          opacity={0.65}
        />
      ))}

      {/* 1x1 dense square */}
      <g transform={`translate(${sq1X} ${y})`}>
        <Glow x={0} y={0} r={95} kind="warm" o={0.55} />
        <rect x={-sq1 / 2} y={-sq1 / 2} width={sq1} height={sq1} rx={6} fill="#FFD166" opacity={0.82} stroke={INK} strokeWidth={3.5} />
        <BrandChip x={0} y={sq1 / 2 + 34} t={t + 12} text="1X DIST = 1X AREA" color={PALETTE.gold} />
      </g>

      {/* 2x2 diluted 4-quad square */}
      <g transform={`translate(${sq2X} ${y})`}>
        <rect x={-sq2 / 2} y={-sq2 / 2} width={sq2} height={sq2} rx={8} fill="#FFD166" opacity={0.28} stroke={PALETTE.orange} strokeWidth={3.5} />
        <line x1={0} y1={-sq2 / 2} x2={0} y2={sq2 / 2} stroke={PALETTE.orange} strokeWidth={3} />
        <line x1={-sq2 / 2} y1={0} x2={sq2 / 2} y2={0} stroke={PALETTE.orange} strokeWidth={3} />
        <BrandChip x={0} y={sq2 / 2 + 34} t={t + 12} text="2X DIST = 1/4 LIGHT" color={PALETTE.orange} />
      </g>

      <g transform={`translate(${sunX} ${y}) scale(${0.76 * L.s})`}>
        <SunProp t={t} len={len} p={p} pp={{ size: 0.85 }} id={`${id}sn`} />
      </g>

      <StageFloor ground={ground} fill="#0D1326" rim="#FFD166" />
      <Dust t={t} seed={seed + 4} x0={100} y0={160} w={W - 200} h={ground - 160} n={32} o={0.5} />
      <LightVeil id={`${id}lv`} lights={[[sunX, y, 240], [sq1X, y, 200], [sq2X, y, 230], [L.cx, ground - 150, 440]]} o={0.34} />
    </g>,
    <NearOrbitEdge W={W} H={H} ground={ground} t={t} color="#6E5A38" />,
  );
};

/** 19. Light time set: photon packet traveling Sun to Earth with 8m11s counter. */
const LighttimeSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, sp, id }) => {
  const L = layoutFor(W, H);
  const { seed } = shotMeta(id, sp);
  const y = L.vert ? 0.44 * H : 0.36 * H;
  const xL = L.vert ? 0.19 * W : 0.16 * W;
  const xR = L.vert ? 0.81 * W : 0.84 * W;
  const prog = easeInOut(clamp(p / 0.72));
  const phX = lerp(xL + 75, xR - 65, prog);
  const secs = Math.round(lerp(0, 491, easeOut(clamp(p / 0.65))));
  const mm = Math.floor(secs / 60);
  const ss = String(secs % 60).padStart(2, '0');

  return byLayer(
    layer,
    <DeepSpaceFar t={t} W={W} H={H} seed={seed} id={id} />,
    <g>
      <line x1={xL + 70} y1={y} x2={xR - 65} y2={y} stroke="#2B3C6E" strokeWidth={5} strokeDasharray="10 8" />
      <line x1={xL + 70} y1={y} x2={phX} y2={y} stroke={PALETTE.gold} strokeWidth={5} opacity={0.85} />
      <Glow x={phX} y={y} r={58} kind="warm" o={0.75} />
      <circle cx={phX} cy={y} r={11} fill="#FFF2B2" stroke={INK} strokeWidth={3} />

      <g transform={`translate(${xL} ${y}) scale(${0.82 * L.s})`}>
        <SunProp t={t} len={len} p={p} pp={{ size: 0.92 }} id={`${id}sn`} />
      </g>
      <g transform={`translate(${xR} ${y}) scale(${0.82 * L.s})`}>
        <EarthProp t={t} len={len} p={p} pp={{ nightSide: 'right' }} id={`${id}er`} />
      </g>
      <g transform={`translate(${L.cx} ${y - 72 * L.s}) scale(${0.78 * L.s})`}>
        <CounterProp t={t} len={len} p={p} pp={{ n: `${mm}M ${ss}S`, label: 'TRAVEL TIME', color: PALETTE.gold }} id={`${id}ct`} />
      </g>

      <StageFloor ground={ground} fill="#0F152A" rim="#67D4E8" />
      <Dust t={t} seed={seed + 9} x0={100} y0={160} w={W - 200} h={ground - 160} n={28} o={0.45} />
      <LightVeil id={`${id}lv`} lights={[[xL, y, 250], [phX, y, 180], [xR, y, 240], [L.cx, ground - 150, 440]]} o={0.34} />
    </g>,
    <NearOrbitEdge W={W} H={H} ground={ground} t={t} color="#344B82" />,
  );
};

/** 20. Coat set: winter coat/scarf on stand in snowy dusk beside pale huge Sun. */
const CoatSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, sp, id }) => {
  const L = layoutFor(W, H);
  const { seed } = shotMeta(id, sp);
  const sunX = L.vert ? 0.24 * W : 0.17 * W;
  const sunY = L.vert ? 0.42 * H : 0.35 * H;
  const coatX = L.vert ? 0.76 * W : 0.8 * W;

  return byLayer(
    layer,
    <GradientSky id={id} W={W} H={H} horizonY={ground} stops={[['0%', '#0B1026'], ['58%', '#18294A'], ['100%', '#2B466E']]} />,
    <g>
      {/* Plane 1: Snowy village rooftop silhouettes */}
      <path
        d={`M -350 ${ground} L -120 ${ground - 110} L 40 ${ground - 175} L 200 ${ground - 110} L 360 ${ground - 125} L ${W * 0.65} ${ground - 95} L ${W * 0.82} ${ground - 165} L ${W + 300} ${ground - 100} L ${W + 300} ${ground} Z`}
        fill="#16223C"
        stroke="#739FD0"
        strokeWidth={3}
      />

      {/* Plane 2: Huge pale Sun + Winter coat on stand + Cold thermometer */}
      <g transform={`translate(${sunX} ${sunY}) scale(${L.s})`}>
        <SunProp t={t} len={len} p={p} pp={{ size: 1.25, label: 'CLOSEST SUN' }} id={`${id}sn`} />
      </g>
      <g transform={`translate(${coatX} ${ground - 165 * L.s}) scale(${L.s})`}>
        <CoatProp t={t} len={len} p={p} pp={{ stand: true, frost: true }} id={`${id}ct`} />
      </g>
      <g transform={`translate(${coatX - (L.vert ? 130 : 145)} ${ground - 108 * L.s}) scale(${0.75 * L.s})`}>
        <ThermoProp t={t} len={len} p={p} pp={{ cold: true, level: 0.14, label: '-6°C' }} id={`${id}th`} />
      </g>

      <GroundPlane y={ground} fill="#DCEBFA" rim="#FFFFFF" />
      <ellipse cx={coatX} cy={ground + 24} rx={86} ry={16} fill="#1B455B" opacity={0.28} />
      <SnowField t={t} seed={seed} W={W} H={H} n={42} o={0.75} />
      <LightVeil id={`${id}lv`} lights={[[sunX, sunY, 320], [coatX, ground - 150, 290], [L.cx, ground - 150, 420]]} o={0.34} />
    </g>,
    <NearCornerSilhouettes W={W} H={H} ground={ground} fill="#091529" rim="#84C5F4" />,
  );
};

/** 21. Low sun set: shallow winter Sun arc, long teal shadows, short day bar. */
const LowsunSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, sp, id }) => {
  const L = layoutFor(W, H);
  const { seed } = shotMeta(id, sp);
  const arcCx = L.vert ? 0.5 * W : 0.78 * W;
  const sunX = arcCx + Math.sin(p * 1.4 - 0.5) * 140;
  const sunY = (L.vert ? 0.48 * H : 0.56 * H) - Math.cos(p * 1.2 - 0.3) * 35;

  return byLayer(
    layer,
    <GradientSky id={id} W={W} H={H} horizonY={ground} stops={[['0%', '#091026'], ['58%', '#1A2F54'], ['100%', '#446B94']]} />,
    <g>
      {/* Summer high arc (dashed comparison) vs shallow winter arc */}
      <path
        d={`M ${arcCx - 220} ${ground - 30} Q ${arcCx} ${ground - 460} ${arcCx + 220} ${ground - 30}`}
        fill="none"
        stroke="#43608C"
        strokeWidth={3}
        strokeDasharray="8 8"
        opacity={0.45}
      />
      <path
        d={`M ${arcCx - 220} ${ground - 30} Q ${arcCx} ${ground - 220} ${arcCx + 220} ${ground - 30}`}
        fill="none"
        stroke={PALETTE.gold}
        strokeWidth={4.5}
      />
      <g transform={`translate(${sunX} ${sunY}) scale(${0.72 * L.s})`}>
        <SunProp t={t} len={len} p={p} pp={{ size: 0.9 }} id={`${id}sn`} />
      </g>

      {/* Short daylight bar */}
      <DiagramCard x={L.vert ? 0.48 * W : 0.19 * W} y={L.vert ? 0.38 * H : 0.36 * H} w={270} h={110} border={PALETTE.sky}>
        <text x={0} y={-22} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={19} fill={PALETTE.cream}>
          WINTER DAYLIGHT
        </text>
        <rect x={-104} y={0} width={208} height={24} rx={8} fill="#1E2744" stroke={INK} strokeWidth={3} />
        <rect x={-104} y={0} width={74} height={24} rx={8} fill={PALETTE.gold} stroke={INK} strokeWidth={3} />
        <text x={-67} y={18} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={15} fill={PALETTE.pill}>
          8H
        </text>
        <text x={36} y={18} textAnchor="middle" fontFamily={FONTS.ui} fontSize={15} fill={PALETTE.sky}>
          16H NIGHT
        </text>
      </DiagramCard>

      {/* Frosted ground + long shadows */}
      <GroundPlane y={ground} fill="#D5E7F9" rim="#FFFFFF" />
      <polygon points={`${W * 0.72},${ground} ${W * 0.74},${ground} ${W * 0.42},${ground + 95} ${W * 0.38},${ground + 95}`} fill="#19445E" opacity={0.34} />
      <SnowField t={t} seed={seed} W={W} H={H} n={28} o={0.55} />
      <LightVeil id={`${id}lv`} lights={[[sunX, sunY, 290], [L.cx, ground - 150, 420]]} o={0.34} />
    </g>,
    <NearCornerSilhouettes W={W} H={H} ground={ground} fill="#091124" rim="#6A8CC4" />,
  );
};

/** 22. Torch set: beam aimed straight (intense small spot) vs sideways (long weak patch). */
const TorchSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const L = layoutFor(W, H);
  const { seed } = shotMeta(id, sp);
  const y = L.vert ? 0.46 * H : 0.44 * H;
  const xL = L.vert ? 0.27 * W : 0.18 * W;
  const xR = L.vert ? 0.73 * W : 0.81 * W;
  const pulse = 0.48 + 0.08 * Math.sin(t / 10 + p * 3);

  return byLayer(
    layer,
    <DeepSpaceFar t={t} W={W} H={H} seed={seed} id={id} topCol="#070512" botCol="#131730" />,
    <g>
      {/* Left: Straight 90-deg beam -> tight bright patch */}
      <DiagramCard x={xL} y={y} w={L.vert ? 235 : 270} h={220} border={PALETTE.gold} fill="#10152A">
        <rect x={-16} y={-86} width={32} height={46} rx={6} fill="#36446E" stroke={INK} strokeWidth={3.5} />
        <rect x={-22} y={-44} width={44} height={14} rx={4} fill={PALETTE.gold} stroke={INK} strokeWidth={3} />
        <Cone d="M -18 -30 L 18 -30 L 42 54 L -42 54 Z" o={pulse + 0.2} />
        <ellipse cx={0} cy={56} rx={44} ry={13} fill={PALETTE.gold} stroke={INK} strokeWidth={3} />
        <text x={0} y={90} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={18} fill={PALETTE.gold}>
          DIRECT = STRONG
        </text>
      </DiagramCard>

      {/* Right: Angled ~25-deg beam -> wide spread weak patch */}
      <DiagramCard x={xR} y={y} w={L.vert ? 235 : 270} h={220} border={PALETTE.sky} fill="#10152A">
        <g transform="translate(-78 -56) rotate(-58)">
          <rect x={-15} y={-22} width={30} height={44} rx={6} fill="#36446E" stroke={INK} strokeWidth={3.5} />
          <rect x={-20} y={18} width={40} height={12} rx={4} fill={PALETTE.sky} stroke={INK} strokeWidth={3} />
        </g>
        <Cone d="M -56 -42 L -32 -60 L 95 54 L -15 54 Z" o={pulse * 0.65} />
        <ellipse cx={36} cy={56} rx={74} ry={13} fill={PALETTE.sky} opacity={0.45} stroke={INK} strokeWidth={3} />
        <text x={0} y={90} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={18} fill={PALETTE.sky}>
          ANGLED = THIN
        </text>
      </DiagramCard>

      <StageFloor ground={ground} fill="#141930" rim="#7C92CC" />
      <Dust t={t} seed={seed + 6} x0={100} y0={160} w={W - 200} h={ground - 160} n={26} o={0.45} />
      <LightVeil id={`${id}lv`} lights={[[xL, y, 250], [xR, y, 250], [L.cx, ground - 150, 440]]} o={0.35} />
    </g>,
    <NearCornerSilhouettes W={W} H={H} ground={ground} fill="#080B18" rim="#485B94" />,
  );
};

/** 23. Southern set: Australia/Argentina cards, high Sun, beach umbrella, golden sand. */
const SouthernSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, sp, id }) => {
  const L = layoutFor(W, H);
  const { num, seed } = shotMeta(id, sp);
  const sunX = L.vert ? 0.74 * W : 0.79 * W;
  const sunY = L.vert ? 0.39 * H : 0.31 * H;
  const umbX = L.vert ? 0.77 * W : 0.81 * W;
  const cardX = L.vert ? 0.28 * W : 0.17 * W;
  const cardY = L.vert ? 0.44 * H : 0.42 * H;

  return byLayer(
    layer,
    <GradientSky id={id} W={W} H={H} horizonY={ground} stops={[['0%', '#18366B'], ['55%', '#2B6CA3'], ['100%', '#F5B76E']]} />,
    <g>
      {/* Distant turquoise ocean strip */}
      <rect x={-400} y={ground - 45} width={W + 800} height={50} fill="#1E7B9E" stroke="#6CE0F5" strokeWidth={3} />

      <g transform={`translate(${sunX} ${sunY}) scale(${L.s})`}>
        <Glow x={0} y={0} r={220} kind="warm" o={0.65} />
        <Rays x={0} y={0} t={t} len={500} n={12} o={0.18} color="#FFE49E" />
        <SunProp t={t} len={len} p={p} pp={{ size: 0.95 }} id={`${id}sn`} />
      </g>

      {/* Southern proof card */}
      <DiagramCard x={cardX} y={cardY} w={L.vert ? 240 : 265} h={175} border={PALETTE.orange} fill="#121F3E">
        <g transform="translate(0 -24) scale(0.45)">
          <EarthProp t={t} len={len} p={p} pp={{ tilt: -23.4, frost: 0.1, nightSide: 'left' }} id={`${id}er`} />
        </g>
        <text x={0} y={42} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={18} fill={PALETTE.gold}>
          {num === 62 ? 'ARGENTINA • JAN' : 'AUSTRALIA • JAN'}
        </text>
        <text x={0} y={66} textAnchor="middle" fontFamily={FONTS.ui} fontSize={16} fill={PALETTE.cream}>
          SOUTH LEANS IN
        </text>
      </DiagramCard>

      {/* Striped beach umbrella */}
      <g transform={`translate(${umbX} ${ground}) scale(${L.s})`}>
        <ellipse cx={-12} cy={18} rx={78} ry={14} fill="#A37D4C" opacity={0.42} />
        <line x1={0} y1={0} x2={0} y2={-175} stroke={INK} strokeWidth={10} strokeLinecap="round" />
        <line x1={0} y1={0} x2={0} y2={-175} stroke="#D9C3A3" strokeWidth={5} strokeLinecap="round" />
        <path d="M -98 -155 Q 0 -225 98 -155 Z" fill="#FF6B4A" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d="M -38 -155 Q 0 -222 38 -155 Z" fill={PALETTE.cream} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      </g>

      <GroundPlane y={ground} fill="#E8C68E" rim="#FFF1CC" />
      <Dust t={t} seed={seed} x0={100} y0={160} w={W - 200} h={ground - 160} n={30} o={0.45} />
      <LightVeil id={`${id}lv`} lights={[[sunX, sunY, 320], [cardX, cardY, 220], [L.cx, ground - 150, 440]]} o={0.22} />
    </g>,
    <NearCornerSilhouettes W={W} H={H} ground={ground} fill="#2A2018" rim="#E0B679" />,
  );
};

/** 24. Seasons set: four Earth orbit positions around Sun with season day counters. */
const SeasonsSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, sp, id }) => {
  const L = layoutFor(W, H);
  const { num, seed } = shotMeta(id, sp);
  const cx = L.vert ? 0.5 * W : 0.78 * W;
  const cy = L.vert ? 0.44 * H : 0.45 * H;
  const rx = L.vert ? 235 : 195;
  const ry = L.vert ? 145 : 135;

  const stops: { dx: number; dy: number; tag: string; col: string }[] = [
    { dx: rx, dy: 0, tag: 'WIN 89d', col: PALETTE.cyan },
    { dx: 0, dy: -ry, tag: 'SPR 93d', col: PALETTE.green },
    { dx: -rx, dy: 0, tag: 'SUM 94d', col: PALETTE.orange },
    { dx: 0, dy: ry, tag: 'AUT 90d', col: PALETTE.gold },
  ];
  const pulseIdx = num === 87 ? 2 : num === 88 ? 1 : 0;

  return byLayer(
    layer,
    <DeepSpaceFar t={t} W={W} H={H} seed={seed} id={id} />,
    <g>
      {!L.vert ? (
        <DiagramCard x={0.17 * W} y={0.44 * H} w={250} h={200} border={PALETTE.cyan}>
          {stops.map((s, i) => (
            <g key={i} transform={`translate(0 ${(i - 1.5) * 38})`}>
              <text x={-94} y={6} fontFamily={FONTS.ui} fontWeight={700} fontSize={20} fill={s.col}>
                {s.tag}
              </text>
              <rect x={10} y={-8} width={s.tag.includes('89') ? 66 : 86} height={14} rx={6} fill={s.col} opacity={0.85} />
            </g>
          ))}
        </DiagramCard>
      ) : null}

      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke="#2D3E6B" strokeWidth={4} strokeDasharray="8 6" />
      <g transform={`translate(${cx + 18} ${cy}) scale(${0.54 * L.s})`}>
        <SunProp t={t} len={len} p={p} pp={{ size: 0.9 }} id={`${id}sn`} />
      </g>
      {stops.map((st, i) => (
        <g key={i} transform={`translate(${cx + st.dx} ${cy + st.dy})`}>
          {i === pulseIdx ? (
            <circle cx={0} cy={0} r={42} fill="none" stroke={st.col} strokeWidth={3.5} opacity={0.6 + 0.35 * Math.sin(t / 7)} />
          ) : null}
          <g transform={`scale(${0.42 * L.s})`}>
            <EarthProp t={t} len={len} p={p} pp={{ showAxis: false }} id={`${id}e${i}`} />
          </g>
          <BrandChip x={0} y={48} t={t + 12} text={st.tag} color={st.col} />
        </g>
      ))}

      <StageFloor ground={ground} fill="#0F152A" rim="#7C92CC" />
      <Dust t={t} seed={seed + 4} x0={100} y0={160} w={W - 200} h={ground - 160} n={28} o={0.45} />
      <LightVeil id={`${id}lv`} lights={[[cx, cy, 320], [L.cx, ground - 150, 440]]} o={0.34} />
    </g>,
    <NearOrbitEdge W={W} H={H} ground={ground} t={t} color="#3A538E" />,
  );
};

export const SETS_C = {
  compare: CompareSet,
  lightspread: LightspreadSet,
  lighttime: LighttimeSet,
  coat: CoatSet,
  lowsun: LowsunSet,
  torch: TorchSet,
  southern: SouthernSet,
  seasons: SeasonsSet,
};
