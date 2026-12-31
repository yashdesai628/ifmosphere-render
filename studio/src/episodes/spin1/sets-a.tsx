import React from 'react';
import { Registry } from './render';
import { clamp, lerp, easeOut, easeInOut, settle } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { BrandChip, BrandLabel, PALETTE, FONTS } from '../../brand';
import { ClockProp, SpeedometerProp, WindProp } from './props';
import {
  INK, makeSet, pop0, countUp, FarSpaceLimb, FarAlarmDusk, FarNightCity, FarOceanMoon, FarStageRings, FarPolarAurora,
  NearDebrisStreaks, NearEdgeSilhouettes, NearDustMotes, NearSpray, NearBokehSparks, NearSnowStreaks,
  MidGround, VeilDust, SpeedArrow, EarthGlobe, DataCard, JetSilhouette, CarSilhouette, SonicCone, BarMeter,
} from './sets-common';

// ===================================================================== CHAPTER 0: THE STOP (S1..S12)

const earth_stopped_tilted = makeSet(
  (m, { t, id, sp }) => <FarSpaceLimb t={t} W={m.W} H={m.H} ground={m.ground} id={id} alarm={Boolean(sp.alarm ?? true)} tilt={-14} />,
  (m, { t, id, sp }) => {
    const tilt = typeof sp.tilt === 'number' ? sp.tilt : -2.6;
    const pulse = 0.5 + 0.5 * Math.sin(t * 0.22);
    return (
      <g>
        <MidGround W={m.W} H={m.H} ground={m.ground} fill="#1A1830" rim={PALETTE.cyan} tilt={tilt} cracks />
        <EarthGlobe x={m.hx} y={m.hy} r={m.vert ? 145 : 155} t={t} tilt={23.4} stopped id={id} />
        {/* Brake calipers clamping Earth's rotation */}
        <g transform={`translate(${m.hx} ${m.hy}) scale(${pop0(t)})`}>
          <Glow x={0} y={0} r={240} kind="red" o={0.35 + 0.2 * pulse} />
          {[-1, 1].map((side) => (
            <g key={side} transform={`translate(${side * (m.vert ? 156 : 168)} 0) scale(${side} 1)`}>
              <path d="M 0 -55 L 36 -42 L 36 42 L 0 55 L -16 32 L -16 -32 Z" fill={PALETTE.red} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
              <rect x={6} y={-24} width={14} height={48} rx={4} fill={PALETTE.gold} stroke={INK} strokeWidth={3} />
            </g>
          ))}
          <BrandChip x={0} y={m.vert ? 185 : 195} t={t} text="ROTATION: HALTED" color={PALETTE.red} />
        </g>
        {/* Flying eastward rocks & speed lines already visible at Frame 0 */}
        {[0, 1, 2, 3, 4].map((i) => {
          const sx = ((i * 340 + t * 18) % (m.W + 300)) - 150;
          const sy = m.ground - 55 - (i % 3) * 75;
          return (
            <g key={i} transform={`translate(${sx} ${sy})`}>
              <line x1={-110} y1={0} x2={0} y2={0} stroke={i % 2 ? PALETTE.gold : PALETTE.cyan} strokeWidth={4} strokeLinecap="round" opacity={0.72} />
              <polygon points="-14,-10 12,-14 20,4 -4,14" fill="#3B3D5E" stroke={INK} strokeWidth={3.5} />
            </g>
          );
        })}
        <SpeedArrow x={m.rx} y={m.hy - 30} w={m.vert ? 200 : 280} t={t} color={PALETTE.gold} label="EASTWARD" />
        <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} hx={m.hx} hy={m.hy} veil={0.3} seed={11} />
      </g>
    );
  },
  (m, { t }) => <NearDebrisStreaks t={t} W={m.W} H={m.H} />,
);

const one_second_clock = makeSet(
  (m, { t, id, sp }) => <FarAlarmDusk t={t} W={m.W} H={m.H} ground={m.ground} id={id} alarm={typeof sp.alarm === 'number' ? sp.alarm : 0.85} />,
  (m, { t, len, p, id }) => {
    const pulse = 0.5 + 0.5 * Math.sin(t * 0.28);
    return (
      <g>
        <path d={`M -1200 ${m.ground} L 180 ${m.ground - 110} L 540 ${m.ground - 60} L 1220 ${m.ground - 135} L ${m.W + 1200} ${m.ground} Z`} fill="#19132E" stroke={INK} strokeWidth={4} />
        <MidGround W={m.W} H={m.H} ground={m.ground} fill="#231838" rim={PALETTE.red} />
        <g transform={`translate(${m.hx} ${m.hy}) scale(${m.vert ? 1.55 : 1.75})`}>
          <Glow x={0} y={0} r={190} kind="red" o={0.4 + 0.25 * pulse} />
          <ClockProp t={t} len={len} p={p} pp={{ n: 1, alarm: true }} id={`${id}clk`} />
        </g>
        {/* Alarm beacons at outer left and right */}
        {[m.lx, m.rx].map((bx, i) => (
          <g key={i} transform={`translate(${bx} ${m.ground})`}>
            <rect x={-14} y={-145} width={28} height={145} fill="#282342" stroke={INK} strokeWidth={4} />
            <circle cx={0} cy={-160} r={20} fill={PALETTE.red} stroke={INK} strokeWidth={4} />
            <Glow x={0} y={-160} r={115} kind="red" o={0.4 + 0.35 * pulse} />
          </g>
        ))}
        <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} hx={m.hx} hy={m.hy} veil={0.38} seed={12} />
      </g>
    );
  },
  (m, { t }) => <NearEdgeSilhouettes t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const pip_flying_east = makeSet(
  (m, { t, id }) => <FarNightCity t={t} W={m.W} H={m.H} ground={m.ground} id={id} seed={13} />,
  (m, { t, p, id }) => {
    const arcX = lerp(m.W * 0.16, m.W * 0.86, easeOut(p));
    return (
      <g>
        <MidGround W={m.W} H={m.H} ground={m.ground} fill="#181B36" rim={PALETTE.cyan} />
        {/* Eastward launch trajectory parabola */}
        <path
          d={`M ${m.W * 0.14} ${m.ground - 35} Q ${m.hx} ${m.hy - 190} ${m.W * 0.88} ${m.hy - 30}`}
          fill="none"
          stroke={PALETTE.gold}
          strokeWidth={6}
          strokeDasharray="18 14"
        />
        <Glow x={arcX} y={m.hy - 75} r={160} kind="warm" o={0.45} />
        <SpeedArrow x={m.hx + 90} y={m.hy - 20} w={m.vert ? 260 : 380} t={t} color={PALETTE.gold} label="INERTIA EAST" />
        {[0.25, 0.5, 0.75].map((f, i) => (
          <circle key={i} cx={lerp(m.W * 0.16, m.W * 0.86, f)} cy={m.hy - 90 + Math.sin(f * Math.PI) * -45} r={10} fill={PALETTE.cyan} stroke={INK} strokeWidth={3.5} />
        ))}
        <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={14} />
      </g>
    );
  },
  (m, { t }) => <NearDustMotes t={t} W={m.W} H={m.H} seed={15} />,
);

const loose_objects_east = makeSet(
  (m, { t, id }) => <FarOceanMoon t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, id }) => {
    const shift = (t * 9) % (m.W * 0.65);
    return (
      <g>
        <rect x={-1400} y={m.ground - 65} width={m.W + 2800} height={85} fill="#1E7B8C" stroke={INK} strokeWidth={4} />
        <path d={`M -1200 ${m.ground - 40} Q 300 ${m.ground - 56} 900 ${m.ground - 36} T ${m.W + 1200} ${m.ground - 42}`} fill="none" stroke={PALETTE.cream} strokeWidth={4} opacity={0.65} />
        <MidGround W={m.W} H={m.H} ground={m.ground} fill="#25354B" rim={PALETTE.cyan} />
        {/* Loose crates, boulders, traffic cones, cars launched east */}
        {[0, 1, 2, 3].map((i) => {
          const ox = ((m.W * 0.12 + i * 240 + shift) % (m.W * 0.82)) + m.W * 0.08;
          const oy = m.hy - 30 + (i % 2) * 85;
          return (
            <g key={i} transform={`translate(${ox} ${oy}) rotate(${t * 2 + i * 25})`}>
              <line x1={-120} y1={0} x2={-28} y2={0} stroke={PALETTE.gold} strokeWidth={3.5} strokeLinecap="round" opacity={0.7} />
              {i % 2 === 0 ? (
                <rect x={-26} y={-26} width={52} height={52} rx={8} fill="#D97C3A" stroke={INK} strokeWidth={4} />
              ) : (
                <polygon points="-24,18 0,-28 24,18" fill={PALETTE.orange} stroke={INK} strokeWidth={4} />
              )}
            </g>
          );
        })}
        <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={16} />
      </g>
    );
  },
  (m, { t }) => <NearSpray t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const cars_ocean_air = makeSet(
  (m, { t, id }) => <FarStageRings t={t} W={m.W} H={m.H} ground={m.ground} id={id} color={PALETTE.gold} />,
  (m, { t, p, id }) => {
    const items = [
      { title: 'CARS', val: 'AIRBORNE', col: PALETTE.orange },
      { title: 'OCEANS', val: 'SURGING', col: PALETTE.cyan },
      { title: 'AIR', val: 'SUPERSONIC', col: PALETTE.sky },
      { title: 'YOU', val: `${countUp(p, 1674)} KM/H`, col: PALETTE.gold },
    ];
    return (
      <g>
        <MidGround W={m.W} H={m.H} ground={m.ground} fill="#141328" rim={PALETTE.gold} />
        {items.map((it, i) => {
          const cx = m.vert ? (i % 2 === 0 ? m.W * 0.27 : m.W * 0.67) : m.W * (0.18 + i * 0.21);
          const cy = m.vert ? m.hy - 90 + Math.floor(i / 2) * 165 : m.hy - 20;
          return <DataCard key={i} x={cx} y={cy} w={m.vert ? 290 : 250} h={124} t={t} delay={i * 4} title={it.title} value={it.val} color={it.col} />;
        })}
        <SpeedArrow x={m.hx} y={m.hy + (m.vert ? 180 : 120)} w={320} t={t} color={PALETTE.gold} />
        <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.28} seed={17} />
      </g>
    );
  },
  (m, { t }) => <NearBokehSparks t={t} W={m.W} H={m.H} />,
);

const speedometer_climbing = makeSet(
  (m, { t, id }) => <FarPolarAurora t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, len, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#162F48" rim="#7CF2FF" />
      <g transform={`translate(${m.hx} ${m.hy}) scale(${m.vert ? 1.5 : 1.7})`}>
        <SpeedometerProp t={t} len={len} p={p} pp={{ n: 1674, max: 2000, unit: 'KM/H' }} id={`${id}spd`} />
      </g>
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={18} />
    </g>
  ),
  (m, { t }) => <NearSnowStreaks t={t} W={m.W} H={m.H} />,
);

const shocked_speed_lines = makeSet(
  (m, { t, id }) => <FarSpaceLimb t={t} W={m.W} H={m.H} ground={m.ground} id={id} alarm tilt={-8} />,
  (m, { t, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#16142A" rim={PALETTE.gold} />
      {Array.from({ length: 16 }).map((_, i) => {
        const y = m.H * 0.25 + i * 28;
        const x = ((t * (20 + (i % 4) * 5) + i * 190) % (m.W + 500)) - 250;
        const col = i % 3 === 0 ? PALETTE.red : i % 2 === 0 ? PALETTE.gold : PALETTE.cyan;
        return <line key={i} x1={x} y1={y} x2={x + 210} y2={y} stroke={col} strokeWidth={5} strokeLinecap="round" opacity={0.62} />;
      })}
      <DataCard x={m.hx} y={m.hy} w={360} h={148} t={t} title="SURFACE VELOCITY" value={`${countUp(p, 1674)} KM/H`} color={PALETTE.gold} sub="EQUATORIAL SPEED" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={19} />
    </g>
  ),
  (m, { t }) => <NearDebrisStreaks t={t} W={m.W} H={m.H} />,
);

const standing_still_speed = makeSet(
  (m, { t, id }) => <FarAlarmDusk t={t} W={m.W} H={m.H} ground={m.ground} id={id} alarm={0.45} />,
  (m, { t, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#1E1833" rim="#9EB4F0" />
      <DataCard x={m.lx + (m.vert ? -20 : 0)} y={m.hy - 30} w={250} h={116} t={t} title="FELT SPEED" value="0 KM/H" color={PALETTE.cyan} />
      <DataCard x={m.rx - (m.vert ? 40 : 0)} y={m.hy - 30} w={280} h={116} t={t} delay={6} title="REAL SPEED" value={`${countUp(p, 1674)} KM/H`} color={PALETTE.red} />
      {/* Hidden glowing conveyor belt underneath the floor rim */}
      <g transform={`translate(0 ${m.ground + 52})`}>
        <rect x={-200} y={-28} width={m.W + 400} height={56} fill="#100D1E" stroke={INK} strokeWidth={4} />
        {Array.from({ length: 14 }).map((_, i) => {
          const cx = ((i * 180 + t * 8) % (m.W + 300)) - 150;
          return <polygon key={i} points={`${cx},-14 ${cx + 28},0 ${cx},14 ${cx - 12},14 ${cx + 14},0 ${cx - 12},-14`} fill={PALETTE.gold} opacity={0.8} />;
        })}
      </g>
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.34} seed={20} />
    </g>
  ),
  (m, { t }) => <NearEdgeSilhouettes t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const jet_below_speed = makeSet(
  (m, { t, id }) => <FarNightCity t={t} W={m.W} H={m.H} ground={m.ground} id={id} seed={21} />,
  (m, { t, id }) => {
    const jx = lerp(m.W * 0.18, m.W * 0.56, easeInOut(clamp(t / 110)));
    return (
      <g>
        <MidGround W={m.W} H={m.H} ground={m.ground} fill="#181A34" rim={PALETTE.cyan} />
        <JetSilhouette x={jx} y={m.hy + 65} s={1.15} t={t} />
        <BrandChip x={jx} y={m.hy + 125} t={t} text="AIRLINER: 900 KM/H" color={PALETTE.cyan} />
        <SpeedArrow x={m.hx + 40} y={m.hy - 85} w={m.vert ? 300 : 480} t={t} color={PALETTE.gold} label="EARTH SPIN: 1,674 KM/H" />
        <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={22} />
      </g>
    );
  },
  (m, { t }) => <NearDustMotes t={t} W={m.W} H={m.H} seed={23} />,
);

const supersonic_ring = makeSet(
  (m, { t, id }) => <FarOceanMoon t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, id }) => (
    <g>
      <rect x={-1400} y={m.ground - 55} width={m.W + 2800} height={75} fill="#196D82" stroke={INK} strokeWidth={4} />
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#1E4158" rim={PALETTE.cyan} />
      <SonicCone x={m.hx} y={m.hy - 15} w={m.vert ? 340 : 460} h={m.vert ? 220 : 250} t={t} mach="MACH 1.37  (1,674 KM/H)" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={24} />
    </g>
  ),
  (m, { t }) => <NearSpray t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const single_second_snap = makeSet(
  (m, { t, id }) => <FarStageRings t={t} W={m.W} H={m.H} ground={m.ground} id={id} color={PALETTE.red} />,
  (m, { t, len, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#16142A" rim={PALETTE.red} />
      <g transform={`translate(${m.hx} ${m.hy - 45}) scale(${m.vert ? 1.15 : 1.3})`}>
        <ClockProp t={t} len={len} p={p} pp={{ n: 1, alarm: true }} id={`${id}s1`} />
      </g>
      <BarMeter x={m.hx} y={m.hy + 125} w={m.vert ? 380 : 520} label="STOP DURATION" valueText="1.00 SECOND" frac={1} t={t} p={p} color={PALETTE.red} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={25} />
    </g>
  ),
  (m, { t }) => <NearBokehSparks t={t} W={m.W} H={m.H} />,
);

const guess_speed_cards = makeSet(
  (m, { t, id }) => <FarPolarAurora t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, id }) => {
    const cards = [
      { title: 'SLOW?', val: '100 KM/H', col: PALETTE.cyan },
      { title: 'FAST?', val: '500 KM/H', col: PALETTE.orange },
      { title: 'REAL!', val: '1,674 KM/H', col: PALETTE.gold },
    ];
    return (
      <g>
        <MidGround W={m.W} H={m.H} ground={m.ground} fill="#16304B" rim="#86F2FF" />
        {cards.map((c, i) => {
          const cx = m.vert ? m.hx : m.W * (0.24 + i * 0.26);
          const cy = m.vert ? m.hy - 135 + i * 135 : m.hy - 20;
          return <DataCard key={i} x={cx} y={cy} w={m.vert ? 330 : 280} h={114} t={t} delay={i * 7} title={c.title} value={c.val} color={c.col} />;
        })}
        <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={26} />
      </g>
    );
  },
  (m, { t }) => <NearSnowStreaks t={t} W={m.W} H={m.H} />,
);

// ===================================================================== CHAPTER 1: YOU KEEP MOVING (S13..S24)

const not_into_space = makeSet(
  (m, { t, id }) => <FarSpaceLimb t={t} W={m.W} H={m.H} ground={m.ground} id={id} tilt={-6} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#171730" rim={PALETTE.cyan} />
      {/* Upward red-crossed arrow vs horizontal green-gold tangent arrow */}
      <g transform={`translate(${m.lx + 60} ${m.hy}) scale(${pop0(t)})`}>
        <polygon points="-22,80 -22,-60 -46,-60 0,-120 46,-60 22,-60 22,80" fill="#3B2138" stroke={PALETTE.red} strokeWidth={4} />
        <line x1={-44} y1={-44} x2={44} y2={44} stroke={PALETTE.red} strokeWidth={9} strokeLinecap="round" />
        <line x1={44} y1={-44} x2={-44} y2={44} stroke={PALETTE.red} strokeWidth={9} strokeLinecap="round" />
        <BrandChip x={0} y={115} t={t} text="NOT UP" color={PALETTE.red} />
      </g>
      <SpeedArrow x={m.rx - 40} y={m.hy} w={m.vert ? 240 : 340} t={t} color={PALETTE.green} label="TANGENT EAST" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={27} />
    </g>
  ),
  (m, { t }) => <NearDebrisStreaks t={t} W={m.W} H={m.H} />,
);

const no_float_up = makeSet(
  (m, { t, id }) => <FarAlarmDusk t={t} W={m.W} H={m.H} ground={m.ground} id={id} alarm={0.4} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#1B1632" rim="#9FB6F0" />
      {/* Downward gravity anchor arrows */}
      {[-1, 0, 1].map((i) => {
        const ax = m.hx + i * (m.vert ? 150 : 220);
        const bob = Math.sin(t * 0.14 + i) * 8;
        return (
          <g key={i} transform={`translate(${ax} ${m.hy - 30 + bob})`}>
            <Glow x={0} y={0} r={120} kind="cool" o={0.3} />
            <polygon points="-18,-80 18,-80 18,30 42,30 0,88 -42,30 -18,30" fill={PALETTE.cyan} stroke={INK} strokeWidth={4} />
          </g>
        );
      })}
      <BrandChip x={m.hx} y={m.hy + 100} t={t} text="GRAVITY STILL HOLDS: 9.8 M/S²" color={PALETTE.cyan} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.36} seed={28} />
    </g>
  ),
  (m, { t }) => <NearEdgeSilhouettes t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const sideways_east_arrow = makeSet(
  (m, { t, id }) => <FarNightCity t={t} W={m.W} H={m.H} ground={m.ground} id={id} seed={29} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#181934" rim={PALETTE.gold} />
      {/* Illuminated Compass Rose */}
      <g transform={`translate(${m.lx + 40} ${m.hy - 15}) scale(${pop0(t)})`}>
        <circle cx={0} cy={0} r={88} fill="#121126" stroke={PALETTE.cyan} strokeWidth={4} />
        <polygon points="0,-72 16,-16 72,0 16,16 0,72 -16,16 -72,0 -16,-16" fill="#2A345C" stroke={INK} strokeWidth={3.5} />
        <polygon points="16,-16 84,0 16,16" fill={PALETTE.gold} stroke={INK} strokeWidth={3.5} />
        <BrandLabel x={0} y={-98} t={t} text="N" size={24} color={PALETTE.cream} />
        <BrandLabel x={106} y={8} t={t} text="E" size={28} color={PALETTE.gold} />
      </g>
      <SpeedArrow x={m.rx - 40} y={m.hy - 15} w={m.vert ? 260 : 420} t={t} color={PALETTE.gold} label="090° EASTWARD" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={30} />
    </g>
  ),
  (m, { t }) => <NearDustMotes t={t} W={m.W} H={m.H} seed={31} />,
);

const ground_carrying_you = makeSet(
  (m, { t, id }) => <FarOceanMoon t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#17384D" rim={PALETTE.cyan} />
      {/* Conveyor rollers inside the ground plane */}
      <g transform={`translate(0 ${m.ground + 56})`}>
        <rect x={-100} y={-36} width={m.W + 200} height={72} fill="#112236" stroke={INK} strokeWidth={4} />
        {Array.from({ length: 10 }).map((_, i) => {
          const rx = m.W * 0.08 + i * (m.W * 0.095);
          return (
            <g key={i} transform={`translate(${rx} 0) rotate(${t * 5})`}>
              <circle cx={0} cy={0} r={24} fill="#254C6B" stroke={PALETTE.cyan} strokeWidth={3.5} />
              <line x1={-16} y1={0} x2={16} y2={0} stroke={PALETTE.gold} strokeWidth={3.5} />
              <line x1={0} y1={-16} x2={0} y2={16} stroke={PALETTE.gold} strokeWidth={3.5} />
            </g>
          );
        })}
      </g>
      <SpeedArrow x={m.hx} y={m.hy - 10} w={m.vert ? 320 : 460} t={t} color={PALETTE.cyan} label="GROUND CONVEYOR" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={32} />
    </g>
  ),
  (m, { t }) => <NearSpray t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const everyday_rotation = makeSet(
  (m, { t, id }) => <FarStageRings t={t} W={m.W} H={m.H} ground={m.ground} id={id} color={PALETTE.cyan} />,
  (m, { t, id }) => {
    const sweep = (t * 2.4) % 360;
    return (
      <g>
        <MidGround W={m.W} H={m.H} ground={m.ground} fill="#13152E" rim={PALETTE.cyan} />
        <EarthGlobe x={m.hx} y={m.hy - 10} r={115} t={t} tilt={23.4} id={id} />
        <g transform={`translate(${m.hx} ${m.hy - 10})`}>
          <circle cx={0} cy={0} r={168} fill="none" stroke={PALETTE.gold} strokeWidth={4} strokeDasharray="16 10" />
          <g transform={`rotate(${sweep})`}>
            <circle cx={168} cy={0} r={14} fill={PALETTE.gold} stroke={INK} strokeWidth={3.5} />
          </g>
        </g>
        <DataCard x={m.rx} y={m.hy - 10} w={250} h={114} t={t} title="EVERY DAY" value="24 HOURS" color={PALETTE.cyan} />
        <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={33} />
      </g>
    );
  },
  (m, { t }) => <NearBokehSparks t={t} W={m.W} H={m.H} />,
);

const smooth_rotation_calm = makeSet(
  (m, { t, id }) => <FarPolarAurora t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#16304B" rim="#8CF4FF" />
      {/* Flat-line zero acceleration readout + calm glass of water on pedestal */}
      <g transform={`translate(${m.hx} ${m.hy}) scale(${pop0(t)})`}>
        <rect x={-190} y={-85} width={380} height={135} rx={18} fill={PALETTE.pill} opacity={0.92} stroke={PALETTE.green} strokeWidth={4} />
        <line x1={-155} y1={-10} x2={155} y2={-10} stroke={PALETTE.green} strokeWidth={5} />
        <circle cx={((t * 4) % 300) - 150} cy={-10} r={9} fill={PALETTE.cream} stroke={INK} strokeWidth={3} />
        <text y={-44} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.pillSub} letterSpacing={2}>
          CHANGE IN SPEED
        </text>
        <text y={32} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={28} fill={PALETTE.green}>
          ΔV = 0  (SMOOTH)
        </text>
      </g>
      {/* Calm glass of water */}
      <g transform={`translate(${m.rx - 20} ${m.ground})`}>
        <rect x={-36} y={-95} width={72} height={95} rx={6} fill="#1C3D5C" stroke={INK} strokeWidth={4} />
        <rect x={-30} y={-62} width={60} height={56} fill="#36B8C8" opacity={0.85} />
        <line x1={-30} y1={-62} x2={30} y2={-62} stroke={PALETTE.cream} strokeWidth={4} />
      </g>
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.28} seed={34} />
    </g>
  ),
  (m, { t }) => <NearSnowStreaks t={t} W={m.W} H={m.H} />,
);

const air_moving_together = makeSet(
  (m, { t, id }) => <FarSpaceLimb t={t} W={m.W} H={m.H} ground={m.ground} id={id} tilt={-8} />,
  (m, { t, len, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#171936" rim={PALETTE.cyan} />
      {[-1, 0, 1].map((i) => (
        <g key={i} transform={`translate(${m.hx + (i - 0.5) * 180} ${m.hy - 50 + i * 70}) scale(0.9)`}>
          <WindProp t={t} len={len} p={p} pp={{}} id={`${id}w${i}`} />
        </g>
      ))}
      <DataCard x={m.hx} y={m.hy + 125} w={360} h={104} t={t} title="LOCKED TOGETHER" value="GROUND + AIR = 1,674" color={PALETTE.cyan} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={35} />
    </g>
  ),
  (m, { t }) => <NearDebrisStreaks t={t} W={m.W} H={m.H} />,
);

const ride_ends_suddenly = makeSet(
  (m, { t, id }) => <FarAlarmDusk t={t} W={m.W} H={m.H} ground={m.ground} id={id} alarm={0.95} />,
  (m, { t, id }) => {
    const shk = settle(t, 10, 2.2, 12);
    return (
      <g>
        <MidGround W={m.W} H={m.H} ground={m.ground} fill="#28162C" rim={PALETTE.red} cracks />
        <g transform={`translate(${m.hx + shk} ${m.hy}) scale(${pop0(t)})`}>
          <Glow x={0} y={0} r={220} kind="red" o={0.65} />
          <polygon points="-140,-55 140,-55 165,0 140,55 -140,55 -165,0" fill={PALETTE.red} stroke={INK} strokeWidth={4} />
          <text y={14} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={44} fill={PALETTE.cream} stroke={INK} strokeWidth={6} paintOrder="stroke">
            GROUND STOPS
          </text>
        </g>
        <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.36} seed={36} />
      </g>
    );
  },
  (m, { t }) => <NearEdgeSilhouettes t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const body_keeps_speed = makeSet(
  (m, { t, id }) => <FarNightCity t={t} W={m.W} H={m.H} ground={m.ground} id={id} seed={37} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#181934" rim={PALETTE.gold} />
      {[0, 1, 2, 3].map((i) => {
        const x = m.lx + i * (m.vert ? 115 : 170) + ((t * 4) % 45);
        return (
          <g key={i} transform={`translate(${x} ${m.hy - 20})`} opacity={0.3 + i * 0.22}>
            <circle cx={0} cy={0} r={42} fill="none" stroke={PALETTE.cyan} strokeWidth={4} />
            <polygon points="36,-18 76,0 36,18" fill={PALETTE.gold} stroke={INK} strokeWidth={3} />
          </g>
        );
      })}
      <BrandChip x={m.hx} y={m.hy + 85} t={t} text="MOMENTUM PRESERVED" color={PALETTE.gold} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={38} />
    </g>
  ),
  (m, { t }) => <NearDustMotes t={t} W={m.W} H={m.H} seed={39} />,
);

const inertia_label = makeSet(
  (m, { t, id }) => <FarOceanMoon t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, id }) => {
    const slide = easeOut(clamp(t / 55)) * 180;
    return (
      <g>
        <MidGround W={m.W} H={m.H} ground={m.ground} fill="#163B52" rim={PALETTE.cyan} />
        <DataCard x={m.hx} y={m.hy - 40} w={360} h={136} t={t} title="PHYSICS LAW #1" value="INERTIA" color={PALETTE.gold} sub="OBJECTS IN MOTION STAY IN MOTION" />
        {/* Heavy sliding momentum block */}
        <g transform={`translate(${m.lx + slide} ${m.ground - 38})`}>
          <rect x={-48} y={-38} width={96} height={76} rx={10} fill={PALETTE.orange} stroke={INK} strokeWidth={4} />
          <line x1={-120} y1={18} x2={-58} y2={18} stroke={PALETTE.cyan} strokeWidth={4} />
          <line x1={-100} y1={-8} x2={-58} y2={-8} stroke={PALETTE.gold} strokeWidth={4} />
        </g>
        <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={40} />
      </g>
    );
  },
  (m, { t }) => <NearSpray t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const seatbelt_lesson = makeSet(
  (m, { t, id }) => <FarStageRings t={t} W={m.W} H={m.H} ground={m.ground} id={id} color={PALETTE.gold} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#14142B" rim={PALETTE.gold} />
      <CarSilhouette x={m.hx - 40} y={m.ground - 36} s={1.55} color={PALETTE.cyan} />
      {/* Seatbelt buckle & strap schematic above */}
      <g transform={`translate(${m.hx} ${m.hy - 30}) scale(${pop0(t)})`}>
        <rect x={-160} y={-22} width={320} height={44} rx={10} fill="#25294A" stroke={INK} strokeWidth={4} />
        <rect x={-32} y={-32} width={64} height={64} rx={10} fill={PALETTE.gold} stroke={INK} strokeWidth={4} />
        <rect x={-14} y={-14} width={28} height={28} rx={4} fill={PALETTE.red} stroke={INK} strokeWidth={3} />
      </g>
      <BrandChip x={m.hx} y={m.hy + 65} t={t} text="SEATBELT = SAFETY" color={PALETTE.green} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={41} />
    </g>
  ),
  (m, { t }) => <NearBokehSparks t={t} W={m.W} H={m.H} />,
);

const planet_seatbelt_gone = makeSet(
  (m, { t, id }) => <FarPolarAurora t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, id }) => {
    const gap = 22 + easeOut(clamp(t / 30)) * 68;
    return (
      <g>
        <MidGround W={m.W} H={m.H} ground={m.ground} fill="#16304B" rim={PALETTE.red} />
        {/* Unlatched snapping seatbelt buckle */}
        <g transform={`translate(${m.hx} ${m.hy - 20}) scale(${pop0(t)})`}>
          <Glow x={0} y={0} r={190} kind="red" o={0.48} />
          <g transform={`translate(${-gap} 0) rotate(-10)`}>
            <rect x={-110} y={-24} width={110} height={48} rx={8} fill="#36426B" stroke={INK} strokeWidth={4} />
            <rect x={-6} y={-16} width={34} height={32} rx={4} fill={PALETTE.gold} stroke={INK} strokeWidth={4} />
          </g>
          <g transform={`translate(${gap} 0) rotate(10)`}>
            <rect x={0} y={-32} width={88} height={64} rx={10} fill={PALETTE.red} stroke={INK} strokeWidth={4} />
          </g>
          <BrandChip x={0} y={100} t={t} text="NO SEATBELT LEFT" color={PALETTE.red} />
        </g>
        <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={42} />
      </g>
    );
  },
  (m, { t }) => <NearSnowStreaks t={t} W={m.W} H={m.H} />,
);

export const SETS_A: Registry['sets'] = {
  earth_stopped_tilted,
  one_second_clock,
  pip_flying_east,
  loose_objects_east,
  cars_ocean_air,
  speedometer_climbing,
  shocked_speed_lines,
  standing_still_speed,
  jet_below_speed,
  supersonic_ring,
  single_second_snap,
  guess_speed_cards,
  not_into_space,
  no_float_up,
  sideways_east_arrow,
  ground_carrying_you,
  everyday_rotation,
  smooth_rotation_calm,
  air_moving_together,
  ride_ends_suddenly,
  body_keeps_speed,
  inertia_label,
  seatbelt_lesson,
  planet_seatbelt_gone,
};
