import React from 'react';
import { Registry } from './render';
import { clamp, easeOut, lerp } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { BrandChip, PALETTE, FONTS } from '../../brand';
import { WindProp, WaveProp } from './props';
import {
  INK, makeSet, pop0, countUp, FarSpaceLimb, FarAlarmDusk, FarNightCity, FarOceanMoon, FarStageRings, FarPolarAurora,
  NearDebrisStreaks, NearEdgeSilhouettes, NearDustMotes, NearSpray, NearBokehSparks, NearSnowStreaks,
  MidGround, VeilDust, SpeedArrow, DataCard, BarMeter, SonicCone, WallWave,
} from './sets-common';

// ===================================================================== CHAPTER 4: THE AIR (S49..S60)

const air_keeps_moving = makeSet(
  (m, { t, id }) => <FarSpaceLimb t={t} W={m.W} H={m.H} ground={m.ground} id={id} tilt={-8} />,
  (m, { t, len, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#181934" rim={PALETTE.cyan} />
      {[-1, 0, 1].map((i) => (
        <g key={i} transform={`translate(${m.hx + i * 190} ${m.hy - 30 + (i % 2) * 55}) scale(1.15)`}>
          <WindProp t={t} len={len} p={p} pp={{}} id={`${id}akm${i}`} />
        </g>
      ))}
      <BrandChip x={m.hx} y={m.hy + 115} t={t} text="ATMOSPHERE STILL MOVING EAST" color={PALETTE.cyan} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={75} />
    </g>
  ),
  (m, { t }) => <NearDebrisStreaks t={t} W={m.W} H={m.H} />,
);

const atmosphere_river_east = makeSet(
  (m, { t, id }) => <FarAlarmDusk t={t} W={m.W} H={m.H} ground={m.ground} id={id} alarm={0.75} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#231631" rim={PALETTE.orange} />
      {[0, 1, 2, 3].map((i) => {
        const y = m.hy - 110 + i * 62;
        const shift = ((t * 14 + i * 90) % 240) - 120;
        return (
          <path
            key={i}
            d={`M ${-200 + shift} ${y} Q ${m.W * 0.25} ${y - 26} ${m.W * 0.55} ${y + 18} T ${m.W + 300} ${y - 10}`}
            fill="none"
            stroke={i % 2 ? PALETTE.gold : PALETTE.cyan}
            strokeWidth={8 - i}
            opacity={0.75}
          />
        );
      })}
      <SpeedArrow x={m.hx} y={m.hy + 90} w={m.vert ? 280 : 400} t={t} color={PALETTE.orange} label="RIVER OF AIR" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.34} seed={76} />
    </g>
  ),
  (m, { t }) => <NearEdgeSilhouettes t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const supersonic_wind = makeSet(
  (m, { t, id }) => <FarNightCity t={t} W={m.W} H={m.H} ground={m.ground} id={id} seed={77} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#181934" rim={PALETTE.gold} />
      <SonicCone x={m.hx} y={m.hy - 20} w={m.vert ? 320 : 440} h={210} t={t} mach="SUPERSONIC WIND: 1,674 KM/H" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={78} />
    </g>
  ),
  (m, { t }) => <NearDustMotes t={t} W={m.W} H={m.H} seed={79} />,
);

const hurricane_compare = makeSet(
  (m, { t, id }) => <FarOceanMoon t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, id }) => (
    <g>
      <rect x={-1400} y={m.ground - 55} width={m.W + 2800} height={70} fill="#196A7E" stroke={INK} strokeWidth={4} />
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#1B3C53" rim={PALETTE.cyan} />
      {/* Swirling hurricane eye formation */}
      <g transform={`translate(${m.hx} ${m.hy - 25}) rotate(${t * 3}) scale(${pop0(t)})`}>
        <Glow x={0} y={0} r={195} kind="cool" o={0.45} />
        {[120, 90, 60].map((r, i) => (
          <path
            key={i}
            d={`M ${-r} 0 A ${r} ${r * 0.72} 0 1 1 ${r * 0.7} ${r * 0.45}`}
            fill="none"
            stroke={i === 0 ? '#93E4FF' : PALETTE.cream}
            strokeWidth={10 - i * 2}
            strokeLinecap="round"
          />
        ))}
        <circle cx={0} cy={0} r={22} fill="#0F1F36" stroke={PALETTE.cyan} strokeWidth={4} />
      </g>
      <BrandChip x={m.hx} y={m.hy + 120} t={t} text="STRONGEST HURRICANE EVER?" color={PALETTE.cyan} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={80} />
    </g>
  ),
  (m, { t }) => <NearSpray t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const hurricane_speed = makeSet(
  (m, { t, id }) => <FarStageRings t={t} W={m.W} H={m.H} ground={m.ground} id={id} color={PALETTE.orange} />,
  (m, { t, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#14142C" rim={PALETTE.orange} />
      <DataCard x={m.hx} y={m.hy - 45} w={340} h={132} t={t} title="MAX RECORDED HURRICANE" value={`${countUp(p, 400)} KM/H`} color={PALETTE.orange} />
      <BarMeter x={m.hx} y={m.hy + 75} w={m.vert ? 380 : 500} label="CATEGORY 5+" valueText="400 KM/H" frac={0.24} t={t} p={p} color={PALETTE.orange} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.28} seed={81} />
    </g>
  ),
  (m, { t }) => <NearBokehSparks t={t} W={m.W} H={m.H} />,
);

const four_times_hurricane = makeSet(
  (m, { t, id }) => <FarPolarAurora t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#16304B" rim={PALETTE.red} />
      <BarMeter x={m.hx} y={m.hy - 65} w={m.vert ? 380 : 540} label="HURRICANE (400)" valueText="1X" frac={0.24} t={t} p={p} color={PALETTE.cyan} />
      <BarMeter x={m.hx} y={m.hy + 45} w={m.vert ? 380 : 540} label="EARTH STOP WIND (1,674)" valueText="4.2X FASTER!" frac={1} t={t} p={p} color={PALETTE.red} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={82} />
    </g>
  ),
  (m, { t }) => <NearSnowStreaks t={t} W={m.W} H={m.H} />,
);

const wind_stripping_land = makeSet(
  (m, { t, id }) => <FarSpaceLimb t={t} W={m.W} H={m.H} ground={m.ground} id={id} alarm tilt={-8} />,
  (m, { t, id }) => {
    const fly = (t * 11) % (m.W * 0.8);
    return (
      <g>
        <MidGround W={m.W} H={m.H} ground={m.ground} fill="#251C2F" rim={PALETTE.orange} cracks />
        {/* Tearing roof panels & leaning snapped trees flying east */}
        {[0, 1, 2].map((i) => {
          const tx = ((m.W * 0.1 + i * 320 + fly) % (m.W * 0.85)) + 50;
          const ty = m.hy - 40 + i * 65;
          return (
            <g key={i} transform={`translate(${tx} ${ty}) rotate(${18 + i * 12})`}>
              <polygon points="-38,14 0,-22 38,14" fill="#B5493A" stroke={INK} strokeWidth={4} />
              <line x1={-120} y1={0} x2={-48} y2={0} stroke={PALETTE.gold} strokeWidth={4} />
            </g>
          );
        })}
        <BrandChip x={m.hx} y={m.ground - 36} t={t} text="ROOFS + TREES + SOIL STRIPPED" color={PALETTE.red} />
        <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.34} seed={83} />
      </g>
    );
  },
  (m, { t }) => <NearDebrisStreaks t={t} W={m.W} H={m.H} />,
);

const survived_the_throw = makeSet(
  (m, { t, id }) => <FarAlarmDusk t={t} W={m.W} H={m.H} ground={m.ground} id={id} alarm={0.85} />,
  (m, { t, len, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#211632" rim={PALETTE.red} />
      {/* Shelter lip vs incoming wind */}
      <polygon points={`${m.lx - 60},${m.ground} ${m.lx - 20},${m.ground - 130} ${m.lx + 90},${m.ground - 130} ${m.lx + 115},${m.ground}`} fill="#2E2A48" stroke={INK} strokeWidth={4} />
      <g transform={`translate(${m.rx - 70} ${m.hy - 30}) scale(1.25)`}>
        <WindProp t={t} len={len} p={p} pp={{ label: 'WAVE 2: WIND' }} id={`${id}stw`} />
      </g>
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.34} seed={84} />
    </g>
  ),
  (m, { t }) => <NearEdgeSilhouettes t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const sky_moving_wall = makeSet(
  (m, { t, id }) => <FarNightCity t={t} W={m.W} H={m.H} ground={m.ground} id={id} seed={85} />,
  (m, { t, id }) => {
    const wx = m.hx - 80 + Math.sin(t * 0.06) * 35;
    return (
      <g>
        <MidGround W={m.W} H={m.H} ground={m.ground} fill="#181934" rim={PALETTE.cyan} />
        <g transform={`translate(${wx} ${m.ground})`}>
          <Glow x={0} y={-240} r={260} kind="cool" o={0.45} />
          <path d="M -90 0 L -90 -440 Q 40 -480 95 -360 Q 130 -230 95 -110 L 110 0 Z" fill="#2A4C72" stroke={INK} strokeWidth={4} />
          <line x1={95} y1={-400} x2={95} y2={-20} stroke={PALETTE.cream} strokeWidth={5} />
        </g>
        <SpeedArrow x={m.rx - 40} y={m.hy} w={250} t={t} color={PALETTE.cyan} label="WALL OF AIR" />
        <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={86} />
      </g>
    );
  },
  (m, { t }) => <NearDustMotes t={t} W={m.W} H={m.H} seed={87} />,
);

const debris_in_wind = makeSet(
  (m, { t, id }) => <FarOceanMoon t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#1B3950" rim={PALETTE.orange} />
      {[0, 1, 2, 3, 4].map((i) => {
        const dx = ((i * 290 + t * 14) % (m.W + 240)) - 120;
        const dy = m.hy - 95 + (i % 3) * 85;
        return (
          <g key={i} transform={`translate(${dx} ${dy}) rotate(${t * 4 + i * 33})`}>
            <rect x={-32} y={-10} width={64} height={20} rx={4} fill={i % 2 ? PALETTE.orange : '#526085'} stroke={INK} strokeWidth={3.5} />
          </g>
        );
      })}
      <BrandChip x={m.hx} y={m.hy + 115} t={t} text="SAND + STEEL + TIMBER" color={PALETTE.orange} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={88} />
    </g>
  ),
  (m, { t }) => <NearSpray t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const wind_lingers_minutes = makeSet(
  (m, { t, id }) => <FarStageRings t={t} W={m.W} H={m.H} ground={m.ground} id={id} color={PALETTE.cyan} />,
  (m, { t, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#14142C" rim={PALETTE.cyan} />
      <BarMeter x={m.hx} y={m.hy - 65} w={m.vert ? 380 : 520} label="EARTH STOP" valueText="1 SECOND" frac={0.08} t={t} p={p} color={PALETTE.red} />
      <BarMeter x={m.hx} y={m.hy + 45} w={m.vert ? 380 : 520} label="SUPERSONIC WIND" valueText="MINUTES" frac={0.96} t={t} p={p} color={PALETTE.cyan} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.28} seed={89} />
    </g>
  ),
  (m, { t }) => <NearBokehSparks t={t} W={m.W} H={m.H} />,
);

const air_slowing_friction = makeSet(
  (m, { t, id }) => <FarPolarAurora t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#16304B" rim={PALETTE.cyan} />
      <g transform={`translate(${m.hx} ${m.hy}) scale(${pop0(t)})`}>
        <rect x={-230} y={-110} width={460} height={220} rx={18} fill={PALETTE.pill} opacity={0.92} stroke={PALETTE.cyan} strokeWidth={4} />
        <path d="M -180 -55 Q -40 -50 40 20 T 180 65" fill="none" stroke={PALETTE.gold} strokeWidth={6} />
        <circle cx={lerp(-180, 180, easeOut(p))} cy={lerp(-55, 65, easeOut(p))} r={11} fill={PALETTE.red} stroke={INK} strokeWidth={3} />
        <text y={-74} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.cream} letterSpacing={2}>
          GROUND FRICTION DECAY
        </text>
      </g>
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={90} />
    </g>
  ),
  (m, { t }) => <NearSnowStreaks t={t} W={m.W} H={m.H} />,
);

// ===================================================================== CHAPTER 5: OCEANS (S61..S72)

const oceans_keep_moving = makeSet(
  (m, { t, id }) => <FarSpaceLimb t={t} W={m.W} H={m.H} ground={m.ground} id={id} tilt={-8} />,
  (m, { t, len, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#162942" rim={PALETTE.cyan} />
      <g transform={`translate(${m.hx - 80} ${m.hy + 15}) scale(1.4)`}>
        <WaveProp t={t} len={len} p={p} pp={{}} id={`${id}okm`} />
      </g>
      <SpeedArrow x={m.rx - 50} y={m.hy - 20} w={250} t={t} color={PALETTE.cyan} label="OCEANS SURGE EAST" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={91} />
    </g>
  ),
  (m, { t }) => <NearDebrisStreaks t={t} W={m.W} H={m.H} />,
);

const seas_sliding_east = makeSet(
  (m, { t, id }) => <FarAlarmDusk t={t} W={m.W} H={m.H} ground={m.ground} id={id} alarm={0.6} />,
  (m, { t, id }) => (
    <g>
      <WallWave x={m.hx + 120} ground={m.ground} h={210} t={t} />
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#18384F" rim={PALETTE.cyan} />
      <SpeedArrow x={m.lx + 110} y={m.hy - 25} w={260} t={t} color={PALETTE.gold} label="SLIDING EAST" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.34} seed={92} />
    </g>
  ),
  (m, { t }) => <NearEdgeSilhouettes t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const water_piling_coast = makeSet(
  (m, { t, id }) => <FarNightCity t={t} W={m.W} H={m.H} ground={m.ground} id={id} seed={93} />,
  (m, { t, p, id }) => {
    const rise = 90 + easeOut(clamp(p * 1.2)) * 165;
    return (
      <g>
        <MidGround W={m.W} H={m.H} ground={m.ground} fill="#181F3B" rim={PALETTE.cyan} />
        {/* Rising ocean slab piling against eastern rock cliff */}
        <rect x={-200} y={m.ground - rise} width={m.rx + 120} height={rise} fill="#1F7D91" stroke={INK} strokeWidth={4} />
        <line x1={-200} y1={m.ground - rise} x2={m.rx - 80} y2={m.ground - rise} stroke={PALETTE.cream} strokeWidth={5} />
        <polygon points={`${m.rx - 80},${m.ground} ${m.rx - 55},${m.ground - 310} ${m.W + 300},${m.ground - 310} ${m.W + 300},${m.ground}`} fill="#2E2942" stroke={INK} strokeWidth={4} />
        <BrandChip x={m.hx} y={m.hy - 95} t={t} text="PILING ON EAST COASTS" color={PALETTE.cyan} />
        <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={94} />
      </g>
    );
  },
  (m, { t }) => <NearDustMotes t={t} W={m.W} H={m.H} seed={95} />,
);

const giant_east_wave = makeSet(
  (m, { t, id }) => <FarOceanMoon t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, id }) => (
    <g>
      <WallWave x={m.hx + 110} ground={m.ground} h={m.vert ? 320 : 350} t={t} />
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#173C52" rim={PALETTE.cyan} />
      <BrandChip x={m.lx + 65} y={m.hy - 60} t={t} text="BEYOND TSUNAMI SCALE" color={PALETTE.gold} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={96} />
    </g>
  ),
  (m, { t }) => <NearSpray t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const port_flood_east = makeSet(
  (m, { t, id }) => <FarStageRings t={t} W={m.W} H={m.H} ground={m.ground} id={id} color={PALETTE.cyan} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#15203A" rim={PALETTE.cyan} />
      {/* Port crane silhouette + wrong-way flood arrow */}
      <g transform={`translate(${m.rx - 40} ${m.ground})`}>
        <rect x={-18} y={-240} width={36} height={240} fill="#3C3254" stroke={INK} strokeWidth={4} />
        <polygon points="-140,-210 70,-245 70,-220 -140,-195" fill={PALETTE.orange} stroke={INK} strokeWidth={4} />
      </g>
      <SpeedArrow x={m.hx - 40} y={m.hy - 20} w={280} t={t} color={PALETTE.red} label="WRONG-SIDE SURGE" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={97} />
    </g>
  ),
  (m, { t }) => <NearBokehSparks t={t} W={m.W} H={m.H} />,
);

const rivers_uphill = makeSet(
  (m, { t, id }) => <FarPolarAurora t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#16304B" rim={PALETTE.cyan} />
      {/* Sloped hillside & river water flowing UPWARD eastward */}
      <polygon points={`${m.W * 0.15},${m.ground} ${m.W * 0.88},${m.ground - 190} ${m.W + 200},${m.ground - 190} ${m.W + 200},${m.ground}`} fill="#20405C" stroke={INK} strokeWidth={4} />
      <path d={`M ${m.W * 0.12} ${m.ground - 14} Q ${m.hx} ${m.ground - 85} ${m.W * 0.82} ${m.ground - 205}`} fill="none" stroke="#2FB7A6" strokeWidth={24} strokeLinecap="round" />
      <SpeedArrow x={m.hx} y={m.hy - 55} w={260} t={t} color={PALETTE.gold} label="UPHILL EAST" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={98} />
    </g>
  ),
  (m, { t }) => <NearSnowStreaks t={t} W={m.W} H={m.H} />,
);

const lake_sloshing_out = makeSet(
  (m, { t, id }) => <FarSpaceLimb t={t} W={m.W} H={m.H} ground={m.ground} id={id} tilt={-6} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#18203B" rim={PALETTE.cyan} />
      {/* Lake basin cutaway tilting water out the east rim */}
      <g transform={`translate(${m.hx} ${m.ground})`}>
        <path d="M -260 0 L -210 -95 L -160 -20 L 160 -20 L 210 -95 L 260 0 Z" fill="#2A2844" stroke={INK} strokeWidth={4} />
        <path d={`M -160 -45 Q 0 -10 220 ${-115 + Math.sin(t * 0.2) * 14} L 285 -65 L 160 -20 Z`} fill="#2FB7A6" stroke={INK} strokeWidth={3.5} />
      </g>
      <BrandChip x={m.hx} y={m.hy - 50} t={t} text="LAKE BASINS EMPTY EAST" color={PALETTE.cyan} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={99} />
    </g>
  ),
  (m, { t }) => <NearDebrisStreaks t={t} W={m.W} H={m.H} />,
);

const pool_wave_weapon = makeSet(
  (m, { t, id }) => <FarAlarmDusk t={t} W={m.W} H={m.H} ground={m.ground} id={id} alarm={0.75} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#221733" rim={PALETTE.cyan} />
      <g transform={`translate(${m.hx} ${m.ground})`}>
        <rect x={-210} y={-55} width={420} height={55} rx={6} fill="#1C3D5C" stroke={INK} strokeWidth={4} />
        <path d={`M -195 -40 Q 40 -35 200 ${-155 + Math.sin(t * 0.2) * 12} L 285 -85 L 200 -45 Z`} fill="#38D4EC" stroke={INK} strokeWidth={4} />
      </g>
      <BrandChip x={m.hx} y={m.hy - 50} t={t} text="POOL -> HAMMER WAVE" color={PALETTE.red} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.34} seed={100} />
    </g>
  ),
  (m, { t }) => <NearEdgeSilhouettes t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const bathwater_leaving = makeSet(
  (m, { t, id }) => <FarNightCity t={t} W={m.W} H={m.H} ground={m.ground} id={id} seed={101} />,
  (m, { t, p, id }) => {
    const out = easeOut(clamp(p * 1.3)) * 140;
    return (
      <g>
        <MidGround W={m.W} H={m.H} ground={m.ground} fill="#181C36" rim={PALETTE.cyan} />
        <g transform={`translate(${m.hx} ${m.ground - 12})`}>
          <path d="M -160 -75 L 160 -75 L 135 0 L -135 0 Z" fill="#DCEBFF" stroke={INK} strokeWidth={4} />
          <path d={`M -90 -65 L ${150 + out} -110 Q ${220 + out} -75 ${165 + out} -35 L -60 -50 Z`} fill="#38D4EC" stroke={INK} strokeWidth={4} />
        </g>
        <BrandChip x={m.hx} y={m.hy - 55} t={t} text="BATHWATER GONE EAST" color={PALETTE.cyan} />
        <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={102} />
      </g>
    );
  },
  (m, { t }) => <NearDustMotes t={t} W={m.W} H={m.H} seed={103} />,
);

const water_sloshing_back = makeSet(
  (m, { t, id }) => <FarOceanMoon t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, id }) => (
    <g>
      <WallWave x={m.hx - 80} ground={m.ground} h={245} t={t} reverse />
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#173C52" rim={PALETTE.gold} />
      <SpeedArrow x={m.hx + 30} y={m.hy - 60} w={260} t={t} reverse color={PALETTE.gold} label="GRAVITY PULLS BACK" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={104} />
    </g>
  ),
  (m, { t }) => <NearSpray t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const second_wave_return = makeSet(
  (m, { t, id }) => <FarStageRings t={t} W={m.W} H={m.H} ground={m.ground} id={id} color={PALETTE.gold} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#141830" rim={PALETTE.gold} />
      <SpeedArrow x={m.hx} y={m.hy - 65} w={300} t={t} color={PALETTE.cyan} label="WAVE 1: EAST" />
      <SpeedArrow x={m.hx} y={m.hy + 65} w={340} t={t} reverse color={PALETTE.red} label="WAVE 2: WEST" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.28} seed={105} />
    </g>
  ),
  (m, { t }) => <NearBokehSparks t={t} W={m.W} H={m.H} />,
);

const two_ocean_punches = makeSet(
  (m, { t, id }) => <FarPolarAurora t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, len, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#16304B" rim={PALETTE.cyan} />
      <g transform={`translate(${m.lx + 55} ${m.hy}) scale(1.15)`}>
        <WaveProp t={t} len={len} p={p} pp={{}} id={`${id}op1`} />
      </g>
      <g transform={`translate(${m.rx - 55} ${m.hy}) scale(1.15)`}>
        <WaveProp t={t} len={len} p={p} pp={{ reverse: true }} id={`${id}op2`} />
      </g>
      <BrandChip x={m.hx} y={m.hy - 95} t={t} text="DOUBLE IMPACT" color={PALETTE.red} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={106} />
    </g>
  ),
  (m, { t }) => <NearSnowStreaks t={t} W={m.W} H={m.H} />,
);

export const SETS_C: Registry['sets'] = {
  air_keeps_moving,
  atmosphere_river_east,
  supersonic_wind,
  hurricane_compare,
  hurricane_speed,
  four_times_hurricane,
  wind_stripping_land,
  survived_the_throw,
  sky_moving_wall,
  debris_in_wind,
  wind_lingers_minutes,
  air_slowing_friction,
  oceans_keep_moving,
  seas_sliding_east,
  water_piling_coast,
  giant_east_wave,
  port_flood_east,
  rivers_uphill,
  lake_sloshing_out,
  pool_wave_weapon,
  bathwater_leaving,
  water_sloshing_back,
  second_wave_return,
  two_ocean_punches,
};
