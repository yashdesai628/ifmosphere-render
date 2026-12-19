import React from 'react';
import { clamp, backOut, easeOut } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { Rays } from '../../engine/kit';
import { PALETTE, FONTS } from '../../brand';
import type { Registry, PropProps } from './render';
import { INK, DialClock, EarthGlobe, CalendarCard } from './sets-shared';

const popScale = (t: number, at = 0, base = 0.72) =>
  base + (1 - base) * backOut(clamp((t - at) / 10));

const SunProp: React.FC<PropProps> = ({ t, pp }) => {
  const size = typeof pp.size === 'number' ? pp.size : 1;
  const rays = pp.rays !== false;
  const color = typeof pp.color === 'string' ? pp.color : '#FFD26A';
  const r = 46 * size;
  const s = popScale(t, 0, 0.78);
  return (
    <g transform={`scale(${s})`}>
      <Glow x={0} y={0} r={r * 3.8} kind="warm" o={0.65} />
      {rays ? <Rays x={0} y={0} t={t} len={r * 9} n={12} o={0.18} color="#FFE5A3" /> : null}
      <circle cx={0} cy={0} r={r} fill={color} stroke={INK} strokeWidth={3.8} />
      <circle cx={-r * 0.25} cy={-r * 0.25} r={r * 0.26} fill="#FFF5D6" opacity={0.6} />
    </g>
  );
};

const ClockProp: React.FC<PropProps> = ({ t, pp }) => {
  const hour = typeof pp.hour === 'number' ? pp.hour : 15;
  const minute = typeof pp.minute === 'number' ? pp.minute : 53;
  const dark = Boolean(pp.dark);
  const label = typeof pp.label === 'string' ? pp.label : undefined;
  const size = typeof pp.size === 'number' ? pp.size : 1;
  const s = popScale(t, 0, 0.75) * size;
  return (
    <g transform={`scale(${s})`}>
      <DialClock cx={0} cy={0} r={66} hour={hour} minute={minute} t={t} label={label} dark={dark} />
    </g>
  );
};

const EarthProp: React.FC<PropProps> = ({ t, pp, id }) => {
  const tilt = typeof pp.tilt === 'number' ? pp.tilt : 23.5;
  const sunFrom = pp.sunFrom === 'left' ? 'left' : 'right';
  const size = typeof pp.size === 'number' ? pp.size : 1;
  const label = typeof pp.label === 'string' ? pp.label : undefined;
  const s = popScale(t, 0, 0.75) * size;
  return (
    <g transform={`scale(${s})`}>
      <EarthGlobe id={id} cx={0} cy={0} r={74} tiltDeg={tilt} sunFrom={sunFrom} t={t} showAngle />
      {label ? (
        <g transform="translate(0 116)">
          <rect x={-72} y={-18} width={144} height={34} rx={9} fill={PALETTE.pill} stroke={PALETTE.cyan} strokeWidth={3} />
          <text y={6} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.cream}>
            {label}
          </text>
        </g>
      ) : null}
    </g>
  );
};

const CounterProp: React.FC<PropProps> = ({ t, pp }) => {
  const rawN = pp.n;
  const target = typeof rawN === 'number' ? rawN : typeof rawN === 'string' ? parseFloat(rawN) || 0 : 9;
  const suffix = typeof pp.suffix === 'string' ? pp.suffix : '';
  const prefix = typeof pp.prefix === 'string' ? pp.prefix : '';
  const label = typeof pp.label === 'string' ? pp.label : undefined;
  const color = typeof pp.color === 'string' ? pp.color : PALETTE.gold;
  const val = Math.round(target * easeOut(clamp((t + 2) / 22)));
  const str = `${prefix}${val}${suffix}`;
  const w = Math.max(190, str.length * 36 + 64);
  const s = popScale(t, 0, 0.72);
  return (
    <g transform={`scale(${s})`}>
      <Glow x={0} y={0} r={140} kind="warm" o={0.28} />
      <rect x={-w / 2 + 5} y={-50 + 6} width={w} height={100} rx={18} fill="#000" opacity={0.38} />
      <rect x={-w / 2} y={-50} width={w} height={100} rx={18} fill={PALETTE.pill} stroke={INK} strokeWidth={4} />
      <rect x={-w / 2 + 3} y={-47} width={w - 6} height={94} rx={15} fill="none" stroke={color} strokeWidth={3} />
      {label ? (
        <text y={-18} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.cream}>
          {label}
        </text>
      ) : null}
      <text y={label ? 28 : 18} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={52} fill={color}>
        {str}
      </text>
    </g>
  );
};

const MoonProp: React.FC<PropProps> = ({ t, pp }) => {
  const size = typeof pp.size === 'number' ? pp.size : 1;
  const phase = typeof pp.phase === 'number' ? pp.phase : 0.94;
  const r = 48 * size;
  const s = popScale(t, 0, 0.78);
  return (
    <g transform={`scale(${s})`}>
      <Glow x={0} y={0} r={r * 3.4} kind="cool" o={0.55} />
      <circle cx={0} cy={0} r={r} fill="#E8EEFA" stroke={INK} strokeWidth={3.8} />
      {/* Asymmetric lunar maria — never symmetric */}
      <ellipse cx={-r * 0.34} cy={-r * 0.22} rx={r * 0.22} ry={r * 0.16} fill="#BDC9E4" opacity={0.75} />
      <ellipse cx={r * 0.28} cy={r * 0.12} rx={r * 0.26} ry={r * 0.18} fill="#BDC9E4" opacity={0.68} />
      <circle cx={-r * 0.1} cy={r * 0.38} r={r * 0.12} fill="#BDC9E4" opacity={0.6} />
      {phase < 0.98 ? (
        <path
          d={`M 0 ${-r} A ${r} ${r} 0 0 0 0 ${r} A ${r * Math.abs(phase * 2 - 1)} ${r} 0 0 ${phase > 0.5 ? 1 : 0} 0 ${-r} Z`}
          fill="#0B1024"
          opacity={0.72}
        />
      ) : null}
    </g>
  );
};

const CalendarProp: React.FC<PropProps> = ({ t, pp }) => {
  const label = typeof pp.label === 'string' ? pp.label : '21';
  const month = typeof pp.month === 'string' ? pp.month : 'DEC';
  const sub = typeof pp.sub === 'string' ? pp.sub : undefined;
  const size = typeof pp.size === 'number' ? pp.size : 1;
  const s = popScale(t, 0, 0.75) * size;
  return (
    <g transform={`scale(${s})`}>
      <CalendarCard cx={0} cy={0} w={122} h={132} month={month} day={label} sub={sub} t={t} />
    </g>
  );
};

export const PROPS: Registry['props'] = {
  sun: SunProp,
  clock: ClockProp,
  earth: EarthProp,
  counter: CounterProp,
  moon: MoonProp,
  calendar: CalendarProp,
};
