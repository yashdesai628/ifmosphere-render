import React from 'react';
import type { SetProps } from './render';
import { GroundPlane, BrandChip, FONTS, PALETTE } from '../../brand';
import { clamp, lerp, easeInOut, backOut, rnd } from '../../engine/anim';
import { Glow, LightVeil, Cone } from '../../engine/light';
import {
  INK, C, geo, SpaceFar, ModuleFar, BlueprintFar, ModuleMidFrame, StationModel, AirPlume, NearEdges, DialGauge,
} from './sets-common';

/** S109: Tape worked — gold Kapton strips sealing tiny hole beside steady green gauge. */
const TapeWorkedSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} calm />;
  if (layer === 'mid') {
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} calm racks={false} veil={0.22} lights={[[cx, heroY, 560]]} />
        <g transform={`translate(${cx - 140 * spread} ${heroY})`}>
          <rect x={-130} y={-105} width={260} height={210} rx={20} fill="#2A314E" stroke={INK} strokeWidth={4} />
          <rect x={-76} y={-20} width={152} height={40} rx={5} transform="rotate(-10)" fill="#F2B33D" stroke={INK} strokeWidth={4} />
          <rect x={-76} y={-20} width={152} height={40} rx={5} transform="rotate(14)" fill="#FFD163" stroke={INK} strokeWidth={4} />
        </g>
        <DialGauge x={cx + 160 * spread} y={heroY} r={96} pct={0.82} label="SEALED" color={C.green} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="rivets" />;
};

/** S110: Kapton — gold Kapton tape roll and sterile white gauze pad. */
const KaptonSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} calm />;
  if (layer === 'mid') {
    const bob = Math.sin(t / 13) * 5;
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} calm racks={false} veil={0.24} lights={[[cx, heroY, 560]]} />
        <Cone d={`M ${cx - 180} ${heroY - 260} L ${cx + 180} ${heroY - 260} L ${cx + 340} ${ground} L ${cx - 340} ${ground} Z`} o={0.18} />
        <g transform={`translate(${cx - 125 * spread} ${heroY + bob})`}>
          <Glow x={0} y={0} r={140} kind="warm" o={0.42} />
          <path d="M 35 -48 Q 85 -46 130 -32 L 128 -6 Q 82 -20 35 -20 Z" fill="#FFD163" stroke={INK} strokeWidth={3.5} />
          <circle cx={0} cy={0} r={58} fill="#F2B33D" stroke={INK} strokeWidth={4} />
          <circle cx={0} cy={0} r={26} fill="#25293E" stroke={INK} strokeWidth={4} />
          <BrandChip x={0} y={96} t={t} text="KAPTON TAPE" color={PALETTE.gold} />
        </g>
        <g transform={`translate(${cx + 135 * spread} ${heroY - bob})`}>
          <rect x={-74} y={-74} width={148} height={148} rx={16} fill="#F2F6FF" stroke={INK} strokeWidth={4} />
          <line x1={-46} y1={-24} x2={46} y2={-24} stroke="#CBD6EB" strokeWidth={3} />
          <line x1={-46} y1={24} x2={46} y2={24} stroke="#CBD6EB" strokeWidth={3} />
          <BrandChip x={0} y={108} t={t} text="GAUZE + EPOXY" color={PALETTE.cream} />
        </g>
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="tools" seed={110} />;
};

/** S111: First aid — medical first-aid kit case beside sealed hole. */
const FirstAidSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} calm />;
  if (layer === 'mid') {
    const bob = Math.sin(t / 14) * 6;
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} calm racks={false} veil={0.22} lights={[[cx, heroY, 560]]} />
        <g transform={`translate(${cx - 115 * spread} ${heroY + bob})`}>
          <rect x={-96} y={-74} width={192} height={148} rx={18} fill="#F2F6FF" stroke={INK} strokeWidth={4} />
          <rect x={-16} y={-44} width={32} height={88} rx={6} fill={C.alarm} stroke={INK} strokeWidth={3} />
          <rect x={-44} y={-16} width={88} height={32} rx={6} fill={C.alarm} stroke={INK} strokeWidth={3} />
        </g>
        <g transform={`translate(${cx + 150 * spread} ${heroY})`}>
          <Glow x={0} y={0} r={120} kind="cool" o={0.45} />
          <circle cx={0} cy={0} r={54} fill="#2A314E" stroke={C.green} strokeWidth={5} />
          <path d="M -18 0 L -4 14 L 22 -14" fill="none" stroke={C.green} strokeWidth={7} strokeLinecap="round" />
          <BrandChip x={0} y={92} t={t} text="SAVED STATION" color={PALETTE.green} />
        </g>
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="straps" seed={111} />;
};

/** S112: Fist patch — gold tape strip failing over roaring 10 cm breach. */
const FistPatchSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} alert />;
  if (layer === 'mid') {
    const peel = Math.sin(t / 4) * 14;
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} alert racks={false} veil={0.32} lights={[[cx, heroY, 560]]} />
        <circle cx={cx} cy={heroY} r={56} fill="#05040B" stroke={C.alarm} strokeWidth={5} />
        <path
          d={`M ${cx - 88} ${heroY - 22} Q ${cx} ${heroY + 35 + peel} ${cx + 88} ${heroY - 26} L ${cx + 84} ${heroY + 14} Q ${cx} ${heroY + 55 + peel} ${cx - 84} ${heroY + 18} Z`}
          fill="#F2B33D"
          stroke={INK}
          strokeWidth={4}
        />
        <AirPlume x={cx} y={heroY} angle={-90} len={vert ? 260 : 280} spread={85} t={t} alarm />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="streaks" seed={112} />;
};

/** S113: Tape confetti — shredded gold tape confetti blowing through breach. */
const TapeConfettiSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} alert />;
  if (layer === 'mid') {
    const hx = vert ? W * 0.86 : W * 0.84;
    const hy = vert ? heroY : ground - 260;
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} alert racks={false} veil={0.3} lights={[[hx, hy, 560]]} />
        <circle cx={hx} cy={hy} r={46} fill="#05040B" stroke={C.alarm} strokeWidth={5} />
        <Glow x={hx} y={hy} r={160} kind="red" o={0.55} />
        {Array.from({ length: 16 }).map((_, i) => {
          const ph = (t * 0.065 + rnd(113, i)) % 1;
          const x = lerp(W * 0.14, hx - 12, easeInOut(ph));
          const y = lerp(hy + (rnd(114, i) - 0.5) * 280, hy, ph);
          return (
            <polygon
              key={i}
              points="-14,-8 14,-2 4,12"
              transform={`translate(${x} ${y}) rotate(${ph * 360 + i * 35})`}
              fill="#FFD163"
              stroke={INK}
              strokeWidth={2.5}
            />
          );
        })}
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="papers" seed={113} />;
};

/** S114: Rigid plate — bolted metal patch plate locked over breach. */
const RigidPlateSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} />;
  if (layer === 'mid') {
    const pop = backOut(clamp(t / 8));
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} racks={false} veil={0.26} lights={[[cx, heroY, 540]]} />
        <g transform={`translate(${cx} ${heroY}) scale(${pop})`}>
          <Glow x={0} y={0} r={175} kind="cool" o={0.42} />
          <rect x={-135} y={-110} width={270} height={220} rx={22} fill="#98A6C4" stroke={INK} strokeWidth={5} />
          <rect x={-110} y={-85} width={220} height={170} rx={14} fill="#C6D1E6" stroke={INK} strokeWidth={4} />
          {[
            [-84, -60],
            [0, -60],
            [84, -60],
            [-84, 60],
            [0, 60],
            [84, 60],
          ].map(([bx, by], i) => (
            <circle key={i} cx={bx} cy={by} r={10} fill="#444E6E" stroke={INK} strokeWidth={3} />
          ))}
          <BrandChip x={0} y={140} t={t} text="RIGID SEALED PLATE" color={PALETTE.sky} />
        </g>
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="rivets" />;
};

/** S115: Tonnes force — plate bowing under massive air pressure arrows. */
const TonnesForceSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="red" />;
  if (layer === 'mid') {
    const bow = 26 + Math.sin(t / 4) * 6;
    return (
      <g>
        <g transform={`translate(${cx} ${heroY})`}>
          <Glow x={0} y={0} r={210} kind="red" o={0.48} />
          {/* Bowing vertical plate cross-section */}
          <path d={`M 55 -135 Q ${55 + bow} 0 55 135`} fill="none" stroke="#B4C1DD" strokeWidth={24} strokeLinecap="round" />
          <path d={`M 55 -135 Q ${55 + bow} 0 55 135`} fill="none" stroke={INK} strokeWidth={4} />
          {[-75, 0, 75].map((dy, i) => (
            <path
              key={i}
              d={`M -185 ${dy} L 10 ${dy} L -16 ${dy - 14} M 10 ${dy} L -16 ${dy + 14}`}
              fill="none"
              stroke={C.alarm}
              strokeWidth={8}
              strokeLinecap="round"
            />
          ))}
          <BrandChip x={0} y={165} t={t} text="TONNES OF FORCE" color={PALETTE.red} />
        </g>
        <GroundPlane y={ground} fill="#1B1325" rim="#FF7688" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={115} />;
};

/** S116: Patch outward — exterior hull view of patch plate bulging into space. */
const PatchOutwardSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <SpaceFar t={t} id={id} W={W} H={H} seed={116} earth="none" />;
  if (layer === 'mid') {
    const bulge = 32 + Math.sin(t / 5) * 6;
    return (
      <g>
        <rect x={-300} y={heroY - 190} width={cx + 300} height={ground - (heroY - 190)} fill="#323957" stroke={INK} strokeWidth={4} />
        <path d={`M ${cx} ${heroY - 110} Q ${cx + bulge * 2.2} ${heroY} ${cx} ${heroY + 110} Z`} fill="#C2CEE6" stroke={INK} strokeWidth={5} />
        <Glow x={cx + bulge} y={heroY} r={140} kind="red" o={0.42} />
        <GroundPlane y={ground} fill="#11152B" rim="#8CA8DE" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="stars" seed={116} />;
};

/** S117: Suck through — flexible sheet inverting into funnel & sucking out hole. */
const SuckThroughSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="red" />;
  if (layer === 'mid') {
    const pull = easeInOut(clamp(t / 28));
    return (
      <g>
        <rect x={cx - 26} y={heroY - 165} width={52} height={330} rx={10} fill="#343B59" stroke={INK} strokeWidth={4} />
        <rect x={cx - 28} y={heroY - 52} width={56} height={104} fill="#06040D" />
        {/* Flexible sheet inverting & pulling right through the opening */}
        <path
          d={`M ${cx - 10} ${heroY - 110} Q ${cx + lerp(-20, 145, pull)} ${heroY} ${cx - 10} ${heroY + 110}`}
          fill="#FFD163"
          fillOpacity={0.85}
          stroke={INK}
          strokeWidth={5}
        />
        <GroundPlane y={ground} fill="#191326" rim="#FF7688" />
        <LightVeil id={`${id}_veil`} lights={[[cx + 40, heroY, 440]]} o={0.28} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="streaks" seed={117} />;
};

/** S118: Isolate it — station diagram locking leaking red module behind gold hatches. */
const IsolateItSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="navy" />;
  if (layer === 'mid') {
    const mw = vert ? 120 : 165;
    return (
      <g>
        {[-1, 0, 1].map((idx, i) => {
          const isLeak = idx === 1;
          return (
            <g key={i} transform={`translate(${cx + idx * (mw + 18)} ${heroY})`}>
              <rect
                x={-mw / 2}
                y={-68}
                width={mw}
                height={136}
                rx={16}
                fill={isLeak ? '#451426' : '#183C38'}
                stroke={isLeak ? C.alarm : C.green}
                strokeWidth={5}
              />
              <text y={8} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={22} fill={C.cream}>
                {isLeak ? 'SEALED OFF' : 'SAFE'}
              </text>
            </g>
          );
        })}
        <line x1={cx + mw * 0.5 + 9} y1={heroY - 95} x2={cx + mw * 0.5 + 9} y2={heroY + 95} stroke={C.gold} strokeWidth={8} />
        <GroundPlane y={ground} fill="#11162B" rim="#7AD0F2" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={118} />;
};

/** S119: Abandon mod — dark offline sealed module while rest stays brightly lit. */
const AbandonModSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <SpaceFar t={t} id={id} W={W} H={H} seed={119} earth="right" />;
  if (layer === 'mid') {
    return (
      <g>
        <StationModel cx={cx} cy={heroY} scale={vert ? 0.88 : 1.15} t={t} darkIdx={2} highlightIdx={1} />
        <BrandChip x={cx + (vert ? 115 : 155)} y={heroY + 140} t={t} text="ABANDONED MODULE" color={PALETTE.red} />
        <GroundPlane y={ground} fill="#10152B" rim="#79A3E0" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="stars" seed={119} />;
};

/** S120: Empty room — silent cold vacuum module interior with frost crystals. */
const EmptyRoomSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} calm windowEarth />;
  if (layer === 'mid') {
    const frost = lerp(0.3, 1, clamp(t / 30));
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} calm racks={false} veil={0.44} lights={[[cx, heroY, 440]]} />
        <g opacity={frost}>
          {[-240, 240].map((fx, i) => (
            <path
              key={i}
              d={`M ${cx + fx} ${ground} L ${cx + fx - 30} ${ground - 70} L ${cx + fx + 24} ${ground - 55} Z`}
              fill="#B9EBFF"
              stroke={INK}
              strokeWidth={3}
            />
          ))}
          <BrandChip x={cx} y={heroY + 90} t={t} text="0 ATM · VACUUM" color={PALETTE.cyan} />
        </g>
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="cables" seed={120} />;
};

export const SETS_J = {
  tapeworked: TapeWorkedSet,
  kapton: KaptonSet,
  firstaid: FirstAidSet,
  fistpatch: FistPatchSet,
  tapeconfetti: TapeConfettiSet,
  rigidplate: RigidPlateSet,
  tonnesforce: TonnesForceSet,
  patchoutward: PatchOutwardSet,
  suckthrough: SuckThroughSet,
  isolateit: IsolateItSet,
  abandonmod: AbandonModSet,
  emptyroom: EmptyRoomSet,
};
