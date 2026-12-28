import React from 'react';
import { easeInOut, easeOut, lerp } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { BrandChip, BrandLabel, PALETTE } from '../../brand';
import type { SetProps } from './render';
import { SNAKE_PAL, OUTLINE, EarthProp, MoonProp, CoilProp } from './props';
import {
  SkyBackdrop, FarHills, TinyTown, SkyCoilCanopy, GravityArrow, CardPanel,
  StageMidBase, NearEdge, heroLayout, shotNum,
} from './sets-shared';

export const MergerSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, id }) => {
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="space" stars={95} rayPos={[cx, hy]} rayColor={SNAKE_PAL.moltenOrange} rayOpacity={0.16} />;
  if (layer === 'near') return <NearEdge kind="debris" W={W} H={H} ground={ground} t={t} id={id} />;
  const dist = lerp(unit * 0.34, unit * 0.08, easeInOut(p));
  const r = unit * 0.34;

  return (
    <g>
      <Glow x={cx} y={hy} r={unit * 0.9} kind="warm" o={0.65} />
      <g transform={`translate(${cx - dist} ${hy})`}><EarthProp t={t} len={len} p={p} pp={{ r, molten: 0.75 }} id={`${id}e`} /></g>
      <g transform={`translate(${cx + dist} ${hy})`}><CoilProp t={t} len={len} p={p} pp={{ r: r * 0.9, molten: 0.7 }} id={`${id}c`} /></g>
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#190E16" rim={SNAKE_PAL.moltenOrange} veil={0.2} dust={28} />
    </g>
  );
};

export const LiveSnakeSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, id }) => {
  const n = shotNum(id);
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="plain" stars={65} />;
  if (layer === 'near') return <NearEdge kind="grass" W={W} H={H} ground={ground} t={t} id={id} />;
  return (
    <g>
      <FarHills y={ground} W={W} fill="#182724" rim={SNAKE_PAL.plainRim} seed={151} />
      <g transform={`translate(${cx} ${hy + unit * 0.06})`}>
        <CoilProp t={t} len={len} p={p} pp={{ r: unit * 0.42, label: n === 127 ? 'HYPOTHETICAL' : undefined }} id={`${id}c`} />
      </g>
      {[-0.65, -0.52, 0.52, 0.65].map((xf, i) => (
        <polygon key={i} points={`${W * 0.5 + xf * unit - 14},${ground} ${W * 0.5 + xf * unit},${ground - 46} ${W * 0.5 + xf * unit + 14},${ground}`} fill="#143025" stroke={SNAKE_PAL.outline} strokeWidth={2.5} />
      ))}
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill={SNAKE_PAL.plainDark} rim={SNAKE_PAL.plainRim} veil={0.22} dust={24} />
    </g>
  );
};

export const GentleSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, id }) => {
  const { cx, hy, skyTop, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="plain" stars={60} />;
  if (layer === 'near') return <NearEdge kind="grass" W={W} H={H} ground={ground} t={t} id={id} />;
  const cy = lerp(hy - 26, hy + 18, easeInOut(p));
  const r = unit * 0.36;

  return (
    <g>
      <line x1={cx - r * 0.45} y1={skyTop - 120} x2={cx - r * 0.45} y2={cy - r * 0.7} stroke={PALETTE.sky} strokeWidth={4} strokeDasharray="10 8" />
      <line x1={cx + r * 0.45} y1={skyTop - 120} x2={cx + r * 0.45} y2={cy - r * 0.7} stroke={PALETTE.sky} strokeWidth={4} strokeDasharray="10 8" />
      <g transform={`translate(${cx} ${cy})`}><CoilProp t={t} len={len} p={p} pp={{ r }} id={`${id}c`} /></g>
      <GravityArrow x1={cx - r - 55} y1={cy - 40} x2={cx - r - 55} y2={cy + 40} t={t} color={PALETTE.cyan} w={6} />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill={SNAKE_PAL.plainDark} rim={PALETTE.cyan} veil={0.22} dust={24} />
    </g>
  );
};

export const OwnCrushSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, id }) => {
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="ash" stars={45} />;
  if (layer === 'near') return <NearEdge kind="rocks" W={W} H={H} ground={ground} t={t} id={id} />;
  const flat = easeInOut(p);

  return (
    <g>
      <g transform={`translate(${cx} ${hy + flat * 25})`}>
        <CoilProp t={t} len={len} p={p} pp={{ r: unit * 0.4, stretchX: 1 + flat * 0.3, stretchY: 1 - flat * 0.28 }} id={`${id}c`} />
      </g>
      <GravityArrow x1={cx} y1={hy - unit * 0.45} x2={cx} y2={hy - unit * 0.14} t={t} color={PALETTE.orange} w={9} />
      <GravityArrow x1={cx - unit * 0.3} y1={hy - unit * 0.38} x2={cx - unit * 0.12} y2={hy - unit * 0.12} t={t} color={PALETTE.orange} w={7} />
      <GravityArrow x1={cx + unit * 0.3} y1={hy - unit * 0.38} x2={cx + unit * 0.12} y2={hy - unit * 0.12} t={t} color={PALETTE.orange} w={7} />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#1E1822" rim={PALETTE.orange} veil={0.24} dust={28} />
    </g>
  );
};

export const BonesSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const n = shotNum(id);
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="stage" stars={45} />;
  if (layer === 'near') return <NearEdge kind="ground" W={W} H={H} ground={ground} t={t} id={id} />;
  const crackW = 3 + easeOut(p) * (n === 102 ? 7 : 3);

  return (
    <g>
      <CardPanel x={cx} y={hy} w={unit * 1.35} h={unit * 0.72} t={t} color={PALETTE.red} title="STRESS LOAD">
        <path
          d="M -45 -72 C -70 -72 -75 -42 -48 -38 L -42 38 C -72 42 -68 72 -45 72 C -25 72 -18 58 0 58 C 18 58 25 72 45 72 C 68 72 72 42 42 38 L 48 -38 C 75 -42 70 -72 45 -72 C 25 -72 18 -58 0 -58 C -18 -58 -25 -72 -45 -72 Z"
          fill="#E5DEC9"
          stroke={SNAKE_PAL.outline}
          strokeWidth={OUTLINE}
        />
        <path d="M -40 -6 L -6 8 L 16 -12 L 42 10" fill="none" stroke={PALETTE.red} strokeWidth={crackW} strokeLinecap="round" />
      </CardPanel>
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#1B1633" rim={PALETTE.red} veil={0.25} dust={24} />
    </g>
  );
};

export const HeartSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="red" stars={30} />;
  if (layer === 'near') return <NearEdge kind="pulse" W={W} H={H} ground={ground} t={t} id={id} />;
  const beat = 1 + 0.08 * Math.pow(Math.max(0, Math.sin(t * 0.16)), 4);

  return (
    <g>
      <line x1={0} y1={hy} x2={W} y2={hy} stroke="#7A1826" strokeWidth={18} />
      <line x1={0} y1={hy} x2={W} y2={hy} stroke={PALETTE.red} strokeWidth={5} strokeDasharray="18 22" strokeDashoffset={-t * 1.5} />
      <g transform={`translate(${cx} ${hy}) scale(${beat})`}>
        <rect x={-unit * 0.22} y={-unit * 0.2} width={unit * 0.44} height={unit * 0.4} rx={36} fill="#9E192B" stroke={SNAKE_PAL.outline} strokeWidth={OUTLINE + 1} />
        <BrandLabel x={0} y={10} t={t + 4} text="PUMP FAIL" size={26} color={PALETTE.cream} />
      </g>
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#1A0910" rim={PALETTE.red} veil={0.25} dust={22} />
    </g>
  );
};

export const BloodFlowSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="red" stars={0} />;
  if (layer === 'near') return <NearEdge kind="cells" W={W} H={H} ground={ground} t={t} id={id} />;
  return (
    <g>
      <rect x={-200} y={hy - unit * 0.22} width={W + 400} height={unit * 0.44} fill="#360A13" stroke={SNAKE_PAL.outline} strokeWidth={OUTLINE + 1} />
      {Array.from({ length: 8 }).map((_, i) => {
        const bx = ((i * (W * 0.16) + t * 0.7) % (W + 120)) - 60;
        const by = hy + Math.sin(t * 0.05 + i) * 28;
        return <ellipse key={i} cx={bx} cy={by} rx={24} ry={16} fill="#D93245" stroke={SNAKE_PAL.outline} strokeWidth={3} />;
      })}
      <BrandChip x={cx} y={hy + unit * 0.34} t={t - 4} text="YEARS PER CIRCUIT" color={PALETTE.cream} />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#18080E" rim={PALETTE.red} veil={0.22} dust={18} />
    </g>
  );
};

export const CoreHeatSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const n = shotNum(id);
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="fire" stars={25} />;
  if (layer === 'near') return <NearEdge kind="heat" W={W} H={H} ground={ground} t={t} id={id} />;
  const r = unit * 0.44;
  const pulse = 1 + 0.06 * Math.sin(t * 0.15) + (n === 106 ? 0.08 : 0);

  return (
    <g>
      <Glow x={cx} y={hy} r={r * 1.65} kind="red" o={0.75} />
      <circle cx={cx} cy={hy} r={r} fill={SNAKE_PAL.scaleDeep} stroke={SNAKE_PAL.outline} strokeWidth={OUTLINE + 1} />
      <circle cx={cx} cy={hy} r={r * 0.72 * pulse} fill={SNAKE_PAL.moltenOrange} stroke={SNAKE_PAL.outline} strokeWidth={3} />
      <circle cx={cx} cy={hy} r={r * 0.4 * pulse} fill={SNAKE_PAL.moltenGold} />
      <BrandChip x={cx} y={hy + r + 32} t={t - 4} text="TRAPPED CORE HEAT" color={PALETTE.gold} />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#1E0D10" rim={SNAKE_PAL.moltenOrange} veil={0.2} dust={30} />
    </g>
  );
};

export const EatEcoSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, id }) => {
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="plain" stars={55} />;
  if (layer === 'near') return <NearEdge kind="trees" W={W} H={H} ground={ground} t={t} id={id} />;
  return (
    <g>
      <g transform={`translate(${cx - unit * 0.25} ${hy})`}><CoilProp t={t} len={len} p={p} pp={{ r: unit * 0.38 }} id={`${id}c`} /></g>
      <CardPanel x={cx + unit * 0.44} y={hy + unit * 0.08} w={unit * 0.42} h={unit * 0.32} t={t - 4} color={PALETTE.green} title="1 DAY FOOD">
        <rect x={-unit * 0.14} y={-4} width={unit * 0.12} height={32} fill="#2E8B57" stroke={SNAKE_PAL.outline} strokeWidth={2.5} />
        <rect x={unit * 0.02} y={-4} width={unit * 0.12} height={32} fill="#729E43" stroke={SNAKE_PAL.outline} strokeWidth={2.5} />
      </CardPanel>
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill={SNAKE_PAL.plainDark} rim={PALETTE.green} veil={0.22} dust={24} />
    </g>
  );
};

export const MeetMidSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const { cx, hy, skyBot, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="dawn" stars={60} />;
  if (layer === 'near') return <NearEdge kind="clouds" W={W} H={H} ground={ground} t={t} id={id} />;
  const midLine = hy + unit * 0.1;

  return (
    <g>
      <SkyCoilCanopy W={W} H={H} bottomY={lerp(skyBot - 90, midLine - 20, easeInOut(p))} t={t} id={id} descend={0.5} />
      <line x1={W * 0.1} y1={midLine} x2={W * 0.9} y2={midLine} stroke={PALETTE.cyan} strokeWidth={4} strokeDasharray="14 10" />
      <BrandChip x={cx} y={midLine} t={t - 3} text="HALFWAY POINT" color={PALETTE.cyan} />
      <GravityArrow x1={W * 0.22} y1={ground - 40} x2={W * 0.22} y2={midLine + 24} t={t} color={PALETTE.cyan} w={8} />
      <GravityArrow x1={W * 0.78} y1={ground - 40} x2={W * 0.78} y2={midLine + 24} t={t} color={PALETTE.cyan} w={8} />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#141428" rim={PALETTE.cyan} veil={0.2} dust={28} />
    </g>
  );
};

export const SecondEarthSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, id }) => {
  const { vert, cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="space" stars={100} />;
  if (layer === 'near') return <NearEdge kind="stars" W={W} H={H} ground={ground} t={t} id={id} />;
  const dx = unit * (vert ? 0.34 : 0.56);
  const r = unit * (vert ? 0.26 : 0.32);

  return (
    <g>
      <g transform={`translate(${cx - dx} ${hy})`}><EarthProp t={t} len={len} p={p} pp={{ r, label: 'EARTH' }} id={`${id}e`} /></g>
      <g transform={`translate(${cx + dx} ${hy})`}><CoilProp t={t} len={len} p={p} pp={{ r, label: 'SECOND EARTH' }} id={`${id}c`} /></g>
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#100E22" rim={PALETTE.cyan} veil={0.22} dust={24} />
    </g>
  );
};

export const PhysicsSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const n = shotNum(id);
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="stage" stars={60} rayPos={[cx, 0]} rayColor={PALETTE.cyan} rayOpacity={0.12} />;
  if (layer === 'near') return <NearEdge kind="ground" W={W} H={H} ground={ground} t={t} id={id} />;
  return (
    <g>
      <CardPanel x={cx} y={hy} w={unit * 1.4} h={unit * 0.68} t={t} color={n === 143 ? PALETTE.gold : PALETTE.cyan} title="LAWS OF PHYSICS">
        <BrandLabel x={0} y={-22} t={t - 3} text="MASS: 1.07 × 10^24 KG" size={28} color={PALETTE.cream} />
        <BrandLabel x={0} y={24} t={t - 6} text="SPEED: 11,000 M/S" size={28} color={PALETTE.cyan} />
        <BrandChip x={0} y={82} t={t - 9} text="SPECIES: IRRELEVANT" color={PALETTE.gold} />
      </CardPanel>
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#18142E" rim={PALETTE.cyan} veil={0.24} dust={24} />
    </g>
  );
};

export const LandTeaserSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const n = shotNum(id);
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="night" stars={75} />;
  if (layer === 'near') return <NearEdge kind="ground" W={W} H={H} ground={ground} t={t} id={id} />;
  const fade = 1 - easeInOut(p) * (n === 134 ? 0.72 : 0.45);

  return (
    <g>
      <CardPanel x={cx} y={hy} w={unit * 1.5} h={unit * 0.72} t={t} color={PALETTE.sky} title="TOMORROW">
        <g opacity={fade}>
          <polygon points={`${-unit * 0.56},-42 ${-unit * 0.25},-58 ${-unit * 0.14},12 ${-unit * 0.45},32`} fill={SNAKE_PAL.earthLand} stroke={SNAKE_PAL.outline} strokeWidth={3} />
          <polygon points={`${-unit * 0.04},-46 ${unit * 0.22},-34 ${unit * 0.18},48 ${-unit * 0.08},22`} fill={SNAKE_PAL.earthLandDark} stroke={SNAKE_PAL.outline} strokeWidth={3} />
          <polygon points={`${unit * 0.28},-54 ${unit * 0.58},-28 ${unit * 0.52},42 ${unit * 0.25},14`} fill={SNAKE_PAL.earthLand} stroke={SNAKE_PAL.outline} strokeWidth={3} />
        </g>
        <BrandChip x={0} y={82} t={t - 5} text="EMPTY LAND DELETED" color={PALETTE.orange} />
      </CardPanel>
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#11162B" rim={PALETTE.sky} veil={0.22} dust={24} />
    </g>
  );
};

export const GroundCalmSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="night" stars={95} rayPos={[W * 0.5, ground - 160]} rayColor={PALETTE.sky} rayOpacity={0.1} />;
  if (layer === 'near') return <NearEdge kind="grass" W={W} H={H} ground={ground} t={t} id={id} />;
  return (
    <g>
      <FarHills y={ground} W={W} fill="#141C2B" rim={PALETTE.sky} seed={171} amp={65} />
      <TinyTown ground={ground} W={W} t={t} lit />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#182230" rim={PALETTE.cream} veil={0.2} dust={26} />
    </g>
  );
};

export const MoonCalmSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, id }) => {
  const n = shotNum(id);
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="night" stars={115} rayPos={[cx, hy]} rayColor="#DCE6FF" rayOpacity={0.12} />;
  if (layer === 'near') return <NearEdge kind="rooftops" W={W} H={H} ground={ground} t={t} id={id} />;
  return (
    <g>
      <FarHills y={ground} W={W} fill="#121829" rim={PALETTE.sky} seed={181} amp={60} />
      <g transform={`translate(${cx} ${hy})`}>
        <MoonProp t={t} len={len} p={p} pp={{ r: unit * 0.28 }} id={`${id}m`} />
      </g>
      {n === 138 ? <circle cx={cx} cy={hy} r={unit * 0.34} fill="none" stroke={SNAKE_PAL.scaleBright} strokeWidth={2} opacity={0.22 + 0.15 * Math.sin(t * 0.15)} strokeDasharray="8 12" /> : null}
      <TinyTown ground={ground} W={W} t={t} lit />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#13192B" rim={PALETTE.sky} veil={0.2} dust={24} />
    </g>
  );
};

export const SETS_E = {
  merger: MergerSet,
  livesnake: LiveSnakeSet,
  gentle: GentleSet,
  owncrush: OwnCrushSet,
  bones: BonesSet,
  heart: HeartSet,
  bloodflow: BloodFlowSet,
  coreheat: CoreHeatSet,
  eateco: EatEcoSet,
  meetmid: MeetMidSet,
  secondearth: SecondEarthSet,
  physics: PhysicsSet,
  landteaser: LandTeaserSet,
  ground: GroundCalmSet,
  mooncalm: MoonCalmSet,
};
