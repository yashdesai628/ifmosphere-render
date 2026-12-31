import React from 'react';
import { Registry } from './render';
import { clamp, easeOut, lerp } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { BrandChip, PALETTE } from '../../brand';
import { SpeedometerProp, ClockProp } from './props';
import {
  INK, makeSet, pop0, FarSpaceLimb, FarAlarmDusk, FarNightCity, FarOceanMoon, FarStageRings, FarPolarAurora,
  NearDebrisStreaks, NearEdgeSilhouettes, NearDustMotes, NearSpray, NearBokehSparks, NearSnowStreaks,
  MidGround, VeilDust, SpeedArrow, EarthGlobe, DataCard, BarMeter, BuildingBlock, JetSilhouette, CarSilhouette, RedCrossBadge,
} from './sets-common';

// ===================================================================== CHAPTER 6: BUILDINGS (S73..S84)

const buildings_attached = makeSet(
  (m, { t, id }) => <FarSpaceLimb t={t} W={m.W} H={m.H} ground={m.ground} id={id} tilt={-8} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#181932" rim={PALETTE.cyan} />
      {[m.lx + 30, m.rx - 30].map((bx, i) => (
        <g key={i}>
          <BuildingBlock x={bx} ground={m.ground} w={110} h={240 + i * 40} />
          {/* Underground anchor piles */}
          <rect x={bx - 36} y={m.ground} width={22} height={90} fill="#3E496E" stroke={INK} strokeWidth={4} />
          <rect x={bx + 14} y={m.ground} width={22} height={90} fill="#3E496E" stroke={INK} strokeWidth={4} />
          <circle cx={bx} cy={m.ground} r={14} fill={PALETTE.cyan} stroke={INK} strokeWidth={3.5} />
        </g>
      ))}
      <BrandChip x={m.hx} y={m.hy - 30} t={t} text="ANCHORED TO BEDROCK" color={PALETTE.cyan} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={107} />
    </g>
  ),
  (m, { t }) => <NearDebrisStreaks t={t} W={m.W} H={m.H} />,
);

const building_ground_stop = makeSet(
  (m, { t, id }) => <FarAlarmDusk t={t} W={m.W} H={m.H} ground={m.ground} id={id} alarm={0.85} />,
  (m, { t, id }) => {
    const pulse = 0.5 + 0.5 * Math.sin(t * 0.25);
    return (
      <g>
        <MidGround W={m.W} H={m.H} ground={m.ground} fill="#231631" rim={PALETTE.red} cracks />
        <BuildingBlock x={m.hx} ground={m.ground} w={130} h={280} />
        <Glow x={m.hx} y={m.ground} r={190} kind="red" o={0.45 + 0.25 * pulse} />
        <BrandChip x={m.hx} y={m.ground + 50} t={t} text="FOUNDATION: 0 KM/H" color={PALETTE.red} />
        <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.34} seed={108} />
      </g>
    );
  },
  (m, { t }) => <NearEdgeSilhouettes t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const building_top_moving = makeSet(
  (m, { t, id }) => <FarNightCity t={t} W={m.W} H={m.H} ground={m.ground} id={id} seed={109} />,
  (m, { t, id }) => {
    const flex = 14 + Math.sin(t * 0.14) * 4;
    return (
      <g>
        <MidGround W={m.W} H={m.H} ground={m.ground} fill="#181934" rim={PALETTE.gold} />
        <BuildingBlock x={m.hx - 35} ground={m.ground} w={118} h={310} shear={-flex} color="#2D2B4F" />
        <SpeedArrow x={m.hx + 140} y={m.hy - 85} w={230} t={t} color={PALETTE.gold} label="TOP KEEPS GOING" />
        <BrandChip x={m.hx - 35} y={m.ground + 45} t={t} text="BASE LOCKED" color={PALETTE.red} />
        <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={110} />
      </g>
    );
  },
  (m, { t }) => <NearDustMotes t={t} W={m.W} H={m.H} seed={111} />,
);

const sideways_building_stress = makeSet(
  (m, { t, id }) => <FarOceanMoon t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#19334B" rim={PALETTE.red} />
      {/* Structural truss beam snapping horizontally */}
      <g transform={`translate(${m.hx} ${m.hy}) scale(${pop0(t)})`}>
        <rect x={-70} y={-130} width={140} height={240} fill="#262A4A" stroke={INK} strokeWidth={4} />
        <line x1={-68} y1={-128} x2={68} y2={0} stroke={PALETTE.cyan} strokeWidth={5} />
        <line x1={68} y1={-128} x2={-68} y2={0} stroke={PALETTE.cyan} strokeWidth={5} />
        <polyline points="-72,20 -15,8 18,34 72,14" fill="none" stroke={PALETTE.red} strokeWidth={7} />
        <Glow x={0} y={20} r={120} kind="red" o={0.6} />
      </g>
      <BrandChip x={m.hx} y={m.hy + 145} t={t} text="SHEAR STRESS OVERLOAD" color={PALETTE.red} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={112} />
    </g>
  ),
  (m, { t }) => <NearSpray t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const cars_projectiles = makeSet(
  (m, { t, id }) => <FarStageRings t={t} W={m.W} H={m.H} ground={m.ground} id={id} color={PALETTE.orange} />,
  (m, { t, p, id }) => {
    const cx = lerp(m.lx, m.rx, easeOut(p));
    return (
      <g>
        <MidGround W={m.W} H={m.H} ground={m.ground} fill="#14142C" rim={PALETTE.orange} />
        <path d={`M ${m.lx - 60} ${m.ground - 36} Q ${m.hx} ${m.hy - 120} ${m.rx + 60} ${m.hy + 40}`} fill="none" stroke={PALETTE.gold} strokeWidth={5} strokeDasharray="14 10" />
        <CarSilhouette x={cx} y={m.hy + 20 - Math.sin(p * Math.PI) * 90} s={1.25} color={PALETTE.orange} angle={-8} />
        <BrandChip x={m.hx} y={m.hy + 125} t={t} text="1,044+ KM/H PROJECTILE" color={PALETTE.orange} />
        <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.28} seed={113} />
      </g>
    );
  },
  (m, { t }) => <NearBokehSparks t={t} W={m.W} H={m.H} />,
);

const train_off_rails = makeSet(
  (m, { t, id }) => <FarPolarAurora t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, p, id }) => {
    const lift = easeOut(clamp(p * 1.3)) * 55;
    return (
      <g>
        <MidGround W={m.W} H={m.H} ground={m.ground} fill="#16304B" rim={PALETTE.cyan} />
        {/* Stopped rails on ground */}
        <line x1={-100} y1={m.ground - 8} x2={m.W + 100} y2={m.ground - 8} stroke="#6E7B9E" strokeWidth={8} />
        {/* Derailing bullet train nose launching eastward */}
        <g transform={`translate(${m.hx + lift * 1.4} ${m.ground - 46 - lift}) rotate(-5)`}>
          <rect x={-170} y={-44} width={250} height={68} rx={12} fill="#253359" stroke={INK} strokeWidth={4} />
          <path d="M 80 -44 L 148 -14 Q 170 0 148 24 L 80 24 Z" fill={PALETTE.gold} stroke={INK} strokeWidth={4} />
          <rect x={-135} y={-28} width={180} height={18} rx={4} fill={PALETTE.cyan} />
        </g>
        <BrandChip x={m.hx} y={m.hy - 50} t={t} text="LEAVES THE TRACKS" color={PALETTE.gold} />
        <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={114} />
      </g>
    );
  },
  (m, { t }) => <NearSnowStreaks t={t} W={m.W} H={m.H} />,
);

const planes_safer_flying = makeSet(
  (m, { t, id }) => <FarSpaceLimb t={t} W={m.W} H={m.H} ground={m.ground} id={id} tilt={-6} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#1E162E" rim={PALETTE.red} />
      <rect x={-200} y={m.ground - 90} width={m.W + 400} height={90} fill={PALETTE.red} opacity={0.14} />
      <JetSilhouette x={m.hx} y={m.hy - 50} s={1.45} t={t} />
      <BrandChip x={m.hx} y={m.hy + 35} t={t} text="CRUISING ABOVE CHAOS" color={PALETTE.green} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={115} />
    </g>
  ),
  (m, { t }) => <NearDebrisStreaks t={t} W={m.W} H={m.H} />,
);

const plane_unattached = makeSet(
  (m, { t, id }) => <FarAlarmDusk t={t} W={m.W} H={m.H} ground={m.ground} id={id} alarm={0.4} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#1A1834" rim={PALETTE.cyan} />
      <JetSilhouette x={m.hx} y={m.hy - 65} s={1.35} t={t} />
      <line x1={m.hx} y1={m.hy} x2={m.hx} y2={m.ground} stroke={PALETTE.cyan} strokeWidth={3} strokeDasharray="8 10" opacity={0.45} />
      <RedCrossBadge x={m.hx} y={m.hy + 75} r={34} t={t} />
      <BrandChip x={m.hx} y={m.hy + 135} t={t} text="NO GROUND ATTACHMENT" color={PALETTE.cyan} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={116} />
    </g>
  ),
  (m, { t }) => <NearEdgeSilhouettes t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const landing_impossible = makeSet(
  (m, { t, id }) => <FarNightCity t={t} W={m.W} H={m.H} ground={m.ground} id={id} seed={117} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#1D1932" rim={PALETTE.red} cracks />
      {/* Runway with red hazard lights */}
      <line x1={m.W * 0.15} y1={m.ground + 34} x2={m.W * 0.85} y2={m.ground + 34} stroke={PALETTE.cream} strokeWidth={6} strokeDasharray="36 24" />
      <JetSilhouette x={m.hx - 30} y={m.hy - 60} s={1.25} t={t} angle={-18} />
      <RedCrossBadge x={m.hx + 120} y={m.hy + 65} r={42} t={t} />
      <BrandChip x={m.hx} y={m.hy + 130} t={t} text="RUNWAY MOVING AT 1,044" color={PALETTE.red} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={118} />
    </g>
  ),
  (m, { t }) => <NearDustMotes t={t} W={m.W} H={m.H} seed={119} />,
);

const underground_shelter = makeSet(
  (m, { t, id }) => <FarOceanMoon t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#212B42" rim={PALETTE.cyan} />
      {/* Subterranean shelter arch */}
      <g transform={`translate(${m.hx} ${m.ground + 110})`}>
        <path d="M -210 120 L -210 -20 A 210 120 0 0 1 210 -20 L 210 120 Z" fill="#121426" stroke={PALETTE.gold} strokeWidth={6} />
        <Glow x={0} y={0} r={160} kind="warm" o={0.45} />
      </g>
      <BrandChip x={m.hx} y={m.hy - 20} t={t} text="UNDERGROUND SHELTER" color={PALETTE.gold} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={120} />
    </g>
  ),
  (m, { t }) => <NearSpray t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const rock_stops_together = makeSet(
  (m, { t, id }) => <FarStageRings t={t} W={m.W} H={m.H} ground={m.ground} id={id} color={PALETTE.green} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#1A1B33" rim={PALETTE.green} />
      <g transform={`translate(${m.hx} ${m.hy}) scale(${pop0(t)})`}>
        {[-120, 0, 120].map((rx, i) => (
          <polygon key={i} points={`${rx - 52},45 ${rx - 36},-48 ${rx + 42},-42 ${rx + 56},45`} fill="#2C3254" stroke={PALETTE.green} strokeWidth={4} />
        ))}
        <BrandChip x={0} y={105} t={t} text="BEDROCK STOPS AS ONE" color={PALETTE.green} />
      </g>
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.28} seed={121} />
    </g>
  ),
  (m, { t }) => <NearBokehSparks t={t} W={m.W} H={m.H} />,
);

const tunnel_holding = makeSet(
  (m, { t, id }) => <FarPolarAurora t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#17314B" rim={PALETTE.cyan} />
      <g transform={`translate(${m.hx} ${m.ground})`}>
        <path d="M -180 0 L -180 -130 A 180 120 0 0 1 180 -130 L 180 0 Z" fill="#2A3E5C" stroke={INK} strokeWidth={5} />
        <path d="M -135 0 L -135 -110 A 135 90 0 0 1 135 -110 L 135 0 Z" fill="#101A2E" stroke={PALETTE.cyan} strokeWidth={4} />
        <Glow x={0} y={-90} r={140} kind="cool" o={0.5} />
      </g>
      <BrandChip x={m.hx} y={m.hy - 60} t={t} text="TUNNEL WALLS BRACED" color={PALETTE.green} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={122} />
    </g>
  ),
  (m, { t }) => <NearSnowStreaks t={t} W={m.W} H={m.H} />,
);

// ===================================================================== CHAPTER 7: THE POLES (S85..S96)

const safest_place_question = makeSet(
  (m, { t, id }) => <FarSpaceLimb t={t} W={m.W} H={m.H} ground={m.ground} id={id} tilt={-8} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#151833" rim={PALETTE.cyan} />
      <EarthGlobe x={m.hx} y={m.hy} r={140} t={t} tilt={20} polesGlow id={id} />
      <BrandChip x={m.hx} y={m.hy + 175} t={t} text="WHERE IS SAFEST?" color={PALETTE.gold} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={123} />
    </g>
  ),
  (m, { t }) => <NearDebrisStreaks t={t} W={m.W} H={m.H} />,
);

const not_bunker_mountain = makeSet(
  (m, { t, id }) => <FarAlarmDusk t={t} W={m.W} H={m.H} ground={m.ground} id={id} alarm={0.5} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#1E1833" rim={PALETTE.red} />
      {/* Bunker icon */}
      <g transform={`translate(${m.lx + 60} ${m.hy})`}>
        <path d="M -85 45 L -65 -35 L 65 -35 L 85 45 Z" fill="#323552" stroke={INK} strokeWidth={4} />
        <RedCrossBadge x={0} y={0} r={34} t={t} />
        <BrandChip x={0} y={80} t={t} text="NOT A BUNKER" color={PALETTE.red} />
      </g>
      {/* Mountain icon */}
      <g transform={`translate(${m.rx - 60} ${m.hy})`}>
        <polygon points="-90,45 -10,-65 30,-20 55,-50 90,45" fill="#343D60" stroke={INK} strokeWidth={4} />
        <RedCrossBadge x={0} y={0} r={34} t={t} />
        <BrandChip x={0} y={80} t={t} text="NOT A MOUNTAIN" color={PALETTE.red} />
      </g>
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={124} />
    </g>
  ),
  (m, { t }) => <NearEdgeSilhouettes t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const poles_safest = makeSet(
  (m, { t, id }) => <FarNightCity t={t} W={m.W} H={m.H} ground={m.ground} id={id} seed={125} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#162844" rim={PALETTE.green} />
      <EarthGlobe x={m.hx} y={m.hy} r={145} t={t} tilt={14} polesGlow id={id} />
      <BrandChip x={m.lx + 50} y={m.hy - 95} t={t} text="NORTH POLE: SAFE" color={PALETTE.green} />
      <BrandChip x={m.rx - 50} y={m.hy + 95} t={t} text="SOUTH POLE: SAFE" color={PALETTE.green} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={126} />
    </g>
  ),
  (m, { t }) => <NearDustMotes t={t} W={m.W} H={m.H} seed={127} />,
);

const pole_point_circle = makeSet(
  (m, { t, id }) => <FarOceanMoon t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#163850" rim={PALETTE.cyan} />
      <g transform={`translate(${m.hx} ${m.hy}) scale(${pop0(t)})`}>
        {[170, 120, 70, 28].map((r, i) => (
          <circle key={i} cx={0} cy={0} r={r} fill="none" stroke={PALETTE.cyan} strokeWidth={3} strokeDasharray="8 8" opacity={0.35 + i * 0.18} />
        ))}
        <Glow x={0} y={0} r={75} kind="cool" o={0.8} />
        <circle cx={0} cy={0} r={14} fill={PALETTE.green} stroke={INK} strokeWidth={4} />
        <BrandChip x={0} y={135} t={t} text="RADIUS ≈ 0 M" color={PALETTE.green} />
      </g>
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={128} />
    </g>
  ),
  (m, { t }) => <NearSpray t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const turning_on_spot = makeSet(
  (m, { t, id }) => <FarStageRings t={t} W={m.W} H={m.H} ground={m.ground} id={id} color={PALETTE.cyan} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#141830" rim={PALETTE.cyan} />
      <g transform={`translate(${m.hx} ${m.hy}) rotate(${t * 0.7}) scale(${pop0(t)})`}>
        <circle cx={0} cy={0} r={120} fill="#1B2A4A" stroke={PALETTE.cyan} strokeWidth={4} />
        <path d="M -85 0 A 85 85 0 1 1 85 0" fill="none" stroke={PALETTE.gold} strokeWidth={7} strokeLinecap="round" />
        <polygon points="85,0 68,-18 102,-14" fill={PALETTE.gold} stroke={INK} strokeWidth={3} />
        <circle cx={0} cy={0} r={16} fill={PALETTE.green} stroke={INK} strokeWidth={4} />
      </g>
      <BrandChip x={m.hx} y={m.hy + 155} t={t} text="1 SPIN IN 24 HOURS" color={PALETTE.cyan} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.28} seed={129} />
    </g>
  ),
  (m, { t }) => <NearBokehSparks t={t} W={m.W} H={m.H} />,
);

const zero_speed_pole = makeSet(
  (m, { t, id }) => <FarPolarAurora t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, len, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#16324E" rim="#86F4FF" />
      <g transform={`translate(${m.hx} ${m.hy - 10}) scale(${m.vert ? 1.5 : 1.7})`}>
        <SpeedometerProp t={t} len={len} p={p} pp={{ n: 0, max: 2000, unit: 'KM/H POLE' }} id={`${id}zsp`} />
      </g>
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.28} seed={130} />
    </g>
  ),
  (m, { t }) => <NearSnowStreaks t={t} W={m.W} H={m.H} />,
);

const pole_barely_notice = makeSet(
  (m, { t, id }) => <FarSpaceLimb t={t} W={m.W} H={m.H} ground={m.ground} id={id} tilt={-4} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#16213B" rim={PALETTE.cyan} horizon="ice" />
      <EarthGlobe x={m.lx + 60} y={m.hy} r={105} t={t} tilt={10} polesGlow stopped id={id} />
      <DataCard x={m.rx - 55} y={m.hy} w={320} h={132} t={t} title="AT 90° POLES" value="0 KM/H JOLT" color={PALETTE.green} sub="BARELY A WHISPER" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={131} />
    </g>
  ),
  (m, { t }) => <NearDebrisStreaks t={t} W={m.W} H={m.H} />,
);

const gentle_twist_pole = makeSet(
  (m, { t, id }) => <FarAlarmDusk t={t} W={m.W} H={m.H} ground={m.ground} id={id} alarm={0.2} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#192942" rim={PALETTE.cyan} />
      {/* Polar marker post & tiny twist arc */}
      <g transform={`translate(${m.hx} ${m.ground})`}>
        <rect x={-10} y={-210} width={20} height={210} fill={PALETTE.cream} stroke={INK} strokeWidth={4} />
        <circle cx={0} cy={-225} r={20} fill={PALETTE.cyan} stroke={INK} strokeWidth={4} />
        <path d="M -65 -145 A 65 24 0 0 0 65 -145" fill="none" stroke={PALETTE.green} strokeWidth={5} />
      </g>
      <BrandChip x={m.hx} y={m.hy - 85} t={t} text="GENTLE TWIST ONLY" color={PALETTE.green} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={132} />
    </g>
  ),
  (m, { t }) => <NearEdgeSilhouettes t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const equator_disaster_recap = makeSet(
  (m, { t, id }) => <FarNightCity t={t} W={m.W} H={m.H} ground={m.ground} id={id} seed={133} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#25162C" rim={PALETTE.red} cracks />
      <DataCard x={m.hx} y={m.hy - 20} w={370} h={140} t={t} title="EQUATOR (0°)" value="1,674 KM/H" color={PALETTE.red} sub="SUPERSONIC DISASTER" />
      <SpeedArrow x={m.hx} y={m.hy + 100} w={340} t={t} color={PALETTE.red} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.34} seed={134} />
    </g>
  ),
  (m, { t }) => <NearDustMotes t={t} W={m.W} H={m.H} seed={135} />,
);

const pole_shrug = makeSet(
  (m, { t, id }) => <FarOceanMoon t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#183850" rim={PALETTE.green} horizon="ice" />
      <g transform={`translate(${m.lx + 55} ${m.ground})`}>
        <polygon points="-75,0 -45,-85 35,-65 75,0" fill="#235473" stroke={INK} strokeWidth={4} />
        <rect x={-6} y={-195} width={12} height={115} fill={PALETTE.cream} stroke={INK} strokeWidth={3.5} />
        <circle cx={0} cy={-205} r={14} fill={PALETTE.green} stroke={INK} strokeWidth={3.5} />
      </g>
      <DataCard x={m.rx - 55} y={m.hy} w={310} h={132} t={t} title="POLES (90°)" value="0 KM/H" color={PALETTE.green} sub="NOTHING HAPPENS" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.28} seed={136} />
    </g>
  ),
  (m, { t }) => <NearSpray t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const same_planet_second = makeSet(
  (m, { t, id }) => <FarStageRings t={t} W={m.W} H={m.H} ground={m.ground} id={id} color={PALETTE.gold} />,
  (m, { t, len, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#14162D" rim={PALETTE.gold} />
      <DataCard x={m.vert ? m.W * 0.19 : m.lx + 50} y={m.hy} w={m.vert ? 210 : 250} h={124} t={t} title="EQUATOR" value="1,674" color={PALETTE.red} />
      <g transform={`translate(${m.hx} ${m.hy}) scale(0.9)`}>
        <ClockProp t={t} len={len} p={p} pp={{ n: 1 }} id={`${id}sps`} />
      </g>
      <DataCard x={m.vert ? m.W * 0.74 : m.rx - 50} y={m.hy} w={m.vert ? 210 : 250} h={124} t={t} delay={5} title="POLE" value="0" color={PALETTE.green} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.28} seed={137} />
    </g>
  ),
  (m, { t }) => <NearBokehSparks t={t} W={m.W} H={m.H} />,
);

const latitude_survival_story = makeSet(
  (m, { t, id }) => <FarPolarAurora t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#16304B" rim={PALETTE.cyan} />
      <EarthGlobe x={m.lx + 60} y={m.hy - 10} r={120} t={t} tilt={16} polesGlow latLines id={id} />
      <g transform={`translate(${m.rx - 70} ${m.hy - 10})`}>
        <BarMeter x={0} y={-65} w={m.vert ? 300 : 380} label="90° SURVIVAL" valueText="100%" frac={1} t={t} p={p} color={PALETTE.green} />
        <BarMeter x={0} y={35} w={m.vert ? 300 : 380} label="0° SURVIVAL" valueText="0%" frac={0.05} t={t} p={p} color={PALETTE.red} />
      </g>
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={138} />
    </g>
  ),
  (m, { t }) => <NearSnowStreaks t={t} W={m.W} H={m.H} />,
);

export const SETS_D: Registry['sets'] = {
  buildings_attached,
  building_ground_stop,
  building_top_moving,
  sideways_building_stress,
  cars_projectiles,
  train_off_rails,
  planes_safer_flying,
  plane_unattached,
  landing_impossible,
  underground_shelter,
  rock_stops_together,
  tunnel_holding,
  safest_place_question,
  not_bunker_mountain,
  poles_safest,
  pole_point_circle,
  turning_on_spot,
  zero_speed_pole,
  pole_barely_notice,
  gentle_twist_pole,
  equator_disaster_recap,
  pole_shrug,
  same_planet_second,
  latitude_survival_story,
};
