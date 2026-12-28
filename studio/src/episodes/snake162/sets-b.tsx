import React from 'react';
import { clamp, easeInOut, easeOut, lerp, rnd } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { BrandChip, BrandLabel, PALETTE } from '../../brand';
import type { SetProps } from './render';
import { SNAKE_PAL, OUTLINE, EarthProp, MoonProp, CoilProp, AsteroidProp } from './props';
import {
  SkyBackdrop, HazeBand, FarHills, TinyTown, SkyCoilCanopy, GravityArrow, CardPanel, DinoSil,
  StageMidBase, NearEdge, heroLayout, shotNum,
} from './sets-shared';

export const DinoFallSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const n = shotNum(id);
  const { unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="ash" stars={20} rayPos={[W * 0.5, ground - 180]} rayColor={SNAKE_PAL.moltenOrange} rayOpacity={0.14} />;
  if (layer === 'near') return <NearEdge kind="ferns" W={W} H={H} ground={ground} t={t} id={id} />;
  return (
    <g>
      <FarHills y={ground} W={W} fill="#261C22" rim={SNAKE_PAL.ashLight} seed={61} amp={85} />
      <HazeBand id={id} y={ground - 80} W={W} h={240} color={SNAKE_PAL.moltenOrange} o={n === 94 ? 0.42 : 0.22} />
      <DinoSil x={W * 0.14} y={ground} s={unit / 420} fill="#1A151E" />
      <DinoSil x={W * 0.86} y={ground} s={unit / 420} flip fill="#1A151E" />
      {Array.from({ length: 24 }).map((_, i) => {
        const ax = W * rnd(63, i);
        const ay = ((t * (1.8 + rnd(64, i) * 2.2) + rnd(65, i) * H) % ground);
        return <circle key={i} cx={ax} cy={ay} r={3 + rnd(66, i) * 3.5} fill={SNAKE_PAL.ashLight} opacity={0.65} />;
      })}
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#1E171D" rim={SNAKE_PAL.ashLight} veil={0.25} dust={36} />
    </g>
  );
};

export const CompareSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, id }) => {
  const n = shotNum(id);
  const { vert, cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="stage" stars={60} />;
  if (layer === 'near') return <NearEdge kind="ground" W={W} H={H} ground={ground} t={t} id={id} />;
  const ax = cx - unit * (vert ? 0.36 : 0.62);
  const sx = cx + unit * (vert ? 0.22 : 0.34);

  return (
    <g>
      <circle cx={ax} cy={hy} r={32} fill="none" stroke={PALETTE.orange} strokeWidth={3} strokeDasharray="6 6" />
      <g transform={`translate(${ax} ${hy})`}>
        <AsteroidProp t={t} len={len} p={p} pp={{ r: 12, fire: false }} id={`${id}a`} />
      </g>
      <BrandChip x={ax} y={hy + 64} t={t - 3} text="10 KM" color={PALETTE.orange} />
      <g transform={`translate(${sx} ${hy})`}>
        <CoilProp t={t} len={len} p={p} pp={{ r: unit * (vert ? 0.3 : 0.42), label: n === 33 ? '1,000x WIDER' : '12,742 KM' }} id={`${id}c`} />
      </g>
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#17142B" rim={PALETTE.gold} veil={0.22} dust={26} />
    </g>
  );
};

export const CubeLawSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const n = shotNum(id);
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="stage" stars={45} />;
  if (layer === 'near') return <NearEdge kind="ground" W={W} H={H} ground={ground} t={t} id={id} />;
  const s1 = unit * 0.16;
  const s2 = s1 * 2;
  const lx = cx - unit * 0.42;
  const rx = cx + unit * 0.25;
  const drawIso = (x: number, y: number, sz: number, col: string) => (
    <g transform={`translate(${x} ${y})`} stroke={SNAKE_PAL.outline} strokeWidth={OUTLINE} strokeLinejoin="round">
      <polygon points={`0,${-sz} ${sz * 0.85},${-sz * 0.5} 0,0 ${-sz * 0.85},${-sz * 0.5}`} fill={col} />
      <polygon points={`${-sz * 0.85},${-sz * 0.5} 0,0 0,${sz} ${-sz * 0.85},${sz * 0.5}`} fill={SNAKE_PAL.scaleDeep} />
      <polygon points={`${sz * 0.85},${-sz * 0.5} 0,0 0,${sz} ${sz * 0.85},${sz * 0.5}`} fill={SNAKE_PAL.scaleDark} />
    </g>
  );
  const pop = easeOut(clamp(t / 12));

  return (
    <g>
      <g transform={`translate(${lx} ${hy}) scale(${pop}) translate(${-lx} ${-hy})`}>
        {drawIso(lx, hy + 20, s1, PALETTE.cyan)}
      </g>
      <BrandChip x={lx} y={hy + unit * 0.34} t={t - 4} text="1x SIZE" color={PALETTE.cyan} />
      <g transform={`translate(${rx} ${hy}) scale(${pop}) translate(${-rx} ${-hy})`}>
        {drawIso(rx, hy, s2, PALETTE.gold)}
      </g>
      <BrandChip x={rx} y={hy + unit * 0.34} t={t - 8} text={n === 100 ? '4x STR vs 8x WT' : '2x WIDTH -> 8x MASS'} color={PALETTE.gold} />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#18142E" rim={PALETTE.cyan} veil={0.25} dust={24} />
    </g>
  );
};

export const EnergyBarSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="fire" stars={35} rayPos={[cx + unit * 0.4, hy]} rayColor={SNAKE_PAL.moltenOrange} rayOpacity={0.2} />;
  if (layer === 'near') return <NearEdge kind="sparks" W={W} H={H} ground={ground} t={t} id={id} />;
  const surge = easeOut(clamp(t / 16));
  const barW = lerp(unit * 0.2, W * 0.9, surge);
  const x0 = cx - unit * 0.65;

  return (
    <g>
      <rect x={x0} y={hy - 48} width={unit * 1.1} height={96} rx={16} fill="#160F24" stroke={PALETTE.cream} strokeWidth={3.5} opacity={0.7} />
      <rect x={x0} y={hy - 38} width={barW} height={76} rx={14} fill={SNAKE_PAL.moltenOrange} stroke={SNAKE_PAL.outline} strokeWidth={OUTLINE} />
      <Glow x={x0 + barW} y={hy} r={190} kind="warm" o={0.7} />
      <BrandLabel x={cx} y={hy + unit * 0.34} t={t - 6} text="OFF THE SCALE" size={32} color={PALETTE.gold} />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#1B101E" rim={SNAKE_PAL.moltenOrange} veil={0.22} dust={32} />
    </g>
  );
};

export const TidesSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const { skyBot } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="dawn" stars={60} />;
  if (layer === 'near') return <NearEdge kind="rocks" W={W} H={H} ground={ground} t={t} id={id} />;
  const coilY = skyBot - 55;
  const bulge = 55 + easeInOut(p) * 45 + Math.sin(t * 0.1) * 12;

  return (
    <g>
      <SkyCoilCanopy W={W} H={H} bottomY={coilY} t={t} id={id} descend={0.4} />
      <path
        d={`M -300 ${ground} Q ${W * 0.5} ${ground - bulge * 2.2} ${W + 300} ${ground} L ${W + 300} ${ground + 300} L -300 ${ground + 300} Z`}
        fill={SNAKE_PAL.oceanBright}
        stroke={SNAKE_PAL.oceanFoam}
        strokeWidth={4}
        opacity={0.86}
      />
      <GravityArrow x1={W * 0.5} y1={ground - bulge} x2={W * 0.5} y2={coilY + 55} t={t} color={PALETTE.cyan} w={8} />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#0D2642" rim={SNAKE_PAL.oceanFoam} veil={0.2} dust={26} />
    </g>
  );
};

export const SeaLeanSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const { skyBot } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="dawn" stars={55} />;
  if (layer === 'near') return <NearEdge kind="boats" W={W} H={H} ground={ground} t={t} id={id} />;
  const tilt = 12 + easeInOut(p) * 9 + Math.sin(t * 0.08) * 1.5;

  return (
    <g>
      <SkyCoilCanopy W={W} H={H} bottomY={skyBot - 70} t={t} id={id} descend={0.5} />
      <g transform={`translate(${W * 0.5} ${ground}) rotate(${-tilt})`}>
        <rect x={-W} y={-28} width={W * 2} height={H} fill={SNAKE_PAL.oceanMid} stroke={SNAKE_PAL.oceanFoam} strokeWidth={5} />
      </g>
      <GravityArrow x1={W * 0.72} y1={ground - 90} x2={W * 0.76} y2={skyBot - 10} t={t} color={PALETTE.cyan} w={8} />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#09213B" rim={SNAKE_PAL.oceanFoam} veil={0.2} dust={24} />
    </g>
  );
};

export const FloodCoastSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const { skyBot } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="night" stars={45} />;
  if (layer === 'near') return <NearEdge kind="rooftops" W={W} H={H} ground={ground} t={t} id={id} />;
  const rise = 24 + easeInOut(p) * 44 + Math.sin(t * 0.11) * 5;

  return (
    <g>
      <SkyCoilCanopy W={W} H={H} bottomY={skyBot - 80} t={t} id={id} descend={0.3} />
      <TinyTown ground={ground} W={W} t={t} lit flooded />
      <path
        d={`M -300 ${ground - rise} Q ${W * 0.25} ${ground - rise - 18} ${W * 0.5} ${ground - rise} T ${W + 300} ${ground - rise} L ${W + 300} ${ground + 300} L -300 ${ground + 300} Z`}
        fill={SNAKE_PAL.oceanBright}
        stroke={SNAKE_PAL.oceanFoam}
        strokeWidth={3.5}
        opacity={0.72}
      />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#0B2340" rim={SNAKE_PAL.oceanFoam} veil={0.25} dust={26} />
    </g>
  );
};

export const EarthPullSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, id }) => {
  const { vert, cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="space" stars={100} />;
  if (layer === 'near') return <NearEdge kind="stars" W={W} H={H} ground={ground} t={t} id={id} />;
  const stretch = 1 + 0.14 * easeInOut(p);
  const ex = cx - unit * (vert ? 0.34 : 0.62);
  const sx = cx + unit * (vert ? 0.38 : 0.64);
  const r = unit * (vert ? 0.24 : 0.3);

  return (
    <g>
      <g transform={`translate(${ex} ${hy}) scale(${stretch} ${1 / Math.sqrt(stretch)})`}>
        <EarthProp t={t} len={len} p={p} pp={{ r }} id={`${id}e`} />
      </g>
      <g transform={`translate(${sx} ${hy})`}>
        <CoilProp t={t} len={len} p={p} pp={{ r }} id={`${id}c`} />
      </g>
      <GravityArrow x1={ex + r + 24} y1={hy} x2={sx - r - 24} y2={hy} t={t} color={PALETTE.orange} w={9} />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#100E22" rim={PALETTE.orange} veil={0.22} dust={24} />
    </g>
  );
};

export const TwoWorldsSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, id }) => {
  const { vert, cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="space" stars={105} rayPos={[cx, hy]} rayColor={PALETTE.gold} rayOpacity={0.12} />;
  if (layer === 'near') return <NearEdge kind="stars" W={W} H={H} ground={ground} t={t} id={id} />;
  const gap = lerp(unit * (vert ? 0.42 : 0.66), unit * 0.28, easeInOut(p));
  const r = unit * (vert ? 0.24 : 0.3);

  return (
    <g>
      <g transform={`translate(${cx - gap} ${hy})`}><EarthProp t={t} len={len} p={p} pp={{ r, label: 'EARTH' }} id={`${id}e`} /></g>
      <g transform={`translate(${cx + gap} ${hy})`}><CoilProp t={t} len={len} p={p} pp={{ r, label: 'COIL' }} id={`${id}c`} /></g>
      <GravityArrow x1={cx - gap + r + 10} y1={hy - 18} x2={cx - 10} y2={hy - 18} t={t} color={PALETTE.cyan} w={7} />
      <GravityArrow x1={cx + gap - r - 10} y1={hy + 18} x2={cx + 10} y2={hy + 18} t={t} color={PALETTE.gold} w={7} />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#100E22" rim={PALETTE.gold} veil={0.22} dust={24} />
    </g>
  );
};

export const MoonWreckSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, id }) => {
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="space" stars={105} />;
  if (layer === 'near') return <NearEdge kind="stars" W={W} H={H} ground={ground} t={t} id={id} />;
  const ang = t * 0.09;
  const rx = unit * 0.65;
  const ry = unit * 0.3;
  const mx = cx + Math.cos(ang) * rx + Math.sin(ang * 3) * 28;
  const my = hy + Math.sin(ang) * ry + Math.cos(ang * 2) * 24;

  return (
    <g>
      <ellipse cx={cx} cy={hy} rx={rx} ry={ry} fill="none" stroke={PALETTE.red} strokeWidth={3} strokeDasharray="12 10" opacity={0.7} transform={`rotate(${Math.sin(t * 0.05) * 10} ${cx} ${hy})`} />
      <g transform={`translate(${cx} ${hy})`}><EarthProp t={t} len={len} p={p} pp={{ r: unit * 0.2 }} id={`${id}e`} /></g>
      <g transform={`translate(${mx} ${my})`}><MoonProp t={t} len={len} p={p} pp={{ r: unit * 0.1 }} id={`${id}m`} /></g>
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#100E22" rim={PALETTE.red} veil={0.22} dust={24} />
    </g>
  );
};

export const DayChangeSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="dawn" stars={65} />;
  if (layer === 'near') return <NearEdge kind="rooftops" W={W} H={H} ground={ground} t={t} id={id} />;
  const r = unit * 0.34;
  const handAng = t * 4.5 + Math.sin(t * 0.12) * 45;

  return (
    <g>
      <circle cx={cx} cy={hy} r={r} fill="#141126" stroke={SNAKE_PAL.outline} strokeWidth={OUTLINE + 1} opacity={0.9} />
      <circle cx={cx} cy={hy} r={r - 12} fill="none" stroke={PALETTE.gold} strokeWidth={3} strokeDasharray="8 12" />
      <Glow x={cx} y={hy} r={r * 1.4} kind="warm" o={0.35} />
      <g transform={`translate(${cx} ${hy}) rotate(${handAng})`}>
        <line x1={0} y1={0} x2={0} y2={-r * 0.72} stroke={PALETTE.orange} strokeWidth={7} strokeLinecap="round" />
        <circle cx={0} cy={-r * 0.72} r={16} fill={PALETTE.gold} stroke={SNAKE_PAL.outline} strokeWidth={3} />
      </g>
      <circle cx={cx} cy={hy} r={12} fill={PALETTE.cream} stroke={SNAKE_PAL.outline} strokeWidth={3} />
      <TinyTown ground={ground} W={W} t={t} lit />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#151328" rim={PALETTE.gold} veil={0.22} dust={28} />
    </g>
  );
};

export const ScaleSkySet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const n = shotNum(id);
  const clearOut = n === 137;
  const { skyBot } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme={clearOut ? 'night' : 'dawn'} stars={90} />;
  if (layer === 'near') return <NearEdge kind="trees" W={W} H={H} ground={ground} t={t} id={id} />;
  const lift = clearOut ? easeInOut(p) * (skyBot + 150) : 0;

  return (
    <g>
      <g transform={`translate(0 ${-lift})`} opacity={clearOut ? 1 - easeInOut(p) * 0.85 : 1}>
        <SkyCoilCanopy W={W} H={H} bottomY={skyBot + 10} t={t} id={id} descend={0.3} fullCover />
      </g>
      <TinyTown ground={ground} W={W} t={t} lit />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#111924" rim={clearOut ? PALETTE.sky : SNAKE_PAL.scaleBright} veil={0.24} dust={28} />
    </g>
  );
};

export const BirdsFallSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const { skyBot } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="dawn" stars={55} />;
  if (layer === 'near') return <NearEdge kind="branches" W={W} H={H} ground={ground} t={t} id={id} />;
  const coilY = skyBot - 75;
  return (
    <g>
      <SkyCoilCanopy W={W} H={H} bottomY={coilY} t={t} id={id} descend={0.35} />
      {Array.from({ length: 10 }).map((_, i) => {
        const bx = W * (0.1 + 0.8 * rnd(71, i)) + Math.sin(t * 0.08 + i) * 18;
        const by = lerp(ground - 90, coilY + 40, clamp(p * 0.65 + rnd(72, i) * 0.45));
        const flap = Math.sin(t * 0.35 + i * 2) * 8;
        return (
          <path
            key={i}
            d={`M ${bx - 22} ${by + flap} Q ${bx - 10} ${by - 12} ${bx} ${by} Q ${bx + 10} ${by - 12} ${bx + 22} ${by + flap}`}
            fill="none"
            stroke="#0F101E"
            strokeWidth={5}
            strokeLinecap="round"
          />
        );
      })}
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#151428" rim={PALETTE.sky} veil={0.22} dust={26} />
    </g>
  );
};

export const LooseDriftSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const { skyBot } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="dawn" stars={55} />;
  if (layer === 'near') return <NearEdge kind="street" W={W} H={H} ground={ground} t={t} id={id} />;
  const coilY = skyBot - 75;

  return (
    <g>
      <SkyCoilCanopy W={W} H={H} bottomY={coilY} t={t} id={id} descend={0.4} />
      <TinyTown ground={ground} W={W} t={t} lit />
      {Array.from({ length: 8 }).map((_, i) => {
        const lx = W * (0.12 + 0.76 * rnd(81, i));
        const ly = lerp(ground - 40, coilY + 50, clamp(p * 0.6 + rnd(82, i) * 0.45));
        const rot = t * (i % 2 === 0 ? 1.4 : -1.2) + i * 24;
        return (
          <g key={i} transform={`translate(${lx} ${ly}) rotate(${rot})`}>
            {i % 2 === 0 ? (
              <rect x={-26} y={-12} width={52} height={24} rx={6} fill="#364666" stroke={SNAKE_PAL.outline} strokeWidth={3.5} />
            ) : (
              <ellipse cx={0} cy={0} rx={22} ry={9} fill={PALETTE.gold} stroke={SNAKE_PAL.outline} strokeWidth={3} />
            )}
          </g>
        );
      })}
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#151428" rim={PALETTE.cyan} veil={0.22} dust={26} />
    </g>
  );
};

export const SoftSnakeSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const n = shotNum(id);
  const { cx, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="plain" stars={45} />;
  if (layer === 'near') return <NearEdge kind="grass" W={W} H={H} ground={ground} t={t} id={id} />;
  const sag = 1 - 0.14 * easeInOut(p) + Math.sin(t * 0.08) * 0.015;
  const rx = unit * 0.85;
  const ry = unit * 0.36 * sag;

  return (
    <g>
      <FarHills y={ground} W={W} fill="#182724" rim={SNAKE_PAL.plainRim} seed={91} amp={55} />
      <g transform={`translate(${cx} ${ground - ry * 0.65})`}>
        <ellipse cx={0} cy={0} rx={rx} ry={ry} fill={SNAKE_PAL.scaleDeep} stroke={SNAKE_PAL.outline} strokeWidth={OUTLINE + 1} />
        <ellipse cx={0} cy={ry * 0.18} rx={rx * 0.86} ry={ry * 0.62} fill={SNAKE_PAL.scaleMid} stroke={SNAKE_PAL.outline} strokeWidth={OUTLINE} />
        {n === 50 ? (
          <ellipse cx={0} cy={ry * 0.28} rx={rx * 0.55} ry={ry * 0.35} fill={SNAKE_PAL.oceanMid} stroke={SNAKE_PAL.oceanFoam} strokeWidth={3} opacity={0.8} />
        ) : null}
      </g>
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill={SNAKE_PAL.plainDark} rim={SNAKE_PAL.plainRim} veil={0.22} dust={26} />
    </g>
  );
};

export const TideStretchSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, id }) => {
  const { vert, cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="space" stars={100} />;
  if (layer === 'near') return <NearEdge kind="stars" W={W} H={H} ground={ground} t={t} id={id} />;
  const stretch = 1 + 0.38 * easeInOut(p);
  const ex = cx - unit * (vert ? 0.36 : 0.62);
  const sx = cx + unit * (vert ? 0.32 : 0.55);
  const r = unit * (vert ? 0.22 : 0.28);

  return (
    <g>
      <g transform={`translate(${ex} ${hy})`}><EarthProp t={t} len={len} p={p} pp={{ r }} id={`${id}e`} /></g>
      <g transform={`translate(${sx} ${hy})`}>
        <CoilProp t={t} len={len} p={p} pp={{ r, stretchX: stretch, stretchY: 1 / Math.sqrt(stretch) }} id={`${id}c`} />
      </g>
      <GravityArrow x1={sx - r * stretch - 12} y1={hy} x2={ex + r + 18} y2={hy} t={t} color={PALETTE.orange} w={8} />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#100E22" rim={PALETTE.orange} veil={0.22} dust={24} />
    </g>
  );
};

export const SETS_B = {
  dinofall: DinoFallSet,
  compare: CompareSet,
  cube: CubeLawSet,
  energybar: EnergyBarSet,
  tides: TidesSet,
  sealean: SeaLeanSet,
  floodcoast: FloodCoastSet,
  earthpull: EarthPullSet,
  twoworlds: TwoWorldsSet,
  moonwreck: MoonWreckSet,
  daychange: DayChangeSet,
  scalesky: ScaleSkySet,
  birdsfall: BirdsFallSet,
  loosedrift: LooseDriftSet,
  softsnake: SoftSnakeSet,
  tidestretch: TideStretchSet,
};
