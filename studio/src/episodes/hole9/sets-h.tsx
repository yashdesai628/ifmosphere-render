import React from 'react';
import type { SetProps } from './render';
import { GroundPlane, BrandChip, FONTS, PALETTE } from '../../brand';
import { clamp, lerp, easeOut, backOut, settle } from '../../engine/anim';
import { Glow, LightVeil, Dust } from '../../engine/light';
import { Rays } from '../../engine/kit';
import {
  INK, C, geo, SpaceFar, ModuleFar, BlueprintFar, ModuleMidFrame, StationModel, AirPlume, NearEdges, CountdownRing, DialGauge, RoundHatch,
} from './sets-common';

/** S85: First move — hatch wheel highlighted first in gold ring. */
const FirstMoveSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} />;
  if (layer === 'mid') {
    const pulse = 1 + 0.05 * Math.sin(t / 5);
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} racks={false} veil={0.28} lights={[[cx, heroY, 520]]} />
        <RoundHatch x={cx} y={heroY} r={116} t={t} spin={t * 3} led={C.gold} />
        <circle cx={cx} cy={heroY} r={148 * pulse} fill="none" stroke={C.gold} strokeWidth={5} strokeDasharray="18 10" />
        <BrandChip x={cx} y={heroY + 178} t={t} text="#1 CLOSE HATCHES" color={PALETTE.gold} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="handrails" />;
};

/** S86: Hatch fast — heavy round hatch slamming fast with motion trails. */
const HatchFastSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} />;
  if (layer === 'mid') {
    const slide = easeOut(clamp(t / 12));
    const hx = lerp(cx - 240, cx, slide) + settle(t - 12, 12);
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} racks={false} veil={0.25} lights={[[cx, heroY, 540]]} />
        {/* Motion streaks */}
        {[-55, 0, 55].map((dy, i) => (
          <line key={i} x1={hx - 230} y1={heroY + dy} x2={hx - 110} y2={heroY + dy} stroke={C.cyan} strokeWidth={5} strokeLinecap="round" opacity={1 - slide * 0.7} />
        ))}
        <RoundHatch x={hx} y={heroY} r={vert ? 116 : 136} t={t} spin={slide * 180} led={C.green} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={86} />;
};

/** S87: Shrink leak — linear station modules sealing one by one to isolate leak. */
const ShrinkLeakSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="navy" />;
  if (layer === 'mid') {
    const step = clamp(t / 30);
    const mw = vert ? 102 : 136;
    return (
      <g>
        {[0, 1, 2, 3, 4].map((i) => {
          const x = cx + (i - 2) * (mw + 14);
          const safe = i === 0 || i === 1 || (i === 2 && step > 0.45) || (i === 3 && step > 0.78);
          const isLeak = i === 4;
          return (
            <g key={i} transform={`translate(${x} ${heroY})`}>
              <rect
                x={-mw / 2}
                y={-64}
                width={mw}
                height={128}
                rx={16}
                fill={isLeak ? '#421425' : safe ? '#183C38' : '#2E3250'}
                stroke={isLeak ? C.alarm : safe ? C.green : C.gold}
                strokeWidth={5}
              />
              <text y={8} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={20} fill={C.cream}>
                M{i + 1}
              </text>
            </g>
          );
        })}
        <BrandChip x={cx} y={heroY + 115} t={t} text="LEAK SHRUNK TO 1 MODULE" color={PALETTE.green} />
        <GroundPlane y={ground} fill="#11162B" rim="#7AD0F2" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={87} />;
};

/** S88: Sacrifice mod — one dark venting outer module while rest stays lit. */
const SacrificeModSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <SpaceFar t={t} id={id} W={W} H={H} seed={88} earth="bottom" />;
  if (layer === 'mid') {
    return (
      <g>
        <StationModel cx={cx} cy={heroY} scale={vert ? 0.88 : 1.15} t={t} darkIdx={2} ventAt="right" />
        <BrandChip x={cx + (vert ? 115 : 155)} y={heroY + 145} t={t} text="SACRIFICED MODULE" color={PALETTE.red} />
        <GroundPlane y={ground} fill="#10152B" rim="#79A3E0" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="stars" seed={88} />;
};

/** S89: Rest air — calm green gauge beside thriving hydroponic station plants. */
const RestAirSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} calm windowEarth />;
  if (layer === 'mid') {
    const sway = Math.sin(t / 15) * 4;
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} calm racks={false} veil={0.2} lights={[[cx, heroY, 560]]} />
        <DialGauge x={cx - 155 * spread} y={heroY} r={104} pct={0.86} label="SAFE AIR" color={C.green} />
        {/* Hydroponic green leaf pod */}
        <g transform={`translate(${cx + 165 * spread} ${heroY + 25})`}>
          <Glow x={0} y={-20} r={140} kind="cool" o={0.38} />
          <rect x={-78} y={24} width={156} height={58} rx={12} fill="#DCE4F4" stroke={INK} strokeWidth={4} />
          <ellipse cx={-26} cy={-16 + sway} rx={22} ry={42} transform="rotate(-20 -26 -16)" fill="#34A86B" stroke={INK} strokeWidth={4} />
          <ellipse cx={24} cy={-14 - sway} rx={22} ry={42} transform="rotate(20 24 -14)" fill="#4ADE9A" stroke={INK} strokeWidth={4} />
          <ellipse cx={0} cy={-38} rx={18} ry={44} fill="#2A8F5C" stroke={INK} strokeWidth={4} />
        </g>
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="leaves" seed={89} />;
};

/** S90: Station doors — receding perspective row of circular station hatches. */
const StationDoorsSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} calm />;
  if (layer === 'mid') {
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} calm racks={false} veil={0.28} lights={[[cx, heroY, 540]]} />
        {[0.5, 0.72, 1.0].map((s, i) => (
          <g key={i} transform={`translate(${cx + (i - 1) * 190 * s} ${heroY + (1 - s) * 20}) scale(${s})`}>
            <RoundHatch x={0} y={0} r={108} t={t} spin={t * 1.6 + i * 40} led={C.green} />
          </g>
        ))}
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="handrails" />;
};

/** S91: Sub orbit — submarine compartments below vs station modules above. */
const SubOrbitSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') {
    return (
      <g>
        <SpaceFar t={t} id={id} W={W} H={H} seed={91} earth="none" />
        <rect x={-1400} y={heroY + 10} width={4800} height={3000} fill="#0D254A" opacity={0.88} />
        <line x1={-1400} y1={heroY + 10} x2={3400} y2={heroY + 10} stroke={C.sky} strokeWidth={4} />
      </g>
    );
  }
  if (layer === 'mid') {
    const sc = vert ? 0.76 : 1;
    return (
      <g>
        {/* Station compartments top */}
        <g transform={`translate(${cx} ${heroY - 95}) scale(${sc})`}>
          {[-140, 0, 140].map((dx, i) => (
            <rect key={i} x={dx - 64} y={-40} width={128} height={80} rx={14} fill="#CBD5EA" stroke={INK} strokeWidth={4} />
          ))}
          <line x1={-70} y1={-40} x2={-70} y2={40} stroke={C.gold} strokeWidth={7} />
          <line x1={70} y1={-40} x2={70} y2={40} stroke={C.gold} strokeWidth={7} />
        </g>
        {/* Submarine compartments bottom */}
        <g transform={`translate(${cx} ${heroY + 105}) scale(${sc})`}>
          <rect x={-215} y={-44} width={430} height={88} rx={44} fill="#2A4670" stroke={INK} strokeWidth={4} />
          <rect x={-40} y={-76} width={72} height={36} rx={8} fill="#365A8E" stroke={INK} strokeWidth={4} />
          <line x1={-70} y1={-44} x2={-70} y2={44} stroke={C.gold} strokeWidth={7} />
          <line x1={70} y1={-44} x2={70} y2={44} stroke={C.gold} strokeWidth={7} />
        </g>
        <GroundPlane y={ground} fill="#0D1D3B" rim="#6AC8FF" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="bubblesStars" seed={91} />;
};

/** S92: Right hatch — glowing green sealed hatch with checkmark badge. */
const RightHatchSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} calm />;
  if (layer === 'mid') {
    const pop = backOut(clamp((t - 5) / 8));
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} calm racks={false} veil={0.22} lights={[[cx, heroY, 560]]} />
        <RoundHatch x={cx} y={heroY} r={vert ? 115 : 134} t={t} spin={t * 2} led={C.green} />
        <g transform={`translate(${cx + 120} ${heroY - 95}) scale(${pop})`}>
          <circle cx={0} cy={0} r={44} fill={C.green} stroke={INK} strokeWidth={4} />
          <path d="M -18 0 L -4 14 L 20 -14" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="handrails" />;
};

/** S93: Survivable — calm green pressure gauge, sunrise Earth window & plants. */
const SurvivableSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} calm windowEarth dawn />;
  if (layer === 'mid') {
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} calm veil={0.18} lights={[[cx, heroY, 640]]} />
        <Rays x={cx} y={heroY - 120} t={t} len={1000} n={10} o={0.11} color="#FFE09E" />
        <DialGauge x={cx - 190 * spread} y={heroY + 30} r={96} pct={0.85} label="SURVIVABLE" color={C.green} />
        <Dust t={t} seed={93} x0={100} y0={200} w={W - 200} h={600} n={34} o={0.5} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="leaves" seed={93} />;
};

/** S94: Wrong hatch — hatch slammed on wrong side with red X lock alarm. */
const WrongHatchSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} alert />;
  if (layer === 'mid') {
    const pop = backOut(clamp((t - 4) / 7));
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} alert racks={false} veil={0.3} lights={[[cx, heroY, 540]]} />
        <RoundHatch x={cx} y={heroY} r={vert ? 115 : 134} t={t} led={C.alarm} />
        <g transform={`translate(${cx + 120} ${heroY - 95}) scale(${pop})`}>
          <circle cx={0} cy={0} r={44} fill={C.alarm} stroke={INK} strokeWidth={4} />
          <path d="M -16 -16 L 16 16 M 16 -16 L -16 16" stroke={INK} strokeWidth={8} strokeLinecap="round" />
        </g>
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={94} />;
};

/** S95: Trapped — cramped module with sealed door left & leaking hole right. */
const TrappedSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} alert />;
  if (layer === 'mid') {
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} alert racks={false} veil={0.38} lights={[[cx, heroY, 500]]} />
        <RoundHatch x={cx - 210 * spread} y={heroY} r={88} t={t} led={C.alarm} />
        <g transform={`translate(${cx + 220 * spread} ${heroY})`}>
          <circle cx={0} cy={0} r={34} fill="#05040B" stroke={C.alarm} strokeWidth={5} />
          <AirPlume x={0} y={0} angle={180} len={vert ? 260 : 380} spread={85} t={t} alarm />
        </g>
        <LightVeil id={`${id}_tveil`} lights={[[cx, heroY, 460]]} o={0.35} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="cables" seed={95} />;
};

/** S96 / Short S11: Hole clock — hole and countdown clock facing off side by side. */
const HoleClockSet: React.FC<SetProps> = ({ t, len, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  const p = clamp(t / Math.max(1, len));
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} alert />;
  if (layer === 'mid') {
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} alert racks={false} veil={0.3} lights={[[cx, heroY, 620]]} />
        <g transform={`translate(${cx - 170 * spread} ${heroY})`}>
          <Glow x={0} y={0} r={160} kind="red" o={0.55} />
          <circle cx={0} cy={0} r={44} fill="#05040B" stroke={C.alarm} strokeWidth={5} />
          <AirPlume x={0} y={0} angle={-15} len={175} spread={54} t={t} alarm />
        </g>
        <CountdownRing x={cx + 170 * spread} y={heroY} r={104} t={t} p={p} label="9:00" sub="CLOCK TICKING" color={C.gold} alarm />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="streaks" seed={96} />;
};

export const SETS_H = {
  firstmove: FirstMoveSet,
  hatchfast: HatchFastSet,
  shrinkleak: ShrinkLeakSet,
  sacrificemod: SacrificeModSet,
  restair: RestAirSet,
  stationdoors: StationDoorsSet,
  suborbit: SubOrbitSet,
  righthatch: RightHatchSet,
  survivable: SurvivableSet,
  wronghatch: WrongHatchSet,
  trapped: TrappedSet,
  holeclock: HoleClockSet,
};
