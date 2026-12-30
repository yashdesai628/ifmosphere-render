import React from 'react';
import type { SetProps } from './render';
import { GroundPlane, BrandChip, FONTS, PALETTE } from '../../brand';
import { clamp, lerp, easeOut, backOut } from '../../engine/anim';
import { Glow, LightVeil, Dust, Cone } from '../../engine/light';
import { Rays } from '../../engine/kit';
import {
  INK, C, geo, SpaceFar, ModuleFar, BlueprintFar, ModuleMidFrame, StationModel, NearEdges, DialGauge,
} from './sets-common';

/** S13: Happened before — station + 2018 mission date badge in space. */
const HappenedBeforeSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <SpaceFar t={t} id={id} W={W} H={H} seed={13} earth="right" />;
  if (layer === 'mid') {
    const pop = backOut(clamp(t / 8));
    return (
      <g>
        <StationModel cx={cx} cy={heroY + 35} scale={vert ? 0.85 : 1.05} t={t} docked highlightIdx={2} />
        <g transform={`translate(${cx} ${heroY - 125}) scale(${pop})`}>
          <Glow x={0} y={0} r={170} kind="warm" o={0.48} />
          <rect x={-130} y={-44} width={260} height={88} rx={18} fill="#14172D" stroke={C.gold} strokeWidth={4} />
          <text y={14} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={54} fill={C.gold} letterSpacing={4}>
            AUG 2018
          </text>
        </g>
        <GroundPlane y={ground} fill="#11152B" rim="#8CA8DE" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="stars" seed={13} />;
};

/** S14: Real station — detailed ISS truss & solar array silhouette over sunlit Earth. */
const RealStationSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <SpaceFar t={t} id={id} W={W} H={H} seed={14} earth="bottom" sun={{ x: W * 0.82, y: H * 0.22 }} />;
  if (layer === 'mid') {
    return (
      <g>
        <Rays x={cx} y={heroY - 40} t={t} len={900} n={10} o={0.09} color="#BCE4FF" />
        <StationModel cx={cx} cy={heroY - 25} scale={vert ? 0.96 : 1.32} t={t} docked />
        <GroundPlane y={ground} fill="#10152B" rim="#79A3E0" />
        <Dust t={t} seed={14} x0={100} y0={200} w={W - 200} h={600} n={22} o={0.35} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="stars" seed={14} />;
};

/** S15: Pressure creep — control room pressure gauge needle creeping downward + trend graph. */
const PressureCreepSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="amber" />;
  if (layer === 'mid') {
    const drop = lerp(82, 54, easeOut(clamp(t / 40)));
    const gx = cx + 165 * spread;
    return (
      <g>
        <DialGauge x={cx - 185 * spread} y={heroY} r={vert ? 105 : 124} pct={drop / 100} label={`${Math.round(drop * 7.6)} mmHg`} />
        {/* Telemetry monitor graph */}
        <g transform={`translate(${gx} ${heroY})`}>
          <rect x={-165} y={-115} width={330} height={230} rx={18} fill="#12162A" stroke={INK} strokeWidth={4} />
          <line x1={-135} y1={-40} x2={135} y2={-40} stroke="#2B3454" strokeWidth={2} />
          <line x1={-135} y1={20} x2={135} y2={20} stroke="#2B3454" strokeWidth={2} />
          <path d={`M -130 -55 Q -20 -42 40 -10 T 130 ${lerp(0, 52, clamp(t / 35))}`} fill="none" stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
          <circle cx={130} cy={lerp(0, 52, clamp(t / 35))} r={7} fill={C.alarm} />
        </g>
        <GroundPlane y={ground} fill="#14182E" rim="#D9B664" />
        <LightVeil id={`${id}_veil`} lights={[[cx, heroY, 640]]} o={0.3} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="frame" />;
};

/** S16: Crew asleep — dim module with sleeping bags on wall & soft warm lamp. */
const CrewAsleepSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} calm windowEarth />;
  if (layer === 'mid') {
    const breathe = Math.sin(t / 18) * 3;
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} racks={false} veil={0.42} lights={[[cx, heroY, 460]]} />
        {/* Zipped sleeping bags strapped neatly to bulkhead */}
        {[-1, 1].map((side, i) => (
          <g key={i} transform={`translate(${cx + side * 240 * spread} ${heroY + 35 + breathe})`}>
            <rect x={-56} y={-130} width={112} height={240} rx={22} fill="#2A3960" stroke={INK} strokeWidth={4} />
            <rect x={-40} y={-112} width={80} height={46} rx={12} fill="#465886" stroke={INK} strokeWidth={3} />
            <line x1={-52} y1={-20} x2={52} y2={-20} stroke={C.gold} strokeWidth={5} />
            <line x1={-52} y1={52} x2={52} y2={52} stroke={C.gold} strokeWidth={5} />
          </g>
        ))}
        <circle cx={cx} cy={heroY - 120} r={14} fill="#FFE09C" stroke={INK} strokeWidth={3} />
        <Glow x={cx} y={heroY - 120} r={190} kind="warm" o={0.42} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="cables" seed={16} />;
};

/** S17: Not woken — muted alarm bell icon over quiet sleeping module. */
const NotWokenSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} calm />;
  if (layer === 'mid') {
    const pop = backOut(clamp(t / 8));
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} calm veil={0.34} lights={[[cx, heroY, 520]]} />
        <g transform={`translate(${cx} ${heroY - 20}) scale(${pop})`}>
          <Glow x={0} y={0} r={170} kind="cool" o={0.45} />
          <circle cx={0} cy={0} r={96} fill="#161D36" stroke={C.sky} strokeWidth={5} />
          {/* Bell silhouette with mute slash */}
          <path d="M -34 24 L -26 -24 Q 0 -54 26 -24 L 34 24 Z" fill="#8EA2CE" stroke={INK} strokeWidth={4} />
          <circle cx={0} cy={34} r={10} fill="#8EA2CE" stroke={INK} strokeWidth={3} />
          <line x1={-56} y1={56} x2={56} y2={-56} stroke={C.gold} strokeWidth={9} strokeLinecap="round" />
          <BrandChip x={0} y={130} t={t} text="ALARM MUTED" color={PALETTE.sky} />
        </g>
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="frame" />;
};

/** S18: Slow leak — solitary bubbles drifting lazily from tiny 2 mm hole. */
const SlowLeakSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="navy" />;
  if (layer === 'mid') {
    return (
      <g>
        <rect x={cx - 280} y={heroY + 30} width={560} height={150} rx={18} fill="#252B44" stroke={INK} strokeWidth={4} />
        <circle cx={cx} cy={heroY + 30} r={10} fill="#05040B" stroke={C.cyan} strokeWidth={4} />
        <Glow x={cx} y={heroY + 30} r={120} kind="cool" o={0.5} />
        {/* Gentle solitary air bubbles drifting upward */}
        {[0, 1, 2, 3].map((i) => {
          const ph = ((t * 0.02 + i * 0.25) % 1);
          const bx = cx + Math.sin(ph * 6 + i) * 26;
          const by = lerp(heroY + 18, heroY - 190, ph);
          return (
            <circle
              key={i}
              cx={bx}
              cy={by}
              r={10 + i * 2}
              fill="#9FE6FF"
              fillOpacity={0.28}
              stroke="#C9F2FF"
              strokeWidth={3}
              opacity={1 - ph}
            />
          );
        })}
        <GroundPlane y={ground} fill="#12172C" rim="#7CC6E8" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={18} />;
};

/** S19: Docked ship — spacecraft capsule docked cleanly to station module. */
const DockedShipSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <SpaceFar t={t} id={id} W={W} H={H} seed={19} earth="right" />;
  if (layer === 'mid') {
    const bob = Math.sin(t / 18) * 4;
    return (
      <g>
        <g transform={`translate(${cx} ${heroY + bob}) scale(${vert ? 0.88 : 1.15})`}>
          {/* Station node on left */}
          <rect x={-260} y={-56} width={170} height={112} rx={18} fill="#CBD5EA" stroke={INK} strokeWidth={4} />
          {/* Glowing gold docking collar */}
          <rect x={-90} y={-32} width={38} height={64} rx={6} fill={C.gold} stroke={INK} strokeWidth={4} />
          <Glow x={-70} y={0} r={120} kind="warm" o={0.45} />
          {/* Docked Soyuz-style capsule on right */}
          <circle cx={-12} cy={0} r={42} fill="#DCE4F4" stroke={INK} strokeWidth={4} />
          <polygon points="28,-40 104,-24 104,24 28,40" fill="#B6C3DC" stroke={INK} strokeWidth={4} />
          <rect x={104} y={-32} width={66} height={64} rx={10} fill="#7B88A6" stroke={INK} strokeWidth={4} />
          <rect x={118} y={-118} width={34} height={80} rx={4} fill={C.solarTop} stroke={INK} strokeWidth={3.5} />
          <rect x={118} y={38} width={34} height={80} rx={4} fill={C.solarBot} stroke={INK} strokeWidth={3.5} />
          <circle cx={-12} cy={0} r={10} fill="#05040B" stroke={C.alarm} strokeWidth={3.5} />
          <Glow x={-12} y={0} r={65} kind="red" o={0.55} />
        </g>
        <GroundPlane y={ground} fill="#11152B" rim="#8CA8DE" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="stars" seed={19} />;
};

/** S20: Two mm — 2 mm hole magnified inside bright circular callout lens. */
const TwoMmSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="navy" />;
  if (layer === 'mid') {
    const pulse = 0.8 + 0.2 * Math.sin(t / 6);
    const lx = cx - 190 * spread;
    const rx = cx + 145 * spread;
    return (
      <g>
        <rect x={lx - 110} y={heroY - 120} width={220} height={240} rx={18} fill="#262C46" stroke={INK} strokeWidth={4} />
        <circle cx={lx} cy={heroY} r={5} fill="#05040B" stroke={C.cyan} strokeWidth={3} />
        <line x1={lx + 10} y1={heroY - 10} x2={rx - 105} y2={heroY - 88} stroke={C.cyan} strokeWidth={2.5} strokeDasharray="8 6" />
        <line x1={lx + 10} y1={heroY + 10} x2={rx - 105} y2={heroY + 88} stroke={C.cyan} strokeWidth={2.5} strokeDasharray="8 6" />
        {/* Magnifying circle */}
        <g transform={`translate(${rx} ${heroY})`}>
          <Glow x={0} y={0} r={175} kind="cool" o={0.48 * pulse} />
          <circle cx={0} cy={0} r={126} fill="#161C33" stroke="#99B0DB" strokeWidth={8} />
          <circle cx={0} cy={0} r={126} fill="none" stroke={INK} strokeWidth={4} />
          <circle cx={0} cy={0} r={24} fill="#05040B" stroke={C.cyan} strokeWidth={5} />
          <line x1={-60} y1={0} x2={-28} y2={0} stroke={C.gold} strokeWidth={3} />
          <line x1={28} y1={0} x2={60} y2={0} stroke={C.gold} strokeWidth={3} />
          <BrandChip x={0} y={92} t={t} text="2 MM" color={PALETTE.cyan} />
        </g>
        <GroundPlane y={ground} fill="#13172D" rim="#8CA8DE" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="rivets" />;
};

/** S21: Match head — wooden matchstick beside tiny 2 mm hole scale comparison. */
const MatchHeadSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="amber" />;
  if (layer === 'mid') {
    const tilt = Math.sin(t / 14) * 3;
    return (
      <g>
        <Cone d={`M ${cx - 120} ${heroY - 300} L ${cx + 120} ${heroY - 300} L ${cx + 340} ${ground} L ${cx - 340} ${ground} Z`} o={0.18} />
        {/* Matchstick */}
        <g transform={`translate(${cx - 95 * spread} ${heroY}) rotate(${-18 + tilt})`}>
          <rect x={-16} y={-20} width={32} height={190} rx={6} fill="#E0B679" stroke={INK} strokeWidth={4} />
          <ellipse cx={0} cy={-38} rx={28} ry={34} fill="#E04B44" stroke={INK} strokeWidth={4} />
          <ellipse cx={-7} cy={-48} rx={8} ry={12} fill="#FF9278" opacity={0.7} />
        </g>
        {/* Smaller 2mm hole badge */}
        <g transform={`translate(${cx + 155 * spread} ${heroY - 25})`}>
          <Glow x={0} y={0} r={115} kind="cool" o={0.55} />
          <circle cx={0} cy={0} r={62} fill="#181D36" stroke={C.cyan} strokeWidth={4} />
          <circle cx={0} cy={0} r={12} fill="#05040B" stroke={C.cyan} strokeWidth={4} />
          <BrandChip x={0} y={96} t={t} text="< MATCH HEAD" color={PALETTE.gold} />
        </g>
        <GroundPlane y={ground} fill="#15182E" rim="#D9B664" />
        <Dust t={t} seed={21} x0={100} y0={200} w={W - 200} h={600} n={26} o={0.45} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={21} />;
};

/** S22: Tape patch — gold Kapton tape strips criss-crossing over small leak. */
const TapePatchSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} />;
  if (layer === 'mid') {
    const s2 = backOut(clamp((t - 4) / 8));
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} racks={false} veil={0.28} lights={[[cx, heroY, 500]]} />
        <g transform={`translate(${cx} ${heroY})`}>
          <rect x={-180} y={-140} width={360} height={280} rx={22} fill="#2A304C" stroke={INK} strokeWidth={4} />
          <circle cx={0} cy={0} r={18} fill="#05040B" stroke={C.cyan} strokeWidth={3} />
          <g transform={`scale(${s2})`}>
            <rect x={-96} y={-24} width={192} height={48} rx={6} transform="rotate(-14)" fill="#F2B33D" stroke={INK} strokeWidth={4} />
            <rect x={-96} y={-24} width={192} height={48} rx={6} transform="rotate(16)" fill="#FFD163" stroke={INK} strokeWidth={4} />
          </g>
          <Glow x={0} y={0} r={140} kind="warm" o={0.45} />
        </g>
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="tools" seed={22} />;
};

/** S23 / Short S8: Epoxy patch — gauze wipe with epoxy blob sealing hole. */
const EpoxyPatchSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} calm />;
  if (layer === 'mid') {
    const pop = backOut(clamp(t / 8));
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} calm racks={false} veil={0.24} lights={[[cx, heroY, 520]]} />
        <g transform={`translate(${cx} ${heroY})`}>
          <rect x={-190} y={-145} width={380} height={290} rx={22} fill="#2B324E" stroke={INK} strokeWidth={4} />
          <g transform={`scale(${pop})`}>
            {/* White quilted gauze wipe */}
            <rect x={-88} y={-88} width={176} height={176} rx={16} fill="#F2F6FF" stroke={INK} strokeWidth={4} />
            <line x1={-60} y1={-40} x2={60} y2={-40} stroke="#CBD6EB" strokeWidth={3} />
            <line x1={-60} y1={40} x2={60} y2={40} stroke="#CBD6EB" strokeWidth={3} />
            {/* Cured epoxy dome */}
            <ellipse cx={0} cy={0} rx={58} ry={46} fill="#D9943B" stroke={INK} strokeWidth={4} />
            <ellipse cx={-12} cy={-12} rx={24} ry={14} fill="#FFE09C" opacity={0.65} />
          </g>
          <BrandChip x={0} y={118} t={t} text="EPOXY + GAUZE SEALED" color={PALETTE.green} />
          <Glow x={0} y={0} r={160} kind="cool" o={0.35} />
        </g>
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="tools" seed={23} />;
};

/** S24: Pressure held — steady green gauge & flat green monitor curve. */
const PressureHeldSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="green" />;
  if (layer === 'mid') {
    const bob = Math.sin(t / 10) * 0.008;
    return (
      <g>
        <DialGauge x={cx - 175 * spread} y={heroY} r={vert ? 105 : 124} pct={0.8 + bob} label="STEADY" color={C.green} />
        <g transform={`translate(${cx + 165 * spread} ${heroY})`}>
          <rect x={-165} y={-110} width={330} height={220} rx={18} fill="#101829" stroke={INK} strokeWidth={4} />
          <path d="M -130 22 L -40 22 L 10 0 L 130 0" fill="none" stroke={C.green} strokeWidth={7} strokeLinecap="round" />
          <circle cx={130} cy={0} r={8} fill={C.green} />
          <BrandChip x={0} y={66} t={t} text="PRESSURE HELD" color={PALETTE.green} />
        </g>
        <GroundPlane y={ground} fill="#111B2B" rim="#5CE8A6" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={24} />;
};

export const SETS_B = {
  happenedbefore: HappenedBeforeSet,
  realstation: RealStationSet,
  pressurecreep: PressureCreepSet,
  crewasleep: CrewAsleepSet,
  notwoken: NotWokenSet,
  slowleak: SlowLeakSet,
  dockedship: DockedShipSet,
  twomm: TwoMmSet,
  matchhead: MatchHeadSet,
  tapepatch: TapePatchSet,
  epoxypatch: EpoxyPatchSet,
  pressureheld: PressureHeldSet,
};
