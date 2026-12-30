import React from 'react';
import type { PropProps, Registry } from './render';
import { PALETTE, FONTS, BrandChip } from '../../brand';
import { clamp, easeOut, backOut, lerp, settle } from '../../engine/anim';
import { Glow } from '../../engine/light';

const INK = '#121019';

/** Space station prop centered at (0,0), scale 1. Reads pp.label, pp.alert, pp.darkMod. */
const StationProp: React.FC<PropProps> = ({ t, pp, id }) => {
  const pop = backOut(clamp(t / 8));
  const bob = Math.sin(t / 18) * 3.5;
  const tilt = Math.sin(t / 28) * 1.4;
  const alert = Boolean(pp.alert);
  const darkMod = Boolean(pp.darkMod);
  const label = typeof pp.label === 'string' ? pp.label : '';
  const pulse = 0.55 + 0.45 * Math.sin(t / 7);

  return (
    <g transform={`translate(0 ${bob}) rotate(${tilt}) scale(${pop})`}>
      <defs>
        <linearGradient id={`${id}_solar`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3B93FF" />
          <stop offset="100%" stopColor="#16408A" />
        </linearGradient>
      </defs>
      {/* Main backbone truss */}
      <rect x={-128} y={-8} width={256} height={16} rx={4} fill="#8D9AB5" stroke={INK} strokeWidth={4} />
      {[-92, -62, -32, 32, 62, 92].map((tx, i) => (
        <line key={i} x1={tx} y1={-7} x2={tx} y2={7} stroke={INK} strokeWidth={2.5} />
      ))}

      {/* Four solar array wings */}
      {[-112, -82, 82, 112].map((sx, i) => (
        <g key={i}>
          <rect x={sx - 12} y={-88} width={24} height={74} rx={3} fill={`url(#${id}_solar)`} stroke={INK} strokeWidth={3.5} />
          <rect x={sx - 12} y={14} width={24} height={74} rx={3} fill={`url(#${id}_solar)`} stroke={INK} strokeWidth={3.5} />
          <line x1={sx} y1={-86} x2={sx} y2={-16} stroke="#8DD0FF" strokeWidth={1.5} opacity={0.7} />
          <line x1={sx} y1={16} x2={sx} y2={86} stroke="#8DD0FF" strokeWidth={1.5} opacity={0.7} />
        </g>
      ))}

      {/* Central pressurized module chain */}
      <rect x={-48} y={-24} width={96} height={48} rx={12} fill="#DCE3F2" stroke={INK} strokeWidth={4} />
      <rect x={-18} y={-52} width={36} height={104} rx={10} fill="#C6D0E4" stroke={INK} strokeWidth={4} />
      <rect
        x={44}
        y={-18}
        width={42}
        height={36}
        rx={9}
        fill={darkMod ? '#1E2136' : '#E3EAF8'}
        stroke={INK}
        strokeWidth={4}
      />
      <rect x={-86} y={-18} width={42} height={36} rx={9} fill="#B8C3D9" stroke={INK} strokeWidth={4} />

      {/* Cupola & status lights */}
      <circle cx={0} cy={0} r={11} fill="#2A446E" stroke={INK} strokeWidth={3} />
      <circle cx={0} cy={0} r={5} fill="#76D2FF" opacity={0.85} />
      <circle
        cx={65}
        cy={0}
        r={5}
        fill={alert ? PALETTE.red : darkMod ? '#495270' : PALETTE.green}
        opacity={alert ? pulse : 0.9}
      />
      <Glow x={alert ? 65 : 0} y={0} r={alert ? 34 : 26} kind={alert ? 'red' : 'cool'} o={alert ? 0.55 * pulse : 0.35} />
      {label ? <BrandChip x={0} y={82} t={t} text={label} color={PALETTE.sky} /> : null}
    </g>
  );
};

/** Glowing hull hole prop with rushing cyan/gold air wisps. Reads pp.r, pp.alarm. */
const HoleProp: React.FC<PropProps> = ({ t, pp }) => {
  const pop = backOut(clamp(t / 7));
  const r = typeof pp.r === 'number' ? pp.r : 24;
  const alarm = Boolean(pp.alarm);
  const pulse = 0.7 + 0.3 * Math.sin(t / 5);

  return (
    <g transform={`scale(${pop})`}>
      <Glow x={0} y={0} r={r * 3.4} kind={alarm ? 'red' : 'cool'} o={0.65 * pulse} />
      {/* Jagged hull puncture */}
      <polygon
        points={`${-r * 1.15},${-r * 0.3} ${-r * 0.5},${-r * 1.1} ${r * 0.45},${-r * 0.95} ${r * 1.15},${-r * 0.15} ${r * 0.85},${r * 0.9} ${-r * 0.25},${r * 1.12} ${-r * 1.0},${r * 0.55}`}
        fill="#06040D"
        stroke={alarm ? '#FF5468' : '#7DD8FF'}
        strokeWidth={4}
      />
      <circle cx={0} cy={0} r={r * 0.52} fill="#020107" stroke={INK} strokeWidth={3} />
      {/* Streaming air wisps */}
      {[0, 1, 2, 3, 4].map((i) => {
        const phase = ((t * 0.08 + i * 0.2) % 1);
        const wx = lerp(r * 0.2, r * 4.2, phase);
        const wy = Math.sin(i * 1.9 + phase * 6) * (r * 0.45 + phase * 10);
        return (
          <path
            key={i}
            d={`M ${wx - 16} ${wy} Q ${wx} ${wy - 4} ${wx + 18} ${wy + 2}`}
            stroke="#D6F0FF"
            strokeWidth={3}
            strokeLinecap="round"
            fill="none"
            opacity={(1 - phase) * 0.85}
          />
        );
      })}
    </g>
  );
};

/** Countdown clock prop around (0,0). Reads pp.n (seconds or label string) and pp.alarm. */
const ClockProp: React.FC<PropProps> = ({ t, p, pp }) => {
  const pop = backOut(clamp(t / 7));
  const alarm = Boolean(pp.alarm);
  const rawN = pp.n;
  const ringCol = alarm ? PALETTE.red : PALETTE.gold;
  const R = 64;
  const circ = 2 * Math.PI * R;
  const frac = clamp(1 - easeOut(p) * 0.72);
  const handAng = (t * 9) % 360;

  let display = '09:00';
  if (typeof rawN === 'string') {
    display = rawN;
  } else if (typeof rawN === 'number') {
    const val = Math.max(0, Math.round(lerp(rawN, rawN * 0.35, easeOut(p))));
    display = `${val}`;
  } else {
    const secs = Math.max(0, Math.round(lerp(540, 0, p)));
    const mm = String(Math.floor(secs / 60)).padStart(2, '0');
    const ss = String(secs % 60).padStart(2, '0');
    display = `${mm}:${ss}`;
  }

  return (
    <g transform={`scale(${pop})`}>
      <Glow x={0} y={0} r={118} kind={alarm ? 'red' : 'warm'} o={0.48} />
      <circle cx={0} cy={0} r={R + 12} fill="#141326" stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={0} r={R} fill="none" stroke="#282B44" strokeWidth={10} />
      <circle
        cx={0}
        cy={0}
        r={R}
        fill="none"
        stroke={ringCol}
        strokeWidth={10}
        strokeDasharray={`${circ * frac} ${circ}`}
        strokeLinecap="round"
        transform="rotate(-90)"
      />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <line
            key={i}
            x1={Math.cos(a) * (R - 14)}
            y1={Math.sin(a) * (R - 14)}
            x2={Math.cos(a) * (R - 8)}
            y2={Math.sin(a) * (R - 8)}
            stroke="#8B96B5"
            strokeWidth={2.5}
          />
        );
      })}
      <line
        x1={0}
        y1={0}
        x2={Math.cos((handAng - 90) * (Math.PI / 180)) * 38}
        y2={Math.sin((handAng - 90) * (Math.PI / 180)) * 38}
        stroke={ringCol}
        strokeWidth={3.5}
        strokeLinecap="round"
        opacity={0.45}
      />
      <text y={10} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={28} fill={ringCol}>
        {display}
      </text>
    </g>
  );
};

/** Gold Kapton tape roll prop around (0,0). */
const TapeProp: React.FC<PropProps> = ({ t }) => {
  const pop = backOut(clamp(t / 7));
  const flutter = Math.sin(t / 6) * 6;
  const tilt = Math.sin(t / 16) * 3;

  return (
    <g transform={`rotate(${tilt}) scale(${pop})`}>
      <Glow x={0} y={0} r={85} kind="warm" o={0.35} />
      {/* Unspooling gold Kapton strip */}
      <path
        d={`M 26 -36 Q ${68} ${-36 + flutter * 0.5} ${104} ${-24 + flutter} L ${102} ${-4 + flutter} Q ${66} ${-16 + flutter * 0.5} 26 -14 Z`}
        fill="#FFD45E"
        stroke={INK}
        strokeWidth={3.5}
      />
      {/* Main roll */}
      <circle cx={0} cy={0} r={46} fill="#F2B33D" stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={0} r={39} fill="none" stroke="#FFE28C" strokeWidth={2.5} opacity={0.65} />
      <circle cx={0} cy={0} r={22} fill="#2C273D" stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={0} r={14} fill="#161424" />
    </g>
  );
};

/** Round spacecraft hatch with turning wheel around (0,0). Reads pp.closed, pp.alarm. */
const HatchProp: React.FC<PropProps> = ({ t, p, pp }) => {
  const pop = backOut(clamp(t / 7));
  const wheelSpin = t * 4.2 + settle(t - 15, 22);
  const closed = pp.closed !== false;
  const alarm = Boolean(pp.alarm);
  const led = alarm ? PALETTE.red : closed ? PALETTE.green : PALETTE.gold;

  return (
    <g transform={`scale(${pop})`}>
      <rect x={-78} y={-78} width={156} height={156} rx={24} fill="#353954" stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={0} r={62} fill="#AEB8D0" stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={0} r={48} fill="#8995B2" stroke={INK} strokeWidth={3.5} />
      {/* Rim bolts */}
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return <circle key={i} cx={Math.cos(a) * 55} cy={Math.sin(a) * 55} r={3.5} fill="#25283D" />;
      })}
      {/* Rotating central handwheel */}
      <g transform={`rotate(${wheelSpin + p * 60})`}>
        {[0, 60, 120].map((deg) => (
          <line
            key={deg}
            x1={-26}
            y1={0}
            x2={26}
            y2={0}
            transform={`rotate(${deg})`}
            stroke={INK}
            strokeWidth={7}
            strokeLinecap="round"
          />
        ))}
        {[0, 60, 120].map((deg) => (
          <line
            key={`r${deg}`}
            x1={-25}
            y1={0}
            x2={25}
            y2={0}
            transform={`rotate(${deg})`}
            stroke="#E24E54"
            strokeWidth={3.5}
            strokeLinecap="round"
          />
        ))}
        <circle cx={0} cy={0} r={27} fill="none" stroke={INK} strokeWidth={8} />
        <circle cx={0} cy={0} r={27} fill="none" stroke="#EE5A5A" strokeWidth={4} />
        <circle cx={0} cy={0} r={8} fill="#DCE3F2" stroke={INK} strokeWidth={3.5} />
      </g>
      {/* Status indicator */}
      <circle cx={58} cy={-58} r={7} fill={led} stroke={INK} strokeWidth={2.5} />
      <Glow x={58} y={-58} r={28} kind={alarm ? 'red' : 'cool'} o={0.55} />
    </g>
  );
};

/** Pressure gauge prop around (0,0). Reads pp.n (0..100 or string) and pp.zone ('ok'|'warn'|'crit'). */
const GaugeProp: React.FC<PropProps> = ({ t, p, pp }) => {
  const pop = backOut(clamp(t / 7));
  const rawN = typeof pp.n === 'number' ? pp.n : lerp(82, 46, easeOut(p)) + Math.sin(t / 4) * 1.8;
  const pct = clamp(rawN / 100, 0, 1);
  const angle = lerp(-125, 125, pct);
  const zoneCol = pct > 0.62 ? PALETTE.green : pct > 0.35 ? PALETTE.gold : PALETTE.red;

  return (
    <g transform={`scale(${pop})`}>
      <Glow x={0} y={0} r={96} kind={pct <= 0.35 ? 'red' : 'cool'} o={0.4} />
      <circle cx={0} cy={0} r={68} fill="#25283E" stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={0} r={58} fill="#101222" stroke="#4D5478" strokeWidth={3} />
      {/* Colored scale arcs */}
      <path d="M -40 24 A 46 46 0 0 1 -36 -30" fill="none" stroke={PALETTE.red} strokeWidth={7} strokeLinecap="round" />
      <path d="M -30 -35 A 46 46 0 0 1 18 -42" fill="none" stroke={PALETTE.gold} strokeWidth={7} strokeLinecap="round" />
      <path d="M 24 -39 A 46 46 0 0 1 40 24" fill="none" stroke={PALETTE.green} strokeWidth={7} strokeLinecap="round" />
      {/* Needle */}
      <g transform={`rotate(${angle})`}>
        <polygon points="-3.5,8 0,-42 3.5,8" fill={zoneCol} stroke={INK} strokeWidth={1.5} />
      </g>
      <circle cx={0} cy={0} r={7} fill="#E5ECFA" stroke={INK} strokeWidth={3} />
      <rect x={-26} y={24} width={52} height={22} rx={5} fill="#080A14" stroke="#3E4668" strokeWidth={2} />
      <text y={40} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={15} fill={PALETTE.cream}>
        {typeof pp.n === 'string' ? pp.n : `${Math.round(rawN)}%`}
      </text>
    </g>
  );
};

export const PROPS: Registry['props'] = {
  station: StationProp,
  hole: HoleProp,
  clock: ClockProp,
  tape: TapeProp,
  hatch: HatchProp,
  gauge: GaugeProp,
};
