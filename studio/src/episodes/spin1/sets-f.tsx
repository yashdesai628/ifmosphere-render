import React from 'react';
import { Registry } from './render';
import { clamp, easeOut, lerp } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { BrandChip, PALETTE, FONTS } from '../../brand';
import { SpeedometerProp, PinProp } from './props';
import {
  INK, makeSet, pop0, countUp, FarSpaceLimb, FarAlarmDusk, FarNightCity, FarOceanMoon, FarStageRings, FarPolarAurora,
  NearDebrisStreaks, NearEdgeSilhouettes, NearDustMotes, NearSpray, NearBokehSparks, NearSnowStreaks,
  MidGround, VeilDust, SpeedArrow, EarthGlobe, DataCard, BarMeter, JetSilhouette, SonicCone,
} from './sets-common';

// ===================================================================== CHAPTER 10: VERDICT (S121..S132)

const who_survives_second = makeSet(
  (m, { t, id }) => <FarSpaceLimb t={t} W={m.W} H={m.H} ground={m.ground} id={id} tilt={-8} />,
  (m, { t, id }) => {
    const tiers = [
      { name: 'POLES', val: 'SAFE', col: PALETTE.green },
      { name: 'TUNNEL', val: 'MAYBE', col: PALETTE.gold },
      { name: 'PLANE', val: 'POSSIBLY', col: PALETTE.cyan },
      { name: 'EQUATOR', val: '0%', col: PALETTE.red },
    ];
    return (
      <g>
        <MidGround W={m.W} H={m.H} ground={m.ground} fill="#151833" rim={PALETTE.gold} />
        {tiers.map((it, i) => {
          const cx = m.vert ? (i % 2 === 0 ? m.W * 0.27 : m.W * 0.67) : m.W * (0.18 + i * 0.21);
          const cy = m.vert ? m.hy - 75 + Math.floor(i / 2) * 145 : m.hy - 15;
          return <DataCard key={i} x={cx} y={cy} w={m.vert ? 280 : 240} h={116} t={t} delay={i * 4} title={it.name} value={it.val} color={it.col} />;
        })}
        <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={171} />
      </g>
    );
  },
  (m, { t }) => <NearDebrisStreaks t={t} W={m.W} H={m.H} />,
);

const poles_survive_easy = makeSet(
  (m, { t, id }) => <FarAlarmDusk t={t} W={m.W} H={m.H} ground={m.ground} id={id} alarm={0.15} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#17304B" rim={PALETTE.green} horizon="ice" />
      <g transform={`translate(${m.lx + 50} ${m.ground})`}>
        <rect x={-10} y={-200} width={20} height={200} fill={PALETTE.cream} stroke={INK} strokeWidth={4} />
        <circle cx={0} cy={-215} r={18} fill={PALETTE.green} stroke={INK} strokeWidth={4} />
        <Glow x={0} y={-215} r={100} kind="cool" o={0.6} />
      </g>
      <DataCard x={m.rx - 55} y={m.hy} w={320} h={132} t={t} title="THE POLES" value="SAFE & EASY" color={PALETTE.green} sub="0 KM/H SURFACE SPEED" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.28} seed={172} />
    </g>
  ),
  (m, { t }) => <NearEdgeSilhouettes t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const underground_maybe = makeSet(
  (m, { t, id }) => <FarNightCity t={t} W={m.W} H={m.H} ground={m.ground} id={id} seed={173} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#1B213A" rim={PALETTE.gold} horizon="city" />
      <g transform={`translate(${m.hx} ${m.ground + 95})`}>
        <path d="M -170 90 L -170 -20 A 170 90 0 0 1 170 -20 L 170 90 Z" fill="#121426" stroke={PALETTE.gold} strokeWidth={5} />
      </g>
      <DataCard x={m.hx} y={m.hy} w={350} h={132} t={t} title="DEEP ROCK SHELTER" value="MAYBE" color={PALETTE.gold} sub="IF THE TUNNEL HOLDS" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={174} />
    </g>
  ),
  (m, { t }) => <NearDustMotes t={t} W={m.W} H={m.H} seed={175} />,
);

const plane_possibly = makeSet(
  (m, { t, id }) => <FarOceanMoon t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#183850" rim={PALETTE.cyan} />
      <JetSilhouette x={m.hx} y={m.hy - 30} s={1.35} t={t} />
      <BrandChip x={m.hx} y={m.hy + 55} t={t} text="HIGH UP: POSSIBLY" color={PALETTE.cyan} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={176} />
    </g>
  ),
  (m, { t }) => <NearSpray t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const equator_nobody = makeSet(
  (m, { t, id }) => <FarStageRings t={t} W={m.W} H={m.H} ground={m.ground} id={id} color={PALETTE.red} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#25142B" rim={PALETTE.red} />
      <DataCard x={m.hx} y={m.hy} w={370} h={138} t={t} title="EQUATOR OUTDOORS" value="NOBODY" color={PALETTE.red} sub="1,674 KM/H + SUPERSONIC WIND" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.34} seed={177} />
    </g>
  ),
  (m, { t }) => <NearBokehSparks t={t} W={m.W} H={m.H} />,
);

const london_number_final = makeSet(
  (m, { t, id }) => <FarPolarAurora t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, len, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#162F4A" rim={PALETTE.gold} />
      <g transform={`translate(${m.lx + 50} ${m.hy}) scale(0.95)`}>
        <PinProp t={t} len={len} p={p} pp={{ label: 'LONDON' }} id={`${id}lnf`} />
      </g>
      <g transform={`translate(${m.rx - 50} ${m.hy}) scale(1.2)`}>
        <SpeedometerProp t={t} len={len} p={p} pp={{ n: 1044, max: 2000, unit: 'KM/H' }} id={`${id}lnfs`} />
      </g>
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={178} />
    </g>
  ),
  (m, { t }) => <NearSnowStreaks t={t} W={m.W} H={m.H} />,
);

const speed_of_throw = makeSet(
  (m, { t, id }) => <FarSpaceLimb t={t} W={m.W} H={m.H} ground={m.ground} id={id} alarm tilt={-8} />,
  (m, { t, p, id }) => {
    const px = lerp(m.W * 0.16, m.W * 0.84, easeOut(p));
    return (
      <g>
        <MidGround W={m.W} H={m.H} ground={m.ground} fill="#171730" rim={PALETTE.gold} />
        <path d={`M ${m.W * 0.16} ${m.hy + 65} Q ${m.hx} ${m.hy - 135} ${m.W * 0.84} ${m.hy + 35}`} fill="none" stroke={PALETTE.gold} strokeWidth={6} strokeDasharray="14 10" />
        <circle cx={px} cy={m.hy - 20} r={14} fill={PALETTE.gold} stroke={INK} strokeWidth={4} />
        <BrandChip x={m.hx} y={m.hy + 90} t={t} text="SPEED OF YOUR THROW" color={PALETTE.gold} />
        <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={179} />
      </g>
    );
  },
  (m, { t }) => <NearDebrisStreaks t={t} W={m.W} H={m.H} />,
);

const nearly_sound_london = makeSet(
  (m, { t, id }) => <FarAlarmDusk t={t} W={m.W} H={m.H} ground={m.ground} id={id} alarm={0.5} />,
  (m, { t, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#1D1934" rim={PALETTE.gold} />
      <BarMeter x={m.hx} y={m.hy - 60} w={m.vert ? 380 : 500} label="LONDON THROW" valueText="1,044 KM/H" frac={0.85} t={t} p={p} color={PALETTE.gold} />
      <BarMeter x={m.hx} y={m.hy + 45} w={m.vert ? 380 : 500} label="SPEED OF SOUND" valueText="1,225 KM/H" frac={1} t={t} p={p} color={PALETTE.cyan} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={180} />
    </g>
  ),
  (m, { t }) => <NearEdgeSilhouettes t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const equator_sound_true = makeSet(
  (m, { t, id }) => <FarNightCity t={t} W={m.W} H={m.H} ground={m.ground} id={id} seed={181} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#191934" rim={PALETTE.red} />
      <SonicCone x={m.hx} y={m.hy - 15} w={m.vert ? 320 : 420} h={210} t={t} mach="EQUATOR: FASTER THAN SOUND" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={182} />
    </g>
  ),
  (m, { t }) => <NearDustMotes t={t} W={m.W} H={m.H} seed={183} />,
);

const one_second_latitude = makeSet(
  (m, { t, id }) => <FarOceanMoon t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#163950" rim={PALETTE.cyan} />
      <DataCard x={m.hx} y={m.hy} w={370} h={134} t={t} title="THE EQUATION" value="1 SEC × LATITUDE" color={PALETTE.gold} sub="DETERMINES YOUR FATE" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={184} />
    </g>
  ),
  (m, { t }) => <NearSpray t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const ground_vehicle_cargo = makeSet(
  (m, { t, id }) => <FarStageRings t={t} W={m.W} H={m.H} ground={m.ground} id={id} color={PALETTE.gold} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#15162E" rim={PALETTE.gold} />
      <DataCard x={m.lx + 50} y={m.hy} w={260} h={124} t={t} title="THE GROUND" value="VEHICLE" color={PALETTE.cyan} />
      <DataCard x={m.rx - 50} y={m.hy} w={260} h={124} t={t} delay={5} title="EVERYONE ON IT" value="CARGO" color={PALETTE.gold} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.28} seed={185} />
    </g>
  ),
  (m, { t }) => <NearBokehSparks t={t} W={m.W} H={m.H} />,
);

const cargo_no_choice = makeSet(
  (m, { t, id }) => <FarPolarAurora t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#16304B" rim={PALETTE.cyan} />
      <DataCard x={m.hx} y={m.hy} w={370} h={132} t={t} title="SPEED DIAL" value="LOCKED BY EARTH" color={PALETTE.cyan} sub="CARGO NEVER CHOOSES" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={186} />
    </g>
  ),
  (m, { t }) => <NearSnowStreaks t={t} W={m.W} H={m.H} />,
);

// ===================================================================== CHAPTER 11: ENDING (S133..S144)

const tomorrow_animal_build = makeSet(
  (m, { t, id }) => <FarSpaceLimb t={t} W={m.W} H={m.H} ground={m.ground} id={id} tilt={-8} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#141833" rim={PALETTE.cyan} />
      {/* Next episode bio-lab wireframe blueprint */}
      <g transform={`translate(${m.hx} ${m.hy}) scale(${pop0(t)})`}>
        <rect x={-210} y={-95} width={420} height={190} rx={18} fill="#0F1B36" stroke={PALETTE.cyan} strokeWidth={4} />
        <Glow x={0} y={0} r={180} kind="cool" o={0.4} />
        {/* DNA helix wave */}
        <path d="M -150 -20 Q -75 -75 0 -20 T 150 -20" fill="none" stroke={PALETTE.gold} strokeWidth={5} />
        <path d="M -150 20 Q -75 75 0 20 T 150 20" fill="none" stroke={PALETTE.cyan} strokeWidth={5} />
        <text y={-56} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.gold} letterSpacing={2.5}>
          TOMORROW: BIO DESIGN LAB
        </text>
      </g>
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={187} />
    </g>
  ),
  (m, { t }) => <NearDebrisStreaks t={t} W={m.W} H={m.H} />,
);

const animal_hunts_humans = makeSet(
  (m, { t, id }) => <FarAlarmDusk t={t} W={m.W} H={m.H} ground={m.ground} id={id} alarm={0.75} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#231630" rim={PALETTE.red} />
      {/* Tactical radar target + claw emblem (zero hand-drawn eyes/faces) */}
      <g transform={`translate(${m.hx} ${m.hy}) scale(${pop0(t)})`}>
        <Glow x={0} y={0} r={180} kind="red" o={0.5} />
        <circle cx={0} cy={0} r={96} fill="#141126" stroke={PALETTE.red} strokeWidth={4} />
        <circle cx={0} cy={0} r={62} fill="none" stroke={PALETTE.gold} strokeWidth={3} strokeDasharray="10 8" />
        {[-24, 0, 24].map((cx, i) => (
          <path key={i} d={`M ${cx - 10} -46 Q ${cx + 12} 0 ${cx - 6} 46`} fill="none" stroke={PALETTE.red} strokeWidth={9} strokeLinecap="round" />
        ))}
        <BrandChip x={0} y={125} t={t} text="APEX PREDATOR SPEC" color={PALETTE.red} />
      </g>
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.34} seed={188} />
    </g>
  ),
  (m, { t }) => <NearEdgeSilhouettes t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const maxed_predator_traits = makeSet(
  (m, { t, id }) => <FarNightCity t={t} W={m.W} H={m.H} ground={m.ground} id={id} seed={189} />,
  (m, { t, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#1A1732" rim={PALETTE.red} />
      <BarMeter x={m.hx} y={m.hy - 100} w={m.vert ? 380 : 500} label="TEETH" valueText="MAXED" frac={1} t={t} p={p} color={PALETTE.red} />
      <BarMeter x={m.hx} y={m.hy - 10} w={m.vert ? 380 : 500} label="SPEED" valueText="MAXED" frac={1} t={t} p={p} color={PALETTE.orange} />
      <BarMeter x={m.hx} y={m.hy + 80} w={m.vert ? 380 : 500} label="SENSES" valueText="MAXED" frac={1} t={t} p={p} color={PALETTE.gold} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={190} />
    </g>
  ),
  (m, { t }) => <NearDustMotes t={t} W={m.W} H={m.H} seed={191} />,
);

const enjoy_free_ride = makeSet(
  (m, { t, id }) => <FarOceanMoon t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#183A52" rim={PALETTE.gold} />
      <SpeedArrow x={m.hx} y={m.hy - 10} w={340} t={t} color={PALETTE.gold} label="ENJOY THE FREE RIDE" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.28} seed={192} />
    </g>
  ),
  (m, { t }) => <NearSpray t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const faster_than_jet_final = makeSet(
  (m, { t, id }) => <FarStageRings t={t} W={m.W} H={m.H} ground={m.ground} id={id} color={PALETTE.gold} />,
  (m, { t, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#14142C" rim={PALETTE.gold} />
      <JetSilhouette x={m.lx + 110} y={m.hy - 55} s={1.1} t={t} />
      <BarMeter x={m.hx} y={m.hy + 35} w={m.vert ? 380 : 520} label="YOU ON THE GROUND" valueText="1,044 - 1,674 KM/H" frac={0.92} t={t} p={p} color={PALETTE.gold} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.28} seed={193} />
    </g>
  ),
  (m, { t }) => <NearBokehSparks t={t} W={m.W} H={m.H} />,
);

const feeling_nothing = makeSet(
  (m, { t, id }) => <FarPolarAurora t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#16324E" rim={PALETTE.green} />
      <DataCard x={m.hx} y={m.hy} w={360} h={132} t={t} title="MOTION FELT" value="ABSOLUTELY NONE" color={PALETTE.green} sub="STEADY SPIN = ZERO JOLT" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.28} seed={194} />
    </g>
  ),
  (m, { t }) => <NearSnowStreaks t={t} W={m.W} H={m.H} />,
);

const calm_is_miracle = makeSet(
  (m, { t, id }) => <FarSpaceLimb t={t} W={m.W} H={m.H} ground={m.ground} id={id} tilt={-6} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#141C36" rim={PALETTE.cyan} />
      <EarthGlobe x={m.hx} y={m.hy} r={135} t={t} tilt={23.4} id={id} />
      <circle cx={m.hx} cy={m.hy} r={170 + Math.sin(t * 0.08) * 6} fill="none" stroke={PALETTE.gold} strokeWidth={3} opacity={0.65} />
      <BrandChip x={m.hx} y={m.hy + 175} t={t} text="CALM IS THE MIRACLE" color={PALETTE.cyan} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={195} />
    </g>
  ),
  (m, { t }) => <NearDebrisStreaks t={t} W={m.W} H={m.H} />,
);

const remember_city_number = makeSet(
  (m, { t, id }) => <FarAlarmDusk t={t} W={m.W} H={m.H} ground={m.ground} id={id} alarm={0.2} />,
  (m, { t, len, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#181B34" rim={PALETTE.gold} />
      <g transform={`translate(${m.lx + 60} ${m.hy}) scale(0.75)`}>
        <PinProp t={t} len={len} p={p} pp={{ label: 'NYC 1270' }} id={`${id}rc1`} />
      </g>
      <g transform={`translate(${m.hx} ${m.hy - 20}) scale(0.85)`}>
        <PinProp t={t} len={len} p={p} pp={{ label: 'YOUR CITY' }} id={`${id}rc2`} />
      </g>
      <g transform={`translate(${m.rx - 60} ${m.hy}) scale(0.75)`}>
        <PinProp t={t} len={len} p={p} pp={{ label: 'LDN 1044' }} id={`${id}rc3`} />
      </g>
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={196} />
    </g>
  ),
  (m, { t }) => <NearEdgeSilhouettes t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const london_final_number = makeSet(
  (m, { t, id }) => <FarNightCity t={t} W={m.W} H={m.H} ground={m.ground} id={id} seed={197} london />,
  (m, { t, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#181934" rim={PALETTE.gold} horizon="city" />
      <g transform={`translate(${m.lx + 50} ${m.ground})`}>
        <rect x={-32} y={-230} width={64} height={230} fill="#252142" stroke={INK} strokeWidth={4} />
        <polygon points="-38,-230 0,-305 38,-230" fill="#2F2952" stroke={INK} strokeWidth={4} />
        <circle cx={0} cy={-188} r={18} fill={PALETTE.gold} stroke={INK} strokeWidth={3.5} />
      </g>
      <DataCard x={m.rx - 55} y={m.hy} w={320} h={134} t={t} title="LONDON (51.5° N)" value={`${countUp(p, 1044).toLocaleString()} KM/H`} color={PALETTE.gold} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={198} />
    </g>
  ),
  (m, { t }) => <NearDustMotes t={t} W={m.W} H={m.H} seed={199} />,
);

const equator_final_number = makeSet(
  (m, { t, id }) => <FarOceanMoon t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#173850" rim={PALETTE.red} horizon="coast" />
      <SpeedArrow x={m.lx + 90} y={m.hy} w={250} t={t} color={PALETTE.red} />
      <DataCard x={m.rx - 55} y={m.hy} w={320} h={134} t={t} title="EQUATOR (0°)" value={`${countUp(p, 1674).toLocaleString()} KM/H`} color={PALETTE.red} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={200} />
    </g>
  ),
  (m, { t }) => <NearSpray t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const poles_final_zero = makeSet(
  (m, { t, id }) => <FarStageRings t={t} W={m.W} H={m.H} ground={m.ground} id={id} color={PALETTE.green} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#141830" rim={PALETTE.green} horizon="ice" />
      <EarthGlobe x={m.lx + 65} y={m.hy} r={98} t={t} tilt={12} polesGlow id={id} />
      <DataCard x={m.rx - 55} y={m.hy} w={310} h={134} t={t} title="POLES (90°)" value="0 KM/H" color={PALETTE.green} sub="PERFECT ZERO" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.28} seed={201} />
    </g>
  ),
  (m, { t }) => <NearBokehSparks t={t} W={m.W} H={m.H} />,
);

const mind_the_ground = makeSet(
  (m, { t, id }) => <FarPolarAurora t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#16304B" rim={PALETTE.gold} />
      <SpeedArrow x={m.hx} y={m.hy} w={340} t={t} color={PALETTE.gold} label="IT IS CARRYING YOU" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.28} seed={202} />
    </g>
  ),
  (m, { t }) => <NearSnowStreaks t={t} W={m.W} H={m.H} />,
);

export const SETS_F: Registry['sets'] = {
  who_survives_second,
  poles_survive_easy,
  underground_maybe,
  plane_possibly,
  equator_nobody,
  london_number_final,
  speed_of_throw,
  nearly_sound_london,
  equator_sound_true,
  one_second_latitude,
  ground_vehicle_cargo,
  cargo_no_choice,
  tomorrow_animal_build,
  animal_hunts_humans,
  maxed_predator_traits,
  enjoy_free_ride,
  faster_than_jet_final,
  feeling_nothing,
  calm_is_miracle,
  remember_city_number,
  london_final_number,
  equator_final_number,
  poles_final_zero,
  mind_the_ground,
};
