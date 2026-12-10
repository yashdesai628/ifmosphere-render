import React from 'react';
import { clamp, easeOut, backOut, settle } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { BrandLabel, BrandChip, PALETTE, FONTS } from '../../brand';
import type { PropProps, Registry } from './render';

const OUTLINE = '#121019';

/** 1. disc: Pitch-black black hole disc with 3.5 px dark outline, thin pale rim, and soft bloom. */
const DiscProp: React.FC<PropProps> = ({ t, pp }) => {
  const size = Number(pp.size ?? 1);
  const pop = backOut(clamp(t / 7));
  const breath = 1 + 0.015 * Math.sin(t / 20);
  const r = 62 * size * pop * breath;
  return (
    <g>
      <Glow x={0} y={0} r={r * 2.15} kind="cool" o={0.22} />
      <circle r={r} fill="#020106" stroke={OUTLINE} strokeWidth={3.5} />
      <circle r={Math.max(3, r - 2.5)} fill="none" stroke="#DCE6FF" strokeWidth={2} opacity={0.82} />
    </g>
  );
};

/** 2. ring: Thin dashed orbit ring in cream stroke with slow orbiting marker. */
const RingProp: React.FC<PropProps> = ({ t, pp }) => {
  const r = Number(pp.r ?? 120);
  const pop = easeOut(clamp(t / 9));
  const ang = t * 0.04;
  return (
    <g transform={`scale(${pop})`}>
      <circle r={r} fill="none" stroke={OUTLINE} strokeWidth={6} opacity={0.45} />
      <circle
        r={r}
        fill="none"
        stroke={PALETTE.cream}
        strokeWidth={3}
        strokeDasharray="12 10"
        strokeDashoffset={-t * 0.9}
        opacity={0.8}
      />
      <circle
        cx={Math.cos(ang) * r}
        cy={Math.sin(ang) * r}
        r={6}
        fill={PALETTE.gold}
        stroke={OUTLINE}
        strokeWidth={3}
      />
    </g>
  );
};

/** 3. bar: Scale bar, cream fill with gold end caps and optional p.label text. */
const BarProp: React.FC<PropProps> = ({ t, pp }) => {
  const label = String(pp.label ?? '60 KM');
  const fullW = Number(pp.w ?? 280);
  const w = fullW * easeOut(clamp(t / 12));
  return (
    <g>
      <rect x={-w / 2} y={-6} width={w} height={12} rx={4} fill={PALETTE.cream} stroke={OUTLINE} strokeWidth={3.5} />
      <rect x={-w / 2 - 6} y={-16} width={12} height={32} rx={3} fill={PALETTE.gold} stroke={OUTLINE} strokeWidth={3.5} />
      <rect x={w / 2 - 6} y={-16} width={12} height={32} rx={3} fill={PALETTE.gold} stroke={OUTLINE} strokeWidth={3.5} />
      {label ? <BrandLabel x={0} y={-26} t={t} text={label} size={22} color={PALETTE.cream} /> : null}
    </g>
  );
};

/** 4. scale: Two-pan balance scale tilting with p.tilt. */
const ScaleProp: React.FC<PropProps> = ({ t, pp }) => {
  const rawTilt = Number(pp.tilt ?? 0);
  const targetDeg = Math.abs(rawTilt) <= 1.2 ? rawTilt * 20 : clamp(rawTilt, -28, 28);
  const deg = targetDeg * easeOut(clamp(t / 14)) + settle(t - 10, 2.2);
  const beam = 88;
  return (
    <g>
      {/* Pedestal & pillar */}
      <rect x={-52} y={64} width={104} height={16} rx={6} fill="#2B304D" stroke={OUTLINE} strokeWidth={3.5} />
      <line x1={0} y1={64} x2={0} y2={-48} stroke={OUTLINE} strokeWidth={11} strokeLinecap="round" />
      <line x1={0} y1={64} x2={0} y2={-48} stroke="#8B96BD" strokeWidth={4.5} strokeLinecap="round" />
      {/* Tilting beam */}
      <g transform={`translate(0 -48) rotate(${deg})`}>
        <line x1={-beam} y1={0} x2={beam} y2={0} stroke={OUTLINE} strokeWidth={10} strokeLinecap="round" />
        <line x1={-beam} y1={0} x2={beam} y2={0} stroke={PALETTE.cream} strokeWidth={4} strokeLinecap="round" />
        <circle cx={0} cy={0} r={9} fill={PALETTE.gold} stroke={OUTLINE} strokeWidth={3.5} />
        {[-beam, beam].map((px, i) => (
          <g key={i} transform={`translate(${px} 0) rotate(${-deg})`}>
            <line x1={0} y1={0} x2={-22} y2={48} stroke={PALETTE.cream} strokeWidth={2.5} />
            <line x1={0} y1={0} x2={22} y2={48} stroke={PALETTE.cream} strokeWidth={2.5} />
            <path
              d="M -28 48 Q 0 68 28 48 Z"
              fill={PALETTE.gold}
              stroke={OUTLINE}
              strokeWidth={3.5}
              strokeLinejoin="round"
            />
          </g>
        ))}
      </g>
    </g>
  );
};

/** 5. counter: Big number counter card with FONTS.title gold digits counting up smoothly. */
const CounterProp: React.FC<PropProps> = ({ t, pp }) => {
  const raw = pp.n ?? 26;
  const pop = backOut(clamp(t / 8));
  const num = typeof raw === 'number' ? raw : Number(raw);
  const isNum = !Number.isNaN(num) && String(raw).trim() !== '';
  let display = String(raw);
  if (isNum) {
    const cur = num * easeOut(clamp(t / 22));
    const hasDecimal = String(raw).includes('.');
    display = hasDecimal
      ? cur.toFixed(String(raw).split('.')[1]?.length ?? 1)
      : Math.round(cur).toLocaleString('en-US');
  }
  const w = Math.max(210, display.length * 42 + 64);
  return (
    <g transform={`scale(${pop})`}>
      <rect x={-w / 2} y={-52} width={w} height={104} rx={18} fill={PALETTE.pill} opacity={0.94} stroke={OUTLINE} strokeWidth={4} />
      <rect x={-w / 2 + 4} y={-48} width={w - 8} height={96} rx={14} fill="none" stroke={PALETTE.gold} strokeWidth={2.5} />
      <text
        y={21}
        textAnchor="middle"
        fontFamily={FONTS.title}
        fontWeight={800}
        fontSize={62}
        fill={PALETTE.gold}
        stroke={PALETTE.titleStroke}
        strokeWidth={6}
        paintOrder="stroke"
      >
        {display}
      </text>
    </g>
  );
};

/** 6. clock: Round cream clock dial with gold hands driven by p.t (hours) + gentle tick. */
const ClockProp: React.FC<PropProps> = ({ t, pp }) => {
  const pop = backOut(clamp(t / 8));
  const hours = pp.t !== undefined ? Number(pp.t) : t / 40;
  const hourDeg = ((hours % 12) / 12) * 360;
  const minDeg = ((hours % 1) * 360) + t * 0.4;
  const secDeg = (t * 6) % 360;
  const r = 54;
  return (
    <g transform={`scale(${pop})`}>
      <Glow x={0} y={0} r={r * 1.6} kind="warm" o={0.18} />
      <circle r={r} fill={PALETTE.cream} stroke={OUTLINE} strokeWidth={4} />
      <circle r={r - 6} fill="none" stroke="#D5C8B2" strokeWidth={2} />
      {Array.from({ length: 12 }).map((_, i) => (
        <line
          key={i}
          x1={0}
          y1={-(r - 12)}
          x2={0}
          y2={-(r - 5)}
          stroke={OUTLINE}
          strokeWidth={i % 3 === 0 ? 3.5 : 2}
          strokeLinecap="round"
          transform={`rotate(${i * 30})`}
        />
      ))}
      <line
        x1={0}
        y1={4}
        x2={0}
        y2={-26}
        stroke={OUTLINE}
        strokeWidth={8}
        strokeLinecap="round"
        transform={`rotate(${hourDeg})`}
      />
      <line
        x1={0}
        y1={4}
        x2={0}
        y2={-26}
        stroke={PALETTE.gold}
        strokeWidth={4}
        strokeLinecap="round"
        transform={`rotate(${hourDeg})`}
      />
      <line
        x1={0}
        y1={6}
        x2={0}
        y2={-38}
        stroke={OUTLINE}
        strokeWidth={7}
        strokeLinecap="round"
        transform={`rotate(${minDeg})`}
      />
      <line
        x1={0}
        y1={6}
        x2={0}
        y2={-38}
        stroke={PALETTE.gold}
        strokeWidth={3.2}
        strokeLinecap="round"
        transform={`rotate(${minDeg})`}
      />
      <line
        x1={0}
        y1={8}
        x2={0}
        y2={-42}
        stroke={PALETTE.orange}
        strokeWidth={2}
        strokeLinecap="round"
        transform={`rotate(${secDeg})`}
      />
      <circle r={5} fill={PALETTE.gold} stroke={OUTLINE} strokeWidth={3} />
    </g>
  );
};

/** 7. phone: Pip's smartphone showing 'NO SIGNAL' in red when p.signal is false. */
const PhoneProp: React.FC<PropProps> = ({ t, pp }) => {
  const signal = pp.signal === true;
  const pop = backOut(clamp(t / 8));
  const blink = 0.55 + 0.45 * Math.sin(t / 7);
  return (
    <g transform={`scale(${pop})`}>
      <Glow x={0} y={0} r={85} kind={signal ? 'cool' : 'red'} o={0.28} />
      <rect x={-36} y={-62} width={72} height={124} rx={14} fill="#24212F" stroke={OUTLINE} strokeWidth={4} />
      <rect x={-29} y={-50} width={58} height={100} rx={8} fill="#0B0F1F" stroke="#394066" strokeWidth={2} />
      <rect x={-10} y={-56} width={20} height={4} rx={2} fill="#121019" />
      {/* Signal bars */}
      <g transform="translate(-14 -16)">
        {[0, 1, 2, 3].map((i) => (
          <rect
            key={i}
            x={i * 8}
            y={12 - i * 4}
            width={5}
            height={6 + i * 4}
            rx={1.5}
            fill={signal ? PALETTE.green : '#3D2736'}
          />
        ))}
        {!signal ? (
          <line x1={-3} y1={20} x2={31} y2={-4} stroke={PALETTE.red} strokeWidth={3.5} strokeLinecap="round" />
        ) : null}
      </g>
      <text
        y={22}
        textAnchor="middle"
        fontFamily={FONTS.ui}
        fontWeight={700}
        fontSize={signal ? 11 : 10}
        fill={signal ? PALETTE.green : PALETTE.red}
        opacity={signal ? 1 : blink}
        letterSpacing={0.6}
      >
        {signal ? 'ONLINE' : 'NO SIGNAL'}
      </text>
    </g>
  );
};

/** 8. dwarf: Brilliant white dwarf sphere with faint icy halo scaled by p.size. */
const DwarfProp: React.FC<PropProps> = ({ t, pp }) => {
  const size = Number(pp.size ?? 1);
  const pop = backOut(clamp(t / 7));
  const r = 34 * size * pop;
  const pulse = 1 + 0.04 * Math.sin(t / 14);
  return (
    <g>
      <Glow x={0} y={0} r={r * 2.9 * pulse} kind="cool" o={0.7} />
      <circle r={r * 1.32 * pulse} fill="none" stroke="#B6DEFF" strokeWidth={2} opacity={0.48} />
      <circle r={r} fill="#F4F9FF" stroke={OUTLINE} strokeWidth={3.5} />
      <path
        d={`M ${r * 0.15} ${-r * 0.94} A ${r * 0.95} ${r * 0.95} 0 1 1 ${-r * 0.5} ${r * 0.8} A ${r * 0.85} ${r * 0.85} 0 0 0 ${r * 0.15} ${-r * 0.94} Z`}
        fill="#C9E2FF"
        opacity={0.55}
      />
      <circle cx={-r * 0.32} cy={-r * 0.32} r={r * 0.22} fill="#FFFFFF" opacity={0.9} />
    </g>
  );
};

/** 9. glowdot: Faint violet X-ray shimmer dot toggled by p.on. */
const GlowdotProp: React.FC<PropProps> = ({ t, pp, id }) => {
  const on = pp.on !== false;
  const pop = backOut(clamp(t / 7));
  const pulse = 0.5 + 0.5 * Math.sin(t / 10);
  const rippleR = 14 + ((t * 0.65) % 24);
  return (
    <g transform={`scale(${pop})`}>
      {on ? (
        <g>
          <defs>
            <radialGradient id={`${id}gd`}>
              <stop offset="0%" stopColor="#DEC9FF" stopOpacity={0.85} />
              <stop offset="45%" stopColor="#9461FF" stopOpacity={0.45} />
              <stop offset="100%" stopColor="#6B37D9" stopOpacity={0} />
            </radialGradient>
          </defs>
          <circle r={48 + pulse * 8} fill={`url(#${id}gd)`} style={{ mixBlendMode: 'screen' }} />
          <circle r={rippleR} fill="none" stroke="#C8A8FF" strokeWidth={2} opacity={clamp(1 - (rippleR - 14) / 24) * 0.65} />
        </g>
      ) : null}
      <circle
        r={9}
        fill={on ? '#E6D6FF' : '#2C2740'}
        stroke={OUTLINE}
        strokeWidth={3.5}
      />
    </g>
  );
};

/** 10. arrow: Gold flat-vector arrow pointing left | right | up | down. */
const ArrowProp: React.FC<PropProps> = ({ t, pp }) => {
  const dir = String(pp.dir ?? 'right');
  const rotMap: Record<string, number> = { right: 0, down: 90, left: 180, up: -90 };
  const rot = rotMap[dir] ?? 0;
  const pop = backOut(clamp(t / 7));
  const bob = Math.sin(t / 8) * 5;
  return (
    <g transform={`rotate(${rot}) translate(${bob} 0) scale(${pop})`}>
      <path
        d="M -42 -11 L 8 -11 L 8 -25 L 44 0 L 8 25 L 8 11 L -42 11 Z"
        fill={PALETTE.gold}
        stroke={OUTLINE}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <line x1={-32} y1={-4} x2={4} y2={-4} stroke={PALETTE.cream} strokeWidth={2.5} strokeLinecap="round" opacity={0.75} />
    </g>
  );
};

/** 11. flag: Cream banner with gold star on a pole and optional p.label tag. */
const FlagProp: React.FC<PropProps> = ({ t, pp }) => {
  const label = pp.label ? String(pp.label) : '';
  const pop = backOut(clamp(t / 8));
  const wave = Math.sin(t / 7) * 5;
  return (
    <g transform={`scale(${pop})`}>
      {/* Pole */}
      <line x1={0} y1={0} x2={0} y2={-118} stroke={OUTLINE} strokeWidth={10} strokeLinecap="round" />
      <line x1={0} y1={0} x2={0} y2={-118} stroke="#8B96BD" strokeWidth={4} strokeLinecap="round" />
      {/* Cream waving flag */}
      <path
        d={`M 3 -114 Q 36 ${-120 + wave * 0.5} 74 ${-110 + wave} L 64 ${-88 + wave * 0.7} L 74 ${-68 + wave} Q 36 ${-76 + wave * 0.5} 3 -70 Z`}
        fill={PALETTE.cream}
        stroke={OUTLINE}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      {/* Gold 5-point star */}
      <polygon
        points="0,-11 3,-3 11,-3 5,2 7,10 0,5 -7,10 -5,2 -11,-3 -3,-3"
        fill={PALETTE.gold}
        stroke={OUTLINE}
        strokeWidth={2.5}
        strokeLinejoin="round"
        transform={`translate(34 ${-92 + wave * 0.45})`}
      />
      <circle cx={0} cy={-122} r={7} fill={PALETTE.gold} stroke={OUTLINE} strokeWidth={3.5} />
      {label ? <BrandChip x={42} y={-144} t={t} text={label} color={PALETTE.gold} /> : null}
    </g>
  );
};

export const PROPS: Registry['props'] = {
  disc: DiscProp,
  ring: RingProp,
  bar: BarProp,
  scale: ScaleProp,
  counter: CounterProp,
  clock: ClockProp,
  phone: PhoneProp,
  dwarf: DwarfProp,
  glowdot: GlowdotProp,
  arrow: ArrowProp,
  flag: FlagProp,
};
