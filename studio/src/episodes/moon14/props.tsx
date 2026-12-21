// Episode moon14 props registry: 6 props drawn around (0,0) at scale 1 with 3.5-4 px dark outlines and soft bloom.
import React from 'react';
import type { Registry, PropProps } from './render';
import { PALETTE, FONTS } from '../../brand';
import { Glow } from '../../engine/light';
import { backOut, clamp, easeOut } from '../../engine/anim';
import { INK, MoonOrb, SEA_LIGHT, SEA_FOAM, countUp, fmtInt } from './shared';

const popIn = (t: number, d = 0) => backOut(clamp((t - d) / 9));

/** Full Moon orb, pale silver, craters, dark outline, glow. pp.size scales radius. */
const MoonProp: React.FC<PropProps> = ({ t, pp, id }) => {
  const size = typeof pp.size === 'number' ? pp.size : 1;
  const warm = Boolean(pp.warm);
  const s = popIn(t);
  return (
    <g transform={`scale(${s})`}>
      <MoonOrb x={0} y={0} r={90 * size} t={t} id={id} warm={warm} rays={Boolean(pp.rays)} glowScale={2.3} />
    </g>
  );
};

/** Big number counter card, gold digits. pp.n shown (counts up with easeOut). */
const CounterProp: React.FC<PropProps> = ({ t, p, pp }) => {
  const s = popIn(t);
  const raw = pp.n ?? '14%';
  const label = typeof pp.label === 'string' ? pp.label : '';
  let display: string;
  if (typeof raw === 'number') {
    display = fmtInt(countUp(p, 0, raw, 0.55));
  } else {
    const str = String(raw);
    const m = str.match(/^([^0-9-]*)([0-9,.]+)(.*)$/);
    if (m) {
      const target = parseFloat(m[2].replace(/,/g, ''));
      const val = countUp(p, 0, target, 0.55);
      const hasDec = m[2].includes('.');
      display = `${m[1]}${hasDec ? val.toFixed(1) : fmtInt(val)}${m[3]}`;
    } else {
      display = str;
    }
  }
  const w = Math.max(220, display.length * 34 + 64);
  const h = label ? 118 : 92;
  return (
    <g transform={`scale(${s})`}>
      <Glow x={0} y={0} r={140} kind="warm" o={0.28} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill="#11152A" stroke={INK} strokeWidth={4} />
      <rect x={-w / 2 + 5} y={-h / 2 + 5} width={w - 10} height={h - 10} rx={14} fill="none" stroke={PALETTE.gold} strokeWidth={2.5} />
      {label ? (
        <text y={-22} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.cream} letterSpacing={2}>
          {label}
        </text>
      ) : null}
      <text y={label ? 30 : 18} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={48} fill={PALETTE.gold}>
        {display}
      </text>
    </g>
  );
};

/** Clock face with hands, cream/gold, dark outline. pp.label shown if given. */
const ClockProp: React.FC<PropProps> = ({ t, pp }) => {
  const s = popIn(t);
  const speed = typeof pp.speed === 'number' ? pp.speed : 1;
  const label = typeof pp.label === 'string' ? pp.label : '';
  const minAng = t * 2.4 * speed;
  const hrAng = minAng / 12 + 40;
  return (
    <g transform={`scale(${s})`}>
      <Glow x={0} y={0} r={120} kind="warm" o={0.32} />
      <circle cx={0} cy={0} r={76} fill="#D8A743" stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={0} r={64} fill="#F6EFE3" stroke={INK} strokeWidth={3.5} />
      {Array.from({ length: 12 }).map((_, i) => (
        <line
          key={i}
          x1={0}
          y1={-56}
          x2={0}
          y2={i % 3 === 0 ? -44 : -49}
          stroke={INK}
          strokeWidth={i % 3 === 0 ? 4 : 2.5}
          strokeLinecap="round"
          transform={`rotate(${i * 30})`}
        />
      ))}
      <line x1={0} y1={4} x2={0} y2={-32} stroke={INK} strokeWidth={5.5} strokeLinecap="round" transform={`rotate(${hrAng})`} />
      <line x1={0} y1={8} x2={0} y2={-48} stroke={PALETTE.orange} strokeWidth={3.8} strokeLinecap="round" transform={`rotate(${minAng})`} />
      <circle cx={0} cy={0} r={6} fill={PALETTE.gold} stroke={INK} strokeWidth={3} />
      {label ? (
        <g transform="translate(0 104)">
          <rect x={-74} y={-20} width={148} height={38} rx={10} fill="#11152A" stroke={PALETTE.gold} strokeWidth={2.5} />
          <text y={7} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.cream} letterSpacing={1.5}>
            {label}
          </text>
        </g>
      ) : null}
    </g>
  );
};

/** Calendar page card, cream, dark outline. pp.label shown if given. */
const CalendarProp: React.FC<PropProps> = ({ t, pp }) => {
  const s = popIn(t);
  const label = typeof pp.label === 'string' ? pp.label : 'DEC 24';
  const parts = label.split(' ');
  const top = parts.length > 1 ? parts[0] : 'DEC';
  const day = parts.length > 1 ? parts.slice(1).join(' ') : label;
  const tilt = Math.sin(t / 22) * 1.5;
  return (
    <g transform={`scale(${s}) rotate(${tilt})`}>
      <Glow x={0} y={0} r={120} kind="warm" o={0.24} />
      <rect x={-64} y={-76} width={128} height={152} rx={14} fill="#F6EFE3" stroke={INK} strokeWidth={4} />
      <path d="M -64 -32 L 64 -32 L 64 -62 Q 64 -76 50 -76 L -50 -76 Q -64 -76 -64 -62 Z" fill="#D94B43" stroke={INK} strokeWidth={4} />
      {/* Binding rings */}
      <rect x={-38} y={-88} width={14} height={26} rx={6} fill="#D8DCE8" stroke={INK} strokeWidth={3.5} />
      <rect x={24} y={-88} width={14} height={26} rx={6} fill="#D8DCE8" stroke={INK} strokeWidth={3.5} />
      <text y={-46} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={24} fill={PALETTE.cream} letterSpacing={2}>
        {top}
      </text>
      <text y={34} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={62} fill={PALETTE.pill}>
        {day}
      </text>
      {/* Curled corner hint */}
      <polygon points="36,76 64,48 64,76" fill="#D9CBB6" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    </g>
  );
};

/** Tide gauge ruler with animated rising water line, teal/cream, dark outline. */
const TideGaugeProp: React.FC<PropProps> = ({ t, p, pp }) => {
  const s = popIn(t);
  const target = typeof pp.level === 'number' ? pp.level : 0.78;
  const lvl = 0.25 + (target - 0.25) * easeOut(clamp(p / 0.75)) + 0.03 * Math.sin(t / 11);
  const waterY = 110 - lvl * 200;
  return (
    <g transform={`scale(${s})`}>
      <rect x={-32} y={-118} width={64} height={236} rx={10} fill="#F4EDE0" stroke={INK} strokeWidth={4} />
      {/* Gauge markings */}
      {Array.from({ length: 10 }).map((_, i) => {
        const y = -94 + i * 21;
        return (
          <line
            key={i}
            x1={-28}
            y1={y}
            x2={i % 2 === 0 ? 12 : -4}
            y2={y}
            stroke={i < 3 ? PALETTE.red : INK}
            strokeWidth={i % 2 === 0 ? 4 : 2.5}
          />
        );
      })}
      {/* Rising teal water overlay */}
      <rect x={-44} y={waterY} width={88} height={122 - waterY} rx={6} fill={SEA_LIGHT} opacity={0.82} stroke={INK} strokeWidth={3.5} />
      <line x1={-46} y1={waterY} x2={46} y2={waterY} stroke={SEA_FOAM} strokeWidth={4} />
      <Glow x={0} y={waterY} r={55} kind="cool" o={0.35} />
    </g>
  );
};

/** Binoculars prop, dark teal, gold trim, dark outline. */
const BinocularsProp: React.FC<PropProps> = ({ t }) => {
  const s = popIn(t);
  const glint = 0.55 + 0.45 * Math.sin(t / 14);
  return (
    <g transform={`scale(${s})`}>
      {/* Bridge */}
      <rect x={-26} y={-18} width={52} height={20} rx={6} fill="#183846" stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={-8} r={10} fill={PALETTE.gold} stroke={INK} strokeWidth={3.5} />
      {/* Left & Right barrels */}
      {[-42, 42].map((bx, i) => (
        <g key={i} transform={`translate(${bx} 0)`}>
          <rect x={-26} y={-48} width={52} height={96} rx={16} fill="#1E5263" stroke={INK} strokeWidth={4} />
          <rect x={-26} y={-24} width={52} height={14} fill={PALETTE.gold} stroke={INK} strokeWidth={3.5} />
          <ellipse cx={0} cy={38} rx={24} ry={14} fill="#122B38" stroke={INK} strokeWidth={4} />
          <ellipse cx={0} cy={38} rx={17} ry={9} fill="#6CD8E8" opacity={0.75 * glint} />
          <path d="M -10 35 Q 0 30 10 35" fill="none" stroke="#FFFFFF" strokeWidth={2.5} opacity={glint} />
          <ellipse cx={0} cy={-44} rx={20} ry={9} fill="#0F222D" stroke={INK} strokeWidth={3.5} />
        </g>
      ))}
    </g>
  );
};

export const PROPS: Registry['props'] = {
  moon: MoonProp,
  counter: CounterProp,
  clock: ClockProp,
  calendar: CalendarProp,
  tidegauge: TideGaugeProp,
  binoculars: BinocularsProp,
};
