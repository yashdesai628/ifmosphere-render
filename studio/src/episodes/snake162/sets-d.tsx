import React from 'react';
import { easeInOut, lerp, rnd } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { BrandChip, BrandLabel, PALETTE, FONTS } from '../../brand';
import type { SetProps } from './render';
import { SNAKE_PAL, OUTLINE, EarthProp, MoonProp, CoilProp, CountCalProp, AsteroidProp } from './props';
import {
  SkyBackdrop, HazeBand, CardPanel, StageMidBase, NearEdge, heroLayout, shotNum,
} from './sets-shared';

export const OceanBoilSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="steam" stars={20} />;
  if (layer === 'near') return <NearEdge kind="waves" W={W} H={H} ground={ground} t={t} id={id} />;
  return (
    <g>
      {Array.from({ length: 6 }).map((_, i) => {
        const sx = W * (0.14 + i * 0.145);
        const drift = Math.sin(t * 0.08 + i) * 14;
        return (
          <g key={i} transform={`translate(${sx + drift} ${ground})`}>
            <ellipse cx={0} cy={-unit * 0.25} rx={36} ry={unit * 0.34} fill="#CBD6E8" opacity={0.38} />
            <ellipse cx={drift * 0.5} cy={-unit * 0.5} rx={58} ry={48} fill="#DCE5F2" opacity={0.32} />
          </g>
        );
      })}
      <HazeBand id={id} y={hy} W={W} h={220} color="#CBD6E8" o={0.25} />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#182C42" rim={SNAKE_PAL.moltenGold} veil={0.2} dust={34} />
    </g>
  );
};

export const CrustCrackSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, id }) => {
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="space" stars={95} rayPos={[cx, hy]} rayColor={SNAKE_PAL.moltenOrange} rayOpacity={0.14} />;
  if (layer === 'near') return <NearEdge kind="stars" W={W} H={H} ground={ground} t={t} id={id} />;
  return (
    <g>
      <g transform={`translate(${cx} ${hy})`}>
        <EarthProp t={t} len={len} p={p} pp={{ r: unit * 0.44, molten: 0.72 + p * 0.25 }} id={`${id}e`} />
      </g>
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#180D14" rim={SNAKE_PAL.moltenOrange} veil={0.22} dust={28} />
    </g>
  );
};

export const MagmaSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const { cx, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="fire" stars={20} />;
  if (layer === 'near') return <NearEdge kind="lava" W={W} H={H} ground={ground} t={t} id={id} />;
  const surge = easeInOut(p) * 35;

  return (
    <g>
      <Glow x={cx} y={ground} r={unit * 1.1} kind="red" o={0.65} />
      <path
        d={`M -200 ${ground} L ${W * 0.28} ${ground - 35} L ${W * 0.42} ${ground + 10} L ${W * 0.64} ${ground - 42} L ${W + 200} ${ground} L ${W + 200} ${ground + 300} L -200 ${ground + 300} Z`}
        fill="#241012"
        stroke={SNAKE_PAL.moltenOrange}
        strokeWidth={6}
      />
      <rect x={-200} y={ground - surge} width={W + 400} height={140} fill={SNAKE_PAL.moltenOrange} opacity={0.48} />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#30110D" rim={SNAKE_PAL.moltenGold} veil={0.18} dust={36} />
    </g>
  );
};

export const EarthGoneSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, id }) => {
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="space" stars={90} />;
  if (layer === 'near') return <NearEdge kind="debris" W={W} H={H} ground={ground} t={t} id={id} />;
  const offset = lerp(unit * 0.26, unit * 0.1, easeInOut(p));
  const r = unit * 0.36;

  return (
    <g>
      <Glow x={cx} y={hy} r={unit * 0.9} kind="red" o={0.55} />
      <g transform={`translate(${cx - offset} ${hy})`}><EarthProp t={t} len={len} p={p} pp={{ r, molten: 0.9 }} id={`${id}e`} /></g>
      <g transform={`translate(${cx + offset} ${hy})`}><CoilProp t={t} len={len} p={p} pp={{ r: r * 0.92, molten: 0.8 }} id={`${id}c`} /></g>
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#190E17" rim={SNAKE_PAL.moltenOrange} veil={0.22} dust={28} />
    </g>
  );
};

export const FormulaSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="stage" stars={55} rayPos={[cx, 0]} rayColor={PALETTE.cyan} rayOpacity={0.1} />;
  if (layer === 'near') return <NearEdge kind="ground" W={W} H={H} ground={ground} t={t} id={id} />;
  const parts: [string, string][] = [
    ['E', PALETTE.gold],
    ['=', PALETTE.cream],
    ['1/2 m', PALETTE.cyan],
    ['v²', PALETTE.orange],
  ];
  const step = vert ? 185 : 230;

  return (
    <g>
      {parts.map(([sym, col], i) => {
        const x = vert ? cx + (i % 2 === 0 ? -115 : 115) : cx + (i - 1.5) * step;
        const y = vert ? hy + (i < 2 ? -90 : 90) : hy + Math.sin(t * 0.08 + i) * 5;
        return (
          <CardPanel key={i} x={x} y={y} w={175} h={140} t={t - i * 4} color={col}>
            <text y={18} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={44} fill={col}>
              {sym}
            </text>
          </CardPanel>
        );
      })}
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#18142E" rim={PALETTE.cyan} veil={0.25} dust={24} />
    </g>
  );
};

export const CalculatorSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="stage" stars={55} />;
  if (layer === 'near') return <NearEdge kind="ground" W={W} H={H} ground={ground} t={t} id={id} />;
  const blink = Math.floor(t / 12) % 2 === 0 ? 1 : 0.2;

  return (
    <g>
      <CardPanel x={cx} y={hy} w={unit * 1.45} h={unit * 0.72} t={t} color={PALETTE.cyan} title="KINETIC EQUATION">
        <BrandLabel x={0} y={-20} t={t - 3} text="0.5 × 1.07e24 KG × (11,000 M/S)²" size={26} color={PALETTE.cream} />
        <BrandLabel x={0} y={48} t={t - 8} text="= 6.5 × 10^31 JOULES" size={38} color={PALETTE.gold} />
        <rect x={unit * 0.56} y={24} width={12} height={32} fill={PALETTE.gold} opacity={blink} />
      </CardPanel>
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#18142E" rim={PALETTE.cyan} veil={0.25} dust={24} />
    </g>
  );
};

export const Number162Set: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, id }) => {
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="fire" stars={50} rayPos={[cx, hy]} rayColor={PALETTE.gold} rayOpacity={0.18} />;
  if (layer === 'near') return <NearEdge kind="sparks" W={W} H={H} ground={ground} t={t} id={id} />;
  return (
    <g>
      <g transform={`translate(${cx} ${hy - unit * 0.08}) scale(${unit / 350})`}>
        <CountCalProp t={t} len={len} p={p} pp={{ n: 162000000, label: 'DINOSAUR KILLERS', color: PALETTE.gold }} id={`${id}n`} />
      </g>
      {[-2, -1, 1, 2].map((k) => (
        <g key={k} transform={`translate(${cx + k * unit * 0.28} ${hy + unit * 0.26})`}>
          <AsteroidProp t={t - Math.abs(k) * 3} len={len} p={p} pp={{ r: 28, fire: true }} id={`${id}a${k}`} />
        </g>
      ))}
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#1D1222" rim={PALETTE.gold} veil={0.22} dust={32} />
    </g>
  );
};

export const VerdictSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, id }) => {
  const n = shotNum(id);
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="stage" stars={60} rayPos={[cx, 0]} rayColor={PALETTE.gold} rayOpacity={0.12} />;
  if (layer === 'near') return <NearEdge kind="ground" W={W} H={H} ground={ground} t={t} id={id} />;
  const badge = n === 109 ? 'THE TWIST' : n === 128 ? 'HYPOTHETICAL' : n === 131 ? 'YOUR VERDICT?' : '162 MILLION';

  return (
    <g>
      <CardPanel x={cx} y={hy} w={unit * 1.4} h={unit * 0.68} t={t} color={PALETTE.gold} title={badge}>
        <g transform={`translate(${-unit * 0.34} 20)`}><EarthProp t={t} len={len} p={p} pp={{ r: unit * 0.16 }} id={`${id}e`} /></g>
        <BrandLabel x={0} y={28} t={t - 3} text="VS" size={34} color={PALETTE.cream} />
        <g transform={`translate(${unit * 0.34} 20)`}><CoilProp t={t} len={len} p={p} pp={{ r: unit * 0.16 }} id={`${id}c`} /></g>
      </CardPanel>
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#1B1633" rim={PALETTE.gold} veil={0.24} dust={26} />
    </g>
  );
};

export const MoltenSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, id }) => {
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="space" stars={95} rayPos={[cx, hy]} rayColor={SNAKE_PAL.moltenOrange} rayOpacity={0.12} />;
  if (layer === 'near') return <NearEdge kind="debris" W={W} H={H} ground={ground} t={t} id={id} />;
  return (
    <g>
      <g transform={`translate(${cx} ${hy}) rotate(${t * 0.18})`}>
        <EarthProp t={t} len={len} p={p} pp={{ r: unit * 0.44, molten: 1 }} id={`${id}m`} />
      </g>
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#180C12" rim={SNAKE_PAL.moltenOrange} veil={0.22} dust={28} />
    </g>
  );
};

export const HeavierSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, id }) => {
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="space" stars={95} />;
  if (layer === 'near') return <NearEdge kind="stars" W={W} H={H} ground={ground} t={t} id={id} />;
  const r = unit * 0.36;

  return (
    <g>
      <circle cx={cx - unit * 0.34} cy={hy} r={r * 0.88} fill="none" stroke={PALETTE.sky} strokeWidth={3} strokeDasharray="10 10" opacity={0.65} />
      <g transform={`translate(${cx + unit * 0.24} ${hy})`}>
        <EarthProp t={t} len={len} p={p} pp={{ r, molten: 0.92, label: '+18% HEAVIER' }} id={`${id}h`} />
      </g>
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#140D1B" rim={PALETTE.orange} veil={0.22} dust={24} />
    </g>
  );
};

export const SteamWorldSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, id }) => {
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="space" stars={90} />;
  if (layer === 'near') return <NearEdge kind="stars" W={W} H={H} ground={ground} t={t} id={id} />;
  const r = unit * 0.42;

  return (
    <g>
      <g transform={`translate(${cx} ${hy})`}>
        <EarthProp t={t} len={len} p={p} pp={{ r, molten: 0.65 }} id={`${id}s`} />
      </g>
      {[-0.45, 0, 0.45].map((yf, i) => (
        <ellipse
          key={i}
          cx={cx + Math.sin(t * 0.08 + i) * 18}
          cy={hy + yf * r}
          rx={r * 1.24}
          ry={r * 0.28}
          fill="#DDE6F5"
          opacity={0.62}
          stroke={SNAKE_PAL.outline}
          strokeWidth={3}
        />
      ))}
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#151926" rim="#DDE6F5" veil={0.22} dust={28} />
    </g>
  );
};

export const RockRainSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const { skyTop } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="ash" stars={20} />;
  if (layer === 'near') return <NearEdge kind="lava" W={W} H={H} ground={ground} t={t} id={id} />;
  return (
    <g>
      {Array.from({ length: 20 }).map((_, i) => {
        const rx = W * rnd(131, i);
        const ry = lerp(skyTop, ground - 20, (p * 1.4 + rnd(132, i)) % 1);
        return (
          <g key={i} transform={`translate(${rx} ${ry})`}>
            <line x1={0} y1={-36} x2={0} y2={0} stroke={SNAKE_PAL.moltenOrange} strokeWidth={4} opacity={0.75} />
            <circle cx={0} cy={0} r={6 + rnd(133, i) * 6} fill={SNAKE_PAL.moltenGold} stroke={SNAKE_PAL.outline} strokeWidth={2.5} />
          </g>
        );
      })}
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#2A1112" rim={SNAKE_PAL.moltenOrange} veil={0.2} dust={32} />
    </g>
  );
};

export const NewMoonSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, id }) => {
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="space" stars={105} />;
  if (layer === 'near') return <NearEdge kind="stars" W={W} H={H} ground={ground} t={t} id={id} />;
  const mx = cx + Math.cos(t * 0.05) * unit * 0.62;
  const my = hy + Math.sin(t * 0.05) * unit * 0.16;

  return (
    <g>
      <ellipse cx={cx} cy={hy} rx={unit * 0.64} ry={unit * 0.18} fill="none" stroke={PALETTE.gold} strokeWidth={3} strokeDasharray="8 10" opacity={0.65} />
      <g transform={`translate(${cx} ${hy})`}><EarthProp t={t} len={len} p={p} pp={{ r: unit * 0.28, molten: 0.7 }} id={`${id}e`} /></g>
      <g transform={`translate(${mx} ${my})`}><MoonProp t={t} len={len} p={p} pp={{ r: unit * 0.11, label: 'NEW MOON' }} id={`${id}m`} /></g>
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#130D1C" rim={PALETTE.gold} veil={0.22} dust={24} />
    </g>
  );
};

export const DebrisSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, id }) => {
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="space" stars={100} />;
  if (layer === 'near') return <NearEdge kind="rocks" W={W} H={H} ground={ground} t={t} id={id} />;
  return (
    <g>
      <g transform={`translate(${cx} ${hy})`}><EarthProp t={t} len={len} p={p} pp={{ r: unit * 0.28, molten: 0.8 }} id={`${id}e`} /></g>
      {Array.from({ length: 18 }).map((_, i) => {
        const a = t * (0.04 + rnd(141, i) * 0.03) + i * 0.35;
        const dx = cx + Math.cos(a) * unit * (0.45 + rnd(142, i) * 0.42);
        const dy = hy + Math.sin(a) * unit * 0.22;
        return <polygon key={i} points={`${dx - 8},${dy} ${dx},${dy - 7} ${dx + 9},${dy + 3} ${dx - 3},${dy + 8}`} fill="#8B7E78" stroke={SNAKE_PAL.outline} strokeWidth={2.5} />;
      })}
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#140E1A" rim={PALETTE.orange} veil={0.22} dust={26} />
    </g>
  );
};

export const LifeGoneSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const n = shotNum(id);
  const { unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="ash" stars={n === 93 ? 15 : 40} />;
  if (layer === 'near') {
    return (
      <g>
        <NearEdge kind="rocks" W={W} H={H} ground={ground} t={t} id={id} />
        {/* Generic curved rib-fossil silhouettes in outer corners, strictly zero skull/face */}
        <path d={`M ${W * 0.05} ${ground + 45} Q ${W * 0.07} ${ground - 20} ${W * 0.1} ${ground + 45}`} fill="none" stroke="#8C8798" strokeWidth={7} strokeLinecap="round" />
        <path d={`M ${W * 0.9} ${ground + 45} Q ${W * 0.93} ${ground - 15} ${W * 0.95} ${ground + 45}`} fill="none" stroke="#8C8798" strokeWidth={7} strokeLinecap="round" />
      </g>
    );
  }
  return (
    <g>
      <path d={`M ${W * 0.15} ${ground + 2} L ${W * 0.25} ${ground + 34} L ${W * 0.36} ${ground + 12}`} fill="none" stroke={SNAKE_PAL.outline} strokeWidth={4} />
      <path d={`M ${W * 0.72} ${ground + 2} L ${W * 0.8} ${ground + 42} L ${W * 0.88} ${ground + 14}`} fill="none" stroke={SNAKE_PAL.outline} strokeWidth={4} />
      <BrandChip x={W * 0.5} y={ground - unit * 0.45} t={t - 5} text="STERILE SURFACE" color={PALETTE.red} />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#1B1922" rim={SNAKE_PAL.ashMid} veil={n === 93 ? 0.4 : 0.28} dust={28} />
    </g>
  );
};

export const SETS_D = {
  oceanboil: OceanBoilSet,
  crustcrack: CrustCrackSet,
  magma: MagmaSet,
  earthgone: EarthGoneSet,
  formula: FormulaSet,
  calculator: CalculatorSet,
  number162: Number162Set,
  verdict: VerdictSet,
  molten: MoltenSet,
  heavier: HeavierSet,
  steamworld: SteamWorldSet,
  rockrain: RockRainSet,
  newmoon: NewMoonSet,
  debris: DebrisSet,
  lifegone: LifeGoneSet,
};
