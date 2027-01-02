// Chapters 3, 4, and 5 sets (S37..S72) for Future22.
import React from 'react';
import { clamp, lerp, easeOut } from '../../engine/anim';
import { Glow, Cone } from '../../engine/light';
import { BrandChip, BrandLabel, PALETTE, FONTS } from '../../brand';
import type { SetProps } from './render';
import { ShipVisual, ClockVisual, CalendarVisual, EarthVisual, DogVisual } from './props';
import {
  C, layoutFor, makeSet, DoorwayTwinVisual, CounterCard, WaveMonitor, OrbitRingSystem,
} from './sets-kit';

export const SETS_B: Record<string, React.FC<SetProps>> = {
  // ---------------------------------------------------------------- Ch 3: PROOF (S37..S48)
  not_science_fiction_lab: makeSet('navy', 'dust', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    const pulse = 0.7 + 0.3 * Math.sin(t / 5);
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <Glow x={0} y={0} r={200} kind="cool" o={0.42} />
        <rect x={-170} y={-110} width={340} height={220} rx={16} fill="#121430" stroke={C.ink} strokeWidth={4.5} />
        <line x1={-130} y1={0} x2={130} y2={0} stroke={C.cyan} strokeWidth={5} opacity={pulse} />
        <line x1={0} y1={-85} x2={0} y2={85} stroke={C.gold} strokeWidth={5} opacity={pulse} />
        <polygon points="0,-24 24,0 0,24 -24,0" fill={C.cyan} stroke={C.ink} strokeWidth={3.5} />
        <BrandChip x={0} y={76} t={t} text="LAB VERIFIED" color={PALETTE.cyan} />
      </g>
    );
  }),

  phone_believes_einstein: makeSet('earth', 'stars', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    const ring = (t * 2.5) % 85;
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <Glow x={0} y={-20} r={190} kind="cool" o={0.4} />
        <rect x={-64} y={-118} width={128} height={236} rx={22} fill="#1C2142" stroke={C.ink} strokeWidth={4.5} />
        <rect x={-52} y={-96} width={104} height={190} rx={12} fill="#0B1126" stroke={C.cyan} strokeWidth={2.5} />
        <path d="M -38 -30 L 18 -30 L 18 35" fill="none" stroke={C.cyan} strokeWidth={5} strokeLinecap="round" />
        <circle cx={18} cy={35} r={10} fill={C.red} stroke={C.ink} strokeWidth={2.5} />
        <circle cx={18} cy={35} r={14 + ring * 0.4} fill="none" stroke={C.cyan} strokeWidth={2.5} opacity={1 - ring / 85} />
        <BrandChip x={0} y={145} t={t} text="GPS LOCKED" color={PALETTE.gold} />
      </g>
    );
  }),

  satellite_clocks_drifting: makeSet('dusk', 'leaves', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return <OrbitRingSystem t={t} x={hx} y={hy} k={k} count={3} chipText="CLOCK DRIFT" chipColor={PALETTE.gold} />;
  }),

  seven_microseconds_stolen: makeSet('cabin', 'bokeh', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <ClockVisual t={t} p={p} r={78} speed={0.55} accent={C.red} label="SPEED LOSS" countText="-7 us/DAY" cracked />
        <path d="M -145 -85 L 145 -85" stroke={C.cyan} strokeWidth={4} strokeDasharray="10 8" />
      </g>
    );
  }),

  forty_five_given_back: makeSet('rings', 'bokeh', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <circle r={138} fill="none" stroke={C.cyan} strokeWidth={3} strokeDasharray="12 10" opacity={0.45} />
        <ClockVisual t={t} p={p} r={78} speed={2.2} accent={C.cyan} label="GRAVITY GAIN" countText="+45 us/DAY" />
      </g>
    );
  }),

  thirty_eight_net_gain: makeSet('dawn', 'streaks', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <CounterCard t={t} p={p} x={0} y={-20} k={1} from={0} to={38} decimals={0} suffix=" us" label="NET GAIN / DAY" color={C.gold} />
        <BrandChip x={-72} y={84} t={t} text="+45" color={PALETTE.cyan} />
        <BrandChip x={72} y={84} t={t} text="-7" color={PALETTE.red} />
      </g>
    );
  }),

  engineers_correct_clocks: makeSet('navy', 'dust', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <Glow x={0} y={0} r={180} kind="cool" o={0.42} />
        <rect x={-140} y={-92} width={280} height={184} rx={16} fill="#141834" stroke={C.ink} strokeWidth={4.5} />
        <polygon points="0,-54 44,0 0,54 -44,0" fill={C.cyan} stroke={C.ink} strokeWidth={3.5} opacity={0.9} />
        <circle r={68} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="10 8" transform={`rotate(${t * 1.4})`} />
        <BrandChip x={0} y={115} t={t} text="PRE-TUNED" color={PALETTE.green} />
      </g>
    );
  }),

  maps_wandering_wrong: makeSet('earth', 'stars', ({ t, p, W, H, ground, id }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    const drift = easeOut(clamp(p * 1.4)) * 75;
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <rect x={-170} y={-120} width={340} height={240} rx={16} fill="#12162E" stroke={C.ink} strokeWidth={4.5} />
        <EarthVisual t={t} id={`${id}mp`} r={64} pin />
        <path d={`M -90 40 Q 0 10 ${20 + drift} ${-45 - drift * 0.3}`} fill="none" stroke={C.red} strokeWidth={5} strokeDasharray="8 6" />
        <BrandChip x={0} y={102} t={t} text="11 KM/DAY OFF" color={PALETTE.red} />
      </g>
    );
  }),

  astronaut_twin_test: makeSet('dusk', 'leaves', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <rect x={-165} y={-105} width={140} height={210} rx={14} fill="#141836" stroke={C.ink} strokeWidth={4} />
        <rect x={25} y={-105} width={140} height={210} rx={14} fill="#1E1834" stroke={C.ink} strokeWidth={4} />
        <ellipse cx={-95} cy={-25} rx={36} ry={16} fill={C.cyan} stroke={C.ink} strokeWidth={3} />
        <polygon points="95,-58 60,-20 130,-20" fill={C.amber} stroke={C.ink} strokeWidth={3} />
        <rect x={68} y={-20} width={54} height={44} fill="#2B2448" stroke={C.ink} strokeWidth={3} />
        <BrandLabel x={-95} y={66} t={t} text="ORBIT" size={20} color={PALETTE.cyan} />
        <BrandLabel x={95} y={66} t={t} text="GROUND" size={20} color={PALETTE.gold} />
      </g>
    );
  }),

  three_forty_days_orbit: makeSet('cabin', 'bokeh', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <OrbitRingSystem t={t} x={0} y={-40} k={0.85} count={1} />
        <CounterCard t={t} p={p} x={0} y={96} k={0.78} from={0} to={340} decimals={0} suffix=" DAYS" label="ISS ORBIT" color={PALETTE.cyan} />
      </g>
    );
  }),

  five_milliseconds_younger: makeSet('rings', 'bokeh', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return <CounterCard t={t} p={p} x={hx} y={hy} k={k * 1.05} from={0} to={5} decimals={0} suffix=" ms" label="AGE GAP" color={PALETTE.cyan} />;
  }),

  tiny_real_measured: makeSet('dawn', 'streaks', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    const colH = easeOut(clamp(p * 1.35)) * 210;
    return (
      <g transform={`translate(${hx} ${hy + 75}) scale(${k})`}>
        <circle cx={-95} cy={-12} r={10} fill={C.cyan} stroke={C.ink} strokeWidth={3} />
        <BrandLabel x={-95} y={24} t={t} text="5 ms" size={20} color={PALETTE.cyan} />
        <rect x={35} y={-colH} width={78} height={Math.max(20, colH)} rx={10} fill={C.gold} stroke={C.ink} strokeWidth={4} />
        <BrandLabel x={74} y={24} t={t} text="21 YRS" size={20} color={PALETTE.gold} />
      </g>
    );
  }),

  // ---------------------------------------------------------------- Ch 4: ABOARD (S49..S60)
  back_aboard_ship: makeSet('navy', 'dust', ({ t, p, W, H, ground, id }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <rect x={-180} y={-110} width={360} height={220} rx={18} fill="#121632" stroke={C.ink} strokeWidth={4.5} />
        <ShipVisual t={t} p={p} id={`${id}bk`} angle={-6} burn={0.9} />
        <BrandChip x={0} y={134} t={t} text="CABIN DECK" color={PALETTE.cyan} />
      </g>
    );
  }),

  coffee_cooling_normally: makeSet('earth', 'stars', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    const steam = Math.sin(t / 7) * 9;
    const temp = Math.round(lerp(85, 62, easeOut(p)));
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <Glow x={0} y={-20} r={160} kind="warm" o={0.38} />
        <rect x={-52} y={-20} width={104} height={96} rx={12} fill={C.cream} stroke={C.ink} strokeWidth={4} />
        <path d="M 52 -4 C 84 -4 84 48 52 48" fill="none" stroke={C.cream} strokeWidth={12} strokeLinecap="round" />
        <path d="M 52 -4 C 84 -4 84 48 52 48" fill="none" stroke={C.ink} strokeWidth={4} strokeLinecap="round" />
        <path d={`M -16 -32 Q ${steam - 22} -66 -8 -98 M 14 -32 Q ${-steam + 20} -68 10 -104`} fill="none" stroke={C.cream} strokeWidth={4} opacity={0.7} strokeLinecap="round" />
        <BrandChip x={0} y={114} t={t} text={`${temp} C NORMAL`} color={PALETTE.gold} />
      </g>
    );
  }),

  hair_growing_ship: makeSet('dusk', 'leaves', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    const mm = lerp(0, 12, easeOut(p)).toFixed(1);
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <rect x={-55} y={-135} width={110} height={270} rx={12} fill={C.gold} stroke={C.ink} strokeWidth={4.5} />
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={i} x1={-55} y1={-105 + i * 26} x2={i % 2 === 0 ? -15 : -30} y2={-105 + i * 26} stroke={C.ink} strokeWidth={3.5} />
        ))}
        <BrandChip x={0} y={162} t={t} text={`${mm} MM/MO`} color={PALETTE.cyan} />
      </g>
    );
  }),

  one_year_of_you: makeSet('cabin', 'bokeh', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    const prog = easeOut(clamp(p * 1.3));
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <Glow x={0} y={0} r={190} kind="cool" o={0.45} />
        <circle r={118} fill="#12142E" stroke={C.ink} strokeWidth={4.5} />
        <circle r={96} fill="none" stroke={C.cyan} strokeWidth={12} strokeDasharray={`${prog * 604} 620`} transform="rotate(-90)" />
        <text y={14} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={36} fill={PALETTE.cream}>
          1.00 YR
        </text>
      </g>
    );
  }),

  no_slow_motion: makeSet('rings', 'bokeh', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    const swing = Math.sin(t / 7) * 28;
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <polygon points="-58,95 58,95 28,-105 -28,-105" fill="#181534" stroke={C.ink} strokeWidth={4.5} strokeLinejoin="round" />
        <line x1={0} y1={72} x2={0} y2={-78} transform={`rotate(${swing} 0 72)`} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
        <circle cx={0} cy={-5} r={14} transform={`rotate(${swing} 0 72)`} fill={C.cyan} stroke={C.ink} strokeWidth={3} />
        <BrandChip x={0} y={135} t={t} text="1.0x TEMPO" color={PALETTE.cyan} />
      </g>
    );
  }),

  physics_sneakier_films: makeSet('dawn', 'streaks', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <circle cx={-60} cy={0} r={66} fill="#1E1A36" stroke={C.ink} strokeWidth={4} transform={`rotate(${t * 1.1} -60 0)`} />
        <line x1={-110} y1={-55} x2={-10} y2={55} stroke={C.red} strokeWidth={7} strokeLinecap="round" />
        <path d="M 30 -75 Q 115 0 30 75" fill="none" stroke={C.cyan} strokeWidth={6} strokeLinecap="round" />
        <path d="M 75 -75 Q 160 0 75 75" fill="none" stroke={C.gold} strokeWidth={5} strokeLinecap="round" />
        <BrandChip x={10} y={120} t={t} text="NOT A MOVIE" color={PALETTE.gold} />
      </g>
    );
  }),

  time_not_stretching_feel: makeSet('navy', 'dust', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <Glow x={0} y={0} r={195} kind="cool" o={0.4} />
        <circle r={126} fill="#111632" stroke={C.cyan} strokeWidth={4.5} />
        {[-60, 0, 60].map((v, i) => (
          <g key={i} stroke="#2E3C66" strokeWidth={2.5}>
            <line x1={v} y1={-95} x2={v} y2={95} />
            <line x1={-95} y1={v} x2={95} y2={v} />
          </g>
        ))}
        <circle r={148} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="12 10" transform={`rotate(${t * 0.5})`} />
        <BrandChip x={0} y={155} t={t} text="ZERO STRETCH" color={PALETTE.cyan} />
      </g>
    );
  }),

  locally_nothing_stretched: makeSet('earth', 'stars', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <rect x={-130} y={-130} width={260} height={260} rx={24} fill="#121530" stroke={C.cyan} strokeWidth={4} />
        <ClockVisual t={t} p={p} r={72} speed={1} accent={C.cyan} countText="LOCAL 1:1" />
      </g>
    );
  }),

  clocks_agree_aboard: makeSet('dusk', 'leaves', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        {[-120, 0, 120].map((dx, i) => (
          <g key={i} transform={`translate(${dx} 0) scale(0.62)`}>
            <ClockVisual t={t} p={p} r={74} speed={1} accent={C.cyan} />
          </g>
        ))}
        <BrandChip x={0} y={96} t={t} text="ALL SYNCED" color={PALETTE.cyan} />
      </g>
    );
  }),

  mirror_agrees_young: makeSet('cabin', 'bokeh', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    const sheen = ((t * 4) % 240) - 120;
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <Glow x={0} y={0} r={190} kind="cool" o={0.42} />
        <rect x={-105} y={-145} width={210} height={290} rx={96} fill="#1A2444" stroke={C.ink} strokeWidth={5} />
        <rect x={-90} y={-130} width={180} height={260} rx={82} fill="#121B36" stroke={C.cyan} strokeWidth={3} />
        <line x1={sheen - 45} y1={-110} x2={sheen + 45} y2={110} stroke={C.cream} strokeWidth={12} opacity={0.22} strokeLinecap="round" />
        <BrandChip x={0} y={108} t={t} text="AGE: +1.0 YR" color={PALETTE.cyan} />
      </g>
    );
  }),

  one_year_older_mirror: makeSet('rings', 'bokeh', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <circle cx={-85} cy={0} r={68} fill="#121632" stroke={C.cyan} strokeWidth={4.5} />
        <circle cx={85} cy={0} r={68} fill="#121632" stroke={C.gold} strokeWidth={4.5} />
        <BrandLabel x={-85} y={8} t={t} text="T+0" size={28} color={PALETTE.cyan} />
        <BrandLabel x={85} y={8} t={t} text="T+1" size={28} color={PALETTE.gold} />
      </g>
    );
  }),

  remember_that_face: makeSet('dawn', 'streaks', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <Glow x={0} y={0} r={200} kind="warm" o={0.5} />
        <circle r={128} fill="none" stroke={C.gold} strokeWidth={5} strokeDasharray="16 10" transform={`rotate(${t * 0.45})`} />
        <rect x={-95} y={-55} width={190} height={110} rx={16} fill="#181330" stroke={C.gold} strokeWidth={4} />
        <BrandLabel x={0} y={8} t={t} text="T + 1.0 YR" size={30} color={PALETTE.gold} />
      </g>
    );
  }),

  // ---------------------------------------------------------------- Ch 5: EARTH (S61..S72)
  look_at_earth_now: makeSet('navy', 'dust', ({ t, W, H, ground, id }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <EarthVisual t={t} id={`${id}now`} r={105} />
        <circle r={142} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="24 14" transform={`rotate(${-t * 0.3})`} />
      </g>
    );
  }),

  twin_living_normally: makeSet('earth', 'stars', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <DoorwayTwinVisual t={t} x={-72} ground={115} k={0.76} />
        <g transform="translate(88 -10) scale(0.86)">
          <ClockVisual t={t} p={p} r={70} speed={1} accent={C.gold} countText="1.0x HOME" />
        </g>
      </g>
    );
  }),

  jobs_houses_people_changed: makeSet('dusk', 'leaves', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <rect x={-165} y={-85} width={88} height={175} rx={8} fill="#1E2448" stroke={C.ink} strokeWidth={4} />
        <polygon points="-25,90 -25,-18 22,-58 68,-18 68,90" fill="#2A2044" stroke={C.ink} strokeWidth={4} />
        <g transform="translate(120 -5) scale(0.66)">
          <CalendarVisual t={t} p={p} yearLabel="CHANGES" pages={5} />
        </g>
      </g>
    );
  }),

  dog_grey_muzzle: makeSet('cabin', 'bokeh', ({ t, W, H, ground }) => {
    const { vert, k } = layoutFor(W, H, ground, 'right');
    const dx = vert ? W * 0.5 : W * 0.78;
    const dy = vert ? H * 0.48 : ground - 45;
    return (
      <g transform={`translate(${dx} ${dy}) scale(${k * 1.25})`}>
        <Glow x={0} y={-20} r={190} kind="warm" o={0.45} />
        <Cone d="M -90 -220 L 90 -220 L 145 45 L -145 45 Z" o={0.22} />
        <DogVisual t={t} grey facing={-1} />
        <BrandChip x={0} y={76} t={t} text="GREY MUZZLE" color={PALETTE.gold} />
      </g>
    );
  }),

  messages_chasing_ship: makeSet('rings', 'bokeh', ({ t, p, W, H, ground, id }) => {
    const { vert, k } = layoutFor(W, H, ground, 'right');
    const cx = vert ? W * 0.5 : W * 0.73;
    const cy = vert ? H * 0.44 : H * 0.48;
    const msgX = lerp(-135, 70, (p * 2.2) % 1);
    return (
      <g transform={`translate(${cx} ${cy}) scale(${k * 0.96})`}>
        <g transform="translate(-145 0) scale(0.5)">
          <EarthVisual t={t} id={`${id}msg`} r={82} />
        </g>
        <g transform={`translate(${msgX} ${Math.sin(t / 5) * 14})`}>
          <rect x={-22} y={-14} width={44} height={28} rx={5} fill={C.cyan} stroke={C.ink} strokeWidth={3} />
          <path d="M -22 -14 L 0 4 L 22 -14" fill="none" stroke={C.ink} strokeWidth={3} />
        </g>
        <g transform="translate(135 0) scale(0.7)">
          <ShipVisual t={t} p={p} id={`${id}flee`} angle={0} burn={1.2} />
        </g>
      </g>
    );
  }),

  light_barely_catching: makeSet('dawn', 'streaks', ({ t, p, W, H, ground, id }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        {[-120, -70, -20].map((rx, i) => (
          <path key={i} d={`M ${rx} -75 Q ${rx + 45} 0 ${rx} 75`} fill="none" stroke={C.gold} strokeWidth={5} opacity={0.4 + 0.3 * Math.sin(t / 4 - i)} />
        ))}
        <g transform="translate(88 0) scale(0.8)">
          <ShipVisual t={t} p={p} id={`${id}lc`} angle={0} burn={1.3} />
        </g>
      </g>
    );
  }),

  news_old_out_of_order: makeSet('navy', 'dust', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    const yrs = ['2034', '2027', '2031'];
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        {yrs.map((yr, i) => (
          <g key={yr} transform={`translate(${(i - 1) * 95} ${Math.sin(t / 9 + i) * 14}) rotate(${(i - 1) * 8})`}>
            <rect x={-52} y={-44} width={104} height={88} rx={10} fill="#181534" stroke={C.cyan} strokeWidth={3.5} />
            <BrandLabel x={0} y={8} t={t} text={yr} size={26} color={i === 1 ? PALETTE.red : PALETTE.gold} />
          </g>
        ))}
      </g>
    );
  }),

  weddings_funerals_missed: makeSet('earth', 'stars', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <rect x={-160} y={-105} width={136} height={210} rx={14} fill="#1B1634" stroke={C.gold} strokeWidth={3.5} />
        <path d="M -126 55 L -126 -25 A 34 34 0 0 1 -58 -25 L -58 55" fill="none" stroke={C.gold} strokeWidth={6} />
        <rect x={24} y={-105} width={136} height={210} rx={14} fill="#121428" stroke="#6E7EA8" strokeWidth={3.5} />
        <polygon points="92,-48 64,-22 120,-22" fill="#3B4568" stroke={C.ink} strokeWidth={3} />
        <rect x={76} y={-22} width={32} height={46} fill="#FFB15A" stroke={C.ink} strokeWidth={3} opacity={0.85} />
        <BrandChip x={0} y={136} t={t} text="MISSED" color={PALETTE.red} />
      </g>
    );
  }),

  life_never_paused: makeSet('dusk', 'leaves', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <WaveMonitor t={t} x={0} y={0} k={0.95} label="PLAYING LIVE" color={C.cyan} bpm={false} />
        <polygon points="-14,-24 22,0 -14,24" fill={C.gold} stroke={C.ink} strokeWidth={3.5} transform="translate(0 -125)" />
      </g>
    );
  }),

  why_would_they: makeSet('cabin', 'bokeh', ({ t, W, H, ground, id }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <circle r={115} fill="#080B1C" stroke="#2F3B63" strokeWidth={10} />
        <EarthVisual t={t} id={`${id}dot`} r={26} />
        <BrandChip x={0} y={145} t={t} text="YOU LEFT" color={PALETTE.sky} />
      </g>
    );
  }),

  earth_clock_never_slowed: makeSet('rings', 'bokeh', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k * 1.1})`}>
        <ClockVisual t={t} p={p} r={90} speed={3.4} accent={C.gold} countText="UNSTOPPABLE" />
      </g>
    );
  }),

  counting_without_you: makeSet('dawn', 'streaks', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <CounterCard t={t} p={p} x={0} y={-20} k={1} from={1} to={9.9} suffix="+ YRS" label="EARTH COUNT" color={C.gold} />
        {/* Empty porch chair silhouette */}
        <path d="M -38 115 L -38 72 L 32 72 L 32 115 M -38 72 L -44 35" stroke="#292446" strokeWidth={9} strokeLinecap="round" fill="none" />
      </g>
    );
  }),
};
