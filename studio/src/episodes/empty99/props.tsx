import React from 'react';
import { clamp, easeOut, backOut } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { BrandChip, PALETTE, FONTS } from '../../brand';
import type { PropProps, Registry } from './render';

const INK = '#121019';

const EarthProp: React.FC<PropProps> = ({ t, pp, id }) => {
  const r = (pp.r as number | undefined) ?? 86;
  const pop = backOut(clamp(t / 7));
  const label = typeof pp.label === 'string' ? pp.label : undefined;
  const drift = Math.sin(t / 34) * 8;
  const alert = Boolean(pp.alert);
  return (
    <g transform={`scale(${pop})`}>
      <defs>
        <clipPath id={`${id}clip`}>
          <circle cx={0} cy={0} r={r} />
        </clipPath>
      </defs>
      <Glow x={0} y={0} r={r * 1.9} kind={alert ? 'red' : 'cool'} o={0.48} />
      <circle cx={0} cy={0} r={r} fill="#14488A" stroke={INK} strokeWidth={4} />
      <g clipPath={`url(#${id}clip)`}>
        <circle cx={-r * 0.25} cy={-r * 0.25} r={r * 0.95} fill="#1D64B8" opacity={0.55} />
        {/* Stylized continents drifting gently */}
        <g transform={`translate(${drift} 0)`}>
          <path
            d={`M ${-r * 0.72} ${-r * 0.42} Q ${-r * 0.38} ${-r * 0.56} ${-r * 0.22} ${-r * 0.22} Q ${-r * 0.42} ${r * 0.05} ${-r * 0.28} ${r * 0.42} Q ${-r * 0.54} ${r * 0.56} ${-r * 0.68} ${r * 0.2} Z`}
            fill="#2FA87A"
            stroke={INK}
            strokeWidth={3}
          />
          <path
            d={`M ${r * 0.08} ${-r * 0.52} Q ${r * 0.58} ${-r * 0.55} ${r * 0.68} ${-r * 0.14} Q ${r * 0.45} ${r * 0.08} ${r * 0.36} ${r * 0.44} Q ${r * 0.08} ${r * 0.32} ${r * 0.05} ${-r * 0.1} Z`}
            fill="#38BA88"
            stroke={INK}
            strokeWidth={3}
          />
          <circle cx={-r * 0.36} cy={-r * 0.18} r={3.5} fill="#FFD470" />
          <circle cx={r * 0.25} cy={-r * 0.22} r={3.5} fill="#FFD470" />
          <circle cx={r * 0.42} cy={r * 0.12} r={3} fill="#FFD470" />
        </g>
        {/* Rim shade & pale highlight */}
        <path
          d={`M ${r * 0.25} ${-r} A ${r} ${r} 0 0 1 ${r * 0.25} ${r} A ${r * 0.85} ${r} 0 0 0 ${r * 0.25} ${-r} Z`}
          fill="#071226"
          opacity={0.42}
        />
        <path
          d={`M ${-r * 0.62} ${-r * 0.56} A ${r * 0.82} ${r * 0.82} 0 0 1 ${r * 0.12} ${-r * 0.78}`}
          fill="none"
          stroke="#A8DCFF"
          strokeWidth={3.5}
          strokeLinecap="round"
          opacity={0.75}
        />
      </g>
      <circle cx={0} cy={0} r={r} fill="none" stroke={INK} strokeWidth={4} />
      {label ? <BrandChip x={0} y={r + 32} t={t} text={label} color={PALETTE.sky} /> : null}
    </g>
  );
};

const MapProp: React.FC<PropProps> = ({ t, p, pp }) => {
  const pop = backOut(clamp(t / 7));
  const label = typeof pp.label === 'string' ? pp.label : undefined;
  const shrink = pp.shrink ? easeOut(clamp(p * 1.1)) : 0;
  const w = 230;
  const h = 140;
  return (
    <g transform={`scale(${pop})`}>
      <Glow x={0} y={0} r={140} kind="cool" o={0.35} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} fill="#0D2240" stroke={INK} strokeWidth={4} />
      <rect x={-w / 2 + 8} y={-h / 2 + 8} width={w - 16} height={h - 16} rx={9} fill="none" stroke="#3877A8" strokeWidth={2} opacity={0.45} />
      {/* Subtle graticule lines */}
      {[-40, 0, 40].map((gx) => (
        <line key={gx} x1={gx} y1={-h / 2 + 10} x2={gx} y2={h / 2 - 10} stroke="#3877A8" strokeWidth={1.2} opacity={0.3} />
      ))}
      <line x1={-w / 2 + 10} y1={0} x2={w / 2 - 10} y2={0} stroke="#3877A8" strokeWidth={1.2} opacity={0.3} />
      {/* Stylized continents */}
      <g transform={`scale(${1 - 0.5 * shrink})`} opacity={1 - 0.45 * shrink}>
        <path d="M -88 -38 L -52 -42 L -40 -10 L -56 36 L -74 32 L -70 -6 L -90 -18 Z" fill="#2FA87A" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <path d="M -18 -40 L 66 -44 L 84 -14 L 54 12 L 22 4 L 14 38 L -12 34 L -10 -4 Z" fill="#258F6B" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <path d="M 56 18 L 86 16 L 90 42 L 62 44 Z" fill="#2FA87A" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      </g>
      {/* City pin dots that stay lit */}
      {[[-62, -16], [10, -24], [58, -16], [76, 30], [-56, 18]].map(([px, py], i) => (
        <circle
          key={i}
          cx={px}
          cy={py}
          r={3.5 + 1.2 * Math.sin(t / 7 + i)}
          fill="#FFD470"
          stroke={INK}
          strokeWidth={1.5}
        />
      ))}
      {label ? <BrandChip x={0} y={h / 2 + 30} t={t} text={label} color={PALETTE.cyan} /> : null}
    </g>
  );
};

const GrainProp: React.FC<PropProps> = ({ t, pp }) => {
  const pop = backOut(clamp(t / 6));
  const bob = Math.sin(t / 14) * 2.5;
  const dim = Boolean(pp.dim);
  return (
    <g transform={`translate(0 ${bob}) scale(${pop})`} opacity={dim ? 0.55 : 1}>
      <Glow x={0} y={4} r={88} kind="warm" o={dim ? 0.15 : 0.42} />
      <ellipse cx={0} cy={52} rx={42} ry={10} fill="#000" opacity={0.35} />
      {/* Cinched sack silhouette */}
      <path
        d="M -22 -48 L 22 -48 L 12 -28 C 36 -16 46 18 38 44 C 32 54 -32 54 -38 44 C -46 18 -36 -16 -12 -28 Z"
        fill="#F5B841"
        stroke={INK}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      {/* Shadow fold */}
      <path
        d="M 6 -28 C 28 -16 36 18 30 44 C 24 50 4 50 4 50 C 12 22 10 -12 6 -28 Z"
        fill="#C98A1C"
        opacity={0.7}
      />
      {/* Rope tie */}
      <rect x={-16} y={-32} width={32} height={8} rx={4} fill="#D4742C" stroke={INK} strokeWidth={3} />
      {/* Stylized wheat stalk badge */}
      <g stroke={INK} strokeWidth={2.5} strokeLinecap="round" fill="none">
        <line x1={0} y1={-8} x2={0} y2={30} />
        <path d="M 0 18 Q -10 12 -10 4 M 0 18 Q 10 12 10 4 M 0 6 Q -9 0 -9 -7 M 0 6 Q 9 0 9 -7" />
      </g>
    </g>
  );
};

const ClockProp: React.FC<PropProps> = ({ t, p, pp }) => {
  const pop = backOut(clamp(t / 7));
  const nVal = pp.n !== undefined ? String(pp.n) : '118';
  const alert = Boolean(pp.alert);
  const accent = alert ? PALETTE.red : PALETTE.gold;
  const r = 64;
  const circ = 2 * Math.PI * (r - 12);
  const prog = clamp((pp.progress as number | undefined) ?? (1 - p * 0.45));
  const angle = t * 4.5;
  return (
    <g transform={`scale(${pop})`}>
      <Glow x={0} y={0} r={105} kind={alert ? 'red' : 'warm'} o={0.5} />
      <circle cx={0} cy={0} r={r} fill="#141226" stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={0} r={r - 12} fill="none" stroke="#2D2948" strokeWidth={8} />
      <circle
        cx={0}
        cy={0}
        r={r - 12}
        fill="none"
        stroke={accent}
        strokeWidth={8}
        strokeLinecap="round"
        strokeDasharray={`${circ * prog} ${circ}`}
        transform="rotate(-90)"
      />
      {/* Ticking hand */}
      <g transform={`rotate(${angle})`}>
        <line x1={0} y1={8} x2={0} y2={-r + 22} stroke={PALETTE.cream} strokeWidth={3.5} strokeLinecap="round" />
      </g>
      <circle cx={0} cy={0} r={5} fill={accent} stroke={INK} strokeWidth={2} />
      <text
        y={14}
        textAnchor="middle"
        fontFamily={FONTS.ui}
        fontWeight={700}
        fontSize={28}
        fill={alert ? PALETTE.red : PALETTE.gold}
      >
        {nVal}
      </text>
    </g>
  );
};

const PlateProp: React.FC<PropProps> = ({ t, pp }) => {
  const pop = backOut(clamp(t / 7));
  const shimmer = (Math.sin(t / 18) * 0.5 + 0.5) * 0.4 + 0.35;
  const empty = Boolean(pp.empty);
  return (
    <g transform={`scale(${pop})`}>
      <ellipse cx={0} cy={14} rx={72} ry={22} fill="#000" opacity={0.38} />
      <ellipse cx={0} cy={0} rx={74} ry={28} fill="#F6EFE3" stroke={INK} strokeWidth={4} />
      <ellipse cx={0} cy={2} rx={50} ry={17} fill="#E2D3BE" stroke="#C5B49C" strokeWidth={2.5} />
      <path
        d="M -52 -6 A 56 20 0 0 1 18 -20"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={3}
        strokeLinecap="round"
        opacity={shimmer}
      />
      {empty ? (
        <text y={8} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.red}>
          0 CAL
        </text>
      ) : null}
    </g>
  );
};

const CityProp: React.FC<PropProps> = ({ t }) => {
  const pop = backOut(clamp(t / 7));
  const towers = [
    { x: -58, w: 24, h: 64, c: '#2A2844' },
    { x: -32, w: 28, h: 92, c: '#363356' },
    { x: -2, w: 30, h: 112, c: '#2D2A4A' },
    { x: 30, w: 26, h: 78, c: '#3E3A63' },
  ];
  return (
    <g transform={`scale(${pop})`}>
      <Glow x={0} y={-40} r={115} kind="warm" o={0.42} />
      {/* Base island shelf */}
      <path d="M -76 4 L 76 4 L 60 22 L -60 22 Z" fill="#2A3A4E" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {towers.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={-b.h} width={b.w} height={b.h + 4} rx={3} fill={b.c} stroke={INK} strokeWidth={4} />
          {Array.from({ length: Math.floor(b.h / 18) }).map((_, r) => (
            <rect
              key={r}
              x={b.x + 6}
              y={-b.h + 10 + r * 16}
              width={b.w - 12}
              height={7}
              rx={1.5}
              fill="#FFD470"
              opacity={0.45 + 0.45 * Math.sin(t / 10 + i * 2 + r)}
            />
          ))}
        </g>
      ))}
      {/* Spire beacon */}
      <line x1={13} y1={-112} x2={13} y2={-130} stroke={INK} strokeWidth={3.5} />
      <circle cx={13} cy={-132} r={4.5} fill="#FF5A68" opacity={0.55 + 0.45 * Math.sin(t / 6)} />
    </g>
  );
};

export const PROPS: Registry['props'] = {
  earth: EarthProp,
  map: MapProp,
  grain: GrainProp,
  clock: ClockProp,
  plate: PlateProp,
  city: CityProp,
};
