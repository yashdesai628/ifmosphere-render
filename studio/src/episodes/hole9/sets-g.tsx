import React from 'react';
import type { SetProps } from './render';
import { GroundPlane, BrandChip, FONTS, PALETTE } from '../../brand';
import { clamp, lerp, easeOut, backOut, settle } from '../../engine/anim';
import { Glow, Cone } from '../../engine/light';
import { Rays } from '../../engine/kit';
import {
  INK, C, geo, SpaceFar, ModuleFar, BlueprintFar, ModuleMidFrame, StationModel, NearEdges, CountdownRing, DialGauge, RoundHatch,
} from './sets-common';

/** S73: Reserve time — cyan reserve tank paired with timer countdown ring. */
const ReserveTimeSet: React.FC<SetProps> = ({ t, len, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  const p = clamp(t / Math.max(1, len));
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="navy" />;
  if (layer === 'mid') {
    return (
      <g>
        <g transform={`translate(${cx - 165 * spread} ${heroY})`}>
          <Glow x={0} y={0} r={160} kind="cool" o={0.45} />
          <rect x={-74} y={-110} width={148} height={220} rx={36} fill="#141E3B" stroke={C.cyan} strokeWidth={5} />
          <rect x={-60} y={-30} width={120} height={126} rx={24} fill={C.cyan} opacity={0.7} />
          <text y={-58} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={22} fill={C.cream}>
            RESERVE
          </text>
        </g>
        <CountdownRing x={cx + 165 * spread} y={heroY} r={108} t={t} p={p} label="RESERVE" sub="MINUTES" color={C.gold} />
        <GroundPlane y={ground} fill="#11162B" rim="#7AD0F2" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={73} />;
};

/** S74: Pressure floor — needle dropping toward glowing crimson floor line. */
const PressureFloorSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="red" />;
  if (layer === 'mid') {
    const pct = lerp(0.75, 0.32, easeOut(clamp(t / 30)));
    return (
      <g>
        <DialGauge x={cx} y={heroY - 15} r={vert ? 120 : 140} pct={pct} label="FLOOR" color={C.alarm} />
        <line x1={cx - 260} y1={heroY + 145} x2={cx + 260} y2={heroY + 145} stroke={C.alarm} strokeWidth={6} />
        <BrandChip x={cx} y={heroY + 145} t={t} text="PRESSURE FLOOR" color={PALETTE.red} />
        <GroundPlane y={ground} fill="#1B1325" rim="#FF7688" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={74} />;
};

/** S75: 490 mmHg — tall illuminated mercury column dropping to 490 mark. */
const Mm490Set: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="amber" />;
  if (layer === 'mid') {
    const colTop = lerp(-105, -24, easeOut(clamp(t / 28)));
    return (
      <g>
        <g transform={`translate(${cx} ${heroY + 10})`}>
          <Glow x={0} y={0} r={190} kind="warm" o={0.42} />
          <rect x={-48} y={-140} width={96} height={260} rx={48} fill="#13182E" stroke="#8999BD" strokeWidth={5} />
          <rect x={-32} y={colTop} width={64} height={110 - colTop} rx={24} fill="#88D9FF" stroke={INK} strokeWidth={3} />
          <line x1={-88} y1={-24} x2={88} y2={-24} stroke={C.alarm} strokeWidth={5} />
          <BrandChip x={145} y={-24} t={t} text="490 mmHg" color={PALETTE.gold} />
        </g>
        <GroundPlane y={ground} fill="#14182E" rim="#F2B33D" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={75} />;
};

/** S76: Two thirds — luminous pie chart showing 2/3 normal air remaining. */
const TwoThirdsSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="navy" />;
  if (layer === 'mid') {
    const pop = backOut(clamp(t / 8));
    const R = 112;
    const circ = 2 * Math.PI * R;
    const pct = lerp(1, 0.66, easeOut(clamp(t / 24)));
    return (
      <g>
        <g transform={`translate(${cx} ${heroY}) scale(${pop})`}>
          <Glow x={0} y={0} r={210} kind="cool" o={0.45} />
          <circle cx={0} cy={0} r={R} fill="#171C34" stroke={INK} strokeWidth={5} />
          <circle
            cx={0}
            cy={0}
            r={R * 0.52}
            fill="none"
            stroke={C.sky}
            strokeWidth={R * 0.96}
            strokeDasharray={`${circ * 0.52 * pct} ${circ}`}
            transform="rotate(-90)"
          />
          <circle cx={0} cy={0} r={R} fill="none" stroke={INK} strokeWidth={5} />
          <BrandChip x={0} y={146} t={t} text="≈ 2/3 NORMAL AIR" color={PALETTE.sky} />
        </g>
        <GroundPlane y={ground} fill="#11162B" rim="#7AD0F2" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={76} />;
};

/** S77: Plans stop — checklist cards stamped with crimson X marks. */
const PlansStopSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="red" />;
  if (layer === 'mid') {
    const stamp = backOut(clamp((t - 6) / 7));
    return (
      <g>
        <g transform={`translate(${cx} ${heroY})`}>
          <rect x={-135} y={-145} width={270} height={290} rx={18} fill="#E7EEF9" stroke={INK} strokeWidth={4} />
          <rect x={-64} y={-162} width={128} height={36} rx={8} fill="#6F7D9E" stroke={INK} strokeWidth={4} />
          {[-65, -10, 45].map((ly, i) => (
            <rect key={i} x={-90} y={ly} width={180} height={18} rx={5} fill="#9BA9C7" />
          ))}
          <g transform={`scale(${stamp})`}>
            <line x1={-76} y1={-76} x2={76} y2={76} stroke={C.alarm} strokeWidth={18} strokeLinecap="round" />
            <line x1={76} y1={-76} x2={-76} y2={76} stroke={C.alarm} strokeWidth={18} strokeLinecap="round" />
          </g>
        </g>
        <GroundPlane y={ground} fill="#1B1325" rim="#FF7688" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="frame" />;
};

/** S78: Brutal rule — austere dark slate rule card stamped 10 MIN RULE. */
const BrutalRuleSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="red" />;
  if (layer === 'mid') {
    const pop = backOut(clamp((t - 3) / 7));
    return (
      <g>
        <Rays x={cx} y={heroY} t={t} len={1000} n={12} o={0.1} color="#FF6E7A" />
        <g transform={`translate(${cx} ${heroY})`}>
          <rect x={-230 * spread} y={-115} width={460 * spread} height={230} rx={22} fill="#151326" stroke={C.gold} strokeWidth={5} />
          <text y={-42} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={24} fill={C.cream} letterSpacing={3}>
            EMERGENCY PROTOCOL
          </text>
          <g transform={`translate(0 28) rotate(-5) scale(${pop})`}>
            <rect x={-165 * spread} y={-38} width={330 * spread} height={76} rx={12} fill="#340D1B" stroke={C.alarm} strokeWidth={5} />
            <text y={12} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={40} fill={C.alarm}>
              10 MIN RULE
            </text>
          </g>
        </g>
        <GroundPlane y={ground} fill="#1B1325" rim="#FF7688" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={78} />;
};

/** S79: Ten reserve — flashing crimson 10 minute reserve alarm ring. */
const TenReserveSet: React.FC<SetProps> = ({ t, len, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  const p = clamp(t / Math.max(1, len));
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="red" />;
  if (layer === 'mid') {
    return (
      <g>
        <CountdownRing x={cx} y={heroY} r={vert ? 124 : 148} t={t} p={p} label="10:00" sub="RESERVE LEFT" color={C.alarm} alarm />
        <GroundPlane y={ground} fill="#1C1224" rim="#FF6A7A" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="embers" seed={79} />;
};

/** S80 / Short S7: Stop looking — dropped flashlight floating while safe hatch glows ahead. */
const StopLookingSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} alert />;
  if (layer === 'mid') {
    const bob = Math.sin(t / 14) * 10;
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} alert racks={false} veil={0.3} lights={[[cx + 160 * spread, heroY, 480]]} />
        {/* Floating dropped flashlight on left */}
        <g transform={`translate(${cx - 170 * spread} ${heroY + bob}) rotate(35)`}>
          <Cone d="M 38 -14 L 220 -80 L 220 80 L 38 14 Z" o={0.22} />
          <rect x={-38} y={-14} width={76} height={28} rx={7} fill="#7B88A6" stroke={INK} strokeWidth={4} />
        </g>
        {/* Bright green safe hatch ahead */}
        <RoundHatch x={cx + 165 * spread} y={heroY} r={96} t={t} led={C.green} />
        <BrandChip x={cx + 165 * spread} y={heroY + 135} t={t} text="RETREAT NOW" color={PALETTE.green} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="cables" seed={80} />;
};

/** S81: Nearly found — glowing leak peeking just behind equipment panel edge. */
const NearlyFoundSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} />;
  if (layer === 'mid') {
    const crackOpen = Math.sin(t / 15) * 4;
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} racks={false} veil={0.34} lights={[[cx + 70, heroY, 420]]} />
        <rect x={cx - 190} y={heroY - 140} width={380} height={280} rx={20} fill="#1E233B" stroke={INK} strokeWidth={4} />
        <Glow x={cx + 88} y={heroY} r={140} kind="cool" o={0.62} />
        <circle cx={cx + 88} cy={heroY} r={16} fill="#05040B" stroke={C.cyan} strokeWidth={4} />
        {/* Hinged panel nearly concealing it */}
        <rect x={cx - 170 + crackOpen} y={heroY - 125} width={250} height={250} rx={14} fill="#363E5E" stroke={INK} strokeWidth={4} />
        <BrandChip x={cx} y={heroY + 160} t={t} text="JUST BEHIND PANEL!" color={PALETTE.gold} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="rivets" />;
};

/** S82: Retreat safe — calm green safe module with round hatch closing smoothly. */
const RetreatSafeSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} calm />;
  if (layer === 'mid') {
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} calm veil={0.22} lights={[[cx, heroY, 560]]} />
        <RoundHatch x={cx} y={heroY} r={vert ? 116 : 134} t={t} spin={t * 3.8} led={C.green} />
        <BrandChip x={cx} y={heroY + 165} t={t} text="SAFE ZONE SEALED" color={PALETTE.green} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="handrails" />;
};

/** S83: Climb ship — docked capsule hatch open with warm light spilling out. */
const ClimbShipSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <SpaceFar t={t} id={id} W={W} H={H} seed={83} earth="right" />;
  if (layer === 'mid') {
    const bob = Math.sin(t / 16) * 5;
    return (
      <g>
        <g transform={`translate(${cx} ${heroY + bob}) scale(${vert ? 0.92 : 1.15})`}>
          {/* Capsule hull */}
          <polygon points="-140,-85 95,-65 140,0 95,65 -140,85" fill="#CBD5EA" stroke={INK} strokeWidth={4} />
          {/* Open glowing escape hatch */}
          <Glow x={-30} y={0} r={175} kind="warm" o={0.55} />
          <circle cx={-30} cy={0} r={48} fill="#FFE6A3" stroke={INK} strokeWidth={4} />
          <Cone d="M -78 -10 L 18 -10 L 95 220 L -140 220 Z" o={0.22} />
          {/* Swung open hatch cover */}
          <ellipse cx={-105} cy={-55} rx={34} ry={18} transform="rotate(-35 -105 -55)" fill="#8B98B5" stroke={INK} strokeWidth={4} />
          <BrandChip x={0} y={120} t={t} text="ESCAPE CAPSULE" color={PALETTE.gold} />
        </g>
        <GroundPlane y={ground} fill="#10152B" rim="#79A3E0" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="stars" seed={83} />;
};

/** S84: Replace you — replaceable station silhouette vs single glowing heartbeat line. */
const ReplaceYouSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <SpaceFar t={t} id={id} W={W} H={H} seed={84} earth="none" />;
  if (layer === 'mid') {
    const beat = 1 + settle((t % 30), 0.14);
    return (
      <g>
        <g transform={`translate(${cx - 190 * spread} ${heroY})`}>
          <StationModel cx={0} cy={0} scale={0.62} t={t} solar={false} />
          <BrandChip x={0} y={96} t={t} text="HARDWARE" color={PALETTE.sky} />
        </g>
        <g transform={`translate(${cx + 185 * spread} ${heroY}) scale(${beat})`}>
          <Glow x={0} y={0} r={160} kind="red" o={0.5} />
          <circle cx={0} cy={0} r={88} fill="#181228" stroke={C.alarm} strokeWidth={5} />
          <path d="M -62 6 L -28 6 L -14 -42 L 6 44 L 22 -18 L 36 6 L 62 6" fill="none" stroke={C.gold} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          <BrandChip x={0} y={122} t={t} text="CREW LIFE" color={PALETTE.gold} />
        </g>
        <GroundPlane y={ground} fill="#11152B" rim="#8CA8DE" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="stars" seed={84} />;
};

export const SETS_G = {
  reservetime: ReserveTimeSet,
  pressurefloor: PressureFloorSet,
  mm490: Mm490Set,
  twothirds: TwoThirdsSet,
  plansstop: PlansStopSet,
  brutalrule: BrutalRuleSet,
  tenreserve: TenReserveSet,
  stoplooking: StopLookingSet,
  nearlyfound: NearlyFoundSet,
  retreatsafe: RetreatSafeSet,
  climbship: ClimbShipSet,
  replaceyou: ReplaceYouSet,
};
