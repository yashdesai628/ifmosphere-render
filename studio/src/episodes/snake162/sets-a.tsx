import React from 'react';
import { clamp, easeInOut, easeOut, lerp, rnd } from '../../engine/anim';
import { Glow, Cone } from '../../engine/light';
import { BrandChip, BrandLabel, PALETTE, FONTS } from '../../brand';
import type { SetProps } from './render';
import {
  SNAKE_PAL, OUTLINE, EarthProp, MoonProp, CoilProp, CountCalProp, AsteroidProp, WhaleProp,
} from './props';
import {
  SkyBackdrop, HazeBand, FarHills, TinyTown, SkyCoilCanopy, GravityArrow, CardPanel, DinoSil,
  StageMidBase, NearEdge, heroLayout, shotNum, spNum, spStr,
} from './sets-shared';

export const FallOpeningSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, sp, id }) => {
  const n = shotNum(id);
  const urgent = n === 2 || spStr(sp, 'damage') === 'high' || spNum(sp, 'phase') > 0;
  const { vert, cx, skyTop, skyBot, unit } = heroLayout(W, H, ground);
  if (layer === 'far') {
    return (
      <SkyBackdrop
        id={id}
        W={W}
        H={H}
        t={t}
        theme={urgent ? 'fire' : 'dawn'}
        stars={105}
        rayPos={[W * 0.5, ground - 60]}
        rayColor={urgent ? SNAKE_PAL.moltenOrange : SNAKE_PAL.dawnGold}
        rayOpacity={urgent ? 0.16 : 0.14}
      />
    );
  }
  if (layer === 'near') return <NearEdge kind="rooftops" W={W} H={H} ground={ground} t={t} id={id} />;
  const descend = easeInOut(p) * 22;
  const coilR = vert ? W * 0.54 : unit * 1.05;
  const coilY = (skyTop + skyBot) * 0.5 - (urgent ? 6 : 20) + descend;

  return (
    <g>
      <FarHills y={ground} W={W} fill="#141126" rim={SNAKE_PAL.dawnRim} seed={19} amp={65} />
      <HazeBand id={id} y={ground - 40} W={W} h={220} color={urgent ? SNAKE_PAL.moltenOrange : SNAKE_PAL.dawnRim} o={0.34} />
      <g transform={`translate(${cx} ${coilY})`}>
        <CoilProp
          t={t}
          len={len}
          p={p}
          pp={{ r: coilR, stretchX: vert ? 1.04 : 2.05, stretchY: vert ? 0.54 : 0.56, molten: urgent ? 0.25 : 0, instant: true }}
          id={`${id}hero`}
        />
      </g>
      {urgent ? (
        <>
          <GravityArrow x1={W * 0.18} y1={coilY + 10} x2={W * 0.18} y2={coilY + 120} t={t} color={SNAKE_PAL.moltenGold} w={6} />
          <GravityArrow x1={W * 0.82} y1={coilY + 10} x2={W * 0.82} y2={coilY + 120} t={t} color={SNAKE_PAL.moltenGold} w={6} />
        </>
      ) : null}
      <TinyTown ground={ground} W={W} t={t} lit />
      <StageMidBase
        id={id}
        W={W}
        H={H}
        ground={ground}
        t={t}
        groundFill="#151226"
        rim={SNAKE_PAL.dawnGold}
        lights={[[W * 0.36, ground - 140, 440], [cx, coilY + coilR * 0.35, W * 0.48]]}
        veil={0.2}
        dust={36}
      />
    </g>
  );
};

export const CoilSkySet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const n = shotNum(id);
  const full = n === 4 || n === 45 || spStr(sp, 'variant') === 'full';
  const showRuler = n === 3 || n === 13 || n === 121;
  const { skyBot } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme={n === 45 ? 'night' : 'dawn'} stars={70} />;
  if (layer === 'near') return <NearEdge kind={n % 2 === 0 ? 'rooftops' : 'trees'} W={W} H={H} ground={ground} t={t} id={id} />;
  const bot = skyBot - (full ? -10 : 30) + Math.sin(p * Math.PI) * 14;
  return (
    <g>
      <FarHills y={ground} W={W} fill="#101826" rim={SNAKE_PAL.scaleBright} seed={23} />
      <SkyCoilCanopy W={W} H={H} bottomY={bot} t={t} id={id} descend={full ? 0.9 : 0.4} fullCover={full} />
      {showRuler ? (
        <g opacity={easeOut(clamp(t / 12))}>
          <line x1={W * 0.1} y1={bot + 32} x2={W * 0.9} y2={bot + 32} stroke={PALETTE.gold} strokeWidth={3.5} strokeDasharray="12 10" />
          <BrandChip x={W * 0.5} y={bot + 32} t={t + 4} text={n === 13 ? 'PLANET WIDTH' : '12,742 KM'} color={PALETTE.gold} />
        </g>
      ) : null}
      <TinyTown ground={ground} W={W} t={t} lit />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#131926" rim={SNAKE_PAL.scaleBright} veil={0.25} dust={32} />
    </g>
  );
};

export const Moons15Set: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, id }) => {
  const n = shotNum(id);
  const { vert, cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="space" stars={110} />;
  if (layer === 'near') return <NearEdge kind="stars" W={W} H={H} ground={ground} t={t} id={id} />;
  const cols = vert ? 3 : 5;
  const spacing = vert ? unit * 0.16 : unit * 0.24;
  const gx0 = vert ? cx - spacing : cx - unit * 0.72;
  const gy0 = vert ? hy - unit * 0.34 : hy - spacing;
  const coilX = vert ? cx + unit * 0.22 : cx + unit * 0.56;
  const coilY = vert ? hy + unit * 0.26 : hy;

  return (
    <g>
      {Array.from({ length: 15 }).map((_, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const mx = gx0 + col * spacing;
        const my = gy0 + row * spacing + Math.sin(t * 0.08 + i) * 4;
        return (
          <g key={i} transform={`translate(${mx} ${my})`}>
            <MoonProp t={Math.max(0, t - i * 1.1)} len={len} p={p} pp={{ r: spacing * 0.36 }} id={`${id}m${i}`} />
          </g>
        );
      })}
      <g transform={`translate(${coilX} ${coilY})`}>
        <CoilProp t={t} len={len} p={p} pp={{ r: unit * (vert ? 0.24 : 0.36), label: n === 21 ? '15x MOON MASS' : '15 MOONS' }} id={`${id}c`} />
      </g>
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#100E22" rim={PALETTE.sky} veil={0.2} dust={24} />
    </g>
  );
};

export const GravityPullSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, id }) => {
  const { vert, cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="space" stars={100} rayPos={[cx, hy]} rayColor={PALETTE.cyan} rayOpacity={0.1} />;
  if (layer === 'near') return <NearEdge kind="stars" W={W} H={H} ground={ground} t={t} id={id} />;
  const shift = easeInOut(p) * unit * 0.14;
  const ex = cx - unit * (vert ? 0.34 : 0.65) + shift;
  const sx = cx + unit * (vert ? 0.34 : 0.65) - shift;
  const r = unit * (vert ? 0.26 : 0.32);

  return (
    <g>
      <g transform={`translate(${ex} ${hy})`}><EarthProp t={t} len={len} p={p} pp={{ r, label: 'EARTH' }} id={`${id}e`} /></g>
      <g transform={`translate(${sx} ${hy})`}><CoilProp t={t} len={len} p={p} pp={{ r, label: 'COIL' }} id={`${id}c`} /></g>
      <GravityArrow x1={ex + r + 14} y1={hy - 22} x2={cx - 12} y2={hy - 22} t={t} color={PALETTE.cyan} w={8} />
      <GravityArrow x1={sx - r - 14} y1={hy + 22} x2={cx + 12} y2={hy + 22} t={t} color={PALETTE.gold} w={8} />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#100E22" rim={PALETTE.cyan} veil={0.22} dust={28} />
    </g>
  );
};

export const FallUpSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const n = shotNum(id);
  const { skyBot } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="dawn" stars={80} />;
  if (layer === 'near') return <NearEdge kind="rooftops" W={W} H={H} ground={ground} t={t} id={id} />;
  const coilY = skyBot - 45;

  return (
    <g>
      <FarHills y={ground} W={W} fill="#141328" rim={PALETTE.sky} seed={37} />
      <SkyCoilCanopy W={W} H={H} bottomY={coilY} t={t} id={id} descend={0.4} />
      {Array.from({ length: 10 }).map((_, i) => {
        const ox = W * (0.1 + 0.8 * rnd(41, i));
        const oy = lerp(ground - 40, coilY + 45, clamp(p * 0.7 + rnd(42, i) * 0.55));
        const rot = t * (i % 2 === 0 ? 1.8 : -1.5) + i * 30;
        return (
          <g key={i} transform={`translate(${ox} ${oy}) rotate(${rot})`}>
            {i % 3 === 0 ? (
              <rect x={-14} y={-10} width={28} height={20} rx={3} fill={PALETTE.cream} stroke={SNAKE_PAL.outline} strokeWidth={3} />
            ) : (
              <polygon points="-14,10 0,-12 14,10" fill={SNAKE_PAL.ashMid} stroke={SNAKE_PAL.outline} strokeWidth={3} />
            )}
          </g>
        );
      })}
      <GravityArrow x1={W * 0.16} y1={ground - 60} x2={W * 0.16} y2={coilY + 55} t={t} color={PALETTE.cyan} w={7} />
      <GravityArrow x1={W * 0.84} y1={ground - 60} x2={W * 0.84} y2={coilY + 55} t={t} color={PALETTE.cyan} w={7} />
      <TinyTown ground={ground} W={W} t={t} lit={n !== 110} />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#151329" rim={PALETTE.cyan} veil={0.22} dust={32} />
    </g>
  );
};

export const CountCalSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, sp, id }) => {
  const n = shotNum(id);
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="stage" stars={60} rayPos={[cx, 0]} rayColor={PALETTE.gold} rayOpacity={0.11} />;
  if (layer === 'near') return <NearEdge kind="ground" W={W} H={H} ground={ground} t={t} id={id} />;
  const countVal = spNum(sp, 'n') || (n === 139 ? 162000000 : n === 73 ? 1000000 : n === 9 ? 3 : 162);
  const label = n === 9 ? 'COUNTDOWN' : n === 10 ? 'THREE STAGES' : n === 73 ? 'IMPACT COUNT' : n === 132 ? 'COMMENTS READ' : 'ONE MORE NUMBER';

  return (
    <g>
      <Cone d={`M ${cx - 120} -100 L ${cx + 120} -100 L ${cx + 420} ${ground} L ${cx - 420} ${ground} Z`} o={0.24} />
      <g transform={`translate(${cx} ${hy}) scale(${unit / 360})`}>
        <CountCalProp t={t} len={len} p={p} pp={{ n: countVal, label, color: n === 10 ? PALETTE.orange : PALETTE.gold }} id={`${id}cc`} />
      </g>
      {n === 10 ? (
        <g>
          <BrandChip x={cx - unit * 0.45} y={hy + unit * 0.3} t={t - 2} text="1. SIZE" color={PALETTE.sky} />
          <BrandChip x={cx} y={hy + unit * 0.3} t={t - 7} text="2. TEARING" color={PALETTE.orange} />
          <BrandChip x={cx + unit * 0.45} y={hy + unit * 0.3} t={t - 12} text="3. IMPACT" color={PALETTE.red} />
        </g>
      ) : null}
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#1B1633" rim={PALETTE.gold} veil={0.28} dust={28} />
    </g>
  );
};

export const GuessCardsSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const n = shotNum(id);
  const { vert, cx, hy } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="stage" stars={55} rayPos={[cx, hy]} rayColor={PALETTE.orange} rayOpacity={0.09} />;
  if (layer === 'near') return <NearEdge kind="ground" W={W} H={H} ground={ground} t={t} id={id} />;
  const cards: [string, boolean][] = [
    ['10', n === 80 || n === 81 || n === 12],
    ['1,000', n === 81 || n === 12],
    ['1,000,000', n === 81],
  ];
  const cw = vert ? 230 : 250;
  const ch = vert ? 160 : 190;
  const gap = vert ? 260 : 300;

  return (
    <g>
      {cards.map(([numTxt, crossed], i) => {
        const x = vert ? cx : cx + (i - 1) * gap;
        const y = vert ? hy + (i - 1) * 185 : hy + Math.sin(t * 0.08 + i) * 6;
        const slashP = crossed ? easeOut(clamp((t - 6 - i * 4) / 10)) : 0;
        return (
          <CardPanel key={i} x={x} y={y} w={cw} h={ch} t={t - i * 3} color={crossed ? PALETTE.red : PALETTE.gold} title="GUESS">
            <text y={26} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={42} fill={crossed ? SNAKE_PAL.ashLight : PALETTE.cream}>
              {numTxt}
            </text>
            {crossed ? (
              <g stroke={PALETTE.red} strokeWidth={9} strokeLinecap="round">
                <line x1={-cw * 0.34} y1={-ch * 0.25} x2={lerp(-cw * 0.34, cw * 0.34, slashP)} y2={lerp(-ch * 0.25, ch * 0.25, slashP)} />
                <line x1={cw * 0.34} y1={-ch * 0.25} x2={lerp(cw * 0.34, -cw * 0.34, slashP)} y2={lerp(-ch * 0.25, ch * 0.25, slashP)} />
              </g>
            ) : null}
          </CardPanel>
        );
      })}
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#1B1633" rim={PALETTE.orange} veil={0.28} dust={28} />
    </g>
  );
};

export const CoilBallSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, id }) => {
  const n = shotNum(id);
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="space" stars={100} rayPos={[cx, hy]} rayColor={SNAKE_PAL.scaleBright} rayOpacity={0.12} />;
  if (layer === 'near') return <NearEdge kind="stars" W={W} H={H} ground={ground} t={t} id={id} />;
  const r = unit * 0.44;
  return (
    <g>
      <circle cx={cx} cy={hy} r={r * 1.24} fill="none" stroke={PALETTE.gold} strokeWidth={2.5} strokeDasharray="10 12" opacity={0.55} />
      <g transform={`translate(${cx} ${hy})`}>
        <CoilProp t={t} len={len} p={p} pp={{ r, label: n === 15 ? '12,742 KM' : undefined }} id={`${id}cb`} />
      </g>
      {n === 15 ? (
        <g stroke={PALETTE.gold} strokeWidth={3}>
          <line x1={cx - r} y1={hy + r + 24} x2={cx + r} y2={hy + r + 24} />
          <line x1={cx - r} y1={hy + r + 10} x2={cx - r} y2={hy + r + 38} />
          <line x1={cx + r} y1={hy + r + 10} x2={cx + r} y2={hy + r + 38} />
        </g>
      ) : null}
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#100E22" rim={SNAKE_PAL.scaleBright} veil={0.22} dust={26} />
    </g>
  );
};

export const EarthCompareSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, id }) => {
  const { vert, cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="space" stars={100} />;
  if (layer === 'near') return <NearEdge kind="stars" W={W} H={H} ground={ground} t={t} id={id} />;
  const r = unit * (vert ? 0.28 : 0.34);
  const dx = unit * (vert ? 0.34 : 0.56);

  return (
    <g>
      <line x1={cx - dx - r} y1={hy - r} x2={cx + dx + r} y2={hy - r} stroke={PALETTE.gold} strokeWidth={3} strokeDasharray="10 10" opacity={0.7} />
      <line x1={cx - dx - r} y1={hy + r} x2={cx + dx + r} y2={hy + r} stroke={PALETTE.gold} strokeWidth={3} strokeDasharray="10 10" opacity={0.7} />
      <g transform={`translate(${cx - dx} ${hy})`}><EarthProp t={t} len={len} p={p} pp={{ r, label: 'EARTH' }} id={`${id}e`} /></g>
      <g transform={`translate(${cx + dx} ${hy})`}><CoilProp t={t} len={len} p={p} pp={{ r, label: 'EQUAL WIDTH' }} id={`${id}c`} /></g>
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#100E22" rim={PALETTE.sky} veil={0.22} dust={24} />
    </g>
  );
};

export const FleshWaterSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const n = shotNum(id);
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="ocean" stars={35} rayPos={[cx, hy - 80]} rayColor={PALETTE.cyan} rayOpacity={0.14} />;
  if (layer === 'near') return <NearEdge kind="bubbles" W={W} H={H} ground={ground} t={t} id={id} />;
  const r = unit * 0.38;
  const fillLevel = easeOut(clamp(t / 18)) * 0.72;
  const waveY = hy + r - 2 * r * fillLevel + Math.sin(t * 0.14) * 5;

  return (
    <g>
      <defs>
        <clipPath id={`${id}drop`}>
          <path d={`M ${cx} ${hy - r * 1.15} C ${cx + r * 0.9} ${hy - r * 0.1} ${cx + r} ${hy + r * 0.9} ${cx} ${hy + r * 0.95} C ${cx - r} ${hy + r * 0.9} ${cx - r * 0.9} ${hy - r * 0.1} ${cx} ${hy - r * 1.15} Z`} />
        </clipPath>
      </defs>
      <Glow x={cx} y={hy} r={r * 1.5} kind="cool" o={0.42} />
      <g clipPath={`url(#${id}drop)`}>
        <rect x={cx - r * 1.2} y={hy - r * 1.3} width={r * 2.4} height={r * 2.5} fill="#2B324A" />
        <rect x={cx - r * 1.2} y={waveY} width={r * 2.4} height={r * 2} fill={SNAKE_PAL.oceanBright} />
        <line x1={cx - r * 1.2} y1={waveY} x2={cx + r * 1.2} y2={waveY} stroke={SNAKE_PAL.oceanFoam} strokeWidth={4} />
      </g>
      <path
        d={`M ${cx} ${hy - r * 1.15} C ${cx + r * 0.9} ${hy - r * 0.1} ${cx + r} ${hy + r * 0.9} ${cx} ${hy + r * 0.95} C ${cx - r} ${hy + r * 0.9} ${cx - r * 0.9} ${hy - r * 0.1} ${cx} ${hy - r * 1.15} Z`}
        fill="none"
        stroke={SNAKE_PAL.outline}
        strokeWidth={OUTLINE + 1}
      />
      <BrandChip x={cx} y={hy + r * 0.25} t={t - 4} text={n === 18 ? 'DENSITY = 1.0' : n === 117 ? 'ORGANIC WATER' : '~70% WATER'} color={PALETTE.cyan} />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#0C1C30" rim={PALETTE.cyan} veil={0.22} dust={20} />
    </g>
  );
};

export const MassScaleSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, id }) => {
  const n = shotNum(id);
  const { vert, cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="stage" stars={55} rayPos={[cx, 0]} rayColor={PALETTE.gold} rayOpacity={0.1} />;
  if (layer === 'near') return <NearEdge kind="ground" W={W} H={H} ground={ground} t={t} id={id} />;
  const tilt = -18 * easeInOut(clamp(t / 20)) + Math.sin(t * 0.08) * 1.5;
  const span = unit * (vert ? 0.45 : 0.72);
  const pivotY = hy + unit * 0.12;
  const rad = (tilt * Math.PI) / 180;
  const lx = cx - Math.cos(rad) * span;
  const ly = pivotY - Math.sin(rad) * span;
  const rx = cx + Math.cos(rad) * span;
  const ry = pivotY + Math.sin(rad) * span;

  return (
    <g>
      <polygon points={`${cx - 32},${ground} ${cx},${pivotY} ${cx + 32},${ground}`} fill="#282342" stroke={SNAKE_PAL.outline} strokeWidth={OUTLINE} />
      <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={PALETTE.gold} strokeWidth={10} strokeLinecap="round" />
      <circle cx={cx} cy={pivotY} r={14} fill={PALETTE.gold} stroke={SNAKE_PAL.outline} strokeWidth={OUTLINE} />
      <g transform={`translate(${lx} ${ly - unit * 0.22})`}><EarthProp t={t} len={len} p={p} pp={{ r: unit * 0.2 }} id={`${id}e`} /></g>
      <g transform={`translate(${rx} ${ry - unit * 0.22})`}><CoilProp t={t} len={len} p={p} pp={{ r: unit * 0.2 }} id={`${id}c`} /></g>
      <BrandChip x={cx} y={hy - unit * 0.44} t={t - 5} text={n === 20 ? '18% OF EARTH' : n === 75 ? 'MASS KNOWN' : 'MASS = MASS'} color={PALETTE.gold} />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#1B1633" rim={PALETTE.gold} veil={0.25} dust={28} />
    </g>
  );
};

export const BlueWhaleSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, id }) => {
  const n = shotNum(id);
  const { vert, cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="ocean" stars={0} rayPos={[cx - 120, -100]} rayColor="#7AD7FF" rayOpacity={0.18} />;
  if (layer === 'near') return <NearEdge kind="bubbles" W={W} H={H} ground={ground} t={t} id={id} />;
  const s = (vert ? 1.5 : 2.1) * (unit / 380);
  const swim = Math.sin(t * 0.05) * 14;
  return (
    <g>
      <g transform={`translate(${cx + swim} ${hy}) scale(${s})`}>
        <WhaleProp t={t} len={len} p={p} pp={{ s: 1 }} id={`${id}w`} />
      </g>
      <line x1={cx - 280 * (unit / 380)} y1={hy + unit * 0.28} x2={cx + 280 * (unit / 380)} y2={hy + unit * 0.28} stroke={PALETTE.gold} strokeWidth={4} />
      <BrandChip x={cx} y={hy + unit * 0.36} t={t - 4} text={n === 23 ? '190 TONNES' : n >= 108 ? 'MAX ANIMAL CAP' : '~30 METRES'} color={PALETTE.gold} />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#07192E" rim={SNAKE_PAL.oceanFoam} veil={0.2} dust={20} />
    </g>
  );
};

export const WhaleQuintSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, id }) => {
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="ocean" stars={55} />;
  if (layer === 'near') return <NearEdge kind="waves" W={W} H={H} ground={ground} t={t} id={id} />;
  return (
    <g>
      {Array.from({ length: 18 }).map((_, i) => {
        const row = Math.floor(i / 6);
        const col = i % 6;
        const sc = (0.45 - row * 0.11) * (unit / 380);
        const wx = cx + (col - 2.5) * unit * (0.42 - row * 0.08) + ((t * (1.2 - row * 0.25)) % 90) - 45;
        const wy = hy + (row - 1) * unit * 0.22;
        return (
          <g key={i} transform={`translate(${wx} ${wy}) scale(${sc})`} opacity={0.9 - row * 0.22}>
            <WhaleProp t={t + i * 5} len={len} p={p} pp={{ instant: true }} id={`${id}w${i}`} />
          </g>
        );
      })}
      <BrandChip x={cx} y={hy + unit * 0.36} t={t - 6} text="10^18+ WHALES" color={PALETTE.cyan} />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#09213B" rim={SNAKE_PAL.oceanFoam} veil={0.22} dust={24} />
    </g>
  );
};

export const ChicxSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, id }) => {
  const { hy, skyTop, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="ash" stars={35} rayPos={[W * 0.22, skyTop]} rayColor={SNAKE_PAL.moltenOrange} rayOpacity={0.18} />;
  if (layer === 'near') return <NearEdge kind="ferns" W={W} H={H} ground={ground} t={t} id={id} />;
  const prog = easeInOut(p);
  const ax = lerp(W * 0.15, W * 0.78, prog);
  const ay = lerp(skyTop + 20, hy + 40, prog);

  return (
    <g>
      <FarHills y={ground} W={W} fill="#211A24" rim={SNAKE_PAL.moltenOrange} seed={53} amp={90} />
      <DinoSil x={W * 0.14} y={ground} s={unit / 420} fill="#1B1624" />
      <DinoSil x={W * 0.86} y={ground} s={unit / 390} flip fill="#1B1624" />
      <g transform={`translate(${ax} ${ay}) rotate(22)`}>
        <AsteroidProp t={t} len={len} p={p} pp={{ r: unit * 0.16, fire: true, instant: true }} id={`${id}a`} />
      </g>
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#201822" rim={SNAKE_PAL.moltenOrange} veil={0.22} dust={38} />
    </g>
  );
};

export const ChicxRockSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, id }) => {
  const n = shotNum(id);
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="space" stars={100} />;
  if (layer === 'near') return <NearEdge kind="stars" W={W} H={H} ground={ground} t={t} id={id} />;
  return (
    <g>
      <g transform={`translate(${cx} ${hy})`}>
        <AsteroidProp t={t} len={len} p={p} pp={{ r: unit * 0.3, fire: n === 28 }} id={`${id}ar`} />
      </g>
      <line x1={cx - unit * 0.3} y1={hy + unit * 0.36} x2={cx + unit * 0.3} y2={hy + unit * 0.36} stroke={PALETTE.gold} strokeWidth={4} />
      <BrandChip x={cx} y={hy + unit * 0.44} t={t - 4} text={n === 28 ? '20 KM / SEC' : '10 KM WIDE'} color={PALETTE.gold} />
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#100E22" rim={PALETTE.orange} veil={0.2} dust={24} />
    </g>
  );
};

export const TeratonSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, hy, unit } = heroLayout(W, H, ground);
  if (layer === 'far') return <SkyBackdrop id={id} W={W} H={H} t={t} theme="fire" stars={35} rayPos={[cx, hy]} rayColor={SNAKE_PAL.moltenGold} rayOpacity={0.14} />;
  if (layer === 'near') return <NearEdge kind="ground" W={W} H={H} ground={ground} t={t} id={id} />;
  const fillW = easeOut(clamp(t / 20)) * (unit * 1.1);

  return (
    <g>
      <CardPanel x={cx} y={hy} w={unit * 1.45} h={unit * 0.68} t={t} color={PALETTE.orange} title="CHICXULUB ENERGY">
        <rect x={-unit * 0.56} y={-24} width={unit * 1.12} height={48} rx={12} fill="#1E1428" stroke={SNAKE_PAL.outline} strokeWidth={3.5} />
        <rect x={-unit * 0.55} y={-20} width={fillW} height={40} rx={9} fill={SNAKE_PAL.moltenOrange} />
        <BrandLabel x={0} y={70} t={t - 6} text="100,000,000 MEGATONS" size={28} color={PALETTE.gold} />
      </CardPanel>
      <StageMidBase id={id} W={W} H={H} ground={ground} t={t} groundFill="#1C1220" rim={SNAKE_PAL.moltenOrange} veil={0.25} dust={32} />
    </g>
  );
};

export const SETS_A = {
  fallhero: FallOpeningSet,
  coilsky: CoilSkySet,
  moons15: Moons15Set,
  gravitypull: GravityPullSet,
  fallup: FallUpSet,
  countcal: CountCalSet,
  guesscards: GuessCardsSet,
  coilball: CoilBallSet,
  earthcompare: EarthCompareSet,
  fleshwater: FleshWaterSet,
  massscale: MassScaleSet,
  bluewhale: BlueWhaleSet,
  whalequint: WhaleQuintSet,
  chicx: ChicxSet,
  chicxrock: ChicxRockSet,
  teraton: TeratonSet,
};
