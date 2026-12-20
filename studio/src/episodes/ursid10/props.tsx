import React from 'react';
import { clamp, lerp, easeOut, backOut, rnd } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { PALETTE, FONTS } from '../../brand';
import type { PropProps, Registry } from './render';
import { INK, MoonOrb, CometNucleus, spNum, spBool, spStr } from './sets-kit';

const popScale = (t: number, pp: Record<string, unknown>) =>
  spBool(pp, 'noPop', false) ? 1 : backOut(clamp(t / 7));

/** Near-full Moon orb prop (also works cleanly as translucent overlay when pp.over is set). */
const MoonProp: React.FC<PropProps> = ({ t, pp, id }) => {
  const size = spNum(pp, 'size', 1);
  const phase = spNum(pp, 'phase', 0.92);
  const over = spBool(pp, 'over', false);
  const sc = popScale(t, pp) * size;
  return (
    <g transform={`scale(${sc})`}>
      <MoonOrb uid={`${id}mp`} x={0} y={0} r={85} t={t} phase={phase} glow={over ? 0.45 : 0.85} halo={!over} alpha={over ? 0.32 : 1} />
    </g>
  );
};

/** Meteor streak with glowing head, tapered gold-white tail, and 3.5px dark outline. */
const MeteorProp: React.FC<PropProps> = ({ t, pp, id }) => {
  const angle = spNum(pp, 'angle', -30);
  const length = spNum(pp, 'length', 150);
  const bright = spNum(pp, 'bright', 1);
  const size = spNum(pp, 'size', 1);
  const sc = popScale(t, pp) * size;
  const flicker = 0.88 + 0.12 * Math.sin(t * 0.65);
  const drift = Math.sin(t / 8) * 6;
  return (
    <g transform={`rotate(${angle}) scale(${sc}) translate(${drift} 0)`} opacity={clamp(bright)}>
      <defs>
        <linearGradient id={`${id}tail`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFE082" stopOpacity={0} />
          <stop offset="65%" stopColor="#F2B33D" stopOpacity={0.8} />
          <stop offset="100%" stopColor="#FFFDF5" stopOpacity={1} />
        </linearGradient>
      </defs>
      <Glow x={0} y={0} r={46 * flicker} kind="warm" o={0.72 * bright} />
      <path
        d={`M ${-length} 0 Q ${-length * 0.45} -4 0 -7 L 6 0 L 0 7 Q ${-length * 0.45} 4 ${-length} 0 Z`}
        fill={`url(#${id}tail)`}
        stroke={INK}
        strokeWidth={3.5}
        strokeLinejoin="round"
      />
      <circle cx={0} cy={0} r={8.5 * flicker} fill="#FFFDF4" stroke={INK} strokeWidth={3.5} />
      {[0, 1, 2].map((i) => {
        const u = (((t * 0.08 + i * 0.33) % 1) + 1) % 1;
        return (
          <circle
            key={i}
            cx={-18 - u * (length * 0.65)}
            cy={(rnd(19, i) - 0.5) * 14}
            r={2.5 * (1 - u)}
            fill="#FFE29A"
            opacity={1 - u}
          />
        );
      })}
    </g>
  );
};

/** Two-lobed icy Comet 8P/Tuttle prop with curved gold dust tail and cyan coma. */
const CometProp: React.FC<PropProps> = ({ t, pp, id }) => {
  const size = spNum(pp, 'size', 1);
  const angle = spNum(pp, 'angle', -20);
  const tail = spNum(pp, 'tail', 1);
  const sc = popScale(t, pp) * size;
  return (
    <g transform={`scale(${sc})`}>
      <CometNucleus uid={`${id}cm`} x={0} y={0} scale={0.78} t={t} angle={angle} tail={tail} />
    </g>
  );
};

/** Big number counter card with easeOut numeric climb, gold digits, and 4px dark outline. */
const CounterProp: React.FC<PropProps> = ({ t, p, pp }) => {
  const target = spNum(pp, 'n', 10);
  const from = spNum(pp, 'from', 0);
  const label = spStr(pp, 'label', 'METEORS / HR');
  const suffix = spStr(pp, 'suffix', '');
  const size = spNum(pp, 'size', 1);
  const sc = popScale(t, pp) * size;
  const val = Math.round(lerp(from, target, easeOut(clamp(p / 0.65))));
  const pulse = 0.5 + 0.5 * Math.sin(t / 8);
  const w = Math.max(220, `${target}${suffix}`.length * 44 + 86);
  return (
    <g transform={`scale(${sc})`}>
      <Glow x={0} y={0} r={115} kind="warm" o={0.35} />
      <rect x={-w / 2} y={-62} width={w} height={124} rx={20} fill="#141830" stroke={INK} strokeWidth={4} />
      <rect x={-w / 2 + 4} y={-58} width={w - 8} height={116} rx={16} fill="none" stroke={PALETTE.gold} strokeWidth={3} />
      <circle cx={-w / 2 + 24} cy={-34} r={5.5} fill={PALETTE.gold} opacity={pulse} />
      <text x={8} y={-28} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.cream} letterSpacing={2.2}>
        {label}
      </text>
      <text x={0} y={34} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={56} fill={PALETTE.gold}>
        {`${val}${suffix}`}
      </text>
    </g>
  );
};

/** Clock face prop with cream/gold rim, 4px dark outline, moving hands, and optional label. */
const ClockProp: React.FC<PropProps> = ({ t, pp }) => {
  const size = spNum(pp, 'size', 1);
  const hour = spNum(pp, 'hour', 22);
  const minute = spNum(pp, 'minute', 0);
  const label = spStr(pp, 'label', '');
  const sc = popScale(t, pp) * size;
  const secDeg = t * 6;
  const minDeg = minute * 6 + t * 0.25;
  const hrDeg = ((hour % 12) + minute / 60) * 30 + t * 0.02;

  return (
    <g transform={`scale(${sc})`}>
      <Glow x={0} y={0} r={105} kind="warm" o={0.35} />
      <circle cx={0} cy={0} r={70} fill={PALETTE.gold} stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={0} r={58} fill="#161C38" stroke={INK} strokeWidth={3.5} />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <line
            key={i}
            x1={Math.sin(a) * 44}
            y1={-Math.cos(a) * 44}
            x2={Math.sin(a) * 52}
            y2={-Math.cos(a) * 52}
            stroke={i % 3 === 0 ? PALETTE.gold : PALETTE.cream}
            strokeWidth={i % 3 === 0 ? 3.5 : 2}
            strokeLinecap="round"
          />
        );
      })}
      <line x1={0} y1={0} x2={0} y2={-30} transform={`rotate(${hrDeg})`} stroke={PALETTE.cream} strokeWidth={5.5} strokeLinecap="round" />
      <line x1={0} y1={0} x2={0} y2={-44} transform={`rotate(${minDeg})`} stroke={PALETTE.gold} strokeWidth={4} strokeLinecap="round" />
      <line x1={0} y1={6} x2={0} y2={-46} transform={`rotate(${secDeg})`} stroke={PALETTE.orange} strokeWidth={2} strokeLinecap="round" />
      <circle cx={0} cy={0} r={5.5} fill={PALETTE.gold} stroke={INK} strokeWidth={2.5} />
      {label ? (
        <g transform="translate(0 92)">
          <rect x={-(label.length * 10 + 24)} y={-18} width={label.length * 20 + 48} height={36} rx={10} fill="#12162E" stroke={PALETTE.gold} strokeWidth={2.5} />
          <text y={7} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.gold} letterSpacing={2}>
            {label}
          </text>
        </g>
      ) : null}
    </g>
  );
};

/** Calendar page card prop with binder header, 4px dark outline, highlighted day/label. */
const CalendarProp: React.FC<PropProps> = ({ t, pp }) => {
  const size = spNum(pp, 'size', 1);
  const month = spStr(pp, 'month', 'DEC');
  const day = spStr(pp, 'day', '22');
  const label = spStr(pp, 'label', '');
  const sc = popScale(t, pp) * size;
  const ringSway = Math.sin(t / 14) * 3;
  return (
    <g transform={`scale(${sc}) rotate(${ringSway * 0.4})`}>
      <Glow x={0} y={0} r={115} kind="warm" o={0.28} />
      <rect x={-74} y={-84} width={148} height={168} rx={16} fill="#171E3B" stroke={INK} strokeWidth={4} />
      <path d="M -74 -68 Q -74 -84 -58 -84 L 58 -84 Q 74 -84 74 -68 L 74 -34 L -74 -34 Z" fill="#FF7657" stroke={INK} strokeWidth={4} />
      {/* Top binder rings */}
      <rect x={-44} y={-98} width={14} height={26} rx={7} fill={PALETTE.cream} stroke={INK} strokeWidth={3.5} />
      <rect x={30} y={-98} width={14} height={26} rx={7} fill={PALETTE.cream} stroke={INK} strokeWidth={3.5} />
      <text x={0} y={-49} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={26} fill={PALETTE.cream} letterSpacing={3}>
        {month}
      </text>
      <text x={0} y={32} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={68} fill={PALETTE.gold}>
        {day}
      </text>
      {label ? (
        <text x={0} y={66} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.cream} letterSpacing={2}>
          {label}
        </text>
      ) : null}
    </g>
  );
};

export const PROPS: Registry['props'] = {
  moon: MoonProp,
  meteor: MeteorProp,
  comet: CometProp,
  counter: CounterProp,
  clock: ClockProp,
  calendar: CalendarProp,
};
