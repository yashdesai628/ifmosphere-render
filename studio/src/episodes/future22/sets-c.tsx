// Chapters 6, 7, and 8 sets (S73..S108) for Future22.
import React from 'react';
import { clamp, lerp, easeInOut, easeOut, backOut } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { BrandChip, BrandLabel, PALETTE, FONTS } from '../../brand';
import type { SetProps } from './render';
import { ShipVisual, ClockVisual, CalendarVisual, EarthVisual, DogVisual } from './props';
import {
  C, layoutFor, makeSet, DoorwayTwinVisual, CounterCard, CurveBoard, CompareBars,
} from './sets-kit';

export const SETS_C: Record<string, React.FC<SetProps>> = {
  // ---------------------------------------------------------------- Ch 6: THE TURN (S73..S84)
  paradox_arrives_card: makeSet('navy', 'dust', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <Glow x={0} y={0} r={210} kind="red" o={0.4} />
        <path d="M -110 0 C -110 -75 -15 -75 0 0 C 15 75 110 75 110 0 C 110 -75 15 -75 0 0 C -15 75 -110 75 -110 0 Z" fill="none" stroke={C.cyan} strokeWidth={10} />
        <path d="M -110 0 C -110 -75 -15 -75 0 0 C 15 75 110 75 110 0" fill="none" stroke={C.red} strokeWidth={6} strokeDasharray="16 10" />
        <BrandChip x={0} y={115} t={t} text="THE PARADOX?" color={PALETTE.gold} />
      </g>
    );
  }),

  earth_moved_fast_view: makeSet('earth', 'stars', ({ t, p, W, H, ground, id }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    const ex = lerp(80, -85, easeInOut(p));
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <line x1={ex + 30} y1={-30} x2={ex + 170} y2={-30} stroke={C.cyan} strokeWidth={4} opacity={0.6} />
        <line x1={ex + 30} y1={28} x2={ex + 150} y2={28} stroke={C.cyan} strokeWidth={4} opacity={0.4} />
        <g transform={`translate(${ex} 0)`}>
          <EarthVisual t={t} id={`${id}mv`} r={76} />
        </g>
        <BrandChip x={0} y={128} t={t} text="<- 99.9% c VIEW" color={PALETTE.cyan} />
      </g>
    );
  }),

  earth_clock_slow_question: makeSet('dusk', 'leaves', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <circle r={136} fill="none" stroke={C.cyan} strokeWidth={3.5} strokeDasharray="10 10" />
        <ClockVisual t={t} p={p} r={78} speed={0.4} accent={C.gold} countText="SLOW?" />
      </g>
    );
  }),

  twin_younger_question: makeSet('cabin', 'bokeh', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <line x1={-130} y1={-12} x2={130} y2={-12} stroke={C.gold} strokeWidth={6} transform={`rotate(${Math.sin(t / 12) * 5})`} />
        <polygon points="0,-10 -24,48 24,48" fill="#2A264A" stroke={C.ink} strokeWidth={4} />
        <BrandChip x={-95} y={-68} t={t} text="YOU?" color={PALETTE.cyan} />
        <BrandChip x={95} y={-68} t={t} text="TWIN?" color={PALETTE.gold} />
      </g>
    );
  }),

  reason_is_you: makeSet('rings', 'bokeh', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <Glow x={0} y={0} r={195} kind="red" o={0.48} />
        <line x1={-85} y1={105} x2={-85} y2={-105} stroke={C.cyan} strokeWidth={7} strokeLinecap="round" />
        <path d="M 30 105 L 115 0 L 30 -105" fill="none" stroke={C.red} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={115} cy={0} r={16} fill={C.gold} stroke={C.ink} strokeWidth={3.5} />
        <BrandChip x={0} y={145} t={t} text="YOU TURNED" color={PALETTE.red} />
      </g>
    );
  }),

  you_turned_around: makeSet('dawn', 'streaks', ({ t, p, W, H, ground, id }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <path d="M -140 55 L 70 55 A 55 55 0 0 0 70 -55 L -120 -55" fill="none" stroke={C.amber} strokeWidth={9} strokeLinecap="round" />
        <polygon points="-135,-55 -105,-74 -105,-36" fill={C.amber} stroke={C.ink} strokeWidth={3} />
        <g transform="translate(88 0) scale(0.7)">
          <ShipVisual t={t} p={p} id={`${id}ut`} angle={-90} burn={1.4} />
        </g>
      </g>
    );
  }),

  engines_fire_turn: makeSet('navy', 'streaks', ({ t, p, W, H, ground, id }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    const flip = lerp(0, 180, easeInOut(p));
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <Glow x={0} y={0} r={215} kind="red" o={0.55} />
        <ShipVisual t={t} p={p} id={`${id}burn`} angle={flip} burn={1.8} />
        <BrandChip x={0} y={125} t={t} text="G-FORCE SPIKE" color={PALETTE.red} />
      </g>
    );
  }),

  twin_felt_nothing: makeSet('earth', 'stars', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <DoorwayTwinVisual t={t} x={-70} ground={115} k={0.76} />
        <rect x={45} y={18} width={74} height={54} rx={8} fill={C.cream} stroke={C.ink} strokeWidth={4} />
        <line x1={52} y1={32} x2={112} y2={32} stroke={C.cyan} strokeWidth={5} />
        <BrandChip x={82} y={115} t={t} text="0.0 G FELT" color={PALETTE.cyan} />
      </g>
    );
  }),

  two_journeys_one_straight: makeSet('dusk', 'leaves', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <line x1={-65} y1={115} x2={-65} y2={-115} stroke={C.cyan} strokeWidth={9} strokeLinecap="round" />
        <path d="M 15 115 L 115 0 L 15 -115" fill="none" stroke={C.amber} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
        <BrandLabel x={-65} y={148} t={t} text="STRAIGHT" size={18} color={PALETTE.cyan} />
        <BrandLabel x={68} y={148} t={t} text="BENT" size={18} color={PALETTE.gold} />
      </g>
    );
  }),

  straight_path_most_time: makeSet('cabin', 'bokeh', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    const fillH = easeOut(clamp(p * 1.35)) * 220;
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <line x1={0} y1={110} x2={0} y2={110 - fillH} stroke={C.gold} strokeWidth={14} strokeLinecap="round" />
        <BrandChip x={0} y={-135} t={t} text="22.4 YRS KEPT" color={PALETTE.gold} />
      </g>
    );
  }),

  bent_path_less_time: makeSet('rings', 'bokeh', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <path d="M -65 110 L 85 0 L -65 -110" fill="none" stroke={C.red} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={85} cy={0} r={14} fill={C.cyan} stroke={C.ink} strokeWidth={3.5} />
        <BrandChip x={0} y={145} t={t} text="1.0 YR KEPT" color={PALETTE.cyan} />
      </g>
    );
  }),

  less_time_you: makeSet('dawn', 'streaks', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return <CompareBars t={t} p={p} x={hx} y={hy} k={k} leftVal={1} rightVal={22.4} leftLabel="YOU: 1Y" rightLabel="EARTH: 22Y" />;
  }),

  // ---------------------------------------------------------------- Ch 7: THE MATHS (S85..S96)
  count_it_properly_board: makeSet('navy', 'dust', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return <CurveBoard t={t} p={p} x={hx} y={hy} k={k} label="THE MATHS" peakText="FORMULA" explosive />;
  }),

  gamma_factor_board: makeSet('earth', 'stars', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <Glow x={0} y={0} r={195} kind="warm" o={0.45} />
        <circle r={124} fill="#12102B" stroke={C.cyan} strokeWidth={4.5} />
        <text y={26} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={116} fill={PALETTE.gold}>
          γ
        </text>
        <BrandChip x={0} y={152} t={t} text="LORENTZ FACTOR" color={PALETTE.cyan} />
      </g>
    );
  }),

  gamma_seven_card: makeSet('dusk', 'leaves', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return <CounterCard t={t} p={p} x={hx} y={hy} k={k} from={1} to={7.1} suffix="x" label="AT 99% c" color={PALETTE.cyan} />;
  }),

  one_year_seven_earth: makeSet('cabin', 'bokeh', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <circle cx={-105} cy={0} r={44} fill="#131936" stroke={C.cyan} strokeWidth={5} />
        <BrandLabel x={-105} y={8} t={t} text="1Y" size={26} color={PALETTE.cyan} />
        {Array.from({ length: 7 }).map((_, i) => (
          <rect key={i} x={35} y={-105 + i * 32} width={96} height={24} rx={5} fill={C.gold} stroke={C.ink} strokeWidth={3} />
        ))}
        <BrandLabel x={83} y={145} t={t} text="7 YRS" size={22} color={PALETTE.gold} />
      </g>
    );
  }),

  brutal_trade_counter: makeSet('rings', 'bokeh', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <g transform="rotate(16)">
          <rect x={-155} y={-10} width={310} height={18} rx={6} fill="#363B64" stroke={C.ink} strokeWidth={4} />
          <rect x={-135} y={-55} width={44} height={44} rx={6} fill={C.cyan} stroke={C.ink} strokeWidth={3.5} />
          <rect x={45} y={-95} width={92} height={84} rx={8} fill={C.gold} stroke={C.ink} strokeWidth={3.5} />
        </g>
        <BrandChip x={0} y={115} t={t} text="1 VS 7 TRADE" color={PALETTE.red} />
      </g>
    );
  }),

  one_decimal_further: makeSet('dawn', 'streaks', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    const slide = lerp(45, 0, backOut(clamp(p * 1.4)));
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <rect x={-165} y={-68} width={330} height={136} rx={16} fill="#14102B" stroke={C.ink} strokeWidth={4.5} />
        <text x={-35} y={24} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={74} fill={PALETTE.cream}>
          99.
        </text>
        <text x={85} y={24 + slide} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={74} fill={PALETTE.red}>
          9%
        </text>
        <BrandChip x={0} y={108} t={t} text="+1 DECIMAL" color={PALETTE.gold} />
      </g>
    );
  }),

  decimal_speed_gauge: makeSet('navy', 'streaks', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    const w = lerp(240, 298, easeOut(clamp(p * 1.4)));
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <rect x={-160} y={-50} width={320} height={100} rx={14} fill="#12142C" stroke={C.ink} strokeWidth={4.5} />
        <rect x={-150} y={-24} width={w} height={48} rx={8} fill={C.cyan} />
        <line x1={150} y1={-56} x2={150} y2={56} stroke={C.red} strokeWidth={7} />
        <BrandChip x={0} y={96} t={t} text="99.9% LIMIT" color={PALETTE.cyan} />
      </g>
    );
  }),

  gamma_past_twentytwo: makeSet('earth', 'stars', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return <CounterCard t={t} p={p} x={hx} y={hy} k={k * 1.08} from={7.1} to={22.4} suffix="x" label="GAMMA SURGE" color={C.red} />;
  }),

  gamma_explosive_curve: makeSet('dusk', 'leaves', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return <CurveBoard t={t} p={p} x={hx} y={hy} k={k * 1.05} label="EXPONENTIAL" peakText="22.4x" explosive />;
  }),

  last_decimal_expensive: makeSet('cabin', 'bokeh', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <Glow x={0} y={0} r={190} kind="red" o={0.45} />
        <circle r={92} fill="#15112C" stroke={C.gold} strokeWidth={6} />
        <text y={22} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={70} fill={PALETTE.red}>
          .9
        </text>
        <BrandChip x={0} y={128} t={t} text="+15.3 YRS COST" color={PALETTE.red} />
      </g>
    );
  }),

  one_year_multiplied: makeSet('rings', 'bokeh', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <line x1={-155} y1={0} x2={-25} y2={0} stroke={C.cyan} strokeWidth={8} />
        <polygon points="-25,-65 25,0 -25,65" fill={C.gold} stroke={C.ink} strokeWidth={4} />
        {[-3, -2, -1, 0, 1, 2, 3].map((n) => (
          <line key={n} x1={25} y1={0} x2={155} y2={n * 22} stroke={C.gold} strokeWidth={4} opacity={0.85} />
        ))}
        <BrandChip x={0} y={122} t={t} text="1 x 22.4" color={PALETTE.gold} />
      </g>
    );
  }),

  twenty_two_point_four: makeSet('dawn', 'streaks', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return <CounterCard t={t} p={p} x={hx} y={hy} k={k * 1.12} from={1} to={22.4} suffix="x" label="MULTIPLIER" color={C.gold} />;
  }),

  // ---------------------------------------------------------------- Ch 8: TWENTY TWO (S97..S108)
  twentytwo_years_earth: makeSet('navy', 'dust', ({ t, W, H, ground, id }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <EarthVisual t={t} id={`${id}22`} r={76} />
        <circle r={126} fill="none" stroke={C.gold} strokeWidth={7} strokeDasharray="14 8" transform={`rotate(${t * 0.4})`} />
        <BrandChip x={0} y={156} t={t} text="22 ORBITS" color={PALETTE.gold} />
      </g>
    );
  }),

  how_long_you_were_gone: makeSet('earth', 'stars', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    const prog = easeOut(clamp(p * 1.35));
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <rect x={-175} y={-85} width={350} height={170} rx={16} fill="#12142D" stroke={C.ink} strokeWidth={4.5} />
        <line x1={-135} y1={0} x2={lerp(-135, 135, prog)} y2={0} stroke={C.gold} strokeWidth={10} strokeLinecap="round" />
        <BrandLabel x={-110} y={45} t={t} text="GO" size={20} color={PALETTE.cyan} />
        <BrandLabel x={95} y={45} t={t} text="+22 YRS" size={20} color={PALETTE.gold} />
      </g>
    );
  }),

  one_vs_twentytwo_split: makeSet('dusk', 'leaves', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return <CompareBars t={t} p={p} x={hx} y={hy} k={k} leftVal={1} rightVal={22} leftLabel="YOU: 1" rightLabel="THEM: 22" />;
  }),

  lost_twentyone_years: makeSet('cabin', 'bokeh', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return <CounterCard t={t} p={p} x={hx} y={hy} k={k} from={0} to={21.4} suffix=" YRS" label="LOST GAP" color={C.red} />;
  }),

  lived_without_you: makeSet('rings', 'bokeh', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <line x1={-160} y1={0} x2={160} y2={0} stroke={C.gold} strokeWidth={6} />
        {[-110, -35, 40, 115].map((mx, i) => (
          <circle key={i} cx={mx} cy={0} r={18 + Math.sin(t / 7 + i) * 3} fill={i % 2 ? C.amber : C.cyan} stroke={C.ink} strokeWidth={3.5} />
        ))}
        <BrandChip x={0} y={88} t={t} text="LIFE CONTINUED" color={PALETTE.gold} />
      </g>
    );
  }),

  everyone_except_you: makeSet('dawn', 'streaks', ({ t, p, W, H, ground, id }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        {[-70, 0, 70].map((wx, i) => (
          <rect key={i} x={wx - 22} y={-20} width={44} height={64} rx={5} fill={C.amber} stroke={C.ink} strokeWidth={3.5} />
        ))}
        <g transform="translate(0 -95) scale(0.55)">
          <ShipVisual t={t} p={p} id={`${id}ey`} angle={0} burn={0.8} />
        </g>
      </g>
    );
  }),

  step_off_ship_smiling: makeSet('navy', 'dust', ({ t, p, W, H, ground, id }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <polygon points="-20,40 120,120 40,120 -65,40" fill={C.cyan} opacity={0.45} />
        <ShipVisual t={t} p={p} id={`${id}land`} angle={0} burn={0.1} />
        <BrandChip x={0} y={-105} t={t} text="HOMEPORT" color={PALETTE.cyan} />
      </g>
    );
  }),

  twin_steps_forward_older: makeSet('earth', 'stars', ({ t, W, H, ground }) => {
    const { vert, k } = layoutFor(W, H, ground, 'left');
    const dx = vert ? W * 0.22 : W * 0.2;
    return (
      <g>
        <DoorwayTwinVisual t={t} x={dx} ground={ground} k={k * (vert ? 0.88 : 1.05)} aged />
        <BrandChip x={dx} y={ground - 390 * k} t={t} text="TWIN +22 YRS" color={PALETTE.gold} />
      </g>
    );
  }),

  same_birthday_different_faces: makeSet('dusk', 'leaves', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <g transform="scale(0.85)">
          <CalendarVisual t={t} p={p} yearLabel="SAME DAY" pages={2} />
        </g>
        <BrandChip x={-95} y={115} t={t} text="AGE 21" color={PALETTE.cyan} />
        <BrandChip x={95} y={115} t={t} text="AGE 43" color={PALETTE.gold} />
      </g>
    );
  }),

  dog_long_gone: makeSet('cabin', 'bokeh', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k * 1.15})`}>
        <ellipse cx={0} cy={46} rx={72} ry={14} fill="#181532" stroke={C.ink} strokeWidth={3.5} />
        <DogVisual t={t} grey ghost />
        <BrandChip x={0} y={96} t={t} text="LONG GONE" color={PALETTE.sky} />
      </g>
    );
  }),

  home_belongs_strangers: makeSet('rings', 'bokeh', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return (
      <g>
        <DoorwayTwinVisual t={t} x={hx} ground={ground} k={k * 0.92} empty stranger />
        <BrandChip x={hx} y={ground - 380 * k} t={t} text="STRANGERS" color={PALETTE.sky} />
      </g>
    );
  }),

  welcome_future_cost: makeSet('dawn', 'streaks', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <path d="M -140 85 L -140 -45 A 140 90 0 0 1 140 -45 L 140 85" fill="none" stroke={C.gold} strokeWidth={12} />
        <CounterCard t={t} p={p} x={0} y={35} k={0.78} from={0} to={22.4} suffix=" YRS" label="THE FUTURE" color={C.red} />
      </g>
    );
  }),
};
