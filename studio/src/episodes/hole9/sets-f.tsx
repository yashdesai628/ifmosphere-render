import React from 'react';
import type { SetProps } from './render';
import { GroundPlane, BrandChip, FONTS, PALETTE } from '../../brand';
import { clamp, lerp, easeOut } from '../../engine/anim';
import { Glow, LightVeil, Dust, Cone } from '../../engine/light';
import { Rays } from '../../engine/kit';
import {
  INK, C, geo, SpaceFar, ModuleFar, BlueprintFar, ModuleMidFrame, StationModel, AirPlume, NearEdges, CountdownRing, DialGauge,
} from './sets-common';

/** S61: Half gone — station silhouette half-filled with glowing blue air. */
const HalfGoneSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="amber" />;
  if (layer === 'mid') {
    const level = lerp(0.85, 0.5, easeOut(clamp(t / 30)));
    return (
      <g>
        <g transform={`translate(${cx - 90 * spread} ${heroY})`}>
          <Glow x={0} y={0} r={200} kind="cool" o={0.42} />
          <rect x={-175} y={-95} width={350} height={190} rx={28} fill="#14182D" stroke={INK} strokeWidth={4} />
          <rect x={-165} y={-85 + (1 - level) * 170} width={330} height={level * 170} rx={20} fill={C.cyan} opacity={0.72} />
          <line x1={-170} y1={0} x2={170} y2={0} stroke={C.gold} strokeWidth={4} strokeDasharray="10 6" />
          <text y={14} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={36} fill={C.cream}>
            {Math.round(level * 100)}% AIR
          </text>
        </g>
        <DialGauge x={cx + 210 * spread} y={heroY} r={86} pct={level} label="HALF" color={C.gold} />
        <GroundPlane y={ground} fill="#15172B" rim="#F2B33D" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={61} />;
};

/** S62: Nine min — giant 9 minute gold countdown ring around station center. */
const NineMinSet: React.FC<SetProps> = ({ t, len, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  const p = clamp(t / Math.max(1, len));
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="amber" />;
  if (layer === 'mid') {
    return (
      <g>
        <Rays x={cx} y={heroY} t={t} len={1000} n={14} o={0.12} color="#FFD97A" />
        <StationModel cx={cx} cy={heroY} scale={vert ? 0.55 : 0.72} t={t} solar={false} />
        <CountdownRing x={cx} y={heroY} r={vert ? 124 : 148} t={t} p={p} label="9:00" sub="MINUTES" color={C.gold} />
        <GroundPlane y={ground} fill="#15162B" rim="#F7C443" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={62} />;
};

/** S63: Fist nine — 10 cm breach encircled by 9 minute countdown ring. */
const FistNineSet: React.FC<SetProps> = ({ t, len, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  const p = clamp(t / Math.max(1, len));
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} alert />;
  if (layer === 'mid') {
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} alert racks={false} veil={0.3} lights={[[cx, heroY, 540]]} />
        <circle cx={cx} cy={heroY} r={48} fill="#05040B" stroke={C.alarm} strokeWidth={5} />
        <CountdownRing x={cx} y={heroY} r={vert ? 115 : 138} t={t} p={p} label="9 MIN" sub="10 CM HOLE" color={C.gold} alarm />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="streaks" seed={63} />;
};

/** S64: Half atmo — station air cloud half dissipated into starry space. */
const HalfAtmoSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <SpaceFar t={t} id={id} W={W} H={H} seed={64} earth="bottom" />;
  if (layer === 'mid') {
    const fade = lerp(1, 0.45, easeOut(clamp(t / 30)));
    return (
      <g>
        <Glow x={cx} y={heroY} r={250} kind="cool" o={0.55 * fade} />
        {/* Air cloud dispersing */}
        {[-120, -40, 50, 140].map((dx, i) => (
          <circle
            key={i}
            cx={cx + dx + Math.sin(t / 14 + i) * 14}
            cy={heroY + (i % 2 === 0 ? -35 : 35)}
            r={75}
            fill="#88E0FF"
            opacity={0.28 * (i >= 2 ? fade * 0.45 : fade)}
          />
        ))}
        <StationModel cx={cx} cy={heroY} scale={vert ? 0.86 : 1.08} t={t} ventAt="right" />
        <GroundPlane y={ground} fill="#10152B" rim="#79A3E0" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="stars" seed={64} />;
};

/** S65: Thirty cm — huge 30 cm jagged hull breach blasting air out. */
const ThirtyCmSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} alert />;
  if (layer === 'mid') {
    const hx = vert ? cx + 90 : W * 0.78;
    const hy = vert ? heroY : ground - 260;
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} alert racks={false} veil={0.34} lights={[[hx, hy, 580]]} />
        <polygon
          points={`${hx - 78},${hy - 22} ${hx - 35},${hy - 84} ${hx + 45},${hy - 72} ${hx + 84},${hy + 10} ${hx + 46},${hy + 82} ${hx - 38},${hy + 76} ${hx - 82},${hy + 16}`}
          fill="#04030A"
          stroke={C.alarm}
          strokeWidth={6}
        />
        <AirPlume x={hx} y={hy} angle={175} len={vert ? 520 : 940} spread={175} t={t} alarm mach />
        <BrandChip x={hx - 30} y={hy + 126} t={t} text="30 CM BREACH" color={PALETTE.red} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="debris" seed={65} />;
};

/** S66: One min — urgent crimson 1 minute countdown ring alarm. */
const OneMinSet: React.FC<SetProps> = ({ t, len, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  const p = clamp(t / Math.max(1, len));
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="red" />;
  if (layer === 'mid') {
    return (
      <g>
        <Rays x={cx} y={heroY} t={t} len={1000} n={14} o={0.14} color="#FF6675" />
        <CountdownRing x={cx} y={heroY} r={vert ? 128 : 154} t={t} p={p} label="1:00" sub="HALF AIR GONE" color={C.alarm} alarm />
        <GroundPlane y={ground} fill="#1E1020" rim="#FF5E74" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="embers" seed={66} />;
};

/** S67: No heroic — abandoned floating tools in empty emergency-lit module. */
const NoHeroicSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} alert />;
  if (layer === 'mid') {
    const bob = Math.sin(t / 15) * 10;
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} alert veil={0.34} lights={[[cx, heroY, 520]]} />
        {/* Floating unattended flashlight & wrench */}
        <g transform={`translate(${cx - 110 * spread} ${heroY + bob}) rotate(${-22 + Math.sin(t / 18) * 8})`}>
          <rect x={-16} y={-50} width={32} height={100} rx={8} fill="#8D9AB5" stroke={INK} strokeWidth={4} />
          <circle cx={0} cy={-50} r={22} fill="#8D9AB5" stroke={INK} strokeWidth={4} />
        </g>
        <g transform={`translate(${cx + 125 * spread} ${heroY - bob}) rotate(${18 - Math.sin(t / 16) * 6})`}>
          <rect x={-48} y={-16} width={96} height={32} rx={8} fill="#363D5A" stroke={INK} strokeWidth={4} />
          <circle cx={48} cy={0} r={18} fill={C.gold} stroke={INK} strokeWidth={4} />
        </g>
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="straps" seed={67} />;
};

/** S68: Run or suffocate — bright green safe doorway light ahead in red corridor. */
const RunOrSuffSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} alert />;
  if (layer === 'mid') {
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} alert racks={false} veil={0.32} lights={[[cx, heroY, 480]]} />
        <g transform={`translate(${cx} ${heroY})`}>
          <Glow x={0} y={0} r={230} kind="cool" o={0.6} />
          <rect x={-100} y={-140} width={200} height={280} rx={24} fill="#1B3C38" stroke={C.green} strokeWidth={6} />
          <Cone d="M -85 -125 L 85 -125 L 220 260 L -220 260 Z" o={0.22} />
          <BrandChip x={0} y={-172} t={t} text="SAFE MODULE AHEAD" color={PALETTE.green} />
        </g>
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="handrails" />;
};

/** S69: Half too late — gauge needle past red threshold beside clock. */
const HalfTooLateSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="red" />;
  if (layer === 'mid') {
    const pct = lerp(0.5, 0.25, easeOut(clamp(t / 28)));
    return (
      <g>
        <DialGauge x={cx - 140 * spread} y={heroY} r={vert ? 105 : 126} pct={pct} label="TOO LATE" color={C.alarm} />
        <g transform={`translate(${cx + 175 * spread} ${heroY})`}>
          <rect x={-120} y={-85} width={240} height={170} rx={18} fill="#1B1020" stroke={C.alarm} strokeWidth={5} />
          <text y={-12} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={36} fill={C.alarm}>
            50% ATM
          </text>
          <text y={40} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={C.cream}>
            HYPOXIA ZONE
          </text>
        </g>
        <GroundPlane y={ground} fill="#1C1224" rim="#FF6A7A" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="embers" seed={69} />;
};

/** S70: Breathe half — emergency O2 mask icon & low pressure gauge. */
const BreatheHalfSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} alert />;
  if (layer === 'mid') {
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} alert racks={false} veil={0.3} lights={[[cx, heroY, 540]]} />
        {/* Emergency Oxygen Mask emblem */}
        <g transform={`translate(${cx - 150 * spread} ${heroY})`}>
          <Glow x={0} y={0} r={140} kind="cool" o={0.45} />
          <path d="M -48 -36 Q 0 -64 48 -36 L 34 38 Q 0 56 -34 38 Z" fill="#D5E4FA" stroke={INK} strokeWidth={4} />
          <path d="M 0 46 Q 0 98 34 128" fill="none" stroke="#89A0C9" strokeWidth={12} strokeLinecap="round" />
          <BrandChip x={0} y={-95} t={t} text="O₂ NEEDED" color={PALETTE.cyan} />
        </g>
        <DialGauge x={cx + 150 * spread} y={heroY} r={102} pct={0.38} label="0.5 ATM" color={C.alarm} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="cables" seed={70} />;
};

/** S71: Real deadline — pressure curve intersecting earlier red deadline line. */
const RealDeadlineSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="red" />;
  if (layer === 'mid') {
    const px = lerp(-210 * spread, 95 * spread, easeOut(clamp(t / 28)));
    const py = lerp(-90, 20, easeOut(clamp(t / 28)));
    return (
      <g>
        <rect x={cx - 310 * spread} y={heroY - 155} width={620 * spread} height={310} rx={20} fill="#14162A" stroke={INK} strokeWidth={4} />
        <line x1={cx - 250 * spread} y1={heroY + 90} x2={cx + 250 * spread} y2={heroY + 90} stroke="#5B6485" strokeWidth={3} strokeDasharray="8 8" />
        <line x1={cx - 250 * spread} y1={heroY + 20} x2={cx + 250 * spread} y2={heroY + 20} stroke={C.alarm} strokeWidth={5} />
        <path d={`M ${cx - 210 * spread} ${heroY - 90} Q ${cx - 50 * spread} ${heroY - 40} ${cx + px} ${heroY + py}`} fill="none" stroke={C.gold} strokeWidth={7} strokeLinecap="round" />
        <circle cx={cx + px} cy={heroY + py} r={10} fill={C.alarm} stroke={INK} strokeWidth={3} />
        <BrandChip x={cx + 120 * spread} y={heroY - 38} t={t} text="EARLIER DEADLINE" color={PALETTE.red} />
        <GroundPlane y={ground} fill="#181326" rim="#FF7688" />
        <LightVeil id={`${id}_veil`} lights={[[cx, heroY, 540]]} o={0.28} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={71} />;
};

/** S72: NASA clock — mission control reserve timer console. */
const NasaClockSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="navy" />;
  if (layer === 'mid') {
    const secs = Math.max(0, Math.round(lerp(540, 480, clamp(t / 40))));
    const mm = String(Math.floor(secs / 60)).padStart(2, '0');
    const ss = String(secs % 60).padStart(2, '0');
    return (
      <g>
        <g transform={`translate(${cx} ${heroY})`}>
          <Glow x={0} y={0} r={240} kind="cool" o={0.42} />
          <rect x={-250 * spread} y={-125} width={500 * spread} height={250} rx={20} fill="#121830" stroke="#75A6FF" strokeWidth={5} />
          <text y={-62} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={22} fill={C.sky} letterSpacing={3}>
            MISSION CONTROL · RESERVE CLOCK
          </text>
          <rect x={-190 * spread} y={-35} width={380 * spread} height={115} rx={14} fill="#080B18" stroke={INK} strokeWidth={4} />
          <text y={44} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={74} fill={C.gold}>
            {mm}:{ss}
          </text>
        </g>
        <GroundPlane y={ground} fill="#11162B" rim="#75A6FF" />
        <Dust t={t} seed={72} x0={100} y0={200} w={W - 200} h={600} n={24} o={0.4} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="frame" />;
};

export const SETS_F = {
  halfgone: HalfGoneSet,
  ninemin: NineMinSet,
  fistnine: FistNineSet,
  halfatmo: HalfAtmoSet,
  thirtycm: ThirtyCmSet,
  onemin: OneMinSet,
  noheroic: NoHeroicSet,
  runorsuff: RunOrSuffSet,
  halftoolate: HalfTooLateSet,
  breathehalf: BreatheHalfSet,
  realdeadline: RealDeadlineSet,
  nasaclock: NasaClockSet,
};
