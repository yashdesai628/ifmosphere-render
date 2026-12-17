import React from 'react';
import { clamp, easeOut, backOut } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { BrandLabel, PALETTE } from '../../brand';
import type { PropProps, Registry } from './render';

const num = (v: unknown, fallback: number): number => (typeof v === 'number' && Number.isFinite(v) ? v : fallback);
const str = (v: unknown, fallback: string): string => (typeof v === 'string' ? v : fallback);
const bool = (v: unknown, fallback: boolean): boolean => (typeof v === 'boolean' ? v : fallback);

const OUTLINE = '#120C1E';

export const DropletProp: React.FC<{
  t: number;
  size?: number;
  glow?: number;
  id?: string;
  popIn?: boolean;
}> = ({ t, size = 1, glow = 0.65, id = 'drop', popIn = true }) => {
  const pop = popIn ? backOut(clamp(t / 8)) : 1;
  const pulse = 1 + 0.028 * Math.sin(t / 15);
  const s = size * pop * pulse;
  const sheenShift = Math.sin(t / 22) * 3;
  return (
    <g transform={`scale(${s})`}>
      <defs>
        <linearGradient id={`${id}grad`} x1="-0.3" y1="-1" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#EF475D" />
          <stop offset="55%" stopColor="#BD1E3A" />
          <stop offset="100%" stopColor="#690B20" />
        </linearGradient>
      </defs>
      <Glow x={0} y={8} r={108} kind="red" o={glow * (0.85 + 0.15 * Math.sin(t / 14))} />
      <path
        d="M 0 -68 C 14 -38 46 -6 46 24 C 46 50 26 66 0 66 C -26 66 -46 50 -46 24 C -46 -6 -14 -38 0 -68 Z"
        fill={`url(#${id}grad)`}
        stroke={OUTLINE}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <path
        d="M 10 -46 C 24 -22 39 2 38 25 C 37 45 20 58 2 58 C 18 52 29 38 29 20 C 29 -2 18 -24 10 -46 Z"
        fill="#4E0718"
        opacity={0.48}
      />
      <path
        d={`M -16 ${-18 + sheenShift} C -26 -2 -29 14 -24 30`}
        fill="none"
        stroke="#FFB5C0"
        strokeWidth={5.5}
        strokeLinecap="round"
        opacity={0.78}
      />
      <circle cx={-12} cy={-29 + sheenShift * 0.5} r={4} fill="#FFE2E8" opacity={0.85} />
    </g>
  );
};

export const ClueCardProp: React.FC<{
  t: number;
  n?: number | string;
  color?: string;
  active?: boolean;
  popIn?: boolean;
  phase?: number;
}> = ({ t, n, color = PALETTE.gold, active = true, popIn = true, phase = 0 }) => {
  const pop = popIn ? backOut(clamp(t / 7)) : 1;
  const bob = Math.sin(t / 16 + phase) * 3.5;
  const tilt = Math.sin(t / 20 + phase) * 2.8;
  const border = active ? color : '#3C4668';
  const pulse = 0.72 + 0.28 * Math.sin(t / 10 + phase);
  return (
    <g transform={`translate(0 ${bob}) rotate(${tilt}) scale(${pop})`}>
      {active ? <Glow x={0} y={0} r={66} kind="warm" o={0.32 * pulse} /> : null}
      <rect x={-40} y={-25} width={84} height={58} rx={9} fill="#080614" opacity={0.65} />
      <rect
        x={-44}
        y={-29}
        width={88}
        height={58}
        rx={9}
        fill="#16142C"
        stroke={OUTLINE}
        strokeWidth={7}
      />
      <rect
        x={-44}
        y={-29}
        width={88}
        height={58}
        rx={9}
        fill="#16142C"
        stroke={border}
        strokeWidth={3.5}
      />
      <circle cx={-28} cy={-14} r={4} fill={active ? color : '#495378'} opacity={pulse} />
      <rect x={-16} y={-17} width={44} height={5.5} rx={2.5} fill={active ? PALETTE.sky : '#3C4668'} opacity={0.85} />
      <rect x={-32} y={-3} width={28} height={5} rx={2.5} fill={border} opacity={0.75} />
      <rect x={2} y={-3} width={28} height={5} rx={2.5} fill={PALETTE.cream} opacity={0.4} />
      {n !== undefined ? (
        <BrandLabel x={0} y={20} t={t} text={String(n)} size={19} color={border} />
      ) : (
        <g opacity={0.85}>
          <rect x={-32} y={11} width={16} height={5} rx={2.5} fill={border} />
          <rect x={-10} y={11} width={40} height={5} rx={2.5} fill={PALETTE.sky} opacity={0.6} />
        </g>
      )}
    </g>
  );
};

export const DnaProp: React.FC<{
  t: number;
  rungs?: number;
  loop?: boolean;
  horiz?: boolean;
  popIn?: boolean;
}> = ({ t, rungs = 6, loop = false, horiz = false, popIn = true }) => {
  const pop = popIn ? backOut(clamp(t / 8)) : 1;
  const step = 22;
  const halfH = ((rungs - 1) * step) / 2;
  const phase = t * 0.08;
  const rot = horiz ? -90 : 0;

  let pathA = '';
  let pathB = '';
  const pts: { y: number; x1: number; x2: number; z: number }[] = [];
  for (let i = 0; i < rungs; i++) {
    const y = -halfH + i * step;
    const ang = phase + i * 0.85;
    const x1 = Math.sin(ang) * 26;
    const x2 = Math.sin(ang + Math.PI) * 26;
    pts.push({ y, x1, x2, z: Math.cos(ang) });
    pathA += `${i === 0 ? 'M' : 'L'} ${x1.toFixed(1)} ${y.toFixed(1)} `;
    pathB += `${i === 0 ? 'M' : 'L'} ${x2.toFixed(1)} ${y.toFixed(1)} `;
  }
  const colA = PALETTE.sky;
  const colB = loop ? PALETTE.red : PALETTE.gold;

  return (
    <g transform={`rotate(${rot}) scale(${pop})`}>
      <Glow x={0} y={0} r={88} kind={loop ? 'red' : 'cool'} o={0.38} />
      {pts.map((pt, i) => (
        <g key={i}>
          <line x1={pt.x1} y1={pt.y} x2={pt.x2} y2={pt.y} stroke={OUTLINE} strokeWidth={7} strokeLinecap="round" />
          <line
            x1={pt.x1}
            y1={pt.y}
            x2={pt.x2}
            y2={pt.y}
            stroke={i % 2 === 0 ? colB : colA}
            strokeWidth={3.2}
            strokeLinecap="round"
            opacity={0.6 + 0.35 * Math.abs(pt.z)}
          />
        </g>
      ))}
      <path d={pathA} fill="none" stroke={OUTLINE} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
      <path d={pathB} fill="none" stroke={OUTLINE} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
      <path d={pathA} fill="none" stroke={colA} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d={pathB} fill="none" stroke={colB} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

export const ScissorsProp: React.FC<{
  t: number;
  snip?: number;
  popIn?: boolean;
}> = ({ t, snip, popIn = true }) => {
  const pop = popIn ? backOut(clamp(t / 8)) : 1;
  const ang = snip ?? 14 + 11 * Math.sin(t / 10);
  return (
    <g transform={`scale(${pop})`}>
      <Glow x={8} y={0} r={76} kind="warm" o={0.28} />
      {/* Upper blade + gold handle */}
      <g transform={`rotate(${-ang})`}>
        <path
          d="M -6 -6 L 64 -10 C 70 -10 74 -4 68 0 L -6 6 Z"
          fill="#DCE6F7"
          stroke={OUTLINE}
          strokeWidth={3.8}
          strokeLinejoin="round"
        />
        <line x1={8} y1={-3} x2={56} y2={-6} stroke="#FFFFFF" strokeWidth={2} opacity={0.7} />
        <path d="M -8 -4 L -32 -14" stroke={OUTLINE} strokeWidth={10} strokeLinecap="round" />
        <path d="M -8 -4 L -32 -14" stroke={PALETTE.gold} strokeWidth={5} strokeLinecap="round" />
        <circle cx={-44} cy={-20} r={14} fill="none" stroke={OUTLINE} strokeWidth={10} />
        <circle cx={-44} cy={-20} r={14} fill="none" stroke={PALETTE.gold} strokeWidth={5} />
      </g>
      {/* Lower blade + gold handle */}
      <g transform={`rotate(${ang})`}>
        <path
          d="M -6 6 L 64 10 C 70 10 74 4 68 0 L -6 -6 Z"
          fill="#A9BBD9"
          stroke={OUTLINE}
          strokeWidth={3.8}
          strokeLinejoin="round"
        />
        <path d="M -8 4 L -32 14" stroke={OUTLINE} strokeWidth={10} strokeLinecap="round" />
        <path d="M -8 4 L -32 14" stroke={PALETTE.gold} strokeWidth={5} strokeLinecap="round" />
        <circle cx={-44} cy={20} r={14} fill="none" stroke={OUTLINE} strokeWidth={10} />
        <circle cx={-44} cy={20} r={14} fill="none" stroke={PALETTE.gold} strokeWidth={5} />
      </g>
      <circle cx={0} cy={0} r={6} fill={PALETTE.gold} stroke={OUTLINE} strokeWidth={3.5} />
    </g>
  );
};

export const ShieldProp: React.FC<{
  t: number;
  label?: string;
  damage?: number;
  popIn?: boolean;
}> = ({ t, label = 'SFPQ', damage = 0, popIn = true }) => {
  const pop = popIn ? backOut(clamp(t / 8)) : 1;
  const bob = Math.sin(t / 18) * 3.5;
  const flick = damage > 0.35 ? 0.65 + 0.35 * Math.sin(t / 5) : 1;
  const accent = damage > 0.5 ? PALETTE.orange : PALETTE.sky;
  return (
    <g transform={`translate(0 ${bob}) scale(${pop})`} opacity={flick}>
      <Glow x={0} y={0} r={96} kind={damage > 0.5 ? 'red' : 'cool'} o={0.55 * (1 - damage * 0.4)} />
      <path
        d="M 0 -58 L 46 -42 L 42 12 C 38 38 18 54 0 62 C -18 54 -38 38 -42 12 L -46 -42 Z"
        fill="#192344"
        stroke={OUTLINE}
        strokeWidth={4.2}
        strokeLinejoin="round"
      />
      <path
        d="M 0 -48 L 37 -35 L 34 10 C 31 30 15 44 0 51 C -15 44 -31 30 -34 10 L -37 -35 Z"
        fill="#243564"
        stroke={accent}
        strokeWidth={3}
        strokeLinejoin="round"
      />
      <path
        d="M 0 -38 L 0 42"
        stroke={PALETTE.gold}
        strokeWidth={2.5}
        opacity={0.35}
      />
      <path
        d="M -22 -12 L 0 -26 L 22 -12 L 0 2 Z"
        fill={PALETTE.gold}
        opacity={0.28}
      />
      {damage > 0.25 ? (
        <path
          d="M 14 -38 L 4 -16 L 16 -2 L -2 22"
          fill="none"
          stroke={PALETTE.red}
          strokeWidth={3.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : null}
      <BrandLabel x={0} y={14} t={t} text={label} size={19} color={damage > 0.5 ? PALETTE.orange : PALETTE.gold} />
    </g>
  );
};

export const CounterProp: React.FC<{
  t: number;
  n?: number;
  label?: string;
  color?: string;
  popIn?: boolean;
}> = ({ t, n = 80, label, color = PALETTE.gold, popIn = true }) => {
  const pop = popIn ? backOut(clamp(t / 8)) : 1;
  const val = Math.round(n * easeOut(clamp(t / 24)));
  const display = n >= 1000 ? val.toLocaleString('en-US') : String(val);
  const blink = 0.55 + 0.45 * Math.sin(t / 9);
  return (
    <g transform={`scale(${pop})`}>
      <Glow x={0} y={0} r={118} kind="warm" o={0.38} />
      <rect x={-86} y={-45} width={180} height={96} rx={16} fill="#080614" opacity={0.65} />
      <rect x={-90} y={-48} width={180} height={96} rx={16} fill="#131026" stroke={OUTLINE} strokeWidth={8} />
      <rect x={-90} y={-48} width={180} height={96} rx={16} fill="#131026" stroke={color} strokeWidth={3.5} />
      <circle cx={-68} cy={-28} r={4.5} fill={PALETTE.green} opacity={blink} />
      {label ? <BrandLabel x={4} y={-22} t={t} text={label} size={14} color={PALETTE.cream} /> : null}
      <BrandLabel x={0} y={label ? 24 : 18} t={t} text={display} size={44} color={color} />
    </g>
  );
};

export const PROPS: Registry['props'] = {
  droplet: ({ t, pp, id }) => (
    <DropletProp t={t} size={num(pp.size, 1)} glow={num(pp.glow, 0.65)} id={id} />
  ),
  cluecard: ({ t, pp }) => (
    <ClueCardProp
      t={t}
      n={typeof pp.n === 'number' || typeof pp.n === 'string' ? pp.n : undefined}
      color={str(pp.color, PALETTE.gold)}
      active={bool(pp.active, true)}
    />
  ),
  dna: ({ t, pp }) => (
    <DnaProp
      t={t}
      rungs={clamp(Math.round(num(pp.rungs, 6)), 3, 10)}
      loop={bool(pp.loop, false)}
      horiz={bool(pp.horiz, false)}
    />
  ),
  scissors: ({ t, pp }) => (
    <ScissorsProp t={t} snip={typeof pp.snip === 'number' ? pp.snip : undefined} />
  ),
  shield: ({ t, pp }) => (
    <ShieldProp t={t} label={str(pp.label, 'SFPQ')} damage={num(pp.damage, 0)} />
  ),
  counter: ({ t, pp }) => (
    <CounterProp
      t={t}
      n={num(pp.n, 80)}
      label={typeof pp.label === 'string' ? pp.label : undefined}
      color={str(pp.color, PALETTE.gold)}
    />
  ),
};
