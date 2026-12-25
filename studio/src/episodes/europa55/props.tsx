import React from 'react';
import type { PropProps, Registry } from './render';
import { clamp, easeInOut, easeOut, lerp } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { BrandLabel, BrandChip, PALETTE } from '../../brand';
import { EP, EuropaSphere, MoonSphere, EarthSphere, heroPop, spNum, spStr, spBool } from './sets-shared';

const EuropaProp: React.FC<PropProps> = ({ t, pp, id }) => {
  const size = spNum(pp, 'size', 1);
  const glow = spNum(pp, 'glow', 1);
  const crackGlow = spNum(pp, 'cracks', 0.65);
  const melt = spNum(pp, 'melt', 0);
  const eclipse = spNum(pp, 'eclipse', 0);
  const label = spStr(pp, 'label', '');
  const s = heroPop(t) * size;
  const r = 110;
  return (
    <g transform={`scale(${s})`}>
      <EuropaSphere id={id} cx={0} cy={0} r={r} t={t} glare={glow} crackGlow={crackGlow} melt={melt} eclipse={eclipse} />
      {label ? <BrandChip x={0} y={r + 34} t={t + 6} text={label} color={PALETTE.cyan} /> : null}
    </g>
  );
};

const MoonProp: React.FC<PropProps> = ({ t, pp, id }) => {
  const size = spNum(pp, 'size', 1);
  const ghost = spBool(pp, 'ghost', false);
  const label = spStr(pp, 'label', '');
  const s = heroPop(t) * size;
  const r = 110;
  return (
    <g transform={`scale(${s})`}>
      <MoonSphere id={id} cx={0} cy={0} r={r} ghost={ghost} t={t} />
      {label ? <BrandChip x={0} y={r + 34} t={t + 6} text={label} color={PALETTE.cream} /> : null}
    </g>
  );
};

const EarthProp: React.FC<PropProps> = ({ t, pp, id }) => {
  const size = spNum(pp, 'size', 1);
  const label = spStr(pp, 'label', '');
  const tilt = spNum(pp, 'tilt', 23.4);
  const showAxis = spBool(pp, 'axis', false);
  const s = heroPop(t) * size;
  const r = 118;
  return (
    <g transform={`scale(${s})`}>
      <EarthSphere id={id} cx={0} cy={0} r={r} t={t} tiltDeg={tilt} showAxis={showAxis} />
      {label ? <BrandChip x={0} y={r + 36} t={t + 6} text={label} color={PALETTE.sky} /> : null}
    </g>
  );
};

const CounterProp: React.FC<PropProps> = ({ t, pp }) => {
  const raw = pp.n;
  const prefix = spStr(pp, 'prefix', '');
  const suffix = spStr(pp, 'suffix', '');
  const label = spStr(pp, 'label', '');
  const s = heroPop(t);
  let display = '0';
  if (typeof raw === 'number' && Number.isFinite(raw)) {
    const prog = easeOut(clamp(t / 18));
    const cur = raw * prog;
    const formatted = Number.isInteger(raw) ? Math.round(cur).toString() : cur.toFixed(1);
    display = `${prefix}${formatted}${suffix}`;
  } else if (typeof raw === 'string') {
    display = `${prefix}${raw}${suffix}`;
  } else {
    const cur = lerp(0, 5, easeOut(clamp(t / 18)));
    display = `${prefix}${cur.toFixed(1)}${suffix || 'X'}`;
  }
  const w = Math.max(210, display.length * 42 + 72);
  const h = label ? 132 : 104;
  return (
    <g transform={`scale(${s})`}>
      <Glow x={0} y={0} r={145} kind="warm" o={0.32} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={20} fill="#121024" stroke={EP.outline} strokeWidth={5} />
      <rect x={-w / 2 + 4} y={-h / 2 + 4} width={w - 8} height={h - 8} rx={16} fill="none" stroke={PALETTE.gold} strokeWidth={3} />
      {label ? <BrandLabel x={0} y={-h / 2 + 34} t={t + 8} text={label} size={22} color={PALETTE.cream} /> : null}
      <BrandLabel x={0} y={label ? 36 : 22} t={t + 8} text={display} size={64} color={PALETTE.gold} />
    </g>
  );
};

const ThermoProp: React.FC<PropProps> = ({ t, pp, id }) => {
  const fromTemp = spNum(pp, 'temp', -160);
  const toTemp = spNum(pp, 'to', -110);
  const label = spStr(pp, 'label', '');
  const size = spNum(pp, 'size', 1);
  const prog = easeInOut(clamp(t / 45));
  const curTemp = Math.round(lerp(fromTemp, toTemp, prog));
  const norm = clamp((curTemp + 200) / 220);
  const s = heroPop(t) * size;
  const colY = lerp(52, -108, norm);
  const warmMix = clamp((curTemp + 150) / 140);
  const mercuryColor = warmMix > 0.5 ? '#FF6B4A' : EP.cyan;
  return (
    <g transform={`scale(${s})`}>
      <defs>
        <linearGradient id={`${id}tg`} x1="0" y1="80" x2="0" y2="-110" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={EP.cyan} />
          <stop offset="100%" stopColor="#FF5A4A" />
        </linearGradient>
      </defs>
      <Glow x={0} y={96} r={100} kind={warmMix > 0.5 ? 'red' : 'cool'} o={0.42} />
      {/* Outer tube + bulb */}
      <rect x={-22} y={-136} width={44} height={224} rx={22} fill="#161D36" stroke={EP.outline} strokeWidth={4} />
      <circle cx={0} cy={96} r={40} fill="#161D36" stroke={EP.outline} strokeWidth={4} />
      {/* Mercury column + bulb fill */}
      <rect x={-11} y={colY} width={22} height={96 - colY} rx={11} fill={`url(#${id}tg)`} />
      <circle cx={0} cy={96} r={28} fill={mercuryColor} stroke={EP.outline} strokeWidth={3} />
      {/* Tick marks */}
      {[-95, -60, -25, 10, 45].map((ty, i) => (
        <line key={i} x1={10} y1={ty} x2={20} y2={ty} stroke="#DCE6FF" strokeWidth={2.5} opacity={0.75} />
      ))}
      {/* Glass sheen */}
      <line x1={-12} y1={-114} x2={-12} y2={54} stroke="#FFFFFF" strokeWidth={3.5} strokeLinecap="round" opacity={0.45} />
      <BrandChip x={0} y={160} t={t + 8} text={label || `${curTemp}°C`} color={warmMix > 0.5 ? PALETTE.orange : PALETTE.cyan} />
    </g>
  );
};

const SunglassesProp: React.FC<PropProps> = ({ t, pp, id }) => {
  const size = spNum(pp, 'size', 1);
  const glare = spNum(pp, 'glare', 1);
  const over = spBool(pp, 'over', false);
  const sweep = ((t * 4.5) % 240) - 120;
  const s = heroPop(t) * size;

  if (over) {
    // PipLocal overlay mode: head centre (0, -176), r=62; translucent so Pip's face remains clear
    return (
      <g transform={`translate(0 -180) scale(${size})`}>
        <rect x={-46} y={-14} width={38} height={26} rx={7} fill="#0E2038" fillOpacity={0.48} stroke={EP.outline} strokeWidth={3.5} />
        <rect x={8} y={-14} width={38} height={26} rx={7} fill="#0E2038" fillOpacity={0.48} stroke={EP.outline} strokeWidth={3.5} />
        <line x1={-8} y1={-4} x2={8} y2={-4} stroke={EP.outline} strokeWidth={4} />
        <line x1={-52} y1={-8} x2={-46} y2={-8} stroke={EP.outline} strokeWidth={3.5} />
        <line x1={46} y1={-8} x2={52} y2={-8} stroke={EP.outline} strokeWidth={3.5} />
        <line x1={-36} y1={-8} x2={-22} y2={6} stroke={EP.cyan} strokeWidth={2.5} opacity={0.75} />
        <line x1={18} y1={-8} x2={32} y2={6} stroke={EP.cyan} strokeWidth={2.5} opacity={0.75} />
      </g>
    );
  }

  return (
    <g transform={`scale(${s})`}>
      <defs>
        <clipPath id={`${id}sgc`}>
          <rect x={-114} y={-42} width={96} height={74} rx={16} />
          <rect x={18} y={-42} width={96} height={74} rx={16} />
        </clipPath>
      </defs>
      <Glow x={0} y={0} r={175} kind="cool" o={0.35 * glare} />
      {/* Frame arms & bridge */}
      <path d="M -126 -24 L -152 -46 L -142 -54 L -116 -34" fill="#232136" stroke={EP.outline} strokeWidth={4} />
      <path d="M 126 -24 L 152 -46 L 142 -54 L 116 -34" fill="#232136" stroke={EP.outline} strokeWidth={4} />
      <rect x={-124} y={-52} width={248} height={92} rx={22} fill="#1E1C2E" stroke={EP.outline} strokeWidth={4} />
      <rect x={-20} y={-12} width={40} height={18} rx={6} fill="#1E1C2E" />
      {/* Tinted lenses */}
      <rect x={-114} y={-42} width={96} height={74} rx={16} fill="#123052" stroke={EP.cyan} strokeWidth={2.5} />
      <rect x={18} y={-42} width={96} height={74} rx={16} fill="#123052" stroke={EP.cyan} strokeWidth={2.5} />
      {/* Reflected miniature Europa + animated glare sheen */}
      <g clipPath={`url(#${id}sgc)`}>
        <circle cx={-66} cy={-6} r={18} fill={EP.iceLight} opacity={0.45} />
        <circle cx={66} cy={-6} r={18} fill={EP.iceLight} opacity={0.45} />
        <polygon points={`${sweep - 30},-60 ${sweep},-60 ${sweep - 50},50 ${sweep - 80},50`} fill="#FFFFFF" opacity={0.32 * glare} />
      </g>
      {/* Sparkle star on top corner */}
      <g transform={`translate(94 -46) scale(${0.75 + 0.25 * Math.sin(t / 7)})`}>
        <path d="M 0 -18 L 4 -4 L 18 0 L 4 4 L 0 18 L -4 4 L -18 0 L -4 -4 Z" fill="#FFFFFF" stroke={EP.cyan} strokeWidth={1.5} />
      </g>
    </g>
  );
};

export const PROPS: Registry['props'] = {
  europa: EuropaProp,
  moon: MoonProp,
  earth: EarthProp,
  counter: CounterProp,
  thermo: ThermoProp,
  sunglasses: SunglassesProp,
};
