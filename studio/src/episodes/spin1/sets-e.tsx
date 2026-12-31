import React from 'react';
import { Registry } from './render';
import { settle } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { BrandChip, PALETTE } from '../../brand';
import { ClockProp, SpeedometerProp, WindProp } from './props';
import {
  INK, makeSet, pop0, countUp, FarSpaceLimb, FarAlarmDusk, FarNightCity, FarOceanMoon, FarStageRings, FarPolarAurora,
  NearDebrisStreaks, NearEdgeSilhouettes, NearDustMotes, NearSpray, NearBokehSparks, NearSnowStreaks,
  MidGround, VeilDust, SpeedArrow, EarthGlobe, DataCard, BarMeter, WallWave,
} from './sets-common';

// ===================================================================== CHAPTER 8: RESTART (S97..S108)

const only_one_second = makeSet(
  (m, { t, id }) => <FarSpaceLimb t={t} W={m.W} H={m.H} ground={m.ground} id={id} alarm tilt={-8} />,
  (m, { t, len, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#181730" rim={PALETTE.gold} />
      <g transform={`translate(${m.hx} ${m.hy}) scale(${m.vert ? 1.45 : 1.65})`}>
        <ClockProp t={t} len={len} p={p} pp={{ n: 1, alarm: true }} id={`${id}oos`} />
      </g>
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={139} />
    </g>
  ),
  (m, { t }) => <NearDebrisStreaks t={t} W={m.W} H={m.H} />,
);

const earth_restarts = makeSet(
  (m, { t, id }) => <FarAlarmDusk t={t} W={m.W} H={m.H} ground={m.ground} id={id} alarm={0.9} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#231631" rim={PALETTE.gold} />
      <EarthGlobe x={m.hx} y={m.hy} r={140} t={t} tilt={23.4} id={id} />
      <g transform={`translate(${m.hx} ${m.hy}) rotate(${t * 3})`}>
        <path d="M -185 0 A 185 185 0 0 1 185 0" fill="none" stroke={PALETTE.gold} strokeWidth={7} strokeLinecap="round" />
        <polygon points="185,0 165,-22 205,-14" fill={PALETTE.gold} stroke={INK} strokeWidth={3.5} />
      </g>
      <BrandChip x={m.hx} y={m.hy + 175} t={t} text="SPIN RESUMES!" color={PALETTE.gold} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.34} seed={140} />
    </g>
  ),
  (m, { t }) => <NearEdgeSilhouettes t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const restart_second_disaster = makeSet(
  (m, { t, id }) => <FarNightCity t={t} W={m.W} H={m.H} ground={m.ground} id={id} seed={141} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#23162D" rim={PALETTE.red} cracks />
      <DataCard x={m.lx + 50} y={m.hy} w={250} h={124} t={t} title="HIT #1" value="THE STOP" color={PALETTE.orange} />
      <DataCard x={m.rx - 50} y={m.hy} w={270} h={124} t={t} delay={6} title="HIT #2" value="THE RESTART" color={PALETTE.red} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.34} seed={142} />
    </g>
  ),
  (m, { t }) => <NearDustMotes t={t} W={m.W} H={m.H} seed={143} />,
);

const slowed_to_ground = makeSet(
  (m, { t, id }) => <FarOceanMoon t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#1A354C" rim={PALETTE.cyan} />
      <DataCard x={m.hx} y={m.hy} w={340} h={128} t={t} title="MATCHING THE GROUND" value="0 KM/H" color={PALETTE.cyan} sub="BEFORE THE RESTART" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={144} />
    </g>
  ),
  (m, { t }) => <NearSpray t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const yanked_east_again = makeSet(
  (m, { t, id }) => <FarStageRings t={t} W={m.W} H={m.H} ground={m.ground} id={id} color={PALETTE.red} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#19142E" rim={PALETTE.red} />
      <SpeedArrow x={m.hx} y={m.hy - 55} w={320} t={t} color={PALETTE.gold} label="GROUND SNAPS EAST" />
      <SpeedArrow x={m.hx} y={m.hy + 75} w={280} t={t} reverse color={PALETTE.red} label="BODY THROWN WEST" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={145} />
    </g>
  ),
  (m, { t }) => <NearBokehSparks t={t} W={m.W} H={m.H} />,
);

const restart_speed_yank = makeSet(
  (m, { t, id }) => <FarPolarAurora t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, len, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#16304B" rim={PALETTE.red} />
      <g transform={`translate(${m.hx} ${m.hy}) scale(${m.vert ? 1.5 : 1.7})`}>
        <SpeedometerProp t={t} len={len} p={p} pp={{ n: 1044, max: 2000, unit: '0 -> 1,044+' }} id={`${id}rsy`} />
      </g>
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={146} />
    </g>
  ),
  (m, { t }) => <NearSnowStreaks t={t} W={m.W} H={m.H} />,
);

const instant_speed_jump = makeSet(
  (m, { t, id }) => <FarSpaceLimb t={t} W={m.W} H={m.H} ground={m.ground} id={id} alarm tilt={-8} />,
  (m, { t, id }) => {
    const shk = settle(t, 12, 2.6, 10);
    return (
      <g>
        <MidGround W={m.W} H={m.H} ground={m.ground} fill="#19152E" rim={PALETTE.gold} />
        <g transform={`translate(${m.hx + shk} ${m.hy}) scale(${pop0(t)})`}>
          <rect x={-210} y={-95} width={420} height={190} rx={18} fill={PALETTE.pill} opacity={0.94} stroke={PALETTE.gold} strokeWidth={4} />
          <polyline points="-170,55 -20,55 -20,-45 170,-45" fill="none" stroke={PALETTE.red} strokeWidth={7} />
          <BrandChip x={0} y={115} t={t} text="INSTANT STEP JUMP" color={PALETTE.gold} />
        </g>
        <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={147} />
      </g>
    );
  },
  (m, { t }) => <NearDebrisStreaks t={t} W={m.W} H={m.H} />,
);

const survivors_get_start = makeSet(
  (m, { t, id }) => <FarAlarmDusk t={t} W={m.W} H={m.H} ground={m.ground} id={id} alarm={0.85} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#231630" rim={PALETTE.red} />
      <DataCard x={m.hx} y={m.hy} w={360} h={134} t={t} title="ROUND 2" value="THE START" color={PALETTE.red} sub="SURVIVORS FACE THE JOLT" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.34} seed={148} />
    </g>
  ),
  (m, { t }) => <NearEdgeSilhouettes t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const debris_thrown_back = makeSet(
  (m, { t, id }) => <FarNightCity t={t} W={m.W} H={m.H} ground={m.ground} id={id} seed={149} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#181934" rim={PALETTE.orange} />
      {[0, 1, 2, 3].map((i) => {
        const dx = m.W - (((i * 280 + t * 13) % (m.W + 240)) - 120);
        const dy = m.hy - 50 + (i % 2) * 85;
        return (
          <g key={i} transform={`translate(${dx} ${dy}) rotate(${-t * 4 + i * 25})`}>
            <polygon points="-24,14 0,-22 28,12" fill="#8D4949" stroke={INK} strokeWidth={3.5} />
          </g>
        );
      })}
      <SpeedArrow x={m.hx} y={m.hy - 20} w={280} t={t} reverse color={PALETTE.red} label="THROWN BACK WEST" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={150} />
    </g>
  ),
  (m, { t }) => <NearDustMotes t={t} W={m.W} H={m.H} seed={151} />,
);

const everything_reverses = makeSet(
  (m, { t, id }) => <FarOceanMoon t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, len, p, id }) => (
    <g>
      <WallWave x={m.hx - 80} ground={m.ground} h={235} t={t} reverse />
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#173C52" rim={PALETTE.red} />
      <g transform={`translate(${m.rx - 70} ${m.hy - 55}) scale(1.15)`}>
        <WindProp t={t} len={len} p={p} pp={{ reverse: true, label: 'REVERSE!' }} id={`${id}er`} />
      </g>
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={152} />
    </g>
  ),
  (m, { t }) => <NearSpray t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const two_planet_jolts = makeSet(
  (m, { t, id }) => <FarStageRings t={t} W={m.W} H={m.H} ground={m.ground} id={id} color={PALETTE.gold} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#14142C" rim={PALETTE.gold} />
      {/* Seismic twin-jolt waveform */}
      <g transform={`translate(${m.hx} ${m.hy}) scale(${pop0(t)})`}>
        <rect x={-230} y={-95} width={460} height={190} rx={18} fill={PALETTE.pill} opacity={0.94} stroke={PALETTE.gold} strokeWidth={4} />
        <polyline points="-190,0 -110,0 -85,-65 -60,55 -35,0 35,0 60,-65 85,55 110,0 190,0" fill="none" stroke={PALETTE.red} strokeWidth={6} strokeLinejoin="round" />
        <BrandChip x={0} y={115} t={t} text="1 SECOND -> 2 PLANET JOLTS" color={PALETTE.gold} />
      </g>
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.28} seed={153} />
    </g>
  ),
  (m, { t }) => <NearBokehSparks t={t} W={m.W} H={m.H} />,
);

const pause_button_twice = makeSet(
  (m, { t, id }) => <FarPolarAurora t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#16304B" rim={PALETTE.gold} />
      <g transform={`translate(${m.hx} ${m.hy - 15}) scale(${pop0(t)})`}>
        <Glow x={0} y={0} r={200} kind="warm" o={0.5} />
        <circle cx={0} cy={0} r={96} fill="#1A1B36" stroke={PALETTE.gold} strokeWidth={6} />
        <rect x={-32} y={-36} width={22} height={72} rx={6} fill={PALETTE.gold} stroke={INK} strokeWidth={3.5} />
        <rect x={10} y={-36} width={22} height={72} rx={6} fill={PALETTE.gold} stroke={INK} strokeWidth={3.5} />
        <BrandChip x={0} y={128} t={t} text="PAUSE + PLAY = 2 HITS" color={PALETTE.red} />
      </g>
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={154} />
    </g>
  ),
  (m, { t }) => <NearSnowStreaks t={t} W={m.W} H={m.H} />,
);

// ===================================================================== CHAPTER 9: COULD IT HAPPEN (S109..S120)

const could_it_happen = makeSet(
  (m, { t, id }) => <FarSpaceLimb t={t} W={m.W} H={m.H} ground={m.ground} id={id} tilt={-8} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#141C36" rim={PALETTE.green} />
      <EarthGlobe x={m.hx} y={m.hy} r={135} t={t} tilt={23.4} id={id} />
      <BrandChip x={m.hx} y={m.hy + 170} t={t} text="THANKFULLY: NO" color={PALETTE.green} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={155} />
    </g>
  ),
  (m, { t }) => <NearDebrisStreaks t={t} W={m.W} H={m.H} />,
);

const no_planet_brake = makeSet(
  (m, { t, id }) => <FarAlarmDusk t={t} W={m.W} H={m.H} ground={m.ground} id={id} alarm={0.3} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#181934" rim={PALETTE.cyan} />
      <EarthGlobe x={m.hx} y={m.hy} r={130} t={t} tilt={23.4} id={id} />
      <DataCard x={m.rx - 40} y={m.hy - 20} w={260} h={114} t={t} title="PLANET BRAKE" value="NONE EXISTS" color={PALETTE.cyan} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={156} />
    </g>
  ),
  (m, { t }) => <NearEdgeSilhouettes t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const spin_energy_huge = makeSet(
  (m, { t, id }) => <FarNightCity t={t} W={m.W} H={m.H} ground={m.ground} id={id} seed={157} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#171936" rim={PALETTE.gold} />
      <EarthGlobe x={m.hx} y={m.hy - 15} r={120} t={t} tilt={20} id={id} />
      <circle cx={m.hx} cy={m.hy - 15} r={168} fill="none" stroke={PALETTE.gold} strokeWidth={5} strokeDasharray="18 10" />
      <BrandChip x={m.hx} y={m.hy + 145} t={t} text="2.1 × 10²⁹ JOULES OF SPIN" color={PALETTE.gold} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={158} />
    </g>
  ),
  (m, { t }) => <NearDustMotes t={t} W={m.W} H={m.H} seed={159} />,
);

const angular_momentum_kept = makeSet(
  (m, { t, id }) => <FarOceanMoon t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#173850" rim={PALETTE.cyan} horizon="coast" />
      <g transform={`translate(${m.lx + 65} ${m.hy}) rotate(${t * 3})`}>
        <circle cx={0} cy={0} r={78} fill="none" stroke={PALETTE.cyan} strokeWidth={8} />
        <line x1={-78} y1={0} x2={78} y2={0} stroke={PALETTE.gold} strokeWidth={4} />
        <line x1={0} y1={-78} x2={0} y2={78} stroke={PALETTE.gold} strokeWidth={4} />
        <circle cx={0} cy={0} r={16} fill={PALETTE.gold} stroke={INK} strokeWidth={4} />
      </g>
      <DataCard x={m.rx - 55} y={m.hy} w={330} h={134} t={t} title="CONSERVATION LAW" value="L = I × ω" color={PALETTE.cyan} sub="ANGULAR MOMENTUM STAYS" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={160} />
    </g>
  ),
  (m, { t }) => <NearSpray t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const real_slowdown_tiny = makeSet(
  (m, { t, id }) => <FarStageRings t={t} W={m.W} H={m.H} ground={m.ground} id={id} color={PALETTE.cyan} />,
  (m, { t, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#14142C" rim={PALETTE.cyan} />
      <BarMeter x={m.hx} y={m.hy - 55} w={m.vert ? 380 : 500} label="FULL DAY" valueText="86,400 S" frac={1} t={t} p={p} color={PALETTE.cyan} />
      <BarMeter x={m.hx} y={m.hy + 45} w={m.vert ? 380 : 500} label="CENTURY SLOWDOWN" valueText="+0.002 S" frac={0.02} t={t} p={p} color={PALETTE.gold} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.28} seed={161} />
    </g>
  ),
  (m, { t }) => <NearBokehSparks t={t} W={m.W} H={m.H} />,
);

const moon_tides_braking = makeSet(
  (m, { t, id }) => <FarPolarAurora t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#16304B" rim={PALETTE.cyan} />
      <EarthGlobe x={m.lx + 75} y={m.hy} r={115} t={t} tilt={18} id={id} />
      {/* Orbiting Moon */}
      <g transform={`translate(${m.rx - 55} ${m.hy - 20 + Math.sin(t * 0.08) * 14})`}>
        <Glow x={0} y={0} r={110} kind="cool" o={0.55} />
        <circle cx={0} cy={0} r={44} fill="#DCE6FA" stroke={INK} strokeWidth={4} />
        <circle cx={-12} cy={-8} r={9} fill="#B2C2DE" />
      </g>
      <line x1={m.lx + 205} y1={m.hy} x2={m.rx - 110} y2={m.hy - 20} stroke={PALETTE.cyan} strokeWidth={3} strokeDasharray="10 8" />
      <BrandChip x={m.hx} y={m.hy + 125} t={t} text="TIDAL FRICTION BRAKE" color={PALETTE.cyan} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={162} />
    </g>
  ),
  (m, { t }) => <NearSnowStreaks t={t} W={m.W} H={m.H} />,
);

const two_ms_century = makeSet(
  (m, { t, id }) => <FarSpaceLimb t={t} W={m.W} H={m.H} ground={m.ground} id={id} tilt={-6} />,
  (m, { t, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#151832" rim={PALETTE.gold} />
      <DataCard x={m.hx} y={m.hy} w={370} h={136} t={t} title="REAL RATE" value="+2 MS / CENTURY" color={PALETTE.gold} sub={`YEAR +${countUp(p, 100)}`} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={163} />
    </g>
  ),
  (m, { t }) => <NearDebrisStreaks t={t} W={m.W} H={m.H} />,
);

const forever_to_stop = makeSet(
  (m, { t, id }) => <FarAlarmDusk t={t} W={m.W} H={m.H} ground={m.ground} id={id} alarm={0.25} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#191934" rim={PALETTE.gold} />
      {/* Infinite century milestone markers */}
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={m.W * 0.14 + i * (m.W * 0.17)} y={m.ground - 56 + i * 4} width={44} height={56 - i * 4} rx={6} fill="#25294A" stroke={PALETTE.gold} strokeWidth={3.5} opacity={1 - i * 0.15} />
      ))}
      <DataCard x={m.hx} y={m.hy - 20} w={380} h={136} t={t} title="TIME TO HALT" value="TRILLIONS OF YRS" color={PALETTE.gold} sub="PRACTICALLY FOREVER" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={164} />
    </g>
  ),
  (m, { t }) => <NearEdgeSilhouettes t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const sun_deadline = makeSet(
  (m, { t, id }) => <FarNightCity t={t} W={m.W} H={m.H} ground={m.ground} id={id} seed={165} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#23172D" rim={PALETTE.orange} />
      {/* Expanding red-orange Sun deadline */}
      <g transform={`translate(${m.lx + 55} ${m.hy})`}>
        <Glow x={0} y={0} r={190} kind="warm" o={0.7} />
        <circle cx={0} cy={0} r={90 + Math.sin(t * 0.08) * 6} fill={PALETTE.orange} stroke={INK} strokeWidth={4} />
      </g>
      <DataCard x={m.rx - 55} y={m.hy} w={290} h={124} t={t} title="SUN DEADLINE" value="~5 BILLION YRS" color={PALETTE.orange} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={166} />
    </g>
  ),
  (m, { t }) => <NearDustMotes t={t} W={m.W} H={m.H} seed={167} />,
);

const free_ride_continues = makeSet(
  (m, { t, id }) => <FarOceanMoon t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#183A52" rim={PALETTE.green} />
      <SpeedArrow x={m.hx} y={m.hy - 10} w={340} t={t} color={PALETTE.green} label="FREE RIDE CONTINUES" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.28} seed={168} />
    </g>
  ),
  (m, { t }) => <NearSpray t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const unnoticed_speed = makeSet(
  (m, { t, id }) => <FarStageRings t={t} W={m.W} H={m.H} ground={m.ground} id={id} color={PALETTE.green} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#141830" rim={PALETTE.green} />
      <DataCard x={m.lx + 55} y={m.hy} w={260} h={120} t={t} title="SPEED" value="1,044 KM/H" color={PALETTE.gold} />
      <DataCard x={m.rx - 55} y={m.hy} w={260} h={120} t={t} delay={5} title="FELT" value="0% NOTICE" color={PALETTE.green} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.28} seed={169} />
    </g>
  ),
  (m, { t }) => <NearBokehSparks t={t} W={m.W} H={m.H} />,
);

const ground_rollercoaster = makeSet(
  (m, { t, id }) => <FarPolarAurora t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#16304B" rim={PALETTE.gold} />
      <path d={`M -200 ${m.hy + 65} Q ${m.W * 0.25} ${m.hy - 85} ${m.hx} ${m.hy + 35} T ${m.W + 200} ${m.hy - 45}`} fill="none" stroke={PALETTE.gold} strokeWidth={8} />
      <circle cx={m.hx} cy={m.hy + 35} r={14} fill={PALETTE.cyan} stroke={INK} strokeWidth={4} />
      <BrandChip x={m.hx} y={m.hy + 100} t={t} text="THE GROUND IS THE RIDE" color={PALETTE.gold} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={170} />
    </g>
  ),
  (m, { t }) => <NearSnowStreaks t={t} W={m.W} H={m.H} />,
);

export const SETS_E: Registry['sets'] = {
  only_one_second,
  earth_restarts,
  restart_second_disaster,
  slowed_to_ground,
  yanked_east_again,
  restart_speed_yank,
  instant_speed_jump,
  survivors_get_start,
  debris_thrown_back,
  everything_reverses,
  two_planet_jolts,
  pause_button_twice,
  could_it_happen,
  no_planet_brake,
  spin_energy_huge,
  angular_momentum_kept,
  real_slowdown_tiny,
  moon_tides_braking,
  two_ms_century,
  forever_to_stop,
  sun_deadline,
  free_ride_continues,
  unnoticed_speed,
  ground_rollercoaster,
};
