// Episode props registry: 6 core props drawn around (0,0) at scale 1 with 3.5-4 px dark outlines and soft bloom.
import React from 'react';
import { PALETTE, FONTS, BrandChip } from '../../brand';
import { Glow, Dust, Cone } from '../../engine/light';
import { Rays } from '../../engine/kit';
import { clamp, lerp, easeInOut, backOut } from '../../engine/anim';
import type { PropProps, Registry } from './render';
import { LINE_DARK, FROST_CREAM, FROST_ICE, FROST_CYAN, TORCH_AMBER, TORCH_GOLD } from './sets-common';

const popScale = (t: number, pp: Record<string, unknown>) =>
  pp.noPop ? 1 : backOut(clamp(t / 7));

/** Sun disc: golden blazing star or switched-off black disc with glowing gold rim. */
export const SunProp: React.FC<PropProps> = ({ t, pp }) => {
  const size = Number(pp.size ?? 1) * popScale(t, pp);
  const black = Boolean(pp.black ?? false);
  const r = 76;
  const gScale = 1 + 0.03 * Math.sin(t / 11);
  return (
    <g transform={`scale(${size})`}>
      <Glow x={0} y={0} r={r * 2.4} kind="warm" o={black ? 0.55 : 0.85} />
      <Rays x={0} y={0} t={t} len={r * 3.8} n={14} o={black ? 0.14 : 0.24} color={PALETTE.gold} />
      <g transform={`rotate(${t * 0.16}) scale(${gScale})`}>
        {Array.from({ length: 12 }).map((_, i) => (
          <path
            key={i}
            transform={`rotate(${(i / 12) * 360})`}
            d={`M -9 ${-r + 3} Q 0 ${-r - 14 - 4 * Math.sin(t / 7 + i)} 9 ${-r + 3} Z`}
            fill={black ? PALETTE.gold : TORCH_GOLD}
            opacity={0.82}
          />
        ))}
      </g>
      <circle cx={0} cy={0} r={r + 5} fill="none" stroke={PALETTE.gold} strokeWidth={7} opacity={0.85} />
      <circle cx={0} cy={0} r={r} fill={black ? '#090710' : PALETTE.gold} stroke={LINE_DARK} strokeWidth={4} />
      {!black ? <circle cx={-18} cy={-18} r={44} fill="#FFF5CE" opacity={0.28} /> : null}
    </g>
  );
};

/** Earth globe: blue oceans, drifting continents, optional creeping ice caps and label. */
export const EarthProp: React.FC<PropProps> = ({ t, pp, id }) => {
  const size = Number(pp.size ?? 1) * popScale(t, pp);
  const ice = clamp(Number(pp.ice ?? 0));
  const label = typeof pp.label === 'string' ? pp.label : undefined;
  const r = 92;
  const drift = ((t * 0.35) % 180) - 90;
  return (
    <g transform={`scale(${size})`}>
      <defs>
        <clipPath id={`${id}clip`}>
          <circle cx={0} cy={0} r={r} />
        </clipPath>
      </defs>
      <Glow x={0} y={0} r={r * 1.9} kind="cool" o={0.5} />
      <circle cx={0} cy={0} r={r} fill="#18497A" stroke={LINE_DARK} strokeWidth={4} />
      <g clipPath={`url(#${id}clip)`}>
        <g transform={`translate(${drift} 0)`}>
          <path d="M -70 -35 Q -45 -58 -15 -30 Q -5 0 -28 22 Q -55 15 -70 -35 Z" fill="#2FB7A6" stroke={LINE_DARK} strokeWidth={3} />
          <path d="M 15 -42 Q 62 -50 75 -15 Q 60 28 32 45 Q 10 20 15 -42 Z" fill="#3BA47E" stroke={LINE_DARK} strokeWidth={3} />
          <path d="M 110 -35 Q 135 -58 165 -30 Q 175 0 152 22 Q 125 15 110 -35 Z" fill="#2FB7A6" stroke={LINE_DARK} strokeWidth={3} />
        </g>
        {ice > 0 ? (
          <g>
            <path d={`M ${-r - 10} ${-r} L ${r + 10} ${-r} L ${r + 10} ${-r + ice * r * 1.05} Q 0 ${-r + ice * r * 1.25} ${-r - 10} ${-r + ice * r * 1.05} Z`} fill={FROST_CREAM} stroke={FROST_CYAN} strokeWidth={3} />
            <path d={`M ${-r - 10} ${r} L ${r + 10} ${r} L ${r + 10} ${r - ice * r * 0.9} Q 0 ${r - ice * r * 1.1} ${-r - 10} ${r - ice * r * 0.9} Z`} fill={FROST_CREAM} stroke={FROST_CYAN} strokeWidth={3} />
          </g>
        ) : null}
        <path d={`M ${r * 0.1} ${-r} A ${r} ${r} 0 0 1 ${r * 0.1} ${r} A ${r * 0.72} ${r} 0 0 0 ${r * 0.1} ${-r} Z`} fill="#070814" opacity={0.34} />
      </g>
      <circle cx={0} cy={0} r={r} fill="none" stroke={FROST_CYAN} strokeWidth={3} opacity={0.55} />
      <circle cx={0} cy={0} r={r} fill="none" stroke={LINE_DARK} strokeWidth={4} />
      {label ? <BrandChip x={0} y={r + 36} t={t + 12} text={label} color={PALETTE.cyan} /> : null}
    </g>
  );
};

/** Calendar page card with cream/dark face, spiral rings, and subtle frost corners. */
export const CalendarProp: React.FC<PropProps> = ({ t, pp }) => {
  const size = Number(pp.size ?? 1) * popScale(t, pp);
  const label = typeof pp.label === 'string' ? pp.label : `DAY ${pp.day ?? 7}`;
  const dark = Boolean(pp.dark ?? false);
  const frost = clamp(Number(pp.frost ?? 0.35));
  const sway = 1.5 * Math.sin(t / 11);
  return (
    <g transform={`scale(${size}) rotate(${sway})`}>
      <rect x={-80} y={-92} width={160} height={184} rx={16} fill={dark ? '#171A2F' : PALETTE.cream} stroke={LINE_DARK} strokeWidth={4} />
      <path d="M -80 -54 L 80 -54 L 80 -76 Q 80 -92 64 -92 L -64 -92 Q -80 -92 -80 -76 Z" fill="#D44C4C" stroke={LINE_DARK} strokeWidth={4} />
      {[-42, 42].map((rx, i) => (
        <rect key={i} x={rx - 7} y={-106} width={14} height={28} rx={7} fill={FROST_ICE} stroke={LINE_DARK} strokeWidth={3.5} />
      ))}
      <text y={-64} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={20} fill={PALETTE.cream} letterSpacing={2}>
        SUN OFF
      </text>
      <text y={32} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={44} fill={dark ? PALETTE.gold : '#1A1C2E'}>
        {label}
      </text>
      {frost > 0 ? (
        <polygon points="-78,90 -44,90 -78,56" fill={FROST_CYAN} opacity={0.6 * frost} />
      ) : null}
    </g>
  );
};

/** Big number counter card with gold easeOut-counted digits. */
export const CounterProp: React.FC<PropProps> = ({ t, p, pp }) => {
  const size = Number(pp.size ?? 1) * popScale(t, pp);
  const from = typeof pp.from === 'number' ? pp.from : 0;
  const target = typeof pp.n === 'number' ? pp.n : Number(pp.to ?? 820);
  const val = typeof pp.n === 'string' ? pp.n : Math.round(lerp(from, target, easeInOut(clamp(p / 0.7))));
  const label = typeof pp.label === 'string' ? pp.label : 'TIMER';
  const blink = 0.55 + 0.45 * Math.sin(t / 6);
  return (
    <g transform={`scale(${size})`}>
      <rect x={-135} y={-62} width={270} height={124} rx={18} fill="#121124" stroke={LINE_DARK} strokeWidth={4} />
      <rect x={-127} y={-54} width={254} height={108} rx={12} fill="none" stroke={PALETTE.gold} strokeWidth={2.5} opacity={0.7} />
      <circle cx={104} cy={-34} r={6} fill={PALETTE.orange} opacity={blink} />
      <text y={-22} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.sky} letterSpacing={3}>
        {label}
      </text>
      <text y={36} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={58} fill={PALETTE.gold}>
        {String(val)}
      </text>
    </g>
  );
};

/** Thermometer prop with animated mercury column, frost rim, and optional readout label. */
export const ThermoProp: React.FC<PropProps> = ({ t, p, pp }) => {
  const size = Number(pp.size ?? 1) * popScale(t, pp);
  const fromT = typeof pp.from === 'number' ? pp.from : 15;
  const toT = typeof pp.to === 'number' ? pp.to : -18;
  const curT = lerp(fromT, toT, easeInOut(clamp(p / 0.8)));
  const frac = clamp((curT + 80) / 110); // maps -80..+30 -> 0..1
  const col = curT >= 0 ? '#FF6A3D' : FROST_CYAN;
  const label = typeof pp.label === 'string' ? pp.label : `${Math.round(curT)}C`;
  const colH = 28 + frac * 176;
  return (
    <g transform={`scale(${size})`}>
      <Glow x={0} y={108} r={110} kind={curT >= 0 ? 'warm' : 'cool'} o={0.65} />
      <rect x={-32} y={-148} width={64} height={240} rx={32} fill="#192038" stroke={LINE_DARK} strokeWidth={4} />
      <circle cx={0} cy={108} r={44} fill="#192038" stroke={LINE_DARK} strokeWidth={4} />
      <rect x={-12} y={108 - colH} width={24} height={colH} rx={12} fill={col} />
      <circle cx={0} cy={108} r={28} fill={col} stroke={LINE_DARK} strokeWidth={3} />
      <line x1={-16} y1={-118} x2={-16} y2={62} stroke={FROST_CREAM} strokeWidth={4} strokeLinecap="round" opacity={0.28} />
      {[-95, -45, 5, 55].map((ty, i) => (
        <line key={i} x1={18} y1={ty} x2={30} y2={ty} stroke={FROST_ICE} strokeWidth={3.5} opacity={0.75} />
      ))}
      <BrandChip x={0} y={-174} t={t + 12} text={label} color={curT >= 0 ? PALETTE.orange : PALETTE.cyan} />
    </g>
  );
};

/** Handheld/mounted torch prop with warm flickering flame and light cone. */
export const TorchProp: React.FC<PropProps> = ({ t, pp }) => {
  const size = Number(pp.size ?? 1) * popScale(t, pp);
  const angle = Number(pp.angle ?? 0);
  const flk = Math.sin(t / 2.7) * 0.1 + Math.cos(t / 4.2) * 0.08;
  return (
    <g transform={`scale(${size}) rotate(${angle})`}>
      <Glow x={0} y={-88} r={140} kind="warm" o={0.75 + flk} />
      <Cone d="M -18 -72 L 18 -72 L 110 90 L -110 90 Z" o={0.2} />
      <rect x={-7} y={-68} width={14} height={96} rx={5} fill="#52372B" stroke={LINE_DARK} strokeWidth={4} />
      <path d="M -18 -68 L 18 -68 L 12 -52 L -12 -52 Z" fill={PALETTE.gold} stroke={LINE_DARK} strokeWidth={3.5} />
      <g transform={`translate(0 -70) scale(${1 + flk * 0.45} ${1 - flk * 0.65})`}>
        <path d="M 0 -54 C 20 -30 22 -8 0 0 C -22 -8 -20 -30 0 -54 Z" fill={TORCH_AMBER} stroke={LINE_DARK} strokeWidth={3.5} />
        <path d="M 0 -36 C 11 -20 11 -6 0 -2 C -11 -6 -11 -20 0 -36 Z" fill={TORCH_GOLD} />
      </g>
      <Dust t={t} seed={219} x0={-60} y0={-160} w={120} h={100} n={8} o={0.6} />
    </g>
  );
};

export const PROPS: Registry['props'] = {
  sun: SunProp,
  earth: EarthProp,
  calendar: CalendarProp,
  counter: CounterProp,
  thermo: ThermoProp,
  torch: TorchProp,
};
