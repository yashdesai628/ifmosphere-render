import React from 'react';
import { clamp, easeInOut, easeOut, lerp, rnd } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { BrandChip, BrandLabel, PALETTE } from '../../brand';
import type { SetProps } from './render';
import { SNAKE_PAL, OUTLINE, EarthProp, CoilProp } from './props';
import {
  SkyBackdrop, HazeBand, TinyTown, SkyCoilCanopy, GravityArrow, CardPanel,
  StageMidBase, NearEdge, heroLayout, shotNum,
} from './sets-shared';

export const RocheSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, id }) => {
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="space" stars={100} />;
  if (layer === 'near') return <NearEdge kind="stars" W={W} H={H} ground={ground} t={t} id={id} />;
  const rocheR = unit * 0.56;
  const cxCoil = cx + lerp(unit * 0.62, unit * 0.36, easeInOut(p));

  return (
    <g>
      <circle cx={cx - unit * 0.2} cy={hy} r={rocheR} fill="none" stroke={PALETTE.gold} strokeWidth={4} strokeDasharray="14 12" />
      <g transform={`translate(${cx - unit * 0.2} ${hy})`}><EarthProp t={t} len={len} p={p} pp={{ r: unit * 0.22 }} id={`${id}e`} /></g>
      <g transform={`translate(${cxCoil} ${hy})`}><CoilProp t={t} len={len} p={p} pp={{ r: unit * 0.22, stretchX: 1.24, stretchY: 0.85 }} id={`${id}c`} /></g>
      <BrandChip x={cx - unit * 0.2} y={hy - rocheR - 22} t={t - 4} text="ROCHE LIMIT" color={PALETTE.gold} />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#100E22" rim={PALETTE.gold} veil={0.22} dust={24} />
    </g>
  );
};

export const TearingSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const { cx, skyBot, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="fire" stars={40} />;
  if (layer === 'near') return <NearEdge kind="rooftops" W={W} H={H} ground={ground} t={t} id={id} />;
  const spread = easeInOut(p) * 38;
  const base = skyBot - 55;

  return (
    <g>
      <SkyCoilCanopy W={W} H={H} bottomY={base - 40} t={t} id={id} descend={0.5} burning />
      {[-1, 0, 1].map((k) => {
        const kx = cx + k * (unit * 0.42 + spread);
        const ky = base + Math.abs(k) * 18 + spread * 0.6;
        return (
          <g key={k} transform={`translate(${kx} ${ky}) rotate(${k * 10})`}>
            <polygon
              points="-78,-35 28,-48 82,12 18,52 -68,36"
              fill={SNAKE_PAL.scaleDeep}
              stroke={SNAKE_PAL.moltenOrange}
              strokeWidth={4.5}
              strokeLinejoin="round"
            />
          </g>
        );
      })}
      <TinyTown ground={ground} W={W} t={t} lit />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#19111F" rim={SNAKE_PAL.moltenOrange} veil={0.22} dust={32} />
    </g>
  );
};

export const UnwindSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const { hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="dawn" stars={65} />;
  if (layer === 'near') return <NearEdge kind="clouds" W={W} H={H} ground={ground} t={t} id={id} />;
  const shift = p * 90;

  return (
    <g>
      {[-1, 0, 1].map((i) => {
        const y = hy + i * (unit * 0.24);
        const amp = 46 + i * 10;
        return (
          <path
            key={i}
            d={`M -300 ${y} Q ${W * 0.25 + shift} ${y - amp} ${W * 0.5} ${y} T ${W + 300} ${y}`}
            fill="none"
            stroke={i === 0 ? SNAKE_PAL.scaleBright : SNAKE_PAL.scaleDeep}
            strokeWidth={34 - Math.abs(i) * 6}
            strokeLinecap="round"
          />
        );
      })}
      <TinyTown ground={ground} W={W} t={t} lit />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#141428" rim={SNAKE_PAL.scaleBright} veil={0.22} dust={30} />
    </g>
  );
};

export const ChunkRainSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const { skyTop } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="fire" stars={25} rayPos={[W * 0.5, skyTop]} rayColor={SNAKE_PAL.moltenOrange} rayOpacity={0.16} />;
  if (layer === 'near') return <NearEdge kind="rooftops" W={W} H={H} ground={ground} t={t} id={id} />;
  return (
    <g>
      <HazeBand id={id} y={ground - 60} W={W} h={240} color={SNAKE_PAL.moltenOrange} o={0.35} />
      {Array.from({ length: 7 }).map((_, i) => {
        const cx = W * (0.14 + 0.72 * rnd(111, i)) + p * 85;
        const cy = lerp(skyTop - 30, ground - 95, (p * 0.85 + rnd(112, i) * 0.7) % 1);
        return (
          <g key={i} transform={`translate(${cx} ${cy}) rotate(20)`}>
            <polygon points="-24,-120 0,0 24,-120" fill={SNAKE_PAL.moltenOrange} opacity={0.75} />
            <polygon points="-32,-18 12,-30 34,8 6,28 -26,18" fill={SNAKE_PAL.scaleDeep} stroke={SNAKE_PAL.outline} strokeWidth={3.5} />
          </g>
        );
      })}
      <TinyTown ground={ground} W={W} t={t} lit />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#1E121B" rim={SNAKE_PAL.moltenOrange} veil={0.2} dust={36} />
    </g>
  );
};

export const ChunkMountainSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const { vert, cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="ash" stars={35} />;
  if (layer === 'near') return <NearEdge kind="peaks" W={W} H={H} ground={ground} t={t} id={id} />;
  const mx = cx - unit * (vert ? 0.28 : 0.48);
  const kx = cx + unit * (vert ? 0.28 : 0.48);
  const ky = hy - 40 + easeInOut(p) * 55;
  const hPeak = unit * 0.56;

  return (
    <g>
      <polygon points={`${mx - hPeak * 0.7},${ground} ${mx},${ground - hPeak} ${mx + hPeak * 0.7},${ground}`} fill="#2E2E3F" stroke={SNAKE_PAL.outline} strokeWidth={OUTLINE} />
      <polygon points={`${mx - hPeak * 0.18},${ground - hPeak * 0.74} ${mx},${ground - hPeak} ${mx + hPeak * 0.18},${ground - hPeak * 0.74}`} fill={PALETTE.cream} />
      <g transform={`translate(${kx} ${ky})`}>
        <polygon points={`-40,-${hPeak * 0.85} 40,-${hPeak * 0.85} 0,0`} fill={SNAKE_PAL.moltenOrange} opacity={0.65} />
        <polygon points="-95,-75 45,-92 105,15 30,85 -88,62" fill={SNAKE_PAL.scaleDeep} stroke={SNAKE_PAL.moltenGold} strokeWidth={4} />
      </g>
      <BrandChip x={mx} y={ground - hPeak - 26} t={t - 4} text="EVEREST SCALE" color={PALETTE.cream} />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#1E1A26" rim={SNAKE_PAL.ashLight} veil={0.22} dust={30} />
    </g>
  );
};

export const AtmosphereSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, id }) => {
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="space" stars={100} />;
  if (layer === 'near') return <NearEdge kind="earthlimb" W={W} H={H} ground={ground} t={t} id={id} />;
  const earthR = unit * 1.6;
  const ey = ground + earthR * 0.82;
  const coilY = hy - unit * 0.1 + easeInOut(p) * 75;

  return (
    <g>
      <circle cx={cx} cy={ey} r={earthR + 28} fill="none" stroke={PALETTE.cyan} strokeWidth={8} opacity={0.75} />
      <circle cx={cx} cy={ey} r={earthR} fill={SNAKE_PAL.earthBlue} stroke={SNAKE_PAL.outline} strokeWidth={OUTLINE} />
      <g transform={`translate(${cx} ${coilY})`}>
        <CoilProp t={t} len={len} p={p} pp={{ r: unit * 0.36, molten: 0.25 }} id={`${id}c`} />
      </g>
      <BrandChip x={cx - unit * 0.45} y={ey - earthR - 42} t={t - 4} text="100 KM AIR LAYER" color={PALETTE.cyan} />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#0C172C" rim={PALETTE.cyan} veil={0.22} dust={24} />
    </g>
  );
};

export const SkinBurnSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="fire" stars={35} />;
  if (layer === 'near') return <NearEdge kind="embers" W={W} H={H} ground={ground} t={t} id={id} />;
  const r = unit * 0.9;
  const cy = hy - r * 0.35;

  return (
    <g>
      <Glow x={cx} y={cy + r} r={unit * 0.85} kind="warm" o={0.65} />
      <circle cx={cx} cy={cy} r={r} fill={SNAKE_PAL.scaleDeep} stroke={SNAKE_PAL.outline} strokeWidth={OUTLINE} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={SNAKE_PAL.moltenOrange} strokeWidth={16} opacity={0.85} />
      <circle cx={cx} cy={cy} r={r + 8} fill="none" stroke={SNAKE_PAL.moltenGold} strokeWidth={5} opacity={0.85} />
      <BrandChip x={cx} y={cy + r + 32} t={t - 4} text="THIN CHAR LAYER ONLY" color={PALETTE.orange} />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#1E1016" rim={SNAKE_PAL.moltenOrange} veil={0.22} dust={32} />
    </g>
  );
};

export const MassComingSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const { skyBot } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="dawn" stars={55} />;
  if (layer === 'near') return <NearEdge kind="rooftops" W={W} H={H} ground={ground} t={t} id={id} />;
  const bot = skyBot - 55 + easeInOut(p) * 65;

  return (
    <g>
      <SkyCoilCanopy W={W} H={H} bottomY={bot} t={t} id={id} descend={1.2} fullCover />
      <GravityArrow x1={W * 0.25} y1={bot - 10} x2={W * 0.25} y2={bot + 90} t={t} color={PALETTE.orange} w={9} />
      <GravityArrow x1={W * 0.75} y1={bot - 10} x2={W * 0.75} y2={bot + 90} t={t} color={PALETTE.orange} w={9} />
      <TinyTown ground={ground} W={W} t={t} lit />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#151226" rim={PALETTE.orange} veil={0.22} dust={30} />
    </g>
  );
};

export const AnimalOceanSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const { skyBot } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="dawn" stars={45} />;
  if (layer === 'near') return <NearEdge kind="rocks" W={W} H={H} ground={ground} t={t} id={id} />;
  const y0 = skyBot - 60 + easeInOut(p) * 40;

  return (
    <g>
      {[0, 1, 2].map((row) => {
        const y = y0 - row * 95;
        const shift = Math.sin(t * 0.08 + row) * 35;
        return (
          <path
            key={row}
            d={`M -400 -400 L ${W + 400} -400 L ${W + 400} ${y} Q ${W * 0.75 + shift} ${y + 52} ${W * 0.5 + shift} ${y} T -400 ${y} Z`}
            fill={row === 0 ? SNAKE_PAL.scaleMid : row === 1 ? SNAKE_PAL.scaleDeep : SNAKE_PAL.scaleDark}
            stroke={SNAKE_PAL.outline}
            strokeWidth={OUTLINE}
          />
        );
      })}
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#121A26" rim={SNAKE_PAL.scaleBright} veil={0.22} dust={28} />
    </g>
  );
};

export const SpeedSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const n = shotNum(id);
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="stage" stars={45} rayPos={[cx, hy]} rayColor={PALETTE.orange} rayOpacity={0.14} />;
  if (layer === 'near') return <NearEdge kind="streaks" W={W} H={H} ground={ground} t={t} id={id} />;
  const r = unit * 0.42;
  const maxAng = lerp(-125, 118, easeOut(clamp(t / 14))) + Math.sin(t * 0.45) * 3.5;

  return (
    <g>
      <path d={`M ${cx - r} ${hy + 30} A ${r} ${r} 0 1 1 ${cx + r} ${hy + 30}`} fill="#120E24" stroke={SNAKE_PAL.outline} strokeWidth={OUTLINE + 2} />
      <path d={`M ${cx - r + 18} ${hy + 30} A ${r - 18} ${r - 18} 0 0 1 ${cx + r - 18} ${hy + 30}`} fill="none" stroke={PALETTE.cyan} strokeWidth={10} />
      <path d={`M ${cx + r * 0.45} ${hy - r * 0.68} A ${r - 18} ${r - 18} 0 0 1 ${cx + r - 18} ${hy + 30}`} fill="none" stroke={PALETTE.red} strokeWidth={14} />
      <g transform={`translate(${cx} ${hy + 30}) rotate(${maxAng})`}>
        <polygon points="-8,14 0,-138 8,14" fill={PALETTE.orange} stroke={SNAKE_PAL.outline} strokeWidth={3} />
        <circle cx={0} cy={0} r={16} fill={PALETTE.cream} stroke={SNAKE_PAL.outline} strokeWidth={3.5} />
      </g>
      <BrandChip x={cx} y={hy + unit * 0.34} t={t - 4} text={n === 76 ? 'MIN SPEED: 11 KM/S' : '11 KM / SEC'} color={PALETTE.gold} />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#18132B" rim={PALETTE.orange} veil={0.22} dust={24} />
    </g>
  );
};

export const EscapeSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, id }) => {
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="space" stars={105} />;
  if (layer === 'near') return <NearEdge kind="stars" W={W} H={H} ground={ground} t={t} id={id} />;
  const r = unit * 0.3;

  return (
    <g>
      <g transform={`translate(${cx} ${hy})`}><EarthProp t={t} len={len} p={p} pp={{ r }} id={`${id}e`} /></g>
      <GravityArrow x1={cx - r - 20} y1={hy} x2={cx - r - 190} y2={hy - 90} t={t} color={PALETTE.cyan} w={7} />
      <GravityArrow x1={cx + r + 190} y1={hy - 90} x2={cx + r + 18} y2={hy} t={t} color={PALETTE.orange} w={9} />
      <BrandChip x={cx - r - 100} y={hy + 45} t={t - 4} text="ESCAPE: 11.2" color={PALETTE.cyan} />
      <BrandChip x={cx + r + 100} y={hy + 45} t={t - 7} text="INBOUND: 11.2" color={PALETTE.orange} />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#100E22" rim={PALETTE.orange} veil={0.22} dust={24} />
    </g>
  );
};

export const BulletSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="stage" stars={45} />;
  if (layer === 'near') return <NearEdge kind="streaks" W={W} H={H} ground={ground} t={t} id={id} />;
  const prog = easeOut(clamp(t / 15));

  return (
    <g>
      <CardPanel x={cx} y={hy} w={unit * 1.45} h={unit * 0.72} t={t} color={PALETTE.gold} title="SPEED COMPARISON">
        <rect x={-unit * 0.56} y={-55} width={unit * 0.14 * prog} height={38} rx={8} fill={PALETTE.sky} stroke={SNAKE_PAL.outline} strokeWidth={3} />
        <BrandLabel x={-unit * 0.36} y={-28} t={t - 4} text="BULLET: 1.2 KM/S" size={22} color={PALETTE.sky} anchor="start" />
        <rect x={-unit * 0.56} y={22} width={unit * 1.12 * prog} height={44} rx={8} fill={SNAKE_PAL.moltenOrange} stroke={SNAKE_PAL.outline} strokeWidth={3.5} />
        <BrandLabel x={0} y={102} t={t - 6} text="SNAKE: 11 KM/S (9x FASTER)" size={24} color={PALETTE.gold} />
      </CardPanel>
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#18132B" rim={PALETTE.gold} veil={0.24} dust={24} />
    </g>
  );
};

export const FirstTouchSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const { cx, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="fire" stars={30} rayPos={[cx, ground - 20]} rayColor={SNAKE_PAL.moltenGold} rayOpacity={0.25} />;
  if (layer === 'near') return <NearEdge kind="rocks" W={W} H={H} ground={ground} t={t} id={id} />;
  const ringR = lerp(40, unit * 0.95, easeOut(p));

  return (
    <g>
      <SkyCoilCanopy W={W} H={H} bottomY={ground - 60} t={t} id={id} descend={0.6} burning />
      <Glow x={cx} y={ground - 30} r={unit * 0.8} kind="warm" o={0.8} />
      <ellipse cx={cx} cy={ground - 20} rx={ringR} ry={ringR * 0.24} fill="none" stroke={PALETTE.cream} strokeWidth={7} opacity={1 - p * 0.4} />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#241214" rim={SNAKE_PAL.moltenGold} veil={0.18} dust={36} />
    </g>
  );
};

export const VapourFlashSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="flash" stars={0} rayPos={[cx, ground - 40]} rayColor="#FFF" rayOpacity={0.35} />;
  if (layer === 'near') return <NearEdge kind="shockring" W={W} H={H} ground={ground} t={t} id={id} />;
  const expand = 0.75 + easeOut(p) * 0.45;

  return (
    <g>
      <Glow x={cx} y={hy} r={unit * 1.1} kind="warm" o={0.85} />
      <g transform={`translate(${cx} ${ground - 30}) scale(${expand})`}>
        <path
          d={`M -110 0 L -75 -190 C -180 -210 -190 -360 0 -370 C 190 -360 180 -210 75 -190 L 110 0 Z`}
          fill={SNAKE_PAL.moltenOrange}
          stroke={SNAKE_PAL.outline}
          strokeWidth={OUTLINE}
        />
        <ellipse cx={0} cy={-275} rx={125} ry={65} fill={SNAKE_PAL.moltenGold} opacity={0.85} />
      </g>
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#2C1612" rim={PALETTE.cream} veil={0.12} dust={32} />
    </g>
  );
};

export const ShockwaveSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, id }) => {
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="space" stars={95} />;
  if (layer === 'near') return <NearEdge kind="stars" W={W} H={H} ground={ground} t={t} id={id} />;
  const r = unit * 0.42;

  return (
    <g>
      <g transform={`translate(${cx} ${hy})`}><EarthProp t={t} len={len} p={p} pp={{ r, molten: 0.4 }} id={`${id}e`} /></g>
      {[0, 1, 2].map((i) => {
        const rr = ((p * 1.6 + i * 0.33) % 1) * r * 2.1;
        return (
          <circle
            key={i}
            cx={cx + r * 0.45}
            cy={hy - r * 0.35}
            r={rr}
            fill="none"
            stroke={PALETTE.orange}
            strokeWidth={5}
            opacity={1 - rr / (r * 2.1)}
          />
        );
      })}
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#140D1B" rim={PALETTE.orange} veil={0.22} dust={24} />
    </g>
  );
};

export const MountainFoldSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const { cx, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="ash" stars={25} />;
  if (layer === 'near') return <NearEdge kind="rocks" W={W} H={H} ground={ground} t={t} id={id} />;
  const fold = 1 - 0.68 * easeInOut(p);

  return (
    <g>
      <g transform={`translate(${cx} ${ground}) scale(1 ${fold})`}>
        <polygon points={`-${unit * 0.9},0 -${unit * 0.45},-${unit * 0.55} 0,0`} fill="#3E3B4F" stroke={SNAKE_PAL.outline} strokeWidth={OUTLINE} />
        <polygon points={`-${unit * 0.25},0 ${unit * 0.22},-${unit * 0.68} ${unit * 0.72},0`} fill="#2E2C3D" stroke={SNAKE_PAL.outline} strokeWidth={OUTLINE} />
      </g>
      <GravityArrow x1={cx - unit * 0.35} y1={ground - unit * 0.7} x2={cx - unit * 0.35} y2={ground - unit * 0.28} t={t} color={PALETTE.orange} w={8} />
      <GravityArrow x1={cx + unit * 0.25} y1={ground - unit * 0.7} x2={cx + unit * 0.25} y2={ground - unit * 0.28} t={t} color={PALETTE.orange} w={8} />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#1E1822" rim={SNAKE_PAL.moltenOrange} veil={0.22} dust={32} />
    </g>
  );
};

export const SETS_C = {
  roche: RocheSet,
  tearing: TearingSet,
  unwind: UnwindSet,
  chunkrain: ChunkRainSet,
  chunkmountain: ChunkMountainSet,
  atmosphere: AtmosphereSet,
  skinburn: SkinBurnSet,
  masscoming: MassComingSet,
  animalocean: AnimalOceanSet,
  speed: SpeedSet,
  escape: EscapeSet,
  bullet: BulletSet,
  firsttouch: FirstTouchSet,
  vapourflash: VapourFlashSet,
  shockwave: ShockwaveSet,
  mountainfold: MountainFoldSet,
};
