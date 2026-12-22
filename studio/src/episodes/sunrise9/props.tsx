import React from 'react';
import type { Registry, PropProps } from './render';
import { C, INK, SW, ClockDial, clamp, lerp, easeOut, backOut, Glow, Rays, PALETTE, FONTS } from './helpers';

const popScale = (t: number, delay = 0) => backOut(clamp((t - delay) / 10));

const SunProp: React.FC<PropProps> = ({ t, pp }) => {
  const size = typeof pp.size === 'number' ? pp.size : 1;
  const r = 56 * size;
  const s = popScale(t);
  const pulse = 1 + 0.03 * Math.sin(t / 10);
  return (
    <g transform={`scale(${s * pulse})`}>
      <Glow x={0} y={0} r={r * 3.4} kind="warm" o={0.75} />
      <Rays x={0} y={0} t={t} len={r * 4.5} n={12} o={0.22} color={C.gold} />
      <circle r={r * 1.14} fill={C.amber} opacity={0.35} />
      <circle r={r} fill={C.gold} stroke={INK} strokeWidth={SW} />
      {/* Subtle geometric crescent highlight — no face */}
      <path d={`M ${-r * 0.62} ${-r * 0.35} A ${r * 0.72} ${r * 0.72} 0 0 1 ${r * 0.32} ${-r * 0.65}`} fill="none" stroke={C.cream} strokeWidth={4} strokeLinecap="round" opacity={0.75} />
    </g>
  );
};

const ClockProp: React.FC<PropProps> = ({ t, p, pp }) => {
  const s = popScale(t);
  const label = typeof pp.label === 'string' ? pp.label : undefined;
  const hour = typeof pp.hour === 'number' ? pp.hour : 8;
  const min = typeof pp.min === 'number' ? pp.min : 6;
  const hourDeg = ((hour % 12) + min / 60) * 30 + p * 6;
  const minDeg = min * 6 + p * 36;
  const secDeg = t * 6;
  return (
    <g transform={`scale(${s})`}>
      <ClockDial x={0} y={0} r={76} hourDeg={hourDeg} minDeg={minDeg} secDeg={secDeg} digital={label} />
    </g>
  );
};

const CalendarProp: React.FC<PropProps> = ({ t, p, pp }) => {
  const s = popScale(t);
  const label = typeof pp.label === 'string' ? pp.label : '30';
  const month = typeof pp.month === 'string' ? pp.month : 'DEC';
  const curl = Math.sin(t / 14) * 5 + easeOut(clamp(p * 1.4)) * 4;
  return (
    <g transform={`scale(${s})`}>
      <Glow x={0} y={0} r={140} kind="warm" o={0.24} />
      {/* Card shadow */}
      <rect x={-64} y={-76} width={136} height={164} rx={16} fill="#070511" opacity={0.45} />
      {/* Main cream card */}
      <rect x={-70} y={-84} width={140} height={168} rx={15} fill={C.cream} stroke={INK} strokeWidth={SW} />
      {/* Header band */}
      <path d="M -70 -44 L -70 -69 Q -70 -84 -55 -84 L 55 -84 Q 70 -84 70 -69 L 70 -44 Z" fill={C.red} stroke={INK} strokeWidth={SW} />
      {/* Binding rings */}
      {[-38, 0, 38].map((rx, i) => (
        <g key={i} transform={`translate(${rx} -84)`}>
          <rect x={-6} y={-14} width={12} height={26} rx={6} fill={C.gold} stroke={INK} strokeWidth={3} />
        </g>
      ))}
      <text y={-56} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={22} fill={PALETTE.cream} letterSpacing={3}>
        {month}
      </text>
      {/* Dark-ink date readout pill so text uses brand TEXT_COLORS on dark */}
      <rect x={-52} y={-28} width={104} height={82} rx={10} fill={C.card} stroke={INK} strokeWidth={3} />
      <text y={28} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={54} fill={PALETTE.gold}>
        {label}
      </text>
      {/* Animated corner curl */}
      <path d={`M ${70 - 26 - curl} 84 L 70 ${84 - 26 - curl} L 70 84 Z`} fill={C.creamShade} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    </g>
  );
};

const CounterProp: React.FC<PropProps> = ({ t, p, pp }) => {
  const s = popScale(t);
  const target = typeof pp.n === 'number' ? pp.n : 9;
  const unit = typeof pp.unit === 'string' ? pp.unit : '';
  const label = typeof pp.label === 'string' ? pp.label : 'COUNT';
  const cur = Math.round(lerp(0, target, easeOut(clamp(p * 1.35))));
  const valStr = `${cur}${unit}`;
  const w = Math.max(180, valStr.length * 36 + 64);
  return (
    <g transform={`scale(${s})`}>
      <Glow x={0} y={0} r={160} kind="warm" o={0.35} />
      <rect x={-w / 2} y={-68} width={w} height={136} rx={18} fill={C.card} stroke={INK} strokeWidth={4.5} />
      <rect x={-w / 2 + 4} y={-64} width={w - 8} height={128} rx={14} fill="none" stroke={C.gold} strokeWidth={2.5} opacity={0.75} />
      {/* Flip divider line */}
      <line x1={-w / 2 + 12} y1={10} x2={w / 2 - 12} y2={10} stroke={INK} strokeWidth={3} opacity={0.75} />
      <text y={-32} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.sky} letterSpacing={3}>
        {label}
      </text>
      <text y={38} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={62} fill={PALETTE.gold}>
        {valStr}
      </text>
    </g>
  );
};

const AlarmProp: React.FC<PropProps> = ({ t, p, pp }) => {
  const s = popScale(t);
  const ring = pp.ring !== false;
  const vib = ring ? Math.sin(t * 2.2) * 3.2 : 0;
  const timeStr = typeof pp.time === 'string' ? pp.time : '08:06';
  const minCreep = 36 + p * 8;
  return (
    <g transform={`scale(${s}) rotate(${vib * 0.5})`}>
      <Glow x={0} y={0} r={190} kind="warm" o={0.5} />
      {/* Feet */}
      <line x1={-48} y1={72} x2={-68} y2={98} stroke={C.gold} strokeWidth={11} strokeLinecap="round" />
      <line x1={-48} y1={72} x2={-68} y2={98} stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
      <line x1={48} y1={72} x2={68} y2={98} stroke={C.gold} strokeWidth={11} strokeLinecap="round" />
      <line x1={48} y1={72} x2={68} y2={98} stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
      {/* Twin bells */}
      <g transform={`translate(-62 -74) rotate(${-36 + vib * 1.4})`}>
        <path d="M -32 8 A 32 30 0 0 1 32 8 Z" fill={C.gold} stroke={INK} strokeWidth={SW} />
      </g>
      <g transform={`translate(62 -74) rotate(${36 - vib * 1.4})`}>
        <path d="M -32 8 A 32 30 0 0 1 32 8 Z" fill={C.gold} stroke={INK} strokeWidth={SW} />
      </g>
      {/* Hammer post */}
      <line x1={0} y1={-84} x2={vib * 2} y2={-114} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
      <circle cx={vib * 2} cy={-114} r={8} fill={C.red} stroke={INK} strokeWidth={3} />
      {/* Ringing sound arcs */}
      {ring ? (
        <g stroke={C.amber} strokeWidth={3.2} fill="none" strokeLinecap="round" opacity={0.45 + 0.45 * Math.abs(Math.sin(t * 0.6))}>
          <path d="M -98 -88 Q -114 -68 -102 -46" />
          <path d="M 98 -88 Q 114 -68 102 -46" />
        </g>
      ) : null}
      {/* Crimson outer casing */}
      <circle r={90} fill={C.red} stroke={INK} strokeWidth={4.2} />
      <ClockDial x={0} y={0} r={72} hourDeg={243 + p * 2} minDeg={minCreep} secDeg={t * 6} rimColor={C.gold} glow={0} digital={timeStr} />
    </g>
  );
};

const SundialProp: React.FC<PropProps> = ({ t, p, pp }) => {
  const s = popScale(t);
  const baseAng = typeof pp.angle === 'number' ? pp.angle : -28;
  const shadowAng = baseAng + p * 44 + Math.sin(t / 30) * 1.5;
  const rad = (shadowAng * Math.PI) / 180;
  return (
    <g transform={`scale(${s})`}>
      <Glow x={0} y={-20} r={140} kind="warm" o={0.28} />
      {/* Pedestal column */}
      <polygon points="-44,96 44,96 34,74 -34,74" fill={C.stoneDark} stroke={INK} strokeWidth={SW} />
      <rect x={-22} y={-10} width={44} height={86} rx={4} fill={C.stone} stroke={INK} strokeWidth={SW} />
      <rect x={-64} y={-26} width={128} height={22} rx={8} fill={C.stoneDark} stroke={INK} strokeWidth={SW} />
      {/* Dial plate */}
      <ellipse cx={0} cy={-26} rx={78} ry={26} fill={C.creamShade} stroke={INK} strokeWidth={SW} />
      <ellipse cx={0} cy={-26} rx={64} ry={19} fill="none" stroke={C.gold} strokeWidth={2.5} opacity={0.85} />
      {/* Creeping shadow wedge */}
      <path d={`M 0 -26 L ${Math.cos(rad) * 62} ${-26 + Math.sin(rad) * 19} L ${Math.cos(rad + 0.35) * 58} ${-26 + Math.sin(rad + 0.35) * 18} Z`} fill="#12142A" opacity={0.68} />
      {/* Brass gnomon triangle */}
      <polygon points="-6,-26 42,-26 -6,-88" fill={C.gold} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    </g>
  );
};

export const PROPS: Registry['props'] = {
  sun: SunProp,
  clock: ClockProp,
  calendar: CalendarProp,
  counter: CounterProp,
  alarm: AlarmProp,
  sundial: SundialProp,
};
