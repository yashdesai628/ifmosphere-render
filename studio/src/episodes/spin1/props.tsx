import React from 'react';
import { PropProps, Registry } from './render';
import { clamp, lerp, easeOut, backOut, settle } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { BrandChip, BrandLabel, PALETTE, FONTS } from '../../brand';

const INK = '#121019';
const popScale = (t: number, d = 0, dur = 9) => lerp(0.86, 1, backOut(clamp((t - d) / dur)));

export const EarthProp: React.FC<PropProps> = ({ t, p, pp, id }) => {
  const s = popScale(t);
  const rot = pp.stopped ? 0 : (pp.reverse ? -1 : 1) * t * 0.45;
  const tilt = typeof pp.tilt === 'number' ? pp.tilt : 23.4;
  const label = typeof pp.label === 'string' ? pp.label : '';
  const alarm = Boolean(pp.alarm);
  const r = 92;
  const drift = ((t * 1.4) % 180) * (pp.reverse ? -1 : 1);

  return (
    <g transform={`scale(${s})`}>
      <Glow x={0} y={0} r={195} kind={alarm ? 'red' : 'cool'} o={0.55} />
      <defs>
        <clipPath id={`${id}clip`}>
          <circle cx={0} cy={0} r={r} />
        </clipPath>
      </defs>
      {/* Tilted axis rod */}
      <g transform={`rotate(${tilt})`}>
        <line x1={0} y1={-r - 28} x2={0} y2={r + 28} stroke={PALETTE.cyan} strokeWidth={3} strokeDasharray="6 6" opacity={0.75} />
        <circle cx={0} cy={-r - 28} r={5} fill={PALETTE.cyan} stroke={INK} strokeWidth={2.5} />
        <circle cx={0} cy={r + 28} r={5} fill={PALETTE.cyan} stroke={INK} strokeWidth={2.5} />
      </g>
      {/* Ocean base */}
      <circle cx={0} cy={0} r={r} fill="#185C9E" />
      <g clipPath={`url(#${id}clip)`}>
        {/* Shifting continents */}
        <g transform={`translate(${pp.stopped ? 0 : (drift - 90) * 0.35} 0)`}>
          <path d="M -68 -55 Q -28 -68 -8 -36 Q -18 -8 -45 6 Q -72 -12 -68 -55 Z" fill="#2FB7A6" stroke={INK} strokeWidth={3} />
          <path d="M 10 -65 Q 58 -72 78 -35 Q 55 -10 24 -18 Q 2 -32 10 -65 Z" fill="#3CC48D" stroke={INK} strokeWidth={3} />
          <path d="M -42 15 Q -8 8 12 42 Q -10 76 -48 64 Q -62 38 -42 15 Z" fill="#2FB7A6" stroke={INK} strokeWidth={3} />
          <path d="M 38 14 Q 82 18 88 54 Q 58 76 32 52 Z" fill="#3CC48D" stroke={INK} strokeWidth={3} />
        </g>
        {/* Polar ice caps */}
        <ellipse cx={0} cy={-r + 12} rx={58} ry={16} fill="#DCEBFF" opacity={0.85} />
        <ellipse cx={0} cy={r - 10} rx={54} ry={14} fill="#DCEBFF" opacity={0.85} />
        {/* Equator & latitude grid */}
        <g transform={`rotate(${tilt})`}>
          <ellipse cx={0} cy={0} rx={r + 4} ry={22} fill="none" stroke={alarm ? PALETTE.red : PALETTE.gold} strokeWidth={3.5} opacity={0.9} />
          <ellipse cx={0} cy={-44} rx={r * 0.82} ry={14} fill="none" stroke={PALETTE.cyan} strokeWidth={2} strokeDasharray="5 5" opacity={0.55} />
          <ellipse cx={0} cy={44} rx={r * 0.82} ry={14} fill="none" stroke={PALETTE.cyan} strokeWidth={2} strokeDasharray="5 5" opacity={0.55} />
        </g>
        {/* Shading crescent */}
        <path d={`M 18 ${-r} A ${r} ${r} 0 0 1 18 ${r} A ${r * 0.72} ${r} 0 0 0 18 ${-r} Z`} fill="#070514" opacity={0.44} />
        {/* Rim highlight */}
        <path d={`M ${-r * 0.76} ${-r * 0.42} A ${r * 0.88} ${r * 0.88} 0 0 1 ${-r * 0.15} ${-r * 0.86}`} fill="none" stroke="#8CE4FF" strokeWidth={4} strokeLinecap="round" opacity={0.75} />
      </g>
      <circle cx={0} cy={0} r={r} fill="none" stroke={INK} strokeWidth={4} />
      {/* Spin / Stop arrow arc */}
      {!pp.noArrow ? (
        <g transform={`rotate(${tilt + Math.sin(t * 0.08) * 3 + rot * 0.04})`}>
          <path
            d={`M ${-r - 22} 14 A ${r + 22} 32 0 0 ${pp.reverse ? 0 : 1} ${r + 22} 14`}
            fill="none"
            stroke={pp.stopped ? PALETTE.red : PALETTE.gold}
            strokeWidth={5}
            strokeLinecap="round"
          />
          {pp.reverse ? (
            <polygon points={`${-r - 22},14 ${-r - 6},2 ${-r - 10},26`} fill={PALETTE.red} stroke={INK} strokeWidth={2.5} />
          ) : (
            <polygon points={`${r + 22},14 ${r + 6},2 ${r + 10},26`} fill={pp.stopped ? PALETTE.red : PALETTE.gold} stroke={INK} strokeWidth={2.5} />
          )}
        </g>
      ) : null}
      {label ? <BrandChip x={0} y={r + 48} t={t} text={label} color={alarm ? PALETTE.red : PALETTE.cyan} /> : null}
      <circle cx={0} cy={0} r={r + 4 + Math.sin(p * Math.PI * 2) * 2} fill="none" stroke={alarm ? PALETTE.red : PALETTE.cyan} strokeWidth={1.5} opacity={0.3} />
    </g>
  );
};

export const ClockProp: React.FC<PropProps> = ({ t, p, pp }) => {
  const s = popScale(t);
  const r = 82;
  const targetN = typeof pp.n === 'number' ? pp.n : 1;
  const frac = easeOut(clamp(p * 1.15));
  const val = targetN * frac;
  const ang = -90 + frac * 360 + settle(t - 8, 6);
  const rad = (ang * Math.PI) / 180;
  const hx = Math.cos(rad) * (r - 20);
  const hy = Math.sin(rad) * (r - 20);
  const alarm = Boolean(pp.alarm);

  return (
    <g transform={`scale(${s})`}>
      <Glow x={0} y={0} r={180} kind={alarm ? 'red' : 'warm'} o={0.55} />
      {/* Stopwatch crown */}
      <rect x={-14} y={-r - 26} width={28} height={20} rx={5} fill={PALETTE.gold} stroke={INK} strokeWidth={4} />
      <rect x={-22} y={-r - 34} width={44} height={11} rx={5} fill={PALETTE.gold} stroke={INK} strokeWidth={3.5} />
      <g transform="rotate(38)">
        <rect x={-8} y={-r - 20} width={16} height={14} rx={3} fill={PALETTE.red} stroke={INK} strokeWidth={3.5} />
      </g>
      {/* Outer case */}
      <circle cx={0} cy={0} r={r + 12} fill={PALETTE.gold} stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={0} r={r} fill="#100D22" stroke={INK} strokeWidth={3.5} />
      {/* 1-second sweep wedge */}
      <path
        d={`M 0 0 L 0 ${-r + 10} A ${r - 10} ${r - 10} 0 ${frac > 0.5 ? 1 : 0} 1 ${Math.cos(rad) * (r - 10)} ${Math.sin(rad) * (r - 10)} Z`}
        fill={alarm ? PALETTE.red : PALETTE.gold}
        opacity={0.22}
      />
      {/* Tick marks */}
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        const inner = i % 3 === 0 ? r - 18 : r - 12;
        return (
          <line
            key={i}
            x1={Math.cos(a) * inner}
            y1={Math.sin(a) * inner}
            x2={Math.cos(a) * (r - 4)}
            y2={Math.sin(a) * (r - 4)}
            stroke={i % 3 === 0 ? PALETTE.gold : '#8C97BD'}
            strokeWidth={i % 3 === 0 ? 4 : 2.5}
            strokeLinecap="round"
          />
        );
      })}
      {/* Needle */}
      <line x1={0} y1={0} x2={hx} y2={hy} stroke={PALETTE.red} strokeWidth={5.5} strokeLinecap="round" />
      <circle cx={0} cy={0} r={9} fill={PALETTE.gold} stroke={INK} strokeWidth={3.5} />
      {/* Numeric readout */}
      <text y={40} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={26} fill={PALETTE.cream}>
        {`${val.toFixed(targetN >= 10 ? 0 : 2)} S`}
      </text>
    </g>
  );
};

export const SpeedometerProp: React.FC<PropProps> = ({ t, p, pp }) => {
  const s = popScale(t);
  const r = 92;
  const maxVal = typeof pp.max === 'number' ? pp.max : 2000;
  const targetN = typeof pp.n === 'number' ? pp.n : 1674;
  const unit = typeof pp.unit === 'string' ? pp.unit : 'KM/H';
  const cur = targetN * easeOut(clamp(p * 1.25));
  const frac = clamp(cur / maxVal);
  const startDeg = 140;
  const spanDeg = 260;
  const curDeg = startDeg + frac * spanDeg + (targetN > 10 ? Math.sin(t * 0.9) * 1.6 : 0);
  const rad = (curDeg * Math.PI) / 180;

  return (
    <g transform={`scale(${s})`}>
      <Glow x={0} y={0} r={190} kind={frac > 0.6 ? 'red' : 'cool'} o={0.5} />
      <circle cx={0} cy={0} r={r + 10} fill="#1E1B33" stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={0} r={r} fill="#0D0B1C" stroke="#3B4268" strokeWidth={3} />
      {/* Gauge track arcs */}
      {Array.from({ length: 18 }).map((_, i) => {
        const tf = i / 17;
        const a = ((startDeg + tf * spanDeg) * Math.PI) / 180;
        const lit = tf <= frac;
        const col = tf > 0.72 ? PALETTE.red : tf > 0.4 ? PALETTE.gold : PALETTE.cyan;
        return (
          <line
            key={i}
            x1={Math.cos(a) * (r - 20)}
            y1={Math.sin(a) * (r - 20)}
            x2={Math.cos(a) * (r - 6)}
            y2={Math.sin(a) * (r - 6)}
            stroke={lit ? col : '#2B3050'}
            strokeWidth={i % 3 === 0 ? 5 : 3}
            strokeLinecap="round"
          />
        );
      })}
      {/* Needle */}
      <line
        x1={-Math.cos(rad) * 14}
        y1={-Math.sin(rad) * 14}
        x2={Math.cos(rad) * (r - 22)}
        y2={Math.sin(rad) * (r - 22)}
        stroke={PALETTE.red}
        strokeWidth={6}
        strokeLinecap="round"
      />
      <circle cx={0} cy={0} r={11} fill={PALETTE.gold} stroke={INK} strokeWidth={3.5} />
      {/* Readout */}
      <rect x={-56} y={24} width={112} height={42} rx={10} fill="#17142B" stroke={PALETTE.gold} strokeWidth={2.5} />
      <text y={52} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={26} fill={PALETTE.gold}>
        {Math.round(cur).toLocaleString()}
      </text>
      <text y={82} textAnchor="middle" fontFamily={FONTS.ui} fontSize={14} fill={PALETTE.cyan} letterSpacing={2}>
        {unit}
      </text>
    </g>
  );
};

export const PinProp: React.FC<PropProps> = ({ t, pp }) => {
  const s = popScale(t);
  const bob = Math.sin(t * 0.14) * 5;
  const pulse = (t * 0.04) % 1;
  const label = typeof pp.label === 'string' ? pp.label : '';

  return (
    <g transform={`scale(${s})`}>
      <Glow x={0} y={-44 + bob} r={95} kind="red" o={0.55} />
      {/* Ground target pulse rings */}
      <ellipse cx={0} cy={4} rx={18 + pulse * 36} ry={6 + pulse * 12} fill="none" stroke={PALETTE.red} strokeWidth={3} opacity={(1 - pulse) * 0.8} />
      <ellipse cx={0} cy={4} rx={20} ry={7} fill="#080614" opacity={0.6} />
      <g transform={`translate(0 ${bob})`}>
        <path
          d="M 0 0 C -26 -30 -40 -52 -40 -74 A 40 40 0 1 1 40 -74 C 40 -52 26 -30 0 0 Z"
          fill={PALETTE.red}
          stroke={INK}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <path d="M -24 -86 A 26 26 0 0 1 6 -104" fill="none" stroke="#FFAEB8" strokeWidth={4} strokeLinecap="round" opacity={0.8} />
        <circle cx={0} cy={-74} r={16} fill="#141026" stroke={INK} strokeWidth={3.5} />
        <circle cx={0} cy={-74} r={6} fill={PALETTE.gold} />
      </g>
      {label ? <BrandChip x={0} y={-136 + bob} t={t} text={label} color={PALETTE.gold} /> : null}
    </g>
  );
};

export const WaveProp: React.FC<PropProps> = ({ t, pp }) => {
  const s = popScale(t);
  const sway = Math.sin(t * 0.14) * 8;
  const rev = Boolean(pp.reverse);
  const dir = rev ? -1 : 1;

  return (
    <g transform={`scale(${s * dir} ${s})`}>
      <Glow x={10} y={-35} r={140} kind="cool" o={0.4} />
      <g transform={`translate(${sway * 0.5} 0)`}>
        {/* Back crest */}
        <path
          d="M -110 38 Q -70 -50 10 -64 Q 78 -76 92 -24 Q 54 -40 24 -12 Q -10 18 28 38 Z"
          fill="#155D75"
          stroke={INK}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        {/* Front curling wave */}
        <path
          d="M -125 46 Q -68 12 -32 -44 Q 14 -96 76 -66 Q 112 -46 86 -10 Q 56 -32 34 -4 Q 14 22 68 38 L 125 46 Z"
          fill="#2FB7A6"
          stroke={INK}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        {/* Foam lip */}
        <path
          d="M 22 -64 Q 68 -78 96 -36 Q 108 -14 82 -6 Q 68 -24 50 -22 Q 42 -42 22 -64 Z"
          fill={PALETTE.cream}
          stroke={INK}
          strokeWidth={3.5}
          strokeLinejoin="round"
        />
        {/* Spray droplets */}
        {[0, 1, 2, 3].map((i) => {
          const dx = 94 + ((t * 2.2 + i * 24) % 45);
          const dy = -48 + i * 16 + Math.sin(t * 0.2 + i) * 6;
          return <circle key={i} cx={dx} cy={dy} r={4.5 - i * 0.6} fill={PALETTE.cream} stroke={INK} strokeWidth={2} />;
        })}
      </g>
    </g>
  );
};

export const WindProp: React.FC<PropProps> = ({ t, pp }) => {
  const s = popScale(t);
  const rev = Boolean(pp.reverse);
  const dir = rev ? -1 : 1;
  const shift = ((t * 4) % 80) - 40;

  return (
    <g transform={`scale(${s * dir} ${s})`}>
      <Glow x={0} y={0} r={145} kind="cool" o={0.35} />
      {/* Outlined stylized wind ribbons */}
      <g transform={`translate(${shift * 0.25} 0)`}>
        <path
          d="M -120 -26 L 44 -26 C 84 -26 98 -68 64 -76 C 36 -82 26 -54 48 -46"
          fill="none"
          stroke={INK}
          strokeWidth={13}
          strokeLinecap="round"
        />
        <path
          d="M -120 -26 L 44 -26 C 84 -26 98 -68 64 -76 C 36 -82 26 -54 48 -46"
          fill="none"
          stroke="#DCEBFF"
          strokeWidth={6}
          strokeLinecap="round"
        />
        <path
          d="M -140 6 L 86 6 C 122 6 126 -30 100 -34"
          fill="none"
          stroke={INK}
          strokeWidth={12}
          strokeLinecap="round"
        />
        <path
          d="M -140 6 L 86 6 C 122 6 126 -30 100 -34"
          fill="none"
          stroke={PALETTE.cyan}
          strokeWidth={5.5}
          strokeLinecap="round"
        />
        <path
          d="M -98 36 L 34 36 C 68 36 74 72 44 76 C 22 78 16 56 34 52"
          fill="none"
          stroke={INK}
          strokeWidth={11}
          strokeLinecap="round"
        />
        <path
          d="M -98 36 L 34 36 C 68 36 74 72 44 76 C 22 78 16 56 34 52"
          fill="none"
          stroke="#DCEBFF"
          strokeWidth={5}
          strokeLinecap="round"
        />
      </g>
      {typeof pp.label === 'string' && pp.label ? <BrandLabel x={0} y={-92} t={t} text={pp.label} size={24} color={PALETTE.cyan} /> : null}
    </g>
  );
};

export const PROPS: Registry['props'] = {
  earth: EarthProp,
  clock: ClockProp,
  speedometer: SpeedometerProp,
  pin: PinProp,
  wave: WaveProp,
  wind: WindProp,
};
