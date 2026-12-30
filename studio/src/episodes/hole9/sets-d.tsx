import React from 'react';
import type { SetProps } from './render';
import { GroundPlane, BrandChip, FONTS, PALETTE } from '../../brand';
import { clamp, lerp, easeInOut, easeOut, backOut, settle } from '../../engine/anim';
import { Glow, Dust, Cone, WallTexture } from '../../engine/light';
import {
  INK, C, geo, ModuleFar, BlueprintFar, ModuleMidFrame, NearEdges, RoundHatch,
} from './sets-common';

/** S37: Maths 2 mm — dark chalkboard with equations & scaled 2 mm circle. */
const Maths2MmSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="navy" />;
  if (layer === 'mid') {
    const pop = backOut(clamp(t / 8));
    return (
      <g>
        <rect x={cx - 330 * spread} y={heroY - 165} width={660 * spread} height={320} rx={18} fill="#141B2D" stroke={INK} strokeWidth={4} />
        <WallTexture rect={[cx - 320 * spread, heroY - 155, 640 * spread, 300]} />
        <Cone d={`M ${cx - 180} ${heroY - 290} L ${cx + 180} ${heroY - 290} L ${cx + 380} ${ground} L ${cx - 380} ${ground} Z`} o={0.14} />
        <g transform={`translate(${cx - 120 * spread} ${heroY}) scale(${pop})`}>
          <text y={-42} textAnchor="middle" fontFamily={FONTS.hand} fontSize={36} fill={C.cream}>
            d = 2 mm  (r = 1 mm)
          </text>
          <text y={18} textAnchor="middle" fontFamily={FONTS.hand} fontSize={40} fill={C.gold}>
            A = π r² = 3.1 mm²
          </text>
          <text y={78} textAnchor="middle" fontFamily={FONTS.ui} fontSize={24} fill={C.cyan}>
            FLOW ~ GRAMS / SEC
          </text>
        </g>
        <g transform={`translate(${cx + 205 * spread} ${heroY})`}>
          <Glow x={0} y={0} r={115} kind="cool" o={0.45} />
          <circle cx={0} cy={0} r={66} fill="#0E1324" stroke={C.cyan} strokeWidth={4} />
          <circle cx={0} cy={0} r={10} fill="#05040B" stroke={C.gold} strokeWidth={3.5} />
        </g>
        <GroundPlane y={ground} fill="#12162A" rim="#8CA8DE" />
        <Dust t={t} seed={37} x0={100} y0={200} w={W - 200} h={600} n={26} o={0.4} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={37} />;
};

/** S38: Grams sec — precision digital scale weighing tiny wisps of air. */
const GramsSecSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="navy" />;
  if (layer === 'mid') {
    const gVal = lerp(0.2, 1.4, easeOut(clamp(t / 26))) + Math.sin(t / 7) * 0.05;
    return (
      <g>
        <g transform={`translate(${cx} ${heroY + 35})`}>
          <Glow x={0} y={-40} r={170} kind="cool" o={0.45} />
          {/* Weighing pan & air wisps */}
          <rect x={-130} y={-36} width={260} height={18} rx={7} fill="#A6B4D4" stroke={INK} strokeWidth={4} />
          {[0, 1, 2].map((i) => {
            const dy = Math.sin(t / 9 + i * 2) * 10;
            return (
              <path
                key={i}
                d={`M ${-50 + i * 48} ${-56 + dy} Q ${-30 + i * 48} ${-92 + dy} ${-10 + i * 48} ${-62 + dy}`}
                fill="none"
                stroke="#AEE7FF"
                strokeWidth={4}
                strokeLinecap="round"
              />
            );
          })}
          {/* Scale body + digital readout */}
          <polygon points="-140,-18 140,-18 165,98 -165,98" fill="#2A314D" stroke={INK} strokeWidth={4} />
          <rect x={-95} y={14} width={190} height={58} rx={10} fill="#090D1C" stroke="#5A668E" strokeWidth={3} />
          <text y={54} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={32} fill={C.cyan}>
            {gVal.toFixed(1)} g/s
          </text>
        </g>
        <GroundPlane y={ground} fill="#11162B" rim="#7AD0F2" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={38} />;
};

/** S39 / Short S4: Half 16 — 50% station air gauge paired with 16-day calendar. */
const Half16Set: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="green" />;
  if (layer === 'mid') {
    const days = Math.round(lerp(1, 16, easeOut(clamp(t / 28))));
    return (
      <g>
        {/* 50% Air Tank Gauge */}
        <g transform={`translate(${cx - 175 * spread} ${heroY})`}>
          <Glow x={0} y={0} r={160} kind="cool" o={0.4} />
          <rect x={-90} y={-115} width={180} height={230} rx={24} fill="#161C33" stroke={INK} strokeWidth={4} />
          <rect x={-74} y={0} width={148} height={98} rx={14} fill={C.cyan} opacity={0.78} />
          <line x1={-84} y1={0} x2={84} y2={0} stroke={C.gold} strokeWidth={4} strokeDasharray="8 6" />
          <text y={-40} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={34} fill={C.cream}>
            50%
          </text>
          <text y={58} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={22} fill={INK}>
            AIR LEFT
          </text>
        </g>
        {/* 16 Days Calendar */}
        <g transform={`translate(${cx + 175 * spread} ${heroY})`}>
          <rect x={-105} y={-115} width={210} height={230} rx={22} fill="#E9EFFA" stroke={INK} strokeWidth={4} />
          <rect x={-105} y={-115} width={210} height={52} rx={18} fill={C.green} stroke={INK} strokeWidth={4} />
          <text y={-80} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={24} fill={INK}>
            DAYS
          </text>
          <text y={52} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={100} fill={INK}>
            {days}
          </text>
        </g>
        <GroundPlane y={ground} fill="#11192A" rim="#6FE5B5" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={39} />;
};

/** S40: Meetings — calm station wardroom with table and glowing laptops. */
const MeetingsSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} calm windowEarth />;
  if (layer === 'mid') {
    const bob = Math.sin(t / 14) * 4;
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} calm racks={false} veil={0.22} lights={[[cx, heroY, 580]]} />
        {/* Bolted mission table + laptops */}
        <g transform={`translate(${cx} ${ground - 96})`}>
          <rect x={-210} y={-12} width={420} height={24} rx={8} fill="#8D9AB5" stroke={INK} strokeWidth={4} />
          <rect x={-18} y={12} width={36} height={84} fill="#3E4666" stroke={INK} strokeWidth={4} />
          {[-120, 0, 120].map((lx, i) => (
            <g key={i} transform={`translate(${lx} ${-14 + (i === 1 ? bob : 0)})`}>
              <polygon points="-38,0 38,0 44,-48 -32,-48" fill="#1C2847" stroke={INK} strokeWidth={3.5} />
              <rect x={-28} y={-40} width={56} height={30} rx={3} fill={i === 1 ? C.green : C.sky} opacity={0.85} />
              <rect x={-42} y={-4} width={84} height={8} rx={3} fill="#C6D0E4" stroke={INK} strokeWidth={3} />
            </g>
          ))}
        </g>
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="frame" />;
};

/** S41: Order parts — cargo resupply box with patch kit arriving calmly. */
const OrderPartsSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} calm />;
  if (layer === 'mid') {
    const floatY = Math.sin(t / 14) * 8;
    const pop = backOut(clamp(t / 8));
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} calm veil={0.24} lights={[[cx, heroY, 540]]} />
        <g transform={`translate(${cx} ${heroY + floatY}) scale(${pop})`}>
          <Glow x={0} y={0} r={175} kind="warm" o={0.42} />
          <rect x={-125} y={-95} width={250} height={190} rx={18} fill="#DCE4F4" stroke={INK} strokeWidth={4} />
          <rect x={-125} y={-24} width={250} height={48} fill={C.gold} stroke={INK} strokeWidth={4} />
          <text y={8} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={26} fill={INK}>
            PATCH KIT
          </text>
          <circle cx={88} cy={-64} r={10} fill={C.green} stroke={INK} strokeWidth={3} />
        </g>
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="straps" seed={41} />;
};

/** S42: One cm — glowing 1 cm hole beside precision metric ruler. */
const OneCmSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="amber" />;
  if (layer === 'mid') {
    const pulse = 0.75 + 0.25 * Math.sin(t / 6);
    return (
      <g>
        <rect x={cx - 310} y={heroY - 160} width={620} height={320} rx={22} fill="#222742" stroke={INK} strokeWidth={4} />
        <Glow x={cx} y={heroY - 26} r={150} kind="warm" o={0.55 * pulse} />
        <circle cx={cx} cy={heroY - 26} r={34} fill="#05040B" stroke={C.gold} strokeWidth={5} />
        {/* Metric ruler underneath */}
        <g transform={`translate(${cx} ${heroY + 72})`}>
          <rect x={-210} y={-28} width={420} height={56} rx={8} fill="#F2B33D" stroke={INK} strokeWidth={4} />
          {Array.from({ length: 11 }).map((_, i) => {
            const tx = -170 + i * 34;
            const tall = i % 5 === 0 ? 24 : 14;
            return <line key={i} x1={tx} y1={-26} x2={tx} y2={-26 + tall} stroke={INK} strokeWidth={3} />;
          })}
          <rect x={-34} y={-26} width={68} height={14} fill={C.alarm} opacity={0.7} />
          <text y={18} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={22} fill={INK}>
            1.0 CM
          </text>
        </g>
        <GroundPlane y={ground} fill="#14182D" rim="#D9B664" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="rivets" />;
};

/** S43: Five wider — five small 2 mm circles merging into one 1 cm circle. */
const FiveWiderSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="amber" />;
  if (layer === 'mid') {
    const merge = easeInOut(clamp(t / 30));
    return (
      <g>
        {[0, 1, 2, 3, 4].map((i) => {
          const x0 = cx - 260 * spread + i * 44 * spread;
          const x1 = cx + 160 * spread;
          const x = lerp(x0, x1, merge);
          return <circle key={i} cx={x} cy={heroY} r={14} fill="#080B18" stroke={C.cyan} strokeWidth={4} opacity={1 - merge * 0.7} />;
        })}
        <g transform={`translate(${cx + 160 * spread} ${heroY})`}>
          <Glow x={0} y={0} r={150} kind="warm" o={0.48} />
          <circle cx={0} cy={0} r={lerp(24, 70, merge)} fill="#15182C" stroke={C.gold} strokeWidth={6} />
          <BrandChip x={0} y={108} t={t} text="5× WIDER" color={PALETTE.gold} />
        </g>
        <GroundPlane y={ground} fill="#14182E" rim="#D9B664" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={43} />;
};

/** S44: Twenty five — giant 25x counter with multiplying flow arrows. */
const TwentyFiveSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="amber" />;
  if (layer === 'mid') {
    const n = Math.round(lerp(1, 25, easeOut(clamp(t / 24))));
    const sc = 1 + settle(t - 24, 0.14);
    return (
      <g>
        <g transform={`translate(${cx} ${heroY}) scale(${sc})`}>
          <Glow x={0} y={0} r={240} kind="warm" o={0.55} />
          <circle cx={0} cy={0} r={130} fill="#14162B" stroke={C.gold} strokeWidth={6} />
          <text y={28} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={98} fill={C.gold}>
            {n}×
          </text>
          <text y={72} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={C.cream}>
            5² FASTER FLOW
          </text>
        </g>
        <GroundPlane y={ground} fill="#14172D" rim="#F2B33D" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={44} />;
};

/** S45: Half 15h — clock at 15 hours beside half-empty air gauge. */
const Half15hSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="amber" />;
  if (layer === 'mid') {
    const hrs = Math.round(lerp(24, 15, easeOut(clamp(t / 26))));
    return (
      <g>
        <g transform={`translate(${cx - 170 * spread} ${heroY})`}>
          <Glow x={0} y={0} r={160} kind="warm" o={0.45} />
          <circle cx={0} cy={0} r={104} fill="#14162B" stroke={C.gold} strokeWidth={5} />
          <text y={14} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={54} fill={C.gold}>
            {hrs}h
          </text>
          <text y={52} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={C.cream}>
            HOURS LEFT
          </text>
        </g>
        <g transform={`translate(${cx + 170 * spread} ${heroY})`}>
          <rect x={-86} y={-105} width={172} height={210} rx={22} fill="#161B33" stroke={INK} strokeWidth={4} />
          <rect x={-72} y={0} width={144} height={92} rx={12} fill={C.gold} opacity={0.8} />
          <text y={-32} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={32} fill={C.cream}>
            50%
          </text>
        </g>
        <GroundPlane y={ground} fill="#14172D" rim="#F2B33D" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={45} />;
};

/** S46: Search calm — sweeping flashlight beam scanning bolted module panels. */
const SearchCalmSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} calm />;
  if (layer === 'mid') {
    const sweep = Math.sin(t / 18) * 26;
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} calm veil={0.44} lights={[[cx + sweep * 6, heroY, 460]]} />
        <g transform={`translate(${cx - 190} ${heroY - 40}) rotate(${sweep})`}>
          <Cone d="M 38 -18 L 520 -180 L 520 180 L 38 18 Z" o={0.34} />
          <rect x={-38} y={-16} width={76} height={32} rx={8} fill="#7B88A6" stroke={INK} strokeWidth={4} />
          <polygon points="38,-22 58,-28 58,28 38,22" fill={C.gold} stroke={INK} strokeWidth={3.5} />
          <Glow x={58} y={0} r={85} kind="warm" o={0.55} />
        </g>
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="cables" seed={46} />;
};

/** S47: Close hatch — bulkhead doorway with spinning round hatch wheel closing. */
const CloseHatchSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} calm />;
  if (layer === 'mid') {
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} calm racks={false} veil={0.26} lights={[[cx, heroY, 540]]} />
        <RoundHatch x={cx} y={heroY} r={vert ? 130 : 155} t={t} spin={t * 4.5} led={C.green} />
        <BrandChip x={cx} y={heroY + (vert ? 175 : 195)} t={t} text="HATCH SEALING" color={PALETTE.green} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="handrails" />;
};

/** S48: Pencil hole — yellow #2 pencil beside matching ~1 cm glowing hull hole. */
const PencilHoleSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="navy" />;
  if (layer === 'mid') {
    const bob = Math.sin(t / 14) * 5;
    return (
      <g>
        <rect x={cx - 320 * spread} y={heroY - 165} width={640 * spread} height={330} rx={22} fill="#252B46" stroke={INK} strokeWidth={4} />
        {/* Yellow #2 pencil */}
        <g transform={`translate(${cx - 90 * spread} ${heroY + bob}) rotate(-10)`}>
          <rect x={-16} y={-90} width={32} height={160} rx={4} fill="#F2B33D" stroke={INK} strokeWidth={4} />
          <rect x={-16} y={-114} width={32} height={24} rx={4} fill="#FF8C9E" stroke={INK} strokeWidth={4} />
          <polygon points="-16,70 16,70 0,108" fill="#E9D0A8" stroke={INK} strokeWidth={4} />
          <polygon points="-5,96 5,96 0,108" fill={INK} />
        </g>
        {/* Matching pencil-width glowing hole */}
        <g transform={`translate(${cx + 125 * spread} ${heroY})`}>
          <Glow x={0} y={0} r={130} kind="cool" o={0.5} />
          <circle cx={0} cy={0} r={22} fill="#05040B" stroke={C.cyan} strokeWidth={5} />
          <BrandChip x={0} y={88} t={t} text="PENCIL WIDTH" color={PALETTE.sky} />
        </g>
        <GroundPlane y={ground} fill="#14182D" rim="#8CA8DE" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="debris" seed={48} />;
};

export const SETS_D = {
  maths2mm: Maths2MmSet,
  gramssec: GramsSecSet,
  half16: Half16Set,
  meetings: MeetingsSet,
  orderparts: OrderPartsSet,
  onecm: OneCmSet,
  fivewider: FiveWiderSet,
  twentyfive: TwentyFiveSet,
  half15h: Half15hSet,
  searchcalm: SearchCalmSet,
  closehatch: CloseHatchSet,
  pencilhole: PencilHoleSet,
};
