import React from 'react';
import type { SetProps } from './render';
import { GroundPlane, BrandChip, FONTS, PALETTE } from '../../brand';
import { clamp, lerp, easeOut, backOut, settle } from '../../engine/anim';
import { Glow, Dust, Cone } from '../../engine/light';
import { DuskSky, Skyline, Rays } from '../../engine/kit';
import {
  INK, C, geo, SpaceFar, ModuleFar, BlueprintFar, ModuleMidFrame, StationModel, NearEdges, CountdownRing, RoundHatch, DialGauge,
} from './sets-common';

/** S133: Earth stop — Earth rotation spin arrows grinding abruptly to a halt. */
const EarthStopSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <SpaceFar t={t} id={id} W={W} H={H} seed={133} earth="none" />;
  if (layer === 'mid') {
    const jolt = settle(t - 14, 14);
    return (
      <g>
        <g transform={`translate(${cx} ${heroY}) rotate(${jolt})`}>
          <Glow x={0} y={0} r={220} kind="cool" o={0.5} />
          <circle cx={0} cy={0} r={108} fill={C.earthSea} stroke={INK} strokeWidth={5} />
          <path d="M -48 -42 Q -5 -74 34 -36 Q 16 14 -24 22 Z" fill={C.earthLand} stroke={INK} strokeWidth={3} />
          <path d="M 18 14 Q 64 2 76 48 Q 34 68 8 44 Z" fill={C.earthLand} stroke={INK} strokeWidth={3} />
          {/* Braking spin ring */}
          <path d="M -146 -18 A 146 56 0 0 1 146 -18" fill="none" stroke={C.gold} strokeWidth={7} strokeDasharray="16 10" />
          <BrandChip x={0} y={142} t={t} text="ROTATION HALTED" color={PALETTE.red} />
        </g>
        <GroundPlane y={ground} fill="#10152B" rim="#79A3E0" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="stars" seed={133} />;
};

/** S134: One second — giant chronometer snapping onto 1.0 s tick. */
const OneSecondSet: React.FC<SetProps> = ({ t, len, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  const p = clamp(t / Math.max(1, len));
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="amber" />;
  if (layer === 'mid') {
    return (
      <g>
        <Rays x={cx} y={heroY} t={t} len={1000} n={14} o={0.14} color="#FFE08C" />
        <CountdownRing x={cx} y={heroY} r={vert ? 124 : 148} t={t} p={p} label="1.0 S" sub="EXACTLY" color={C.gold} />
        <GroundPlane y={ground} fill="#14172D" rim="#F2B33D" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={134} />;
};

/** S135: Loose move — dusk city street with loose objects sliding sideways fast. */
const LooseMoveSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, spread } = geo(W, H, ground);
  if (layer === 'far') {
    return (
      <g>
        <DuskSky id={`${id}_dusk`} x0={-1400} y0={-1500} w={4800} h={4500} horizonY={ground} />
        <Skyline y={ground} seed={135} color="#23193E" h={180} />
      </g>
    );
  }
  if (layer === 'mid') {
    const slide = easeOut(clamp(t / 22)) * 220 * spread;
    return (
      <g>
        <GroundPlane y={ground} fill="#1D1A33" rim="#FFAE63" />
        {/* Traffic cone & wooden crate skidding right */}
        <g transform={`translate(${cx - 190 * spread + slide} ${ground - 36})`}>
          <polygon points="-24,36 0,-42 24,36" fill={C.orange} stroke={INK} strokeWidth={4} />
          <line x1={-90} y1={14} x2={-35} y2={14} stroke={C.cream} strokeWidth={4} strokeLinecap="round" />
        </g>
        <g transform={`translate(${cx + 30 * spread + slide} ${ground - 38})`}>
          <rect x={-38} y={-38} width={76} height={76} rx={8} fill="#D9A86A" stroke={INK} strokeWidth={4} />
          <line x1={-110} y1={0} x2={-50} y2={0} stroke={C.cream} strokeWidth={4} strokeLinecap="round" />
        </g>
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="streaks" seed={135} />;
};

/** S136: Check doors — calm warm-lit hallway with doors latching smoothly. */
const CheckDoorsSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <DuskSky id={`${id}_hall`} x0={-1400} y0={-1500} w={4800} h={4500} horizonY={ground} />;
  if (layer === 'mid') {
    const shut = easeOut(clamp(t / 20));
    return (
      <g>
        <rect x={-400} y={-300} width={W + 800} height={ground + 300} fill="#1E1C36" />
        <Cone d={`M ${cx - 220} ${heroY - 320} L ${cx + 220} ${heroY - 320} L ${cx + 420} ${ground} L ${cx - 420} ${ground} Z`} o={0.18} />
        {[-1, 1].map((side, i) => (
          <g key={i} transform={`translate(${cx + side * 210 * spread} ${ground - 165})`}>
            <rect x={-72} y={-145} width={144} height={310} rx={8} fill="#2E3252" stroke={INK} strokeWidth={4} />
            <rect x={-62} y={-135} width={lerp(72, 124, shut)} height={290} rx={4} fill="#505882" stroke={INK} strokeWidth={4} />
            <circle cx={lerp(-6, 44, shut)} cy={10} r={8} fill={C.gold} stroke={INK} strokeWidth={2.5} />
          </g>
        ))}
        <GroundPlane y={ground} fill="#2A203A" rim="#FFBE78" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="frame" />;
};

/** S137: Hatch heroes — round hatch standing tall in golden heroic backlight. */
const HatchHeroesSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} calm />;
  if (layer === 'mid') {
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} calm racks={false} veil={0.22} lights={[[cx, heroY, 580]]} />
        <Rays x={cx} y={heroY} t={t} len={1000} n={14} o={0.16} color="#FFE294" />
        <RoundHatch x={cx} y={heroY} r={vert ? 122 : 142} t={t} spin={t * 2} led={C.green} />
        <BrandChip x={cx} y={heroY + 175} t={t} text="HATCH HEROES" color={PALETTE.gold} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="handrails" />;
};

/** S138: Tape gauze — heroic spotlight shining on Kapton tape & gauze pad. */
const TapeGauzeSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} calm />;
  if (layer === 'mid') {
    const bob = Math.sin(t / 14) * 5;
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} calm racks={false} veil={0.24} lights={[[cx, heroY, 560]]} />
        <Rays x={cx} y={heroY - 40} t={t} len={900} n={12} o={0.13} color="#FFE294" />
        <g transform={`translate(${cx - 115 * spread} ${heroY + bob})`}>
          <circle cx={0} cy={0} r={54} fill="#F2B33D" stroke={INK} strokeWidth={4} />
          <circle cx={0} cy={0} r={24} fill="#25293E" stroke={INK} strokeWidth={4} />
        </g>
        <g transform={`translate(${cx + 115 * spread} ${heroY - bob})`}>
          <rect x={-64} y={-64} width={128} height={128} rx={16} fill="#F2F6FF" stroke={INK} strokeWidth={4} />
          <line x1={-38} y1={0} x2={38} y2={0} stroke="#C6D2EB" strokeWidth={4} />
        </g>
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="tools" seed={138} />;
};

/** S139: Real number — sleek glowing counter settling cleanly on 09:00. */
const RealNumberSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="amber" />;
  if (layer === 'mid') {
    const num = Math.round(lerp(42, 9, easeOut(clamp(t / 22))));
    return (
      <g>
        <g transform={`translate(${cx} ${heroY})`}>
          <Glow x={0} y={0} r={220} kind="warm" o={0.5} />
          <rect x={-210 * spread} y={-105} width={420 * spread} height={210} rx={24} fill="#14162B" stroke={C.gold} strokeWidth={5} />
          <text y={26} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={102} fill={C.gold}>
            {num} MIN
          </text>
        </g>
        <GroundPlane y={ground} fill="#14172D" rim="#F2B33D" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={139} />;
};

/** S140: Nine min 2 — finale variant with dual cyan/gold arcs & station interior diagram. */
const NineMin2Set: React.FC<SetProps> = ({ t, len, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  const p = clamp(t / Math.max(1, len));
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="navy" />;
  if (layer === 'mid') {
    return (
      <g>
        <circle cx={cx} cy={heroY} r={vert ? 162 : 188} fill="none" stroke={C.cyan} strokeWidth={4} strokeDasharray="16 12" transform={`rotate(${-t} ${cx} ${heroY})`} />
        <CountdownRing x={cx} y={heroY} r={vert ? 124 : 148} t={t} p={p} label="9 MIN" sub="FIST HOLE" color={C.gold} />
        <GroundPlane y={ground} fill="#11162B" rim="#7AD0F2" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={140} />;
};

/** S141: Half gone 2 — cutaway capsule venting cyan droplets to 50% meter. */
const HalfGone2Set: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <SpaceFar t={t} id={id} W={W} H={H} seed={141} earth="crescent" />;
  if (layer === 'mid') {
    return (
      <g>
        <DialGauge x={cx} y={heroY - 35} r={vert ? 105 : 124} pct={0.5} label="50% AIR GONE" color={C.gold} />
        <StationModel cx={cx} cy={heroY + 125} scale={vert ? 0.65 : 0.84} t={t} ventAt="right" />
        <GroundPlane y={ground} fill="#10152B" rim="#79A3E0" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="stars" seed={141} />;
};

/** S142: Gave days — calm 16 days calendar beside peaceful station & 2 mm badge. */
const GaveDaysSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="green" />;
  if (layer === 'mid') {
    return (
      <g>
        <g transform={`translate(${cx - 165 * spread} ${heroY})`}>
          <rect x={-96} y={-105} width={192} height={210} rx={20} fill="#E9EFFA" stroke={INK} strokeWidth={4} />
          <rect x={-96} y={-105} width={192} height={46} rx={16} fill={C.green} stroke={INK} strokeWidth={4} />
          <text y={46} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={88} fill={INK}>
            16
          </text>
          <text y={82} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={20} fill={INK}>
            DAYS
          </text>
        </g>
        <g transform={`translate(${cx + 165 * spread} ${heroY})`}>
          <StationModel cx={0} cy={-16} scale={0.68} t={t} />
          <BrandChip x={0} y={88} t={t} text="2 MM = DAYS" color={PALETTE.cyan} />
        </g>
        <GroundPlane y={ground} fill="#101B29" rim="#5CE8A6" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={142} />;
};

/** S143: Size story — complete finale ladder from 2 mm to 30 cm curve. */
const SizeStorySet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="navy" />;
  if (layer === 'mid') {
    const pts: [number, number, string, string][] = [
      [-230 * spread, -85, C.cyan, '2 MM · 16d'],
      [-75 * spread, -30, C.sky, '1 CM · 15h'],
      [80 * spread, 35, C.gold, '10 CM · 9m'],
      [230 * spread, 95, C.alarm, '30 CM · 1m'],
    ];
    return (
      <g>
        <path
          d={`M ${cx + pts[0][0]} ${heroY + pts[0][1]} L ${cx + pts[1][0]} ${heroY + pts[1][1]} L ${cx + pts[2][0]} ${heroY + pts[2][1]} L ${cx + pts[3][0]} ${heroY + pts[3][1]}`}
          fill="none"
          stroke={C.cream}
          strokeWidth={5}
          strokeDasharray="10 8"
        />
        {pts.map(([dx, dy, col, txt], i) => {
          const pop = backOut(clamp((t - i * 3) / 7));
          return (
            <g key={i} transform={`translate(${cx + dx} ${heroY + dy}) scale(${pop})`}>
              <Glow x={0} y={0} r={80} kind={i === 3 ? 'red' : i === 2 ? 'warm' : 'cool'} o={0.45} />
              <circle cx={0} cy={0} r={16 + i * 7} fill="#06040D" stroke={col} strokeWidth={5} />
              <BrandChip x={0} y={48} t={t} text={txt} color={col} />
            </g>
          );
        })}
        <GroundPlane y={ground} fill="#11162B" rim="#7AD0F2" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={143} />;
};

/** S144: Mind hiss — serene station dawn window, calm gauges & subtle hiss ripple. */
const MindHissSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} calm windowEarth dawn />;
  if (layer === 'mid') {
    const ph = (t * 0.03) % 1;
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} calm racks={false} veil={0.18} lights={[[cx, heroY, 640]]} />
        <Rays x={cx} y={heroY - 80} t={t} len={1000} n={12} o={0.12} color="#FFE09E" />
        {/* Tiny quiet hiss ripple badge on right bulkhead */}
        <g transform={`translate(${cx + 260 * spread} ${heroY + 35})`}>
          <circle cx={0} cy={0} r={5} fill="#05040B" stroke={C.cyan} strokeWidth={3} />
          {[0, 1].map((i) => {
            const r = 14 + ((ph + i * 0.5) % 1) * 46;
            return <circle key={i} cx={0} cy={0} r={r} fill="none" stroke={C.cyan} strokeWidth={2.5} opacity={1 - r / 64} />;
          })}
        </g>
        <Dust t={t} seed={144} x0={100} y0={200} w={W - 200} h={600} n={36} o={0.55} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="frame" />;
};

export const SETS_L = {
  earthstop: EarthStopSet,
  onesecond: OneSecondSet,
  loosemove: LooseMoveSet,
  checkdoors: CheckDoorsSet,
  hatchheroes: HatchHeroesSet,
  tapegauze: TapeGauzeSet,
  realnumber: RealNumberSet,
  ninemin2: NineMin2Set,
  halfgone2: HalfGone2Set,
  gavedays: GaveDaysSet,
  sizestory: SizeStorySet,
  mindhiss: MindHissSet,
};
