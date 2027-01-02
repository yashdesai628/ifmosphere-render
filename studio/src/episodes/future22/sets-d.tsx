// Chapters 9, 10, and 11 sets (S109..S144) for Future22.
import React from 'react';
import { clamp, lerp, easeOut } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { BrandChip, BrandLabel, PALETTE, FONTS } from '../../brand';
import type { SetProps } from './render';
import { ShipVisual, ClockVisual, EarthVisual, TicketVisual } from './props';
import {
  C, layoutFor, makeSet, DoorwayTwinVisual, CounterCard, CompareBars, PadlockVisual,
} from './sets-kit';

export const SETS_D: Record<string, React.FC<SetProps>> = {
  // ---------------------------------------------------------------- Ch 9: THE COST (S109..S120)
  what_years_hold_wall: makeSet('navy', 'dust', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    const lit = Math.floor(easeOut(clamp(p * 1.3)) * 21);
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <rect x={-170} y={-110} width={340} height={220} rx={16} fill="#121028" stroke={C.ink} strokeWidth={4.5} />
        {Array.from({ length: 21 }).map((_, i) => {
          const col = i % 7;
          const row = Math.floor(i / 7);
          const on = i <= lit;
          return (
            <rect
              key={i}
              x={-142 + col * 42}
              y={-75 + row * 48}
              width={34}
              height={36}
              rx={6}
              fill={on ? C.gold : '#1E1B3A'}
              stroke={C.ink}
              strokeWidth={3}
              opacity={on ? 0.95 : 0.45}
            />
          );
        })}
        <BrandChip x={0} y={136} t={t} text="21 YEARS HELD" color={PALETTE.gold} />
      </g>
    );
  }),

  child_becomes_adult: makeSet('earth', 'stars', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    const h = lerp(48, 178, easeOut(clamp(p * 1.35)));
    return (
      <g transform={`translate(${hx} ${hy + 75}) scale(${k})`}>
        <rect x={-52} y={-210} width={104} height={210} rx={8} fill="#1B1634" stroke={C.ink} strokeWidth={4.5} />
        {Array.from({ length: 7 }).map((_, i) => (
          <line key={i} x1={-52} y1={-30 - i * 26} x2={-18} y2={-30 - i * 26} stroke={C.gold} strokeWidth={4} />
        ))}
        <line x1={-55} y1={-h} x2={65} y2={-h} stroke={C.cyan} strokeWidth={5} strokeDasharray="6 6" />
        <BrandChip x={0} y={40} t={t} text="GROWN UP" color={PALETTE.gold} />
      </g>
    );
  }),

  parent_becomes_memory: makeSet('dusk', 'leaves', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    const flicker = 1 + 0.14 * Math.sin(t * 0.6);
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <Glow x={0} y={-10} r={190} kind="warm" o={0.44} />
        <rect x={-90} y={-110} width={180} height={200} rx={14} fill="#141128" stroke={C.gold} strokeWidth={4.5} />
        <rect x={-12} y={-12} width={24} height={74} rx={5} fill={C.cream} stroke={C.ink} strokeWidth={3.5} />
        <path d={`M 0 ${-14 - 30 * flicker} C 12 -30 10 -14 0 -14 C -10 -14 -12 -30 0 ${-14 - 30 * flicker} Z`} fill={C.amber} stroke={C.ink} strokeWidth={2.5} />
        <BrandChip x={0} y={125} t={t} text="IN MEMORY" color={PALETTE.gold} />
      </g>
    );
  }),

  career_rises_ends: makeSet('cabin', 'bokeh', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    const prog = easeOut(clamp(p * 1.4));
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <rect x={-165} y={-115} width={330} height={230} rx={16} fill="#131530" stroke={C.ink} strokeWidth={4.5} />
        <path d="M -125 65 L -55 15 L 25 -45 L 125 -45" fill="none" stroke={C.gold} strokeWidth={7} strokeLinecap="round" strokeDasharray={`${prog * 360} 380`} />
        <circle cx={125} cy={-45} r={16} fill={C.cyan} stroke={C.ink} strokeWidth={3.5} />
        <BrandChip x={0} y={145} t={t} text="CAREER ARC" color={PALETTE.gold} />
      </g>
    );
  }),

  songs_slang_missed: makeSet('rings', 'bokeh', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        {[-90, -45, 0, 45, 90].map((bx, i) => {
          const bh = 42 + 64 * Math.abs(Math.sin(t * 0.25 + i * 1.1));
          return <rect key={i} x={bx - 14} y={55 - bh} width={28} height={bh} rx={6} fill={i % 2 ? C.cyan : C.gold} stroke={C.ink} strokeWidth={3.5} />;
        })}
        <BrandChip x={0} y={102} t={t} text="NEW CULTURE" color={PALETTE.cyan} />
      </g>
    );
  }),

  money_prices_borders: makeSet('dawn', 'streaks', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    const shift = Math.sin(t / 11) * 14;
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <rect x={-165} y={-105} width={330} height={210} rx={16} fill="#14112B" stroke={C.ink} strokeWidth={4.5} />
        <path d={`M -125 ${50 + shift} Q -25 ${-20 - shift} 125 -55`} fill="none" stroke={C.red} strokeWidth={6} strokeDasharray="10 8" />
        <circle cx={-60} cy={-25} r={28} fill="#14102B" stroke={C.gold} strokeWidth={4.5} />
        <BrandLabel x={-60} y={-15} t={t} text="$" size={28} color={PALETTE.gold} />
        <BrandChip x={0} y={134} t={t} text={`${Math.round(lerp(100, 195, easeOut(p)))}% INDEX`} color={PALETTE.red} />
      </g>
    );
  }),

  younger_congratulations: makeSet('navy', 'dust', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <g transform="rotate(-7)">
          <rect x={-140} y={-44} width={280} height={88} rx={14} fill="#1B1638" stroke={C.gold} strokeWidth={4.5} />
          <BrandLabel x={0} y={10} t={t} text="CONGRATS?" size={30} color={PALETTE.gold} />
        </g>
        {[-110, -45, 50, 115].map((cx, i) => (
          <circle key={i} cx={cx} cy={-78 + ((t * 2 + i * 25) % 150)} r={7} fill={i % 2 ? C.cyan : C.red} />
        ))}
      </g>
    );
  }),

  younger_out_of_date: makeSet('earth', 'stars', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <rect x={-115} y={-72} width={230} height={144} rx={14} fill="#252242" stroke={C.ink} strokeWidth={4.5} />
        <circle cx={-48} cy={-8} r={24} fill="#121024" stroke={C.cream} strokeWidth={3.5} />
        <circle cx={48} cy={-8} r={24} fill="#121024" stroke={C.cream} strokeWidth={3.5} />
        <BrandChip x={0} y={106} t={t} text="OUT OF DATE" color={PALETTE.red} />
      </g>
    );
  }),

  real_head_fake_card: makeSet('dusk', 'leaves', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    const prog = easeOut(clamp(p * 1.4));
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <path d="M -130 -45 L 55 -45 C 125 -45 125 55 55 55 L -95 55" fill="none" stroke={C.red} strokeWidth={12} strokeLinecap="round" strokeDasharray={`${prog * 440} 460`} />
        <polygon points="-115,55 -75,30 -75,80" fill={C.red} stroke={C.ink} strokeWidth={3} />
        <BrandChip x={0} y={-95} t={t} text="HEAD FAKE" color={PALETTE.gold} />
      </g>
    );
  }),

  future_travel_works: makeSet('cabin', 'bokeh', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <Glow x={0} y={0} r={195} kind="cool" o={0.48} />
        <circle r={112} fill="#101836" stroke={C.cyan} strokeWidth={6} strokeDasharray="24 10" transform={`rotate(${t * 0.8})`} />
        <path d="M -40 8 L -10 38 L 48 -28" fill="none" stroke={C.teal} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
        <BrandChip x={0} y={145} t={t} text="FUTURE WORKS" color={PALETTE.cyan} />
      </g>
    );
  }),

  charges_full_price: makeSet('rings', 'bokeh', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return <CounterCard t={t} p={p} x={hx} y={hy} k={k} from={0} to={21.4} suffix=" YRS" label="PAID IN FULL" color={C.red} />;
  }),

  no_refunds_sign: makeSet('dawn', 'streaks', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    const swing = Math.sin(t / 13) * 3.5;
    return (
      <g transform={`translate(${hx} ${hy - 40}) scale(${k}) rotate(${swing})`}>
        <line x1={-90} y1={-90} x2={-90} y2={-30} stroke={C.rim} strokeWidth={5} />
        <line x1={90} y1={-90} x2={90} y2={-30} stroke={C.rim} strokeWidth={5} />
        <rect x={-145} y={-32} width={290} height={116} rx={14} fill="#1C0B1B" stroke={C.red} strokeWidth={5} />
        <text y={36} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={36} fill={PALETTE.red}>
          NO REFUNDS
        </text>
      </g>
    );
  }),

  // ---------------------------------------------------------------- Ch 10: NO WAY BACK (S121..S132)
  simply_go_back_question: makeSet('navy', 'dust', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <path d="M 65 -65 A 85 85 0 1 0 65 65" fill="none" stroke={C.cyan} strokeWidth={12} strokeLinecap="round" transform={`rotate(${-t * 0.7})`} />
        <line x1={-110} y1={-105} x2={110} y2={105} stroke={C.red} strokeWidth={10} strokeLinecap="round" />
        <BrandChip x={0} y={135} t={t} text="REWIND BLOCKED" color={PALETTE.red} />
      </g>
    );
  }),

  fly_fast_other_way: makeSet('earth', 'stars', ({ t, p, W, H, ground, id }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <g transform="translate(0 -40) scale(0.85)">
          <ShipVisual t={t} p={p} id={`${id}rev`} angle={180} burn={1.2} />
        </g>
        <g transform="translate(0 82) scale(0.62)">
          <ClockVisual t={t} p={p} r={72} speed={3.2} accent={C.gold} countText="+TIME ANYWAY" />
        </g>
      </g>
    );
  }),

  adds_more_years: makeSet('dusk', 'leaves', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return <CounterCard t={t} p={p} x={hx} y={hy} k={k} from={22.4} to={44.8} suffix=" YRS" label="TRIP #2 ADDS" color={C.red} />;
  }),

  every_trip_forward: makeSet('cabin', 'bokeh', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <polygon points="0,85 -115,-85 115,-85" fill="#131D3B" stroke={C.cyan} strokeWidth={4} />
        <line x1={0} y1={85} x2={-62} y2={-80} stroke={C.gold} strokeWidth={6} />
        <line x1={0} y1={85} x2={62} y2={-80} stroke={C.gold} strokeWidth={6} />
        <BrandChip x={0} y={122} t={t} text="ALWAYS +TIME" color={PALETTE.cyan} />
      </g>
    );
  }),

  past_stays_locked: makeSet('rings', 'bokeh', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return <PadlockVisual t={t} x={hx} y={hy} k={k} label="PAST LOCKED" />;
  }),

  ship_impossible_currently: makeSet('dawn', 'streaks', ({ t, p, W, H, ground, id }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <ShipVisual t={t} p={p} id={`${id}wf`} angle={-10} burn={0} wireframe />
        <BrandChip x={0} y={110} t={t} text="TECH: NOT YET" color={PALETTE.red} />
      </g>
    );
  }),

  kilogram_absurd_energy: makeSet('navy', 'dust', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    const surge = easeOut(clamp(p * 1.4)) * 220;
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <rect x={-135} y={-35} width={88} height={88} rx={12} fill="#2A2F52" stroke={C.ink} strokeWidth={4.5} />
        <BrandLabel x={-91} y={16} t={t} text="1 KG" size={24} color={PALETTE.cream} />
        <rect x={25} y={-110} width={54} height={220} rx={10} fill="#100D24" stroke={C.ink} strokeWidth={4} />
        <rect x={31} y={110 - surge} width={42} height={Math.max(20, surge)} rx={6} fill={C.red} />
        <BrandChip x={52} y={142} t={t} text="ABSURD E" color={PALETTE.red} />
      </g>
    );
  }),

  megatons_per_kilogram: makeSet('earth', 'stars', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    const pulse = (t * 2.2) % 60;
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <Glow x={0} y={0} r={220} kind="red" o={0.55} />
        {[65, 105, 145].map((rr, i) => (
          <circle key={i} r={rr + pulse * 0.4} fill="none" stroke={i === 0 ? C.gold : C.red} strokeWidth={4} opacity={0.75 - i * 0.2} />
        ))}
        <BrandChip x={0} y={0} t={t} text="100+ MT / KG" color={PALETTE.gold} />
      </g>
    );
  }),

  dust_grains_artillery: makeSet('dusk', 'leaves', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <path d="M 65 -115 C 125 -55 125 55 65 115" fill="none" stroke={C.cyan} strokeWidth={10} strokeLinecap="round" />
        {[-65, 0, 65].map((yy, i) => {
          const sx = ((t * 11 + i * 70) % 190) - 135;
          return <line key={i} x1={sx} y1={yy} x2={sx + 38} y2={yy} stroke={C.red} strokeWidth={6} strokeLinecap="round" />;
        })}
        <circle cx={96} cy={0} r={18 + Math.sin(t * 0.9) * 6} fill={C.gold} opacity={0.8} />
        <BrandChip x={0} y={145} t={t} text="DUST ARTILLERY" color={PALETTE.red} />
      </g>
    );
  }),

  space_fights_trip: makeSet('cabin', 'bokeh', ({ t, p, W, H, ground, id }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <ShipVisual t={t} p={p} id={`${id}sf`} angle={0} burn={1.2} shield />
        {[-55, -15, 35].map((yy, i) => {
          const bx = 170 - ((t * 12 + i * 50) % 160);
          return <line key={i} x1={bx} y1={yy} x2={bx + 42} y2={yy} stroke={C.amber} strokeWidth={4} strokeLinecap="round" />;
        })}
      </g>
    );
  }),

  physics_is_real: makeSet('rings', 'bokeh', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <Glow x={0} y={0} r={190} kind="cool" o={0.45} />
        <polygon points="0,-105 105,0 0,105 -105,0" fill="#121836" stroke={C.cyan} strokeWidth={5} />
        <BrandLabel x={0} y={8} t={t} text="REAL" size={34} color={PALETTE.gold} />
        <BrandChip x={0} y={138} t={t} text="PROVEN PHYSICS" color={PALETTE.cyan} />
      </g>
    );
  }),

  ticket_not_yet: makeSet('dawn', 'streaks', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k * 1.1})`}>
        <TicketVisual t={t} label="1 YEAR PASS" stamp="NOT YET" holo />
      </g>
    );
  }),

  // ---------------------------------------------------------------- Ch 11: ENDING (S133..S144)
  verdict_future_once_more: makeSet('navy', 'dust', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <Glow x={0} y={0} r={215} kind="warm" o={0.45} />
        <circle r={136} fill="none" stroke={C.cyan} strokeWidth={6} strokeDasharray="30 14" transform={`rotate(${t * 0.5})`} />
        <circle r={104} fill="#12102B" stroke={C.gold} strokeWidth={5} />
        <BrandLabel x={0} y={10} t={t} text="VERDICT" size={32} color={PALETTE.gold} />
      </g>
    );
  }),

  verdict_one_year_aboard: makeSet('earth', 'stars', ({ t, p, W, H, ground, id }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <circle r={126} fill="none" stroke={C.cyan} strokeWidth={5} />
        <ShipVisual t={t} p={p} id={`${id}v1`} angle={-10} burn={1} />
        <BrandChip x={0} y={152} t={t} text="1.0 YR ABOARD" color={PALETTE.cyan} />
      </g>
    );
  }),

  verdict_twentytwo_earth: makeSet('dusk', 'leaves', ({ t, W, H, ground, id }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <EarthVisual t={t} id={`${id}v22`} r={82} />
        <circle r={128} fill="none" stroke={C.gold} strokeWidth={6} strokeDasharray="16 10" transform={`rotate(${t * 0.4})`} />
        <BrandChip x={0} y={155} t={t} text="22.4 YRS EARTH" color={PALETTE.gold} />
      </g>
    );
  }),

  verdict_twentyone_lost: makeSet('cabin', 'bokeh', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return <CompareBars t={t} p={p} x={hx} y={hy} k={k} leftVal={1} rightVal={22.4} leftLabel="1 YR" rightLabel="22 YRS" />;
  }),

  younger_than_twin: makeSet('rings', 'bokeh', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <DoorwayTwinVisual t={t} x={68} ground={125} k={0.82} aged />
        <circle cx={-82} cy={-15} r={54} fill="#121634" stroke={C.cyan} strokeWidth={5} />
        <BrandLabel x={-82} y={-7} t={t} text="+1Y" size={28} color={PALETTE.cyan} />
      </g>
    );
  }),

  comments_future_question: makeSet('dawn', 'streaks', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    const blink = Math.sin(t / 6) > 0 ? 1 : 0.2;
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <rect x={-145} y={-85} width={290} height={140} rx={20} fill="#14112C" stroke={C.gold} strokeWidth={4.5} />
        <polygon points="-35,55 -55,95 10,55" fill="#14112C" stroke={C.gold} strokeWidth={4} strokeLinejoin="round" />
        <BrandLabel x={0} y={-10} t={t} text="YES OR NO?" size={30} color={PALETTE.cream} />
        <rect x={95} y={-32} width={8} height={30} fill={C.cyan} opacity={blink} />
      </g>
    );
  }),

  would_you_take_trip: makeSet('navy', 'dust', ({ t, p, W, H, ground, id }) => {
    const { vert, k } = layoutFor(W, H, ground, 'left');
    const cx = vert ? W * 0.5 : W * 0.24;
    const cy = vert ? H * 0.44 : H * 0.49;
    return (
      <g transform={`translate(${cx} ${cy}) scale(${k * 0.94})`}>
        <path d="M 0 120 L 0 20 L -105 -85 M 0 20 L 105 -85" fill="none" stroke={C.gold} strokeWidth={8} strokeLinecap="round" />
        <g transform="translate(-105 -85) scale(0.5)">
          <EarthVisual t={t} id={`${id}wy`} r={82} />
        </g>
        <g transform="translate(105 -85) scale(0.65)">
          <ShipVisual t={t} p={p} id={`${id}ws`} angle={-35} burn={1.1} />
        </g>
        <BrandChip x={-95} y={-20} t={t} text="STAY" color={PALETTE.gold} />
        <BrandChip x={95} y={-20} t={t} text="FLY 1 YR" color={PALETTE.cyan} />
      </g>
    );
  }),

  one_away_twentytwo_gone: makeSet('earth', 'stars', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <circle cx={-85} cy={0} r={62} fill="#111634" stroke={C.cyan} strokeWidth={5} />
        <circle cx={85} cy={0} r={62} fill="#1B1530" stroke={C.gold} strokeWidth={5} />
        <BrandLabel x={-85} y={12} t={t} text="1" size={44} color={PALETTE.cyan} />
        <BrandLabel x={85} y={12} t={t} text="22" size={44} color={PALETTE.gold} />
      </g>
    );
  }),

  choose_carefully_no_refunds: makeSet('dusk', 'leaves', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <rect x={-95} y={55} width={190} height={48} rx={10} fill="#251E42" stroke={C.ink} strokeWidth={4} />
        <g transform="translate(0 -28) scale(0.95)">
          <TicketVisual t={t} label="1 YEAR PASS" stamp="NO REFUNDS" />
        </g>
      </g>
    );
  }),

  tomorrow_stranger_vr_teaser: makeSet('cabin', 'vr', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    const shift = (t * 2.5) % 40;
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <Glow x={0} y={0} r={200} kind="cool" o={0.46} />
        <rect x={-165} y={-110} width={330} height={220} rx={18} fill="#0D122C" stroke={C.cyan} strokeWidth={4} />
        {[-80, -40, 0, 40, 80].map((v, i) => (
          <line key={i} x1={v} y1={-105} x2={v * 1.4} y2={105} stroke={C.cyan} strokeWidth={2.5} opacity={0.55} />
        ))}
        <line x1={-155} y1={shift - 40} x2={155} y2={shift - 40} stroke={C.red} strokeWidth={3} opacity={0.7} />
        <BrandChip x={0} y={136} t={t} text="TOMORROW: VR" color={PALETTE.cyan} />
      </g>
    );
  }),

  vr_boundary_teaser: makeSet('rings', 'vr', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <Glow x={0} y={0} r={200} kind="cool" o={0.46} />
        <polygon points="-130,90 130,90 95,-95 -95,-95" fill="#132544" opacity={0.55} stroke={C.cyan} strokeWidth={5} />
        {[-45, 0, 45].map((yy, i) => (
          <line key={i} x1={-112} y1={yy} x2={112} y2={yy} stroke={C.cyan} strokeWidth={2.5} opacity={0.6 + 0.2 * Math.sin(t / 5 + i)} />
        ))}
        <BrandChip x={0} y={132} t={t} text="GUARDIAN GRID" color={PALETTE.cyan} />
      </g>
    );
  }),

  wall_cannot_cross_teaser: makeSet('dawn', 'vr', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    const pulse = 0.65 + 0.35 * Math.sin(t / 5);
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <Glow x={0} y={0} r={215} kind="red" o={0.45} />
        <rect x={-145} y={-115} width={290} height={230} rx={12} fill="#161430" opacity={0.72} stroke={C.red} strokeWidth={5} />
        {[-90, -45, 0, 45, 90].map((gx, i) => (
          <line key={i} x1={gx} y1={-110} x2={gx} y2={110} stroke={C.cyan} strokeWidth={2.5} opacity={0.5 * pulse} />
        ))}
        {[-60, 0, 60].map((gy, i) => (
          <line key={i} x1={-140} y1={gy} x2={140} y2={gy} stroke={C.red} strokeWidth={3} opacity={0.65 * pulse} />
        ))}
        <BrandChip x={0} y={142} t={t} text="CANNOT CROSS" color={PALETTE.red} />
      </g>
    );
  }),
};
