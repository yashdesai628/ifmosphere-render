import React from 'react';
import { BrandChip, BrandLabel, FONTS, PALETTE } from '../../brand';
import { clamp, easeInOut, easeOut, lerp } from '../../engine/anim';
import { Dust, Glow, LightVeil } from '../../engine/light';
import { CalendarProp, CounterProp, EarthProp, SunProp } from './props';
import type { SetProps } from './render';
import {
  DeepSpaceFar,
  DiagramCard,
  GradientSky,
  INK,
  INK_WARM,
  NearCornerSilhouettes,
  NearOrbitEdge,
  SnowField,
  StageFloor,
  byLayer,
  layoutFor,
  shotMeta,
} from './sets-shared';

/** 9. Speed set: speedometer 30.3 vs 29.3 km/s with motion streaks. */
const SpeedSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, sp, id }) => {
  const L = layoutFor(W, H);
  const { num, seed } = shotMeta(id, sp);
  const gx = L.vert ? 0.5 * W : 0.78 * W;
  const gy = L.vert ? 0.44 * H : 0.43 * H;
  const isSlow = num === 77;
  const targetDeg = isSlow ? 18 : 54;
  const needle = lerp(-42, targetDeg, easeOut(clamp(p / 0.55))) + Math.sin(t / 7) * 1.6;

  return byLayer(
    layer,
    <DeepSpaceFar t={t} W={W} H={H} seed={seed} id={id} topCol="#060514" botCol="#101B3A" />,
    <g>
      {/* Plane 1: Horizontal velocity streaks */}
      {Array.from({ length: 9 }).map((_, i) => {
        const sy = (L.vert ? 0.34 : 0.25) * H + i * 38;
        const sx = (((W + 300 - t * (9 + (i % 3) * 4) + i * 240) % (W + 400)) + (W + 400)) % (W + 400) - 200;
        return <line key={i} x1={sx} y1={sy} x2={sx + 130} y2={sy} stroke={PALETTE.cyan} strokeWidth={3} opacity={0.35} strokeLinecap="round" />;
      })}

      {/* Plane 2: Racing Earth + Speedometer dial */}
      <g transform={`translate(${L.vert ? 0.22 * W : 0.17 * W} ${gy}) scale(${0.82 * L.s})`}>
        <path d="M 35 -24 L 145 -24 M 45 0 L 175 0 M 35 24 L 135 24" stroke={PALETTE.gold} strokeWidth={5} strokeLinecap="round" opacity={0.65} />
        <EarthProp t={t} len={len} p={p} pp={{ label: isSlow ? '29.3 KM/S' : '30.3 KM/S' }} id={`${id}er`} />
      </g>

      <g transform={`translate(${gx} ${gy}) scale(${L.s})`}>
        <Glow x={0} y={0} r={190} kind="warm" o={0.32} />
        <circle cx={0} cy={0} r={128} fill="#10162D" stroke={INK} strokeWidth={4.5} />
        <path d="M -92 42 A 102 102 0 1 1 92 42" fill="none" stroke="#28355E" strokeWidth={16} strokeLinecap="round" />
        <path
          d={`M -92 42 A 102 102 0 1 1 ${isSlow ? 58 : 88} ${isSlow ? -84 : 26}`}
          fill="none"
          stroke={isSlow ? PALETTE.sky : PALETTE.orange}
          strokeWidth={14}
          strokeLinecap="round"
        />
        <g transform={`rotate(${needle})`}>
          <line x1={0} y1={12} x2={0} y2={-86} stroke={INK} strokeWidth={9} strokeLinecap="round" />
          <line x1={0} y1={12} x2={0} y2={-86} stroke={PALETTE.gold} strokeWidth={5} strokeLinecap="round" />
        </g>
        <circle cx={0} cy={0} r={14} fill={PALETTE.gold} stroke={INK} strokeWidth={3.5} />
        <text x={0} y={62} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={26} fill={PALETTE.gold}>
          {isSlow ? '29.3 KM/S' : '30.3 KM/S'}
        </text>
        <text x={0} y={90} textAnchor="middle" fontFamily={FONTS.ui} fontSize={17} fill={PALETTE.cream}>
          {isSlow ? 'JULY SLOW' : 'JAN PEAK'}
        </text>
      </g>

      <StageFloor ground={ground} fill="#121A33" rim="#67D4E8" />
      <Dust t={t} seed={seed + 6} x0={100} y0={160} w={W - 200} h={ground - 160} n={30} o={0.45} />
      <LightVeil id={`${id}lv`} lights={[[gx, gy, 290], [L.cx, ground - 150, 420]]} o={0.34} />
    </g>,
    <NearCornerSilhouettes W={W} H={H} ground={ground} fill="#080B1A" rim="#5278B0" />,
  );
};

/** 10. Calendar set: Dec-Jan calendar pages with 3 Jan highlighted. */
const CalendarSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, sp, id }) => {
  const L = layoutFor(W, H);
  const { num, seed } = shotMeta(id, sp);
  const y = L.vert ? 0.44 * H : 0.42 * H;
  const xL = L.vert ? 0.28 * W : 0.18 * W;
  const xR = L.vert ? 0.72 * W : 0.81 * W;

  return byLayer(
    layer,
    <DeepSpaceFar t={t} W={W} H={H} seed={seed} id={id} topCol="#070615" botCol="#151D3D" />,
    <g>
      <line x1={xL + 80} y1={y} x2={xR - 80} y2={y} stroke="#2E3D6E" strokeWidth={5} strokeDasharray="10 8" />
      <g transform={`translate(${xL} ${y}) scale(${0.92 * L.s})`}>
        <CalendarProp t={t} len={len} p={p} pp={{ month: 'DEC', day: '31', highlight: false, label: 'WINTER' }} id={`${id}c1`} />
      </g>
      <g transform={`translate(${xR} ${y}) scale(${1.02 * L.s})`}>
        <Glow x={0} y={0} r={175} kind="warm" o={0.4} />
        <CalendarProp
          t={t}
          len={len}
          p={p}
          pp={{
            month: 'JAN',
            day: '3',
            sub: num === 14 ? '02:33 UTC' : 'CLOSEST',
            highlight: true,
            flip: true,
            label: 'PERIHELION',
          }}
          id={`${id}c2`}
        />
      </g>
      <StageFloor ground={ground} fill="#161D38" rim="#C5D4F5" />
      <Dust t={t} seed={seed + 2} x0={120} y0={160} w={W - 240} h={ground - 160} n={26} o={0.42} />
      <LightVeil id={`${id}lv`} lights={[[xL, y, 250], [xR, y, 280], [L.cx, ground - 150, 440]]} o={0.35} />
    </g>,
    <NearCornerSilhouettes W={W} H={H} ground={ground} fill="#090C1C" rim="#54689E" />,
  );
};

/** 11. Distance set: Sun-Earth line with 147M km counter. */
const DistanceSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, sp, id }) => {
  const L = layoutFor(W, H);
  const { seed } = shotMeta(id, sp);
  const y = L.vert ? 0.44 * H : 0.36 * H;
  const xL = L.vert ? 0.19 * W : 0.16 * W;
  const xR = L.vert ? 0.81 * W : 0.84 * W;
  const dotX = lerp(xL + 80, xR - 70, easeInOut((p * 1.4) % 1));

  return byLayer(
    layer,
    <DeepSpaceFar t={t} W={W} H={H} seed={seed} id={id} />,
    <g>
      <line x1={xL + 70} y1={y} x2={xR - 65} y2={y} stroke="#2E3F70" strokeWidth={5} strokeDasharray="10 8" />
      <circle cx={dotX} cy={y} r={8} fill={PALETTE.gold} />
      <g transform={`translate(${xL} ${y}) scale(${0.86 * L.s})`}>
        <SunProp t={t} len={len} p={p} pp={{ size: 0.95 }} id={`${id}sn`} />
      </g>
      <g transform={`translate(${xR} ${y}) scale(${0.86 * L.s})`}>
        <EarthProp t={t} len={len} p={p} pp={{ nightSide: 'right', label: 'EARTH' }} id={`${id}er`} />
      </g>
      <g transform={`translate(${L.cx} ${y - 68 * L.s}) scale(${0.78 * L.s})`}>
        <CounterProp t={t} len={len} p={p} pp={{ from: 0, n: 147, unit: 'M KM', label: 'DISTANCE', color: PALETTE.gold }} id={`${id}ct`} />
      </g>
      <StageFloor ground={ground} fill="#0F152A" rim="#67D4E8" />
      <Dust t={t} seed={seed + 7} x0={100} y0={160} w={W - 200} h={ground - 160} n={28} o={0.45} />
      <LightVeil id={`${id}lv`} lights={[[xL, y, 270], [xR, y, 250], [L.cx, ground - 150, 440]]} o={0.35} />
    </g>,
    <NearOrbitEdge W={W} H={H} ground={ground} t={t} color="#344B82" />,
  );
};

/** 12. Countdown set: flipping calendar pages + big 11 counter. */
const CountdownSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, sp, id }) => {
  const L = layoutFor(W, H);
  const { seed } = shotMeta(id, sp);
  const y = L.vert ? 0.44 * H : 0.42 * H;
  const xL = L.vert ? 0.28 * W : 0.18 * W;
  const xR = L.vert ? 0.72 * W : 0.81 * W;
  const flipDay = 23 + Math.min(10, Math.floor((t / 12) % 11));

  return byLayer(
    layer,
    <DeepSpaceFar t={t} W={W} H={H} seed={seed} id={id} topCol="#080614" botCol="#19153A" />,
    <g>
      <line x1={xL + 80} y1={y + 110} x2={xR - 80} y2={y + 110} stroke="#36426E" strokeWidth={5} />
      <circle cx={xL + 80} cy={y + 110} r={8} fill={PALETTE.sky} />
      <circle cx={L.cx} cy={y + 110} r={8} fill={PALETTE.orange} />
      <circle cx={xR - 80} cy={y + 110} r={10} fill={PALETTE.gold} />
      <g transform={`translate(${xL} ${y}) scale(${0.92 * L.s})`}>
        <CalendarProp t={t} len={len} p={p} pp={{ month: flipDay > 31 ? 'JAN' : 'DEC', day: String(flipDay > 31 ? flipDay - 31 : flipDay), flip: true, highlight: true }} id={`${id}cal`} />
      </g>
      <g transform={`translate(${xR} ${y}) scale(${1.05 * L.s})`}>
        <CounterProp t={t} len={len} p={p} pp={{ from: 14, n: 11, unit: 'DAYS', label: 'COUNTDOWN', color: PALETTE.gold }} id={`${id}cnt`} />
      </g>
      <StageFloor ground={ground} fill="#151832" rim="#FFD166" />
      <Dust t={t} seed={seed + 3} x0={120} y0={160} w={W - 240} h={ground - 160} n={32} o={0.5} />
      <LightVeil id={`${id}lv`} lights={[[xL, y, 250], [xR, y, 270], [L.cx, ground - 150, 440]]} o={0.35} />
    </g>,
    <NearCornerSilhouettes W={W} H={H} ground={ground} fill="#080A18" rim="#5A6AA8" />,
  );
};

/** 13. Orbit set: near-circular elliptical orbit with perihelion & aphelion marked. */
const OrbitSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, sp, id }) => {
  const L = layoutFor(W, H);
  const { num, seed } = shotMeta(id, sp);
  const cx = L.vert ? 0.5 * W : 0.79 * W;
  const cy = L.vert ? 0.44 * H : 0.43 * H;
  const rx = L.vert ? 265 : 205;
  const ry = L.vert ? 175 : 155;
  const wide = num === 103;
  const ecc = wide ? 0.45 : 0.08;
  const ang = t * 0.032 + num * 0.7;
  const ex = cx + Math.cos(ang) * rx;
  const ey = cy + Math.sin(ang) * ry;

  return byLayer(
    layer,
    <DeepSpaceFar t={t} W={W} H={H} seed={seed} id={id} />,
    <g>
      {/* Plane 1: Reference perfect circle vs Earth orbit */}
      <circle cx={cx} cy={cy} r={rx} fill="none" stroke="#2D3C66" strokeWidth={2.5} strokeDasharray="6 6" opacity={0.55} />
      <ellipse cx={cx} cy={cy} rx={rx} ry={wide ? ry * 0.68 : ry} fill="none" stroke={PALETTE.cyan} strokeWidth={4.5} />

      {/* Plane 2: Sun at focus + orbiting Earth + peri/aphelion pins */}
      <g transform={`translate(${cx + rx * ecc} ${cy}) scale(${0.64 * L.s})`}>
        <SunProp t={t} len={len} p={p} pp={{ size: 0.9 }} id={`${id}sn`} />
      </g>
      <circle cx={cx + rx} cy={cy} r={7} fill={PALETTE.cyan} stroke={INK} strokeWidth={2.5} />
      <circle cx={cx - rx} cy={cy} r={7} fill={PALETTE.orange} stroke={INK} strokeWidth={2.5} />
      <g transform={`translate(${ex} ${ey * 1}) scale(${0.5 * L.s})`}>
        <EarthProp t={t} len={len} p={p} pp={{ showAxis: false }} id={`${id}er`} />
      </g>
      <BrandChip x={cx} y={cy - ry - 32} t={t + 12} text={wide ? 'STRETCHED ORBIT' : 'NEARLY A CIRCLE'} color={PALETTE.sky} />
      <BrandLabel x={cx + rx - 15} y={cy + 34} t={t + 12} text="PERI" size={20} color={PALETTE.cyan} />
      <BrandLabel x={cx - rx + 15} y={cy + 34} t={t + 12} text="APH" size={20} color={PALETTE.orange} />

      <StageFloor ground={ground} fill="#0E1326" rim="#8CA8E8" />
      <Dust t={t} seed={seed + 4} x0={100} y0={160} w={W - 200} h={ground - 160} n={28} o={0.45} />
      <LightVeil id={`${id}lv`} lights={[[cx, cy, 320], [L.cx, ground - 150, 440]]} o={0.34} />
    </g>,
    <NearOrbitEdge W={W} H={H} ground={ground} t={t} color="#3A538E" />,
  );
};

/** 14. Sun disc set: Jan wider vs Jul Sun disc comparison + safe filter card. */
const SundiscSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, sp, id }) => {
  const L = layoutFor(W, H);
  const { num, seed } = shotMeta(id, sp);
  const y = L.vert ? 0.44 * H : 0.42 * H;
  const xL = L.vert ? 0.27 * W : 0.18 * W;
  const xR = L.vert ? 0.73 * W : 0.81 * W;
  const filterMode = num === 125 || num === 126;

  return byLayer(
    layer,
    <GradientSky id={id} W={W} H={H} horizonY={ground} stops={[['0%', '#0A0E22'], ['55%', '#1A2D52'], ['100%', '#325178']]} />,
    <g>
      <path d={`M -300 ${ground} L 120 ${ground - 80} L 420 ${ground - 55} L 760 ${ground - 95} L ${W + 300} ${ground - 60} L ${W + 300} ${ground} Z`} fill="#13203B" />
      <g transform={`translate(${xL} ${y}) scale(${0.86 * L.s})`}>
        <SunProp t={t} len={len} p={p} pp={{ size: 0.92, rays: false, label: 'JULY DISC' }} id={`${id}jl`} />
      </g>
      <g transform={`translate(${xR} ${y}) scale(${0.92 * L.s})`}>
        {filterMode ? (
          <DiagramCard x={0} y={0} w={230} h={190} border={PALETTE.orange} fill="#0D0F18">
            <rect x={-86} y={-58} width={172} height={92} rx={10} fill="#140C08" stroke={PALETTE.gold} strokeWidth={3} />
            <circle cx={0} cy={-12} r={34} fill="#FF9238" stroke={INK_WARM} strokeWidth={3} />
            <text x={0} y={64} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={20} fill={PALETTE.gold}>
              SOLAR FILTER
            </text>
          </DiagramCard>
        ) : (
          <SunProp t={t} len={len} p={p} pp={{ size: 1.04, ring: true, label: 'JAN +3.3% WIDER' }} id={`${id}jn`} />
        )}
      </g>
      <StageFloor ground={ground} fill="#223354" rim="#D5DCF0" />
      <SnowField t={t} seed={seed} W={W} H={H} n={24} o={0.5} />
      <LightVeil id={`${id}lv`} lights={[[xL, y, 240], [xR, y, 270], [L.cx, ground - 150, 440]]} o={0.34} />
    </g>,
    <NearCornerSilhouettes W={W} H={H} ground={ground} fill="#091124" rim="#6A8CC4" />,
  );
};

/** 15. Two causes set: three icon cards (Bigger disc + Stronger light + Faster Earth). */
const TwocausesSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, sp, id }) => {
  const L = layoutFor(W, H);
  const { seed } = shotMeta(id, sp);
  const y = L.vert ? 0.43 * H : 0.34 * H;
  const xs = L.vert ? [0.22 * W, 0.5 * W, 0.78 * W] : [0.2 * W, 0.5 * W, 0.8 * W];
  const cw = L.vert ? 220 : 255;
  const ch = L.vert ? 185 : 185;

  return byLayer(
    layer,
    <DeepSpaceFar t={t} W={W} H={H} seed={seed} id={id} />,
    <g>
      <DiagramCard x={xs[0]} y={y} w={cw} h={ch} border={PALETTE.gold}>
        <g transform="translate(0 -24) scale(0.42)">
          <SunProp t={t} len={len} p={p} pp={{ ring: true, rays: false }} id={`${id}c1`} />
        </g>
        <text x={0} y={56} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={20} fill={PALETTE.gold}>
          BIGGER DISC
        </text>
      </DiagramCard>

      <DiagramCard x={xs[1]} y={y} w={cw} h={ch} border={PALETTE.orange}>
        {[-16, 0, 16].map((dy, i) => (
          <line key={i} x1={-60} y1={-22 + dy} x2={60} y2={-22 + dy} stroke={PALETTE.orange} strokeWidth={7} strokeLinecap="round" />
        ))}
        <text x={0} y={56} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={20} fill={PALETTE.orange}>
          +7% LIGHT
        </text>
      </DiagramCard>

      <DiagramCard x={xs[2]} y={y} w={cw} h={ch} border={PALETTE.cyan}>
        <g transform="translate(14 -24) scale(0.48)">
          <EarthProp t={t} len={len} p={p} pp={{ showAxis: false }} id={`${id}c3`} />
        </g>
        <line x1={-70} y1={-24} x2={-24} y2={-24} stroke={PALETTE.cyan} strokeWidth={5} strokeLinecap="round" />
        <text x={0} y={56} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={20} fill={PALETTE.cyan}>
          FASTER EARTH
        </text>
      </DiagramCard>

      <StageFloor ground={ground} fill="#10152B" rim="#7C92CC" />
      <Dust t={t} seed={seed + 5} x0={100} y0={160} w={W - 200} h={ground - 160} n={26} o={0.45} />
      <LightVeil id={`${id}lv`} lights={[[xs[0], y, 220], [xs[1], y, 220], [xs[2], y, 220], [L.cx, ground - 150, 440]]} o={0.34} />
    </g>,
    <NearCornerSilhouettes W={W} H={H} ground={ground} fill="#080B1A" rim="#485B94" />,
  );
};

/** 16. Moon trips set: 13 Moon-distance hops stacked end to end in space. */
const MoontripsSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, sp, id }) => {
  const L = layoutFor(W, H);
  const { seed } = shotMeta(id, sp);
  const y = L.vert ? 0.44 * H : 0.36 * H;
  const x0 = L.vert ? 0.16 * W : 0.14 * W;
  const x1 = L.vert ? 0.84 * W : 0.86 * W;
  const step = (x1 - x0) / 13;
  const activeCount = Math.max(1, Math.min(13, Math.ceil(easeOut(clamp(p / 0.7)) * 13)));

  return byLayer(
    layer,
    <DeepSpaceFar t={t} W={W} H={H} seed={seed} id={id} />,
    <g>
      <line x1={x0} y1={y} x2={x1} y2={y} stroke="#283868" strokeWidth={3} strokeDasharray="6 6" />
      {Array.from({ length: 13 }).map((_, i) => {
        const hx0 = x0 + i * step;
        const hx1 = hx0 + step;
        const lit = i < activeCount;
        return (
          <g key={i}>
            <path
              d={`M ${hx0} ${y} Q ${(hx0 + hx1) / 2} ${y - 44} ${hx1} ${y}`}
              fill="none"
              stroke={lit ? PALETTE.gold : '#2B3A66'}
              strokeWidth={lit ? 4 : 2.5}
              opacity={lit ? 0.92 : 0.4}
            />
            <circle cx={hx1} cy={y} r={lit ? 7 : 5} fill={lit ? '#EAF0FF' : '#3C4D7E'} stroke={INK} strokeWidth={2.5} />
          </g>
        );
      })}
      <g transform={`translate(${x0} ${y}) scale(${0.6 * L.s})`}>
        <EarthProp t={t} len={len} p={p} pp={{ showAxis: false }} id={`${id}er`} />
      </g>
      <BrandChip x={L.cx} y={y - 78} t={t + 12} text="13 MOON TRIPS = 5M KM" color={PALETTE.gold} />
      <StageFloor ground={ground} fill="#0E1428" rim="#C5D4F5" />
      <Dust t={t} seed={seed + 3} x0={100} y0={160} w={W - 200} h={ground - 160} n={30} o={0.45} />
      <LightVeil id={`${id}lv`} lights={[[L.cx, y, 420], [L.cx, ground - 150, 440]]} o={0.34} />
    </g>,
    <NearOrbitEdge W={W} H={H} ground={ground} t={t} color="#3A538E" />,
  );
};

export const SETS_B = {
  speed: SpeedSet,
  calendarset: CalendarSet,
  distance: DistanceSet,
  countdown: CountdownSet,
  orbit: OrbitSet,
  sundisc: SundiscSet,
  twocauses: TwocausesSet,
  moontrips: MoontripsSet,
};
