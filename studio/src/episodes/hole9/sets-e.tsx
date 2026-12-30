import React from 'react';
import type { SetProps } from './render';
import { GroundPlane, BrandChip, FONTS, PALETTE } from '../../brand';
import { clamp, lerp, easeInOut, easeOut, settle, rnd } from '../../engine/anim';
import { Glow, LightVeil, Dust } from '../../engine/light';
import {
  INK, C, geo, ModuleFar, BlueprintFar, ModuleMidFrame, AirPlume, NearEdges, DialGauge,
} from './sets-common';

/** S49: Ten cm — gaping 10 cm breach roaring air out of hull. */
const TenCmSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} alert />;
  if (layer === 'mid') {
    const hx = vert ? cx + 90 : W * 0.74;
    const hy = vert ? heroY : ground - 260;
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} alert racks={false} veil={0.3} lights={[[hx, hy, 560]]} />
        <circle cx={hx} cy={hy} r={46} fill="#05040B" stroke={C.alarm} strokeWidth={5} />
        <AirPlume x={hx} y={hy} angle={175} len={vert ? 480 : 880} spread={135} t={t} alarm mach />
        <BrandChip x={hx} y={hy + 100} t={t} text="10 CM BREACH" color={PALETTE.red} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="streaks" seed={49} />;
};

/** S50: Fist width — 10 cm circular calibration cuff/gauge beside identical hole. */
const FistWidthSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="amber" />;
  if (layer === 'mid') {
    const bob = Math.sin(t / 12) * 5;
    return (
      <g>
        {/* 10 cm orange EVA calibration block/ring */}
        <g transform={`translate(${cx - 155 * spread} ${heroY + bob})`}>
          <rect x={-56} y={-56} width={112} height={112} rx={36} fill={C.orange} stroke={INK} strokeWidth={4} />
          <circle cx={0} cy={0} r={24} fill="#181A2E" stroke={INK} strokeWidth={3.5} />
          <line x1={-56} y1={84} x2={56} y2={84} stroke={C.gold} strokeWidth={4} />
          <BrandChip x={0} y={118} t={t} text="10 CM GAUGE" color={PALETTE.orange} />
        </g>
        {/* Matching 10 cm hole */}
        <g transform={`translate(${cx + 155 * spread} ${heroY})`}>
          <Glow x={0} y={0} r={160} kind="red" o={0.5} />
          <circle cx={0} cy={0} r={56} fill="#05040B" stroke={C.alarm} strokeWidth={5} />
          <BrandChip x={0} y={118} t={t} text="10 CM HOLE" color={PALETTE.red} />
        </g>
        <GroundPlane y={ground} fill="#191326" rim="#FF7688" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="frame" />;
};

/** S51: Five again — concentric circles stepping up 5x each step. */
const FiveAgainSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="red" />;
  if (layer === 'mid') {
    const pulse = 0.8 + 0.2 * Math.sin(t / 7);
    const items = [
      { dx: -240 * spread, r: 16, col: C.cyan, txt: '2 MM' },
      { dx: -40 * spread, r: 40, col: C.gold, txt: '1 CM (5×)' },
      { dx: 195 * spread, r: 84 * pulse, col: C.alarm, txt: '10 CM' },
    ];
    return (
      <g>
        {items.map((it, i) => (
          <g key={i} transform={`translate(${cx + it.dx} ${heroY})`}>
            <Glow x={0} y={0} r={it.r * 2.1} kind={i === 2 ? 'red' : i === 1 ? 'warm' : 'cool'} o={0.45} />
            <circle cx={0} cy={0} r={it.r} fill="#080A18" stroke={it.col} strokeWidth={5} />
            <BrandChip x={0} y={126} t={t} text={it.txt} color={it.col} />
          </g>
        ))}
        <GroundPlane y={ground} fill="#191326" rim="#FF7688" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={51} />;
};

/** S52: Faster again — speedometer needle slamming into crimson redline. */
const FasterAgainSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="red" />;
  if (layer === 'mid') {
    const slam = easeOut(clamp(t / 20)) * 0.96 + settle(t - 18, 0.08);
    return (
      <g>
        <DialGauge x={cx} y={heroY} r={vert ? 132 : 155} pct={1 - clamp(slam, 0.05, 0.98)} label="25× AGAIN!" color={C.alarm} />
        <GroundPlane y={ground} fill="#1C1224" rim="#FF6A7A" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={52} />;
};

/** S53: From 2 mm — escalating curve from tiny 2 mm dot to huge 10 cm breach. */
const From2MmSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="amber" />;
  if (layer === 'mid') {
    const p = clamp(t / 32);
    return (
      <g>
        <path
          d={`M ${cx - 280 * spread} ${heroY + 75} Q ${cx} ${heroY + 45} ${cx + 260 * spread} ${heroY - 95}`}
          fill="none"
          stroke={C.gold}
          strokeWidth={6}
          strokeDasharray="12 8"
        />
        <circle cx={cx - 260 * spread} cy={heroY + 75} r={12} fill="#05040B" stroke={C.cyan} strokeWidth={4} />
        <circle cx={cx} cy={heroY + 12} r={34} fill="#05040B" stroke={C.gold} strokeWidth={5} />
        <g transform={`translate(${cx + 250 * spread} ${heroY - 88})`}>
          <Glow x={0} y={0} r={160} kind="red" o={0.55} />
          <circle cx={0} cy={0} r={lerp(28, 72, easeOut(p))} fill="#05040B" stroke={C.alarm} strokeWidth={6} />
        </g>
        <GroundPlane y={ground} fill="#16152A" rim="#F2B33D" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={53} />;
};

/** S54: Hundreds — waves of air arrows multiplying across screen. */
const HundredsSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="amber" />;
  if (layer === 'mid') {
    return (
      <g>
        {Array.from({ length: 18 }).map((_, i) => {
          const row = i % 6;
          const col = Math.floor(i / 6);
          const x = ((t * 11 + col * 240 + row * 70) % (W + 200)) - 100;
          const y = heroY - 125 + row * 50;
          return (
            <path
              key={i}
              d={`M ${x - 36} ${y} L ${x + 36} ${y} L ${x + 18} ${y - 12} M ${x + 36} ${y} L ${x + 18} ${y + 12}`}
              stroke={i % 2 === 0 ? C.cyan : C.gold}
              strokeWidth={5}
              strokeLinecap="round"
              fill="none"
              opacity={0.85}
            />
          );
        })}
        <BrandChip x={cx} y={heroY + 175} t={t} text="HUNDREDS × FASTER" color={PALETTE.gold} />
        <GroundPlane y={ground} fill="#14182E" rim="#F2B33D" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="streaks" seed={54} />;
};

/** S55: Kg sec — heavy industrial scale weighing air loss in kilograms/second. */
const KgSecSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="red" />;
  if (layer === 'mid') {
    const kg = lerp(0.5, 2.4, easeOut(clamp(t / 28))) + Math.sin(t / 5) * 0.06;
    return (
      <g>
        <g transform={`translate(${cx} ${heroY + 35})`}>
          <Glow x={0} y={-20} r={190} kind="red" o={0.48} />
          <rect x={-145} y={-44} width={290} height={22} rx={7} fill="#96A4C4" stroke={INK} strokeWidth={4} />
          <rect x={-90} y={-105} width={180} height={60} rx={14} fill={C.alarm} stroke={INK} strokeWidth={4} />
          <text y={-66} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={26} fill={INK}>
            KG AIR / SEC
          </text>
          <polygon points="-155,-22 155,-22 180,98 -180,98" fill="#2A283F" stroke={INK} strokeWidth={4} />
          <rect x={-105} y={10} width={210} height={62} rx={10} fill="#090B17" stroke={C.gold} strokeWidth={3} />
          <text y={52} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={34} fill={C.gold}>
            {kg.toFixed(1)} KG/S
          </text>
        </g>
        <GroundPlane y={ground} fill="#191326" rim="#FF7688" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={55} />;
};

/** S56: Every second — crisp ticking second hand pulsing shockwaves on each beat. */
const EverySecondSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="red" />;
  if (layer === 'mid') {
    const tick = Math.floor(t / 24) * 30;
    const pulseR = ((t % 24) / 24) * 180;
    return (
      <g>
        <g transform={`translate(${cx} ${heroY})`}>
          <Glow x={0} y={0} r={210} kind="red" o={0.5} />
          <circle cx={0} cy={0} r={96 + pulseR} fill="none" stroke={C.alarm} strokeWidth={4} opacity={1 - pulseR / 190} />
          <circle cx={0} cy={0} r={108} fill="#141326" stroke={C.gold} strokeWidth={5} />
          <g transform={`rotate(${tick})`}>
            <line x1={0} y1={16} x2={0} y2={-82} stroke={C.alarm} strokeWidth={6} strokeLinecap="round" />
          </g>
          <circle cx={0} cy={0} r={10} fill={C.gold} stroke={INK} strokeWidth={3} />
          <BrandChip x={0} y={145} t={t} text="EVERY SECOND" color={PALETTE.red} />
        </g>
        <GroundPlane y={ground} fill="#1B1325" rim="#FF7688" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={56} />;
};

/** S57: Roar jet — violent air jet shaking wall panels inside alarmed module. */
const RoarJetSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} alert />;
  if (layer === 'mid') {
    const vib = Math.sin(t * 2.2) * 3;
    const hx = vert ? cx + 95 : W * 0.78;
    const hy = vert ? heroY : ground - 260;
    return (
      <g transform={`translate(${vib} 0)`}>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} alert veil={0.32} lights={[[hx - 140, hy, 600]]} />
        <circle cx={hx} cy={hy} r={42} fill="#05040B" stroke={C.alarm} strokeWidth={5} />
        <AirPlume x={hx} y={hy} angle={178} len={vert ? 540 : 1020} spread={165} t={t} alarm mach />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="straps" seed={57} />;
};

/** S58: Papers fly — loose checklist papers whipping toward hull breach. */
const PapersFlySet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} alert />;
  if (layer === 'mid') {
    const hx = vert ? W * 0.86 : W * 0.85;
    const hy = vert ? heroY : ground - 260;
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} alert racks={false} veil={0.28} lights={[[hx, hy, 560]]} />
        <circle cx={hx} cy={hy} r={34} fill="#05040B" stroke={C.alarm} strokeWidth={5} />
        <Glow x={hx} y={hy} r={160} kind="red" o={0.55} />
        {Array.from({ length: 10 }).map((_, i) => {
          const ph = (t * 0.055 + rnd(58, i)) % 1;
          const px = lerp(W * 0.12, hx - 20, easeInOut(ph));
          const py = lerp(hy + (rnd(59, i) - 0.5) * 300, hy, ph);
          return (
            <g key={i} transform={`translate(${px} ${py}) rotate(${ph * 95 + i * 24})`}>
              <rect x={-24} y={-32} width={48} height={64} rx={4} fill="#EEF3FC" stroke={INK} strokeWidth={3.5} />
              <line x1={-14} y1={-12} x2={14} y2={-12} stroke="#8D9BB8" strokeWidth={3} />
              <line x1={-14} y1={4} x2={10} y2={4} stroke="#8D9BB8" strokeWidth={3} />
            </g>
          );
        })}
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="papers" seed={58} />;
};

/** S59: Dust stream — luminous dust river flowing past frame toward breach. */
const DustStreamSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} alert />;
  if (layer === 'mid') {
    const hx = vert ? W * 0.88 : W * 0.86;
    const hy = vert ? heroY : ground - 260;
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} alert racks={false} veil={0.34} lights={[[hx - 200, hy, 580]]} />
        <circle cx={hx} cy={hy} r={32} fill="#05040B" stroke={C.cyan} strokeWidth={5} />
        <Dust t={t * 4} seed={59} x0={40} y0={hy - 180} w={W - 140} h={360} n={55} o={0.8} />
        {Array.from({ length: 14 }).map((_, i) => {
          const ph = (t * 0.08 + rnd(60, i)) % 1;
          const x = lerp(40, hx - 20, ph);
          const y = hy + (rnd(61, i) - 0.5) * 240 * (1 - ph * 0.7);
          return <line key={i} x1={x} y1={y} x2={x + 64} y2={y} stroke="#C8F2FF" strokeWidth={3} opacity={0.75} />;
        })}
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="streaks" seed={59} />;
};

/** S60: Clock collapse — fractured gold countdown clock splitting and falling. */
const ClockCollapseSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="red" />;
  if (layer === 'mid') {
    const split = easeInOut(clamp(t / 28));
    return (
      <g>
        <Glow x={cx} y={heroY} r={220} kind="red" o={0.55} />
        {/* Left half dropping */}
        <g transform={`translate(${cx - split * 28} ${heroY + split * 45}) rotate(${-split * 18})`}>
          <path d="M 0 -105 A 105 105 0 0 0 0 105 L -12 30 L 14 -20 Z" fill="#141326" stroke={C.gold} strokeWidth={5} />
        </g>
        {/* Right half dropping */}
        <g transform={`translate(${cx + split * 32} ${heroY + split * 62}) rotate(${split * 22})`}>
          <path d="M 0 -105 A 105 105 0 0 1 0 105 L -12 30 L 14 -20 Z" fill="#141326" stroke={C.alarm} strokeWidth={5} />
        </g>
        <LightVeil id={`${id}_veil`} lights={[[cx, heroY, 440]]} o={0.3} />
        <GroundPlane y={ground} fill="#1B1325" rim="#FF7688" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="debris" seed={60} />;
};

export const SETS_E = {
  tencm: TenCmSet,
  fistwidth: FistWidthSet,
  fiveagain: FiveAgainSet,
  fasteragain: FasterAgainSet,
  from2mm: From2MmSet,
  hundreds: HundredsSet,
  kgsec: KgSecSet,
  everysecond: EverySecondSet,
  roarjet: RoarJetSet,
  papersfly: PapersFlySet,
  duststream: DustStreamSet,
  clockcollapse: ClockCollapseSet,
};
