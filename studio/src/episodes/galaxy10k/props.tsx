import React from 'react';
import { clamp, easeOut, backOut } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { Rays } from '../../engine/kit';
import { BrandLabel, PALETTE, FONTS } from '../../brand';
import type { Registry, PropProps } from './render';

const DARK = '#121019';

/** Shared subtle pop-in scale: immediately readable at t=0, with an elastic settle if appearAt is given. */
const popScale = (t: number, appearAt?: unknown): number => {
  if (typeof appearAt === 'number') {
    const u = clamp((t - appearAt) / 7);
    return u <= 0 ? 0 : Math.max(0, backOut(u));
  }
  return 0.9 + 0.1 * backOut(clamp(t / 7));
};

const TinyStarProp: React.FC<PropProps> = ({ t, pp }) => {
  const size = Number(pp.size ?? 1);
  const kind = String(pp.color ?? 'gold');
  const phase = Number(pp.phase ?? 0);
  const isBlue = kind === 'blue' || kind === 'cool';
  const fill = isBlue ? '#DCEBFF' : kind === 'white' ? '#FFFDF5' : '#FFD66B';
  const core = isBlue ? '#FFFFFF' : '#FFF8DF';
  const sc = popScale(t, pp.appearAt) * size;
  const pulse = 1 + 0.08 * Math.sin((t + phase) / 10);
  const rot = Math.sin((t + phase) / 26) * 7;
  if (sc <= 0) return null;

  return (
    <g transform={`scale(${sc})`}>
      <Glow x={0} y={0} r={48} kind={isBlue ? 'cool' : 'warm'} o={0.55 + 0.15 * Math.sin((t + phase) / 9)} />
      <g transform={`rotate(${rot}) scale(${pulse})`}>
        <path
          d="M 0 -24 L 6 -6 L 24 0 L 6 6 L 0 24 L -6 6 L -24 0 L -6 -6 Z"
          fill={fill}
          stroke={DARK}
          strokeWidth={3.8}
          strokeLinejoin="round"
        />
        <circle cx={0} cy={0} r={5.5} fill={core} />
      </g>
    </g>
  );
};

const AtomProp: React.FC<PropProps> = ({ t, pp }) => {
  const label = pp.label ? String(pp.label) : '';
  const atomic = pp.number !== undefined ? String(pp.number) : '';
  const colorKey = String(pp.color ?? 'sky');
  const electrons = Math.max(1, Math.min(4, Number(pp.electrons ?? 3)));
  const dim = Boolean(pp.dim);
  const strokeCol = colorKey === 'gold' ? PALETTE.gold : colorKey === 'orange' ? PALETTE.orange : PALETTE.sky;
  const sc = popScale(t, pp.appearAt);
  if (sc <= 0) return null;

  const tilts = [-35, 35, 90, 0];
  return (
    <g transform={`scale(${sc})`} opacity={dim ? 0.3 : 1}>
      <Glow x={0} y={0} r={58} kind={colorKey === 'gold' ? 'warm' : 'cool'} o={dim ? 0.14 : 0.42} />
      <circle cx={0} cy={0} r={44} fill="#0D1026" opacity={0.78} stroke={DARK} strokeWidth={4} />
      {tilts.slice(0, electrons).map((ang, i) => {
        const theta = t * (0.09 + i * 0.015) + i * 2.1;
        const ex = Math.cos(theta) * 40;
        const ey = Math.sin(theta) * 15;
        return (
          <g key={i} transform={`rotate(${ang})`}>
            <ellipse cx={0} cy={0} rx={40} ry={15} fill="none" stroke={DARK} strokeWidth={5.5} />
            <ellipse cx={0} cy={0} rx={40} ry={15} fill="none" stroke={strokeCol} strokeWidth={2.4} opacity={0.85} />
            <circle cx={ex} cy={ey} r={4.8} fill={PALETTE.gold} stroke={DARK} strokeWidth={2.5} />
          </g>
        );
      })}
      {/* Nucleus */}
      <circle cx={-4} cy={-3} r={7} fill={strokeCol} stroke={DARK} strokeWidth={3.2} />
      <circle cx={5} cy={3} r={7} fill={PALETTE.gold} stroke={DARK} strokeWidth={3.2} />
      <circle cx={0} cy={-1} r={6} fill={PALETTE.cream} stroke={DARK} strokeWidth={3} />
      {label ? (
        <g transform="translate(0 64)">
          <rect x={-38} y={-18} width={76} height={34} rx={9} fill={PALETTE.pill} stroke={DARK} strokeWidth={3.8} />
          <rect x={-38} y={-18} width={76} height={34} rx={9} fill="none" stroke={strokeCol} strokeWidth={2} opacity={0.8} />
          {atomic ? (
            <text x={-26} y={-2} fontFamily={FONTS.ui} fontSize={11} fill={PALETTE.sky}>
              {atomic}
            </text>
          ) : null}
          <text x={atomic ? 4 : 0} y={7} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={21} fill={PALETTE.cream}>
            {label}
          </text>
        </g>
      ) : null}
    </g>
  );
};

const CounterProp: React.FC<PropProps> = ({ t, len, pp }) => {
  const raw = pp.n ?? 10000;
  const prefix = pp.prefix ? String(pp.prefix) : '';
  const suffix = pp.suffix ? String(pp.suffix) : '';
  const label = pp.label ? String(pp.label) : '';
  const sc = popScale(t, pp.appearAt);
  if (sc <= 0) return null;

  const numVal = typeof raw === 'number' ? raw : Number(String(raw).replace(/,/g, ''));
  const isNumeric = Number.isFinite(numVal) && numVal > 0;
  const countDur = Math.min(28, Math.max(12, len * 0.45));
  const prog = easeOut(clamp(t / countDur));
  const shown = isNumeric ? `${prefix}${Math.round(numVal * prog).toLocaleString('en-US')}${suffix}` : `${prefix}${String(raw)}${suffix}`;
  const w = Math.max(240, shown.length * 34 + 74);
  const h = label ? 116 : 92;
  const pulse = 0.55 + 0.45 * Math.sin(t / 7);

  return (
    <g transform={`scale(${sc})`}>
      <Glow x={0} y={0} r={w * 0.55} kind="warm" o={0.35} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill={PALETTE.pill} stroke={DARK} strokeWidth={4} />
      <rect x={-w / 2 + 2} y={-h / 2 + 2} width={w - 4} height={h - 4} rx={16} fill="none" stroke={PALETTE.gold} strokeWidth={2.5} opacity={0.85} />
      <circle cx={-w / 2 + 22} cy={-h / 2 + 22} r={5.5} fill={PALETTE.gold} opacity={pulse} />
      <text
        y={label ? 6 : 16}
        textAnchor="middle"
        fontFamily={FONTS.ui}
        fontWeight={700}
        fontSize={48}
        fill={PALETTE.gold}
        letterSpacing={2}
      >
        {shown}
      </text>
      {label ? (
        <BrandLabel x={0} y={38} t={t + 6} text={label} size={18} color={PALETTE.cream} />
      ) : null}
    </g>
  );
};

const QuasarProp: React.FC<PropProps> = ({ t, pp }) => {
  const size = Number(pp.size ?? 1);
  const angle = Number(pp.angle ?? -28);
  const intensity = Number(pp.intensity ?? 1);
  const sc = popScale(t, pp.appearAt) * size;
  if (sc <= 0) return null;

  const jetPulse = 1 + 0.08 * Math.sin(t / 6);
  const knotAngle = (t * 4) % 360;

  return (
    <g transform={`scale(${sc})`}>
      <Glow x={0} y={0} r={145} kind="warm" o={0.78 * intensity} />
      <Glow x={0} y={0} r={85} kind="cool" o={0.5 * intensity} />
      <Rays x={0} y={0} t={t} len={220} n={10} o={0.18 * intensity} color="#FFE4A8" />
      <g transform={`rotate(${angle})`}>
        {/* Twin relativistic jets */}
        <g transform={`scale(1 ${jetPulse})`}>
          <path d="M -8 0 L -22 -175 L 22 -175 L 8 0 Z" fill="#9FD6FF" opacity={0.45} />
          <path d="M -4 0 L -10 -155 L 10 -155 L 4 0 Z" fill="#FFF7DF" opacity={0.75} />
          <path d="M -8 0 L -22 175 L 22 175 L 8 0 Z" fill="#9FD6FF" opacity={0.45} />
          <path d="M -4 0 L -10 155 L 10 155 L 4 0 Z" fill="#FFF7DF" opacity={0.75} />
        </g>
        {/* Outer accretion disc */}
        <ellipse cx={0} cy={0} rx={68} ry={18} fill="#B85627" stroke={DARK} strokeWidth={4} />
        <ellipse cx={0} cy={0} rx={48} ry={12} fill="#F2B33D" stroke={DARK} strokeWidth={3.5} />
        <ellipse cx={0} cy={0} rx={28} ry={7} fill="#FFF2C6" />
        {/* Orbiting plasma knot */}
        <circle
          cx={Math.cos((knotAngle * Math.PI) / 180) * 56}
          cy={Math.sin((knotAngle * Math.PI) / 180) * 14}
          r={4.5}
          fill="#FFFDF5"
          stroke={DARK}
          strokeWidth={2}
        />
        {/* Event horizon core */}
        <circle cx={0} cy={0} r={14} fill="#05040B" stroke="#FFE9A8" strokeWidth={2.8} />
      </g>
    </g>
  );
};

const PlanetProp: React.FC<PropProps> = ({ t, pp }) => {
  const size = Number(pp.size ?? 1);
  const showRing = pp.ring !== false;
  const tilt = Number(pp.tilt ?? -18);
  const sc = popScale(t, pp.appearAt) * size;
  if (sc <= 0) return null;

  const drift = Math.sin(t / 24) * 5;
  return (
    <g transform={`scale(${sc})`}>
      <Glow x={0} y={0} r={54} kind="cool" o={0.34} />
      {showRing ? (
        <g transform={`rotate(${tilt})`}>
          <path d="M -48 0 A 48 13 0 0 1 48 0" fill="none" stroke={DARK} strokeWidth={8} />
          <path d="M -48 0 A 48 13 0 0 1 48 0" fill="none" stroke="#96EFE1" strokeWidth={3.5} opacity={0.85} />
        </g>
      ) : null}
      <circle cx={0} cy={0} r={28} fill="#2FB7A6" stroke={DARK} strokeWidth={4} />
      {/* Shadow crescent */}
      <path d="M 6 -26 A 28 28 0 0 1 6 26 A 20 26 0 0 0 6 -26 Z" fill="#186D66" opacity={0.75} />
      {/* Drifting cloud band */}
      <path d={`M ${-18 + drift * 0.3} -6 Q ${drift} -10 ${16 + drift * 0.3} -5`} fill="none" stroke="#9DF5E9" strokeWidth={3.5} strokeLinecap="round" opacity={0.75} />
      <path d="M -18 -14 A 22 22 0 0 1 4 -22" fill="none" stroke="#D9FFF9" strokeWidth={2.5} strokeLinecap="round" opacity={0.7} />
      {showRing ? (
        <g transform={`rotate(${tilt})`}>
          <path d="M -48 0 A 48 13 0 0 0 48 0" fill="none" stroke={DARK} strokeWidth={8} />
          <path d="M -48 0 A 48 13 0 0 0 48 0" fill="none" stroke="#FFE29C" strokeWidth={3.5} />
        </g>
      ) : null}
    </g>
  );
};

const SunProp: React.FC<PropProps> = ({ t, pp }) => {
  const size = Number(pp.size ?? 1);
  const dim = Boolean(pp.dim);
  const label = pp.label ? String(pp.label) : '';
  const sc = popScale(t, pp.appearAt) * size;
  if (sc <= 0) return null;

  const pulse = 1 + 0.035 * Math.sin(t / 10);
  const rot = t * 0.3;

  return (
    <g transform={`scale(${sc})`} opacity={dim ? 0.32 : 1}>
      <Glow x={0} y={0} r={96} kind="warm" o={dim ? 0.18 : 0.65} />
      {!dim ? <Rays x={0} y={0} t={t} len={135} n={12} o={0.18} color="#FFE29C" /> : null}
      <g transform={`rotate(${rot}) scale(${pulse})`}>
        {Array.from({ length: 8 }).map((_, i) => (
          <path
            key={i}
            transform={`rotate(${i * 45})`}
            d="M -7 -34 L 0 -46 L 7 -34 Z"
            fill="#FF9838"
            stroke={DARK}
            strokeWidth={3.2}
            strokeLinejoin="round"
          />
        ))}
      </g>
      <circle cx={0} cy={0} r={34} fill="#F2B33D" stroke={DARK} strokeWidth={4} />
      <path d="M -21 -12 A 25 25 0 0 1 12 -22" fill="none" stroke="#FFF4C4" strokeWidth={3.5} strokeLinecap="round" opacity={0.85} />
      {label ? <BrandLabel x={0} y={58} t={t + 6} text={label} size={20} color={PALETTE.gold} /> : null}
    </g>
  );
};

export const PROPS: Registry['props'] = {
  tinystar: TinyStarProp,
  atom: AtomProp,
  counter: CounterProp,
  quasar: QuasarProp,
  planet: PlanetProp,
  sun: SunProp,
};
