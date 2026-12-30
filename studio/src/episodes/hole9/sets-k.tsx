import React from 'react';
import type { SetProps } from './render';
import { GroundPlane, BrandChip, FONTS, PALETTE } from '../../brand';
import { clamp, lerp, easeOut, backOut } from '../../engine/anim';
import { Glow, LightVeil, Dust, Cone } from '../../engine/light';
import { Rays } from '../../engine/kit';
import {
  INK, C, geo, SpaceFar, ModuleFar, BlueprintFar, ModuleMidFrame, StationModel, NearEdges, CountdownRing, RoundHatch,
} from './sets-common';

/** S121: Who survives — station silhouette inside rotating gold decision ring. */
const WhoSurvivesSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="amber" />;
  if (layer === 'mid') {
    return (
      <g>
        <Rays x={cx} y={heroY} t={t} len={1000} n={12} o={0.12} color="#FFD77A" />
        <StationModel cx={cx} cy={heroY} scale={vert ? 0.72 : 0.94} t={t} />
        <circle cx={cx} cy={heroY} r={vert ? 132 : 162} fill="none" stroke={C.gold} strokeWidth={6} strokeDasharray="24 14" transform={`rotate(${t * 0.8} ${cx} ${heroY})`} />
        <GroundPlane y={ground} fill="#14172D" rim="#F2B33D" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={121} />;
};

/** S122: Hatch first — round hatch spinning shut in priority #1 spotlight. */
const HatchFirstSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} calm />;
  if (layer === 'mid') {
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} calm racks={false} veil={0.26} lights={[[cx, heroY, 540]]} />
        <RoundHatch x={cx} y={heroY} r={vert ? 115 : 134} t={t} spin={t * 4} led={C.green} />
        <BrandChip x={cx} y={heroY + 165} t={t} text="#1 CLOSE HATCHES FIRST" color={PALETTE.green} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="handrails" />;
};

/** S123: Not heroic — search magnifier crossed out vs glowing green escape hatch. */
const NotHeroicSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} />;
  if (layer === 'mid') {
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} racks={false} veil={0.28} lights={[[cx, heroY, 580]]} />
        {/* Crossed-out search magnifier */}
        <g transform={`translate(${cx - 170 * spread} ${heroY})`}>
          <circle cx={0} cy={-14} r={54} fill="#181D36" stroke="#8998B8" strokeWidth={5} />
          <line x1={38} y1={24} x2={72} y2={62} stroke="#8998B8" strokeWidth={12} strokeLinecap="round" />
          <circle cx={0} cy={0} r={84} fill="none" stroke={C.alarm} strokeWidth={8} />
          <line x1={-58} y1={58} x2={58} y2={-58} stroke={C.alarm} strokeWidth={8} />
        </g>
        {/* Safe green hatch on right */}
        <RoundHatch x={cx + 170 * spread} y={heroY} r={88} t={t} spin={t * 2} led={C.green} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={123} />;
};

/** S124: Width decides — hole sizes ladder from 2 mm (days) to 30 cm (minutes). */
const WidthDecidesSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="navy" />;
  if (layer === 'mid') {
    const items = [
      { dx: -270 * spread, r: 10, col: C.cyan, txt: '2 MM · 16d' },
      { dx: -95 * spread, r: 24, col: C.sky, txt: '1 CM · 15h' },
      { dx: 95 * spread, r: 44, col: C.gold, txt: '10 CM · 9m' },
      { dx: 270 * spread, r: 66, col: C.alarm, txt: '30 CM · 1m' },
    ];
    return (
      <g>
        {items.map((it, i) => {
          const pop = backOut(clamp((t - i * 3) / 7));
          const y = heroY + (vert && i % 2 === 1 ? 45 : 0);
          return (
            <g key={i} transform={`translate(${cx + it.dx} ${y}) scale(${pop})`}>
              <Glow x={0} y={0} r={it.r * 2} kind={i === 3 ? 'red' : i === 2 ? 'warm' : 'cool'} o={0.42} />
              <circle cx={0} cy={0} r={it.r} fill="#06040D" stroke={it.col} strokeWidth={5} />
              <BrandChip x={0} y={96} t={t} text={it.txt} color={it.col} />
            </g>
          );
        })}
        <GroundPlane y={ground} fill="#11162B" rim="#7AD0F2" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={124} />;
};

/** S125: Interview — calm sunlit module with broadcast microphone & ON AIR glow. */
const InterviewSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} calm windowEarth />;
  if (layer === 'mid') {
    const bob = Math.sin(t / 15) * 4;
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} calm racks={false} veil={0.2} lights={[[cx, heroY, 560]]} />
        <g transform={`translate(${cx} ${heroY + bob})`}>
          <Glow x={0} y={-20} r={140} kind="warm" o={0.42} />
          <rect x={-26} y={-68} width={52} height={84} rx={26} fill="#B8C4DC" stroke={INK} strokeWidth={4} />
          <line x1={-22} y1={-34} x2={22} y2={-34} stroke={INK} strokeWidth={3} />
          <line x1={-22} y1={-16} x2={22} y2={-16} stroke={INK} strokeWidth={3} />
          <path d="M -38 -14 A 38 42 0 0 0 38 -14" fill="none" stroke="#535F82" strokeWidth={7} />
          <line x1={0} y1={32} x2={0} y2={115} stroke="#535F82" strokeWidth={8} />
          <BrandChip x={0} y={-105} t={t} text="STORY FOR INTERVIEWS" color={PALETTE.gold} />
        </g>
        <Dust t={t} seed={125} x0={100} y0={200} w={W - 200} h={600} n={26} o={0.4} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="cables" seed={125} />;
};

/** S126: Long day — panoramic window showing orbital sunrises cycling beside clock. */
const LongDaySet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <SpaceFar t={t} id={id} W={W} H={H} seed={126} earth="bottom" dawn />;
  if (layer === 'mid') {
    const hand = (t * 14) % 360;
    return (
      <g>
        <rect x={cx - 280 * spread} y={heroY - 140} width={560 * spread} height={280} rx={36} fill="none" stroke="#363D5E" strokeWidth={18} />
        <rect x={cx - 280 * spread} y={heroY - 140} width={560 * spread} height={280} rx={36} fill="none" stroke={INK} strokeWidth={4} />
        {/* Fast cycling 24h orbital clock */}
        <g transform={`translate(${cx} ${heroY})`}>
          <Glow x={0} y={0} r={140} kind="warm" o={0.48} />
          <circle cx={0} cy={0} r={76} fill="#141326" fillOpacity={0.9} stroke={C.gold} strokeWidth={5} />
          <line x1={0} y1={0} x2={Math.cos((hand - 90) * (Math.PI / 180)) * 52} y2={Math.sin((hand - 90) * (Math.PI / 180)) * 52} stroke={C.gold} strokeWidth={5} strokeLinecap="round" />
        </g>
        <GroundPlane y={ground} fill="#11152B" rim="#FFB15A" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="frame" />;
};

/** S127: Frantic nine — papers flying past red hatch & urgent 9 minute ring. */
const FranticNineSet: React.FC<SetProps> = ({ t, len, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  const p = clamp(t / Math.max(1, len));
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} alert />;
  if (layer === 'mid') {
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} alert racks={false} veil={0.32} lights={[[cx, heroY, 580]]} />
        <RoundHatch x={cx - 165 * spread} y={heroY} r={88} t={t} spin={t * 6} led={C.alarm} />
        <CountdownRing x={cx + 165 * spread} y={heroY} r={96} t={t} p={p} label="9:00" sub="FRANTIC" color={C.alarm} alarm />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="papers" seed={127} />;
};

/** S128: Already over — silent frost-rimmed dark station in cold starlight. */
const AlreadyOverSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <SpaceFar t={t} id={id} W={W} H={H} seed={128} earth="none" />;
  if (layer === 'mid') {
    return (
      <g>
        <g opacity={0.62}>
          <StationModel cx={cx} cy={heroY} scale={vert ? 0.88 : 1.15} t={t} darkIdx={1} />
        </g>
        <BrandChip x={cx} y={heroY + 140} t={t} text="0 ATM · SILENT" color={PALETTE.sky} />
        <GroundPlane y={ground} fill="#0C0F1E" rim="#5A6C99" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="stars" seed={128} />;
};

/** S129: Same station — same station with 3 glowing hole-size inset circles. */
const SameStationSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <SpaceFar t={t} id={id} W={W} H={H} seed={129} earth="bottom" />;
  if (layer === 'mid') {
    return (
      <g>
        <StationModel cx={cx} cy={heroY - 35} scale={vert ? 0.8 : 1.02} t={t} />
        {[
          { dx: -175 * spread, r: 8, col: C.cyan, txt: '2 MM' },
          { dx: 0, r: 22, col: C.gold, txt: '1 CM' },
          { dx: 175 * spread, r: 42, col: C.alarm, txt: '10 CM' },
        ].map((ins, i) => (
          <g key={i} transform={`translate(${cx + ins.dx} ${heroY + 125})`}>
            <circle cx={0} cy={0} r={54} fill="#12162A" stroke={ins.col} strokeWidth={4} />
            <circle cx={0} cy={0} r={ins.r} fill="#05040B" stroke={ins.col} strokeWidth={3} />
          </g>
        ))}
        <GroundPlane y={ground} fill="#10152B" rim="#79A3E0" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="stars" seed={129} />;
};

/** S130: Only hole — deep spotlight isolating one single glowing hole on dark hull. */
const OnlyHoleSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="navy" />;
  if (layer === 'mid') {
    const pulse = 0.75 + 0.25 * Math.sin(t / 6);
    return (
      <g>
        <rect x={-300} y={heroY - 220} width={W + 600} height={ground - (heroY - 220)} fill="#181C30" stroke={INK} strokeWidth={4} />
        <Cone d={`M ${cx - 90} ${heroY - 280} L ${cx + 90} ${heroY - 280} L ${cx + 210} ${ground} L ${cx - 210} ${ground} Z`} o={0.28} />
        <Glow x={cx} y={heroY} r={160} kind="warm" o={0.55 * pulse} />
        <circle cx={cx} cy={heroY} r={34} fill="#05040B" stroke={C.gold} strokeWidth={5} />
        <GroundPlane y={ground} fill="#111526" rim="#8CA8DE" />
        <LightVeil id={`${id}_veil`} lights={[[cx, heroY, 340]]} o={0.52} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="rivets" />;
};

/** S131: Squared trap — geometric d -> d² trap grid framed in gold warning brackets. */
const SquaredTrapSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="red" />;
  if (layer === 'mid') {
    const grow = easeOut(clamp(t / 24));
    const sz = lerp(44, 210, grow);
    return (
      <g>
        <g transform={`translate(${cx} ${heroY})`}>
          <Glow x={0} y={0} r={220} kind="red" o={0.48} />
          <rect x={-sz / 2} y={-sz / 2} width={sz} height={sz} rx={12} fill="#340E1C" stroke={C.alarm} strokeWidth={6} />
          <text y={14} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={54} fill={C.gold}>
            D² TRAP
          </text>
        </g>
        <GroundPlane y={ground} fill="#1B1325" rim="#FF7688" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={131} />;
};

/** S132: Small numbers — tiny numbers casting giant looming dark crimson shadows. */
const SmallNumbersSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="red" />;
  if (layer === 'mid') {
    const nums = ['2', '10', '30'];
    return (
      <g>
        {nums.map((n, i) => {
          const x = cx + (i - 1) * 190 * spread;
          return (
            <g key={i}>
              {/* Colossal looming shadow */}
              <polygon
                points={`${x - 14},${ground} ${x + 14},${ground} ${x + 95},${heroY - 190} ${x - 70},${heroY - 190}`}
                fill="#290814"
                opacity={0.75}
              />
              {/* Crisp small digit standing on ground */}
              <text x={x} y={ground - 26} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={58} fill={C.gold} stroke={INK} strokeWidth={5} paintOrder="stroke">
                {n}
              </text>
            </g>
          );
        })}
        <GroundPlane y={ground} fill="#1C1224" rim="#FF7688" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={132} />;
};

export const SETS_K = {
  whosurvives: WhoSurvivesSet,
  hatchfirst: HatchFirstSet,
  notheroic: NotHeroicSet,
  widthdecides: WidthDecidesSet,
  interview: InterviewSet,
  longday: LongDaySet,
  franticnine: FranticNineSet,
  alreadyover: AlreadyOverSet,
  samestation: SameStationSet,
  onlyhole: OnlyHoleSet,
  squaredtrap: SquaredTrapSet,
  smallnumbers: SmallNumbersSet,
};
