import React from 'react';
import { Registry } from './render';
import { clamp, easeOut, lerp } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { BrandChip, PALETTE, FONTS } from '../../brand';
import { ClockProp, PinProp, SpeedometerProp } from './props';
import {
  INK, makeSet, pop0, countUp, FarSpaceLimb, FarAlarmDusk, FarNightCity, FarOceanMoon, FarStageRings, FarPolarAurora,
  NearDebrisStreaks, NearEdgeSilhouettes, NearDustMotes, NearSpray, NearBokehSparks, NearSnowStreaks,
  MidGround, VeilDust, SpeedArrow, EarthGlobe, DataCard, BarMeter, JetSilhouette, SonicCone,
} from './sets-common';

// ===================================================================== CHAPTER 2: EQUATOR (S25..S36)

const equator_worst_seat = makeSet(
  (m, { t, id }) => <FarSpaceLimb t={t} W={m.W} H={m.H} ground={m.ground} id={id} alarm tilt={-10} />,
  (m, { t, id }) => {
    const pulse = 0.5 + 0.5 * Math.sin(t * 0.2);
    return (
      <g>
        <MidGround W={m.W} H={m.H} ground={m.ground} fill="#1A1630" rim={PALETTE.red} />
        <EarthGlobe x={m.hx} y={m.hy} r={145} t={t} tilt={23.4} stopped id={id} />
        <g transform={`translate(${m.hx} ${m.hy})`}>
          <circle cx={0} cy={0} r={168 + pulse * 14} fill="none" stroke={PALETTE.red} strokeWidth={4} opacity={0.7} />
          <BrandChip x={0} y={190} t={t} text="0° EQUATOR — MAX SPEED" color={PALETTE.red} />
        </g>
        <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.34} seed={43} />
      </g>
    );
  },
  (m, { t }) => <NearDebrisStreaks t={t} W={m.W} H={m.H} />,
);

const equator_long_circle = makeSet(
  (m, { t, id }) => <FarAlarmDusk t={t} W={m.W} H={m.H} ground={m.ground} id={id} alarm={0.5} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#1E1633" rim={PALETTE.gold} />
      {/* Wide equatorial orbit loop vs smaller polar loop */}
      <g transform={`translate(${m.hx} ${m.hy}) scale(${pop0(t)})`}>
        <ellipse cx={0} cy={25} rx={m.vert ? 260 : 340} ry={66} fill="none" stroke={PALETTE.gold} strokeWidth={7} />
        <ellipse cx={0} cy={-80} rx={120} ry={26} fill="none" stroke={PALETTE.cyan} strokeWidth={4} strokeDasharray="10 8" />
        <circle cx={Math.cos(t * 0.08) * (m.vert ? 260 : 340)} cy={25 + Math.sin(t * 0.08) * 66} r={14} fill={PALETTE.red} stroke={INK} strokeWidth={3.5} />
        <BrandChip x={0} y={125} t={t} text="LARGEST DAILY CIRCLE" color={PALETTE.gold} />
      </g>
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.34} seed={44} />
    </g>
  ),
  (m, { t }) => <NearEdgeSilhouettes t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const equator_circumference = makeSet(
  (m, { t, id }) => <FarNightCity t={t} W={m.W} H={m.H} ground={m.ground} id={id} seed={45} />,
  (m, { t, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#181934" rim={PALETTE.gold} />
      <EarthGlobe x={m.lx + 60} y={m.hy - 15} r={120} t={t} tilt={16} id={id} />
      <DataCard x={m.rx - 40} y={m.hy - 15} w={320} h={142} t={t} title="CIRCUMFERENCE" value={`${countUp(p, 40075).toLocaleString()} KM`} color={PALETTE.gold} sub="PER 24-HOUR TURN" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={46} />
    </g>
  ),
  (m, { t }) => <NearDustMotes t={t} W={m.W} H={m.H} seed={47} />,
);

const equator_speed_counter = makeSet(
  (m, { t, len, p, id }) => <FarOceanMoon t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, len, p, id }) => (
    <g>
      <rect x={-1400} y={m.ground - 55} width={m.W + 2800} height={70} fill="#1A6E82" stroke={INK} strokeWidth={4} />
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#1D3D54" rim={PALETTE.gold} />
      <g transform={`translate(${m.hx} ${m.hy - 10}) scale(${m.vert ? 1.55 : 1.75})`}>
        <SpeedometerProp t={t} len={len} p={p} pp={{ n: 1674, max: 2000, unit: 'KM/H EQUATOR' }} id={`${id}eqs`} />
      </g>
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={48} />
    </g>
  ),
  (m, { t }) => <NearSpray t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const eastward_speed_arrow = makeSet(
  (m, { t, id }) => <FarStageRings t={t} W={m.W} H={m.H} ground={m.ground} id={id} color={PALETTE.gold} />,
  (m, { t, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#15142C" rim={PALETTE.gold} />
      {[-1, 0, 1].map((i) => (
        <SpeedArrow key={i} x={m.hx + i * 25} y={m.hy - 75 + i * 85} w={m.vert ? 320 : 480} t={t + i * 8} color={i === 0 ? PALETTE.gold : PALETTE.orange} />
      ))}
      <DataCard x={m.hx} y={m.hy + 150} w={310} h={96} t={t} title="BEARING 090° E" value={`${countUp(p, 1674)} KM/H`} color={PALETTE.gold} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.28} seed={49} />
    </g>
  ),
  (m, { t }) => <NearBokehSparks t={t} W={m.W} H={m.H} />,
);

const metres_per_second = makeSet(
  (m, { t, id }) => <FarPolarAurora t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, len, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#16304B" rim={PALETTE.cyan} />
      <g transform={`translate(${m.lx + 30} ${m.hy - 25}) scale(1.15)`}>
        <ClockProp t={t} len={len} p={p} pp={{ n: 1, alarm: false }} id={`${id}mps`} />
      </g>
      <BarMeter x={m.rx - 70} y={m.hy - 30} w={m.vert ? 320 : 420} label="EVERY SECOND" valueText={`${countUp(p, 465)} METRES`} frac={0.93} t={t} p={p} color={PALETTE.cyan} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={50} />
    </g>
  ),
  (m, { t }) => <NearSnowStreaks t={t} W={m.W} H={m.H} />,
);

const ground_misses_distance = makeSet(
  (m, { t, id }) => <FarSpaceLimb t={t} W={m.W} H={m.H} ground={m.ground} id={id} alarm tilt={-6} />,
  (m, { t, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#181730" rim={PALETTE.red} />
      <DataCard x={m.lx + 40} y={m.hy - 20} w={230} h={116} t={t} title="GROUND" value="0 M" color={PALETTE.red} sub="FROZEN" />
      <DataCard x={m.rx - 40} y={m.hy - 20} w={250} h={116} t={t} delay={6} title="YOU" value={`+${countUp(p, 465)} M`} color={PALETTE.gold} sub="EASTWARD" />
      <line x1={m.lx + 165} y1={m.hy - 20} x2={m.rx - 175} y2={m.hy - 20} stroke={PALETTE.gold} strokeWidth={5} strokeDasharray="12 10" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={51} />
    </g>
  ),
  (m, { t }) => <NearDebrisStreaks t={t} W={m.W} H={m.H} />,
);

const missed_metres_ruler = makeSet(
  (m, { t, id }) => <FarAlarmDusk t={t} W={m.W} H={m.H} ground={m.ground} id={id} alarm={0.65} />,
  (m, { t, p, id }) => {
    const rw = m.vert ? 720 : 1200;
    const x0 = m.hx - rw / 2;
    const mark = rw * 0.93 * easeOut(clamp(p * 1.3));
    return (
      <g>
        <MidGround W={m.W} H={m.H} ground={m.ground} fill="#1E1633" rim={PALETTE.gold} />
        <g transform={`translate(${x0} ${m.hy}) scale(${pop0(t)})`}>
          <rect x={0} y={-32} width={rw} height={64} rx={12} fill="#141126" stroke={INK} strokeWidth={4} />
          <rect x={6} y={-24} width={Math.max(12, mark)} height={48} rx={8} fill={PALETTE.red} opacity={0.85} />
          {Array.from({ length: 11 }).map((_, i) => {
            const tx = (i / 10) * rw;
            return (
              <g key={i}>
                <line x1={tx} y1={-32} x2={tx} y2={-12} stroke={PALETTE.cream} strokeWidth={3} />
                <text x={tx} y={-44} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.cream}>
                  {`${i * 50}m`}
                </text>
              </g>
            );
          })}
          <BrandChip x={mark} y={62} t={t} text="465 M MISSED" color={PALETTE.gold} />
        </g>
        <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.34} seed={52} />
      </g>
    );
  },
  (m, { t }) => <NearEdgeSilhouettes t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const you_cover_distance = makeSet(
  (m, { t, id }) => <FarNightCity t={t} W={m.W} H={m.H} ground={m.ground} id={id} seed={53} />,
  (m, { t, p, id }) => {
    const px = lerp(m.W * 0.14, m.W * 0.86, easeOut(p));
    return (
      <g>
        <MidGround W={m.W} H={m.H} ground={m.ground} fill="#181A35" rim={PALETTE.gold} />
        <path d={`M ${m.W * 0.14} ${m.hy + 60} Q ${m.hx} ${m.hy - 140} ${m.W * 0.86} ${m.hy + 60}`} fill="none" stroke={PALETTE.gold} strokeWidth={6} strokeDasharray="16 12" />
        <Glow x={px} y={m.hy - 40} r={140} kind="warm" o={0.5} />
        <circle cx={px} cy={m.hy - 20} r={16} fill={PALETTE.gold} stroke={INK} strokeWidth={4} />
        <BrandChip x={m.hx} y={m.hy + 95} t={t} text="465 M ACROSS THE CITY" color={PALETTE.cyan} />
        <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={54} />
      </g>
    );
  },
  (m, { t }) => <NearDustMotes t={t} W={m.W} H={m.H} seed={55} />,
);

const through_wall_east = makeSet(
  (m, { t, id }) => <FarOceanMoon t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, p, id }) => {
    const burst = easeOut(clamp(p * 1.4));
    return (
      <g>
        <MidGround W={m.W} H={m.H} ground={m.ground} fill="#1B364C" rim={PALETTE.red} />
        {/* Shattering wall at east side */}
        <g transform={`translate(${m.hx + 110} ${m.ground})`}>
          <rect x={-26} y={-240} width={52} height={110} fill="#5C363B" stroke={INK} strokeWidth={4} />
          <rect x={-26} y={-55} width={52} height={55} fill="#5C363B" stroke={INK} strokeWidth={4} />
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={20 + burst * (75 + i * 35)}
              y={-180 + i * 28}
              width={32}
              height={20}
              rx={3}
              transform={`rotate(${burst * (25 + i * 18)})`}
              fill="#8D4949"
              stroke={INK}
              strokeWidth={3}
            />
          ))}
        </g>
        <SpeedArrow x={m.hx + 20} y={m.ground - 130} w={300} t={t} color={PALETTE.gold} />
        <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={56} />
      </g>
    );
  },
  (m, { t }) => <NearSpray t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const sound_speed_compare = makeSet(
  (m, { t, id }) => <FarStageRings t={t} W={m.W} H={m.H} ground={m.ground} id={id} color={PALETTE.cyan} />,
  (m, { t, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#14142C" rim={PALETTE.cyan} />
      <BarMeter x={m.hx} y={m.hy - 85} w={m.vert ? 400 : 540} label="SPEED OF SOUND" valueText="1,225 KM/H" frac={0.73} t={t} p={p} color={PALETTE.cyan} />
      <BarMeter x={m.hx} y={m.hy + 35} w={m.vert ? 400 : 540} label="EQUATOR THROW" valueText="1,674 KM/H" frac={1} t={t} p={p} color={PALETTE.red} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.28} seed={57} />
    </g>
  ),
  (m, { t }) => <NearBokehSparks t={t} W={m.W} H={m.H} />,
);

const fastest_thing_around = makeSet(
  (m, { t, id }) => <FarPolarAurora t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#16304B" rim={PALETTE.gold} />
      <BarMeter x={m.hx} y={m.hy - 105} w={m.vert ? 380 : 500} label="PASSENGER JET" valueText="900 KM/H" frac={0.54} t={t} p={p} color={PALETTE.sky} />
      <BarMeter x={m.hx} y={m.hy - 10} w={m.vert ? 380 : 500} label="SOUND" valueText="1,225 KM/H" frac={0.73} t={t} p={p} color={PALETTE.cyan} />
      <BarMeter x={m.hx} y={m.hy + 85} w={m.vert ? 380 : 500} label="YOU (EQUATOR)" valueText="1,674 KM/H" frac={1} t={t} p={p} color={PALETTE.gold} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={58} />
    </g>
  ),
  (m, { t }) => <NearSnowStreaks t={t} W={m.W} H={m.H} />,
);

// ===================================================================== CHAPTER 3: YOUR CITY (S37..S48)

const not_equator_map = makeSet(
  (m, { t, id }) => <FarSpaceLimb t={t} W={m.W} H={m.H} ground={m.ground} id={id} tilt={-8} />,
  (m, { t, len, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#151833" rim={PALETTE.cyan} />
      {/* Styled world grid map panel */}
      <g transform={`translate(${m.hx} ${m.hy - 15}) scale(${pop0(t)})`}>
        <rect x={m.vert ? -270 : -340} y={-135} width={m.vert ? 540 : 680} height={270} rx={20} fill="#10213D" stroke={PALETTE.cyan} strokeWidth={4} />
        <line x1={m.vert ? -250 : -320} y1={15} x2={m.vert ? 250 : 320} y2={15} stroke={PALETTE.gold} strokeWidth={4} />
        <line x1={m.vert ? -250 : -320} y1={-60} x2={m.vert ? 250 : 320} y2={-60} stroke={PALETTE.cyan} strokeWidth={2} strokeDasharray="8 6" opacity={0.5} />
        <g transform="translate(-140 -55) scale(0.55)"><PinProp t={t} len={len} p={p} pp={{ label: 'NYC' }} id={`${id}p1`} /></g>
        <g transform="translate(20 -78) scale(0.55)"><PinProp t={t} len={len} p={p} pp={{ label: 'LONDON' }} id={`${id}p2`} /></g>
        <g transform="translate(155 15) scale(0.55)"><PinProp t={t} len={len} p={p} pp={{ label: '0° EQ' }} id={`${id}p3`} /></g>
      </g>
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={59} />
    </g>
  ),
  (m, { t }) => <NearDebrisStreaks t={t} W={m.W} H={m.H} />,
);

const latitude_lines_globe = makeSet(
  (m, { t, id }) => <FarAlarmDusk t={t} W={m.W} H={m.H} ground={m.ground} id={id} alarm={0.45} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#1B1633" rim={PALETTE.cyan} />
      <EarthGlobe x={m.hx} y={m.hy} r={145} t={t} tilt={16} latLines highlightEq id={id} />
      <BrandChip x={m.lx + 20} y={m.hy - 50} t={t} text="51° N: 1,044" color={PALETTE.cyan} />
      <BrandChip x={m.rx - 20} y={m.hy + 30} t={t} text="0° EQ: 1,674" color={PALETTE.gold} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={60} />
    </g>
  ),
  (m, { t }) => <NearEdgeSilhouettes t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const shrinking_latitude_circle = makeSet(
  (m, { t, id }) => <FarNightCity t={t} W={m.W} H={m.H} ground={m.ground} id={id} seed={61} />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#171934" rim={PALETTE.cyan} />
      {/* Stacked perspective rings shrinking toward the pole */}
      <g transform={`translate(${m.hx} ${m.hy}) scale(${pop0(t)})`}>
        {[
          { y: 95, rx: 240, col: PALETTE.red },
          { y: 35, rx: 195, col: PALETTE.orange },
          { y: -25, rx: 135, col: PALETTE.gold },
          { y: -85, rx: 70, col: PALETTE.cyan },
          { y: -135, rx: 14, col: PALETTE.green },
        ].map((r, i) => (
          <ellipse key={i} cx={0} cy={r.y} rx={r.rx} ry={r.rx * 0.22} fill="none" stroke={r.col} strokeWidth={5} />
        ))}
        <BrandChip x={0} y={145} t={t} text="RINGS SHRINK NEAR POLES" color={PALETTE.cyan} />
      </g>
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={62} />
    </g>
  ),
  (m, { t }) => <NearDustMotes t={t} W={m.W} H={m.H} seed={63} />,
);

const same_turn_less_distance = makeSet(
  (m, { t, id }) => <FarOceanMoon t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, id }) => {
    const ang = (t * 2.5) % 360;
    return (
      <g>
        <MidGround W={m.W} H={m.H} ground={m.ground} fill="#163950" rim={PALETTE.cyan} />
        {[
          { x: m.lx + 50, r: 105, col: PALETTE.gold, lbl: 'EQUATOR: 40,075 KM' },
          { x: m.rx - 50, r: 58, col: PALETTE.cyan, lbl: 'NORTH: 25,000 KM' },
        ].map((c, i) => (
          <g key={i} transform={`translate(${c.x} ${m.hy - 15})`}>
            <circle cx={0} cy={0} r={c.r} fill="none" stroke={c.col} strokeWidth={6} />
            <line x1={0} y1={0} x2={Math.cos((ang * Math.PI) / 180) * c.r} y2={Math.sin((ang * Math.PI) / 180) * c.r} stroke={PALETTE.cream} strokeWidth={4} />
            <BrandChip x={0} y={145} t={t} text={c.lbl} color={c.col} />
          </g>
        ))}
        <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={64} />
      </g>
    );
  },
  (m, { t }) => <NearSpray t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const mercy_of_latitude = makeSet(
  (m, { t, id }) => <FarStageRings t={t} W={m.W} H={m.H} ground={m.ground} id={id} color={PALETTE.green} />,
  (m, { t, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#14162D" rim={PALETTE.green} />
      <BarMeter x={m.hx} y={m.hy - 105} w={m.vert ? 380 : 500} label="0° EQUATOR" valueText="1,674 KM/H" frac={1} t={t} p={p} color={PALETTE.red} />
      <BarMeter x={m.hx} y={m.hy - 10} w={m.vert ? 380 : 500} label="45° MID" valueText="1,184 KM/H" frac={0.71} t={t} p={p} color={PALETTE.gold} />
      <BarMeter x={m.hx} y={m.hy + 85} w={m.vert ? 380 : 500} label="90° POLES" valueText="0 KM/H" frac={0.04} t={t} p={p} color={PALETTE.green} />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.28} seed={65} />
    </g>
  ),
  (m, { t }) => <NearBokehSparks t={t} W={m.W} H={m.H} />,
);

const new_york_speed = makeSet(
  (m, { t, id }) => <FarPolarAurora t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, len, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#152B44" rim={PALETTE.cyan} />
      {/* NYC spire silhouette */}
      <g transform={`translate(${m.lx + 30} ${m.ground})`}>
        <rect x={-42} y={-230} width={84} height={230} fill="#1D2B4B" stroke={INK} strokeWidth={4} />
        <rect x={-24} y={-290} width={48} height={60} fill="#253860" stroke={INK} strokeWidth={4} />
        <line x1={0} y1={-290} x2={0} y2={-360} stroke={PALETTE.cyan} strokeWidth={5} />
        <Glow x={0} y={-360} r={80} kind="cool" o={0.6} />
      </g>
      <g transform={`translate(${m.rx - 50} ${m.hy - 15}) scale(1.25)`}>
        <SpeedometerProp t={t} len={len} p={p} pp={{ n: 1270, max: 2000, unit: 'KM/H NYC' }} id={`${id}ny`} />
      </g>
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={66} />
    </g>
  ),
  (m, { t }) => <NearSnowStreaks t={t} W={m.W} H={m.H} />,
);

const new_york_thrown = makeSet(
  (m, { t, id }) => <FarSpaceLimb t={t} W={m.W} H={m.H} ground={m.ground} id={id} alarm tilt={-10} />,
  (m, { t, len, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#171730" rim={PALETTE.gold} />
      <g transform={`translate(${m.lx + 40} ${m.hy + 35}) scale(0.95)`}>
        <PinProp t={t} len={len} p={p} pp={{ label: '40.7° N' }} id={`${id}nyp`} />
      </g>
      <SpeedArrow x={m.hx + 70} y={m.hy - 10} w={m.vert ? 260 : 420} t={t} color={PALETTE.gold} label="1,270 KM/H EAST" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={67} />
    </g>
  ),
  (m, { t }) => <NearDebrisStreaks t={t} W={m.W} H={m.H} />,
);

const london_speed_reveal = makeSet(
  (m, { t, id }) => <FarAlarmDusk t={t} W={m.W} H={m.H} ground={m.ground} id={id} alarm={0.65} />,
  (m, { t, len, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#1F1734" rim={PALETTE.gold} />
      {/* London clock tower silhouette */}
      <g transform={`translate(${m.lx + 40} ${m.ground})`}>
        <rect x={-34} y={-280} width={68} height={280} fill="#252142" stroke={INK} strokeWidth={4} />
        <polygon points="-40,-280 0,-365 40,-280" fill="#2F2952" stroke={INK} strokeWidth={4} />
        <circle cx={0} cy={-230} r={20} fill={PALETTE.gold} stroke={INK} strokeWidth={3.5} />
        <Glow x={0} y={-230} r={90} kind="warm" o={0.55} />
      </g>
      <DataCard x={m.rx - 50} y={m.hy - 20} w={300} h={132} t={t} title="LONDON (51.5° N)" value={`${countUp(p, 1044).toLocaleString()} KM/H`} color={PALETTE.gold} />
      <g transform={`translate(${m.hx} ${m.hy + 95}) scale(0.7)`}>
        <PinProp t={t} len={len} p={p} pp={{ label: 'LONDON' }} id={`${id}ldn`} />
      </g>
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.34} seed={68} />
    </g>
  ),
  (m, { t }) => <NearEdgeSilhouettes t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const faster_than_airliner = makeSet(
  (m, { t, id }) => <FarNightCity t={t} W={m.W} H={m.H} ground={m.ground} id={id} seed={69} london />,
  (m, { t, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#181934" rim={PALETTE.cyan} />
      <JetSilhouette x={m.lx + 110 + Math.sin(t * 0.08) * 20} y={m.hy + 55} s={1.1} t={t} />
      <BrandChip x={m.lx + 110} y={m.hy + 115} t={t} text="JET: 900 KM/H" color={PALETTE.cyan} />
      <SpeedArrow x={m.rx - 80} y={m.hy - 60} w={m.vert ? 260 : 380} t={t} color={PALETTE.gold} label="LONDON: 1,044 KM/H" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.32} seed={70} />
    </g>
  ),
  (m, { t }) => <NearDustMotes t={t} W={m.W} H={m.H} seed={71} />,
);

const near_sound_speed = makeSet(
  (m, { t, id }) => <FarOceanMoon t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, id }) => (
    <g>
      <rect x={-1400} y={m.ground - 55} width={m.W + 2800} height={70} fill="#1A6E82" stroke={INK} strokeWidth={4} />
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#1D3E56" rim={PALETTE.cyan} />
      <SonicCone x={m.hx} y={m.hy - 15} w={m.vert ? 320 : 420} h={210} t={t} mach="0.85 MACH — NEARLY SOUND" />
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={72} />
    </g>
  ),
  (m, { t }) => <NearSpray t={t} W={m.W} H={m.H} ground={m.ground} />,
);

const postcode_crash_speed = makeSet(
  (m, { t, id }) => <FarStageRings t={t} W={m.W} H={m.H} ground={m.ground} id={id} color={PALETTE.red} />,
  (m, { t, len, p, id }) => (
    <g>
      <MidGround W={m.W} H={m.H} ground={m.ground} fill="#15142C" rim={PALETTE.red} />
      <DataCard x={m.lx + 50} y={m.hy - 20} w={260} h={124} t={t} title="POSTCODE" value="51.5° N" color={PALETTE.cyan} sub="YOUR LATITUDE" />
      <line x1={m.lx + 185} y1={m.hy - 20} x2={m.rx - 155} y2={m.hy - 20} stroke={PALETTE.gold} strokeWidth={4} strokeDasharray="10 8" />
      <g transform={`translate(${m.rx - 40} ${m.hy - 20}) scale(1.2)`}>
        <SpeedometerProp t={t} len={len} p={p} pp={{ n: 1044, max: 2000, unit: 'IMPACT KM/H' }} id={`${id}pc`} />
      </g>
      <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={73} />
    </g>
  ),
  (m, { t }) => <NearBokehSparks t={t} W={m.W} H={m.H} />,
);

const choose_city_cards = makeSet(
  (m, { t, id }) => <FarPolarAurora t={t} W={m.W} H={m.H} ground={m.ground} id={id} />,
  (m, { t, id }) => {
    const cities = [
      { name: 'SINGAPORE', val: '1,674', col: PALETTE.red },
      { name: 'NEW YORK', val: '1,270', col: PALETTE.orange },
      { name: 'LONDON', val: '1,044', col: PALETTE.gold },
      { name: 'REYKJAVIK', val: '720', col: PALETTE.cyan },
    ];
    return (
      <g>
        <MidGround W={m.W} H={m.H} ground={m.ground} fill="#16304B" rim={PALETTE.cyan} />
        {cities.map((c, i) => {
          const cx = m.vert ? (i % 2 === 0 ? m.W * 0.27 : m.W * 0.67) : m.W * (0.17 + i * 0.22);
          const cy = m.vert ? m.hy - 70 + Math.floor(i / 2) * 150 : m.hy - 15;
          return <DataCard key={i} x={cx} y={cy} w={m.vert ? 290 : 250} h={120} t={t} delay={i * 5} title={c.name} value={`${c.val} KM/H`} color={c.col} />;
        })}
        <VeilDust t={t} W={m.W} H={m.H} ground={m.ground} id={id} veil={0.3} seed={74} />
      </g>
    );
  },
  (m, { t }) => <NearSnowStreaks t={t} W={m.W} H={m.H} />,
);

export const SETS_B: Registry['sets'] = {
  equator_worst_seat,
  equator_long_circle,
  equator_circumference,
  equator_speed_counter,
  eastward_speed_arrow,
  metres_per_second,
  ground_misses_distance,
  missed_metres_ruler,
  you_cover_distance,
  through_wall_east,
  sound_speed_compare,
  fastest_thing_around,
  not_equator_map,
  latitude_lines_globe,
  shrinking_latitude_circle,
  same_turn_less_distance,
  mercy_of_latitude,
  new_york_speed,
  new_york_thrown,
  london_speed_reveal,
  faster_than_airliner,
  near_sound_speed,
  postcode_crash_speed,
  choose_city_cards,
};
