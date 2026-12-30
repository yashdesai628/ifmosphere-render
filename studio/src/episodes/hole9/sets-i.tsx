import React from 'react';
import type { SetProps } from './render';
import { GroundPlane, BrandChip, FONTS, PALETTE } from '../../brand';
import { clamp, lerp, easeInOut, easeOut, rnd } from '../../engine/anim';
import { Glow, Cone } from '../../engine/light';
import {
  INK, C, geo, SpaceFar, ModuleFar, BlueprintFar, ModuleMidFrame, NearEdges, CountdownRing, DialGauge, RoundHatch,
} from './sets-common';

/** S97: Find nightmare — complex labyrinth floorplan of station corridors. */
const FindNightmareSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="amber" />;
  if (layer === 'mid') {
    const pulse = 0.6 + 0.4 * Math.sin(t / 6);
    return (
      <g>
        <g transform={`translate(${cx} ${heroY})`}>
          <rect x={-260 * spread} y={-145} width={520 * spread} height={290} rx={22} fill="#141930" stroke={C.sky} strokeWidth={4} />
          {/* Labyrinth corridor segments */}
          <path
            d={`M ${-200 * spread} -95 H ${200 * spread} M ${-120 * spread} -95 V 95 M ${0} -95 V 35 M ${120 * spread} -35 V 95 M ${-200 * spread} 35 H ${120 * spread} M ${-200 * spread} 95 H ${200 * spread}`}
            fill="none"
            stroke="#5D74AA"
            strokeWidth={16}
            strokeLinecap="round"
          />
          {[-140 * spread, 0, 140 * spread].map((qx, i) => (
            <g key={i} transform={`translate(${qx} ${i % 2 === 0 ? -30 : 40})`}>
              <Glow x={0} y={0} r={55} kind="warm" o={0.5 * pulse} />
              <circle cx={0} cy={0} r={22} fill="#1C1428" stroke={C.gold} strokeWidth={3.5} />
              <text y={8} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={26} fill={C.gold}>
                ?
              </text>
            </g>
          ))}
        </g>
        <GroundPlane y={ground} fill="#11162B" rim="#8CA8DE" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={97} />;
};

/** S98: Maze modules — interconnected station modules with branching search paths. */
const MazeModulesSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <SpaceFar t={t} id={id} W={W} H={H} seed={98} earth="none" />;
  if (layer === 'mid') {
    const nodes: [number, number][] = [
      [-180 * spread, -70],
      [0, -70],
      [180 * spread, -70],
      [-90 * spread, 75],
      [90 * spread, 75],
    ];
    return (
      <g>
        <g transform={`translate(${cx} ${heroY})`}>
          <line x1={-180 * spread} y1={-70} x2={180 * spread} y2={-70} stroke={C.gold} strokeWidth={6} strokeDasharray="10 8" />
          <line x1={0} y1={-70} x2={-90 * spread} y2={75} stroke={C.cyan} strokeWidth={6} />
          <line x1={0} y1={-70} x2={90 * spread} y2={75} stroke={C.gold} strokeWidth={6} />
          {nodes.map(([nx, ny], i) => (
            <g key={i} transform={`translate(${nx} ${ny})`}>
              <rect x={-52} y={-32} width={104} height={64} rx={14} fill="#CBD5EA" stroke={INK} strokeWidth={4} />
              <circle cx={0} cy={0} r={8} fill={i === 4 ? C.alarm : C.cyan} />
            </g>
          ))}
        </g>
        <GroundPlane y={ground} fill="#10152B" rim="#79A3E0" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="stars" seed={98} />;
};

/** S99: Cables panels — dense cables, hinged panels and equipment racks. */
const CablesPanelsSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} />;
  if (layer === 'mid') {
    const sway = Math.sin(t / 16) * 5;
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} racks veil={0.3} lights={[[cx, heroY, 580]]} />
        {/* Dense overlapping wall conduit loops */}
        {[-160, -60, 40, 140].map((dx, i) => (
          <path
            key={i}
            d={`M ${cx + dx} ${heroY - 170} Q ${cx + dx + sway + (i % 2 ? 60 : -60)} ${heroY} ${cx + dx} ${heroY + 180}`}
            fill="none"
            stroke={[C.gold, C.sky, '#485275', C.orange][i]}
            strokeWidth={11}
            strokeLinecap="round"
          />
        ))}
        <rect x={cx - 120} y={heroY - 85} width={240} height={170} rx={14} fill="#252A44" stroke={INK} strokeWidth={4} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="straps" seed={99} />;
};

/** S100: Rush breach — air wind bending hanging straps toward breach. */
const RushBreachSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} alert />;
  if (layer === 'mid') {
    const hx = vert ? W * 0.86 : W * 0.85;
    const hy = vert ? heroY : ground - 260;
    const whip = Math.sin(t / 4) * 14;
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} alert racks={false} veil={0.28} lights={[[hx, hy, 560]]} />
        <circle cx={hx} cy={hy} r={28} fill="#05040B" stroke={C.alarm} strokeWidth={5} />
        <Glow x={hx} y={hy} r={160} kind="red" o={0.55} />
        {/* Straps whipping horizontally toward breach */}
        {[0.25, 0.45, 0.65].map((fx, i) => (
          <path
            key={i}
            d={`M ${W * fx} ${hy - 130} Q ${W * fx + 110} ${hy - 90 + whip} ${W * fx + 210} ${hy - 70 - whip}`}
            fill="none"
            stroke={C.gold}
            strokeWidth={9}
            strokeLinecap="round"
          />
        ))}
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="papers" seed={100} />;
};

/** S101: Wind clue — gold ribbon fluttering horizontally pointing to hidden hole. */
const WindClueSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} />;
  if (layer === 'mid') {
    const wave = Math.sin(t / 5) * 16;
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} racks={false} veil={0.26} lights={[[cx, heroY, 540]]} />
        {/* Anchor post + fluttering ribbon clue */}
        <g transform={`translate(${cx - 120 * spread} ${heroY})`}>
          <circle cx={0} cy={0} r={12} fill="#9AA8C8" stroke={INK} strokeWidth={4} />
          <path
            d={`M 0 0 Q 95 ${-24 + wave} 185 ${wave * 0.6} T 280 ${-wave * 0.5}`}
            fill="none"
            stroke={C.gold}
            strokeWidth={14}
            strokeLinecap="round"
          />
          <Glow x={140} y={0} r={140} kind="warm" o={0.35} />
          <BrandChip x={140} y={76} t={t} text="AIRFLOW CLUE →" color={PALETTE.gold} />
        </g>
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="streaks" seed={101} />;
};

/** S102: Scraps drift — scraps & foil drifting in curved lines toward hole. */
const ScrapsDriftSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} />;
  if (layer === 'mid') {
    const hx = vert ? W * 0.85 : W * 0.84;
    const hy = vert ? heroY : ground - 260;
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} racks={false} veil={0.26} lights={[[hx, hy, 560]]} />
        <Cone d={`M 0 ${hy - 180} L ${hx} ${hy - 20} L ${hx} ${hy + 20} L 0 ${hy + 180} Z`} o={0.14} />
        <circle cx={hx} cy={hy} r={24} fill="#05040B" stroke={C.cyan} strokeWidth={4} />
        {Array.from({ length: 12 }).map((_, i) => {
          const ph = (t * 0.04 + rnd(102, i)) % 1;
          const x = lerp(W * 0.1, hx - 16, easeInOut(ph));
          const y = lerp(hy + (rnd(103, i) - 0.5) * 260, hy, ph);
          return (
            <rect
              key={i}
              x={-10}
              y={-7}
              width={20}
              height={14}
              rx={3}
              transform={`translate(${x} ${y}) rotate(${ph * 180 + i * 30})`}
              fill={i % 2 === 0 ? C.cream : C.gold}
              stroke={INK}
              strokeWidth={2.5}
            />
          );
        })}
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="streaks" seed={102} />;
};

/** S103: Listen hiss — acoustic detector mic picking up sound waves behind panel. */
const ListenHissSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} />;
  if (layer === 'mid') {
    const ph = (t * 0.05) % 1;
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} racks={false} veil={0.28} lights={[[cx, heroY, 540]]} />
        {/* Acoustic dish microphone on left */}
        <g transform={`translate(${cx - 125 * spread} ${heroY})`}>
          <path d="M -28 -55 Q 25 0 -28 55" fill="none" stroke="#9AA8C8" strokeWidth={12} strokeLinecap="round" />
          <rect x={-54} y={-14} width={44} height={28} rx={8} fill="#4A5478" stroke={INK} strokeWidth={4} />
        </g>
        {/* Bolted panel on right emitting ultrasonic hiss arcs */}
        <rect x={cx + 80 * spread} y={heroY - 125} width={150} height={250} rx={16} fill="#2A314E" stroke={INK} strokeWidth={4} />
        {[0, 1, 2].map((i) => {
          const r = 24 + ((ph + i * 0.33) % 1) * 120;
          return (
            <path
              key={i}
              d={`M ${cx + 75 * spread - r * 0.5} ${heroY - r * 0.6} Q ${cx + 75 * spread - r} ${heroY} ${cx + 75 * spread - r * 0.5} ${heroY + r * 0.6}`}
              fill="none"
              stroke={C.cyan}
              strokeWidth={4}
              opacity={1 - r / 150}
            />
          );
        })}
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="cables" seed={103} />;
};

/** S104: Gauges — row of pressure gauges across modules, one dipping low. */
const GaugesSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="navy" />;
  if (layer === 'mid') {
    const dip = lerp(0.8, 0.32, easeOut(clamp(t / 28)));
    const items = [
      { dx: -270 * spread, pct: 0.84, lbl: 'NODE 1' },
      { dx: -90 * spread, pct: 0.82, lbl: 'LAB' },
      { dx: 90 * spread, pct: dip, lbl: 'DOCK' },
      { dx: 270 * spread, pct: 0.85, lbl: 'AIRLOCK' },
    ];
    return (
      <g>
        {items.map((g, i) => (
          <DialGauge key={i} x={cx + g.dx} y={heroY + (vert && i % 2 === 1 ? 35 : 0)} r={vert ? 64 : 84} pct={g.pct} label={g.lbl} />
        ))}
        <GroundPlane y={ground} fill="#11162B" rim="#7AD0F2" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="frame" />;
};

/** S105: Watch numbers — telemetry screen showing numbers & curve flattening. */
const WatchNumbersSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="navy" />;
  if (layer === 'mid') {
    const val = Math.round(lerp(752, 728, easeOut(clamp(t / 28))));
    return (
      <g>
        <g transform={`translate(${cx} ${heroY})`}>
          <Glow x={0} y={0} r={240} kind="cool" o={0.42} />
          <rect x={-240 * spread} y={-130} width={480 * spread} height={260} rx={20} fill="#121830" stroke="#75A6FF" strokeWidth={5} />
          <text y={-58} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={44} fill={C.gold}>
            {val} mmHg
          </text>
          <path d={`M ${-180 * spread} -10 Q ${-40 * spread} 45 ${60 * spread} 50 L ${180 * spread} 50`} fill="none" stroke={C.cyan} strokeWidth={7} strokeLinecap="round" />
          <circle cx={180 * spread} cy={50} r={8} fill={C.green} />
        </g>
        <GroundPlane y={ground} fill="#11162B" rim="#75A6FF" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="frame" />;
};

/** S106: Steadies — pressure graph line leveling off flat green! */
const SteadiesSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="green" />;
  if (layer === 'mid') {
    return (
      <g>
        <g transform={`translate(${cx} ${heroY})`}>
          <Glow x={0} y={0} r={240} kind="cool" o={0.45} />
          <rect x={-240 * spread} y={-130} width={480 * spread} height={260} rx={20} fill="#101A2B" stroke={C.green} strokeWidth={5} />
          <line x1={0} y1={-105} x2={0} y2={105} stroke={C.gold} strokeWidth={3} strokeDasharray="8 6" />
          <path d={`M ${-190 * spread} -65 L 0 28`} fill="none" stroke={C.alarm} strokeWidth={7} strokeLinecap="round" />
          <path d={`M 0 28 L ${190 * spread} 28`} fill="none" stroke={C.green} strokeWidth={8} strokeLinecap="round" />
          <BrandChip x={90 * spread} y={-44} t={t} text="STEADY!" color={PALETTE.green} />
        </g>
        <GroundPlane y={ground} fill="#101B29" rim="#5CE8A6" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={106} />;
};

/** S107: Behind hatch — air wisps seeping around closed hatch sealing in the leak. */
const BehindHatchSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} alert />;
  if (layer === 'mid') {
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} alert racks={false} veil={0.32} lights={[[cx, heroY, 540]]} />
        <Glow x={cx} y={heroY} r={195} kind="red" o={0.52} />
        <RoundHatch x={cx} y={heroY} r={vert ? 115 : 134} t={t} led={C.alarm} />
        <BrandChip x={cx} y={heroY + 165} t={t} text="LEAK ISOLATED BEHIND" color={PALETTE.gold} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="handrails" />;
};

/** S108: Patch time — patch kit facing off against countdown clock. */
const PatchTimeSet: React.FC<SetProps> = ({ t, len, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  const p = clamp(t / Math.max(1, len));
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} />;
  if (layer === 'mid') {
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} racks={false} veil={0.28} lights={[[cx, heroY, 600]]} />
        <g transform={`translate(${cx - 170 * spread} ${heroY})`}>
          <rect x={-95} y={-75} width={190} height={150} rx={18} fill="#DCE4F4" stroke={INK} strokeWidth={4} />
          <circle cx={-30} cy={0} r={26} fill={C.gold} stroke={INK} strokeWidth={4} />
          <rect x={12} y={-24} width={54} height={48} rx={8} fill="#F2F6FF" stroke={INK} strokeWidth={3.5} />
          <BrandChip x={0} y={108} t={t} text="PATCH KIT" color={PALETTE.sky} />
        </g>
        <CountdownRing x={cx + 170 * spread} y={heroY} r={96} t={t} p={p} label="TIME?" sub="IN TIME?" color={C.gold} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="tools" seed={108} />;
};

export const SETS_I = {
  findnightmare: FindNightmareSet,
  mazemodules: MazeModulesSet,
  cablespanels: CablesPanelsSet,
  rushbreach: RushBreachSet,
  windclue: WindClueSet,
  scrapsdrift: ScrapsDriftSet,
  listenHiss: ListenHissSet,
  gauges: GaugesSet,
  watchnumbers: WatchNumbersSet,
  steadies: SteadiesSet,
  behindhatch: BehindHatchSet,
  patchtime: PatchTimeSet,
};
