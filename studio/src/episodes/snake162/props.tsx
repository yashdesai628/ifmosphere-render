import React from 'react';
import { clamp, easeOut, backOut, rnd } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { BrandChip, PALETTE, FONTS } from '../../brand';
import type { PropProps, Registry } from './render';

export const SNAKE_PAL = {
  navy: '#080614',
  navyMid: '#121026',
  stage: '#151228',
  stageFloor: '#1D1836',
  cardBg: '#120E24',
  outline: '#121019',
  dawnTop: '#0B091D',
  dawnMid: '#231942',
  dawnLow: '#9A4B3C',
  dawnGold: '#FFD166',
  dawnRim: '#FFB84D',
  scaleDark: '#0D332D',
  scaleDeep: '#134E44',
  scaleMid: '#1B6B5C',
  scaleBright: '#2FB7A6',
  scaleHighlight: '#5CE0CB',
  moltenDark: '#7C1D13',
  moltenRed: '#E8414E',
  moltenOrange: '#FF6B2B',
  moltenGold: '#FFC857',
  ashDark: '#252632',
  ashMid: '#4A4E61',
  ashLight: '#7E8499',
  oceanDeep: '#0B2340',
  oceanMid: '#174A7A',
  oceanBright: '#2C7AB8',
  oceanFoam: '#9BE0FF',
  earthBlue: '#1B5596',
  earthLand: '#32965D',
  earthLandDark: '#216B42',
  moonBase: '#8E96A8',
  moonDark: '#5A6173',
  moonCrater: '#6E7588',
  plainDark: '#1A2421',
  plainMid: '#253830',
  plainRim: '#628F78',
} as const;

export const OUTLINE = 3.8;

/** Format numbers cleanly with grouping commas. */
export const fmtNum = (n: number): string => Math.round(n).toLocaleString('en-US');

/** Earth globe prop around (0, 0), radius ~120. Supports pp.label, pp.molten, pp.cracks, pp.r. */
export const EarthProp: React.FC<PropProps> = ({ t, pp, id }) => {
  const r = (typeof pp.r === 'number' ? pp.r : 120);
  const molten = typeof pp.molten === 'number' ? pp.molten : 0;
  const label = typeof pp.label === 'string' ? pp.label : '';
  const pop = pp.instant ? 1 : backOut(clamp(t / 7));
  const cloudDrift = ((t * 0.45) % (r * 2.4)) - r * 1.2;

  return (
    <g transform={`scale(${pop})`}>
      <defs>
        <clipPath id={`${id}clip`}>
          <circle cx={0} cy={0} r={r} />
        </clipPath>
        <radialGradient id={`${id}shade`} cx="35%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#4CB2FF" stopOpacity={0.22} />
          <stop offset="65%" stopColor="#09152E" stopOpacity={0.18} />
          <stop offset="100%" stopColor="#050814" stopOpacity={0.72} />
        </radialGradient>
      </defs>
      <Glow x={0} y={0} r={r * 1.65} kind={molten > 0.4 ? 'red' : 'cool'} o={0.48} />
      <circle cx={0} cy={0} r={r} fill={molten > 0.6 ? SNAKE_PAL.moltenDark : SNAKE_PAL.earthBlue} />
      <g clipPath={`url(#${id}clip)`}>
        {/* Continents */}
        <path
          d={`M ${-r * 0.62} ${-r * 0.48} Q ${-r * 0.25} ${-r * 0.72} ${r * 0.05} ${-r * 0.36} Q ${r * 0.14} ${-r * 0.08} ${-r * 0.12} ${r * 0.22} Q ${-r * 0.38} ${r * 0.46} ${-r * 0.68} ${r * 0.12} Z`}
          fill={molten > 0.5 ? '#5E241C' : SNAKE_PAL.earthLand}
          stroke={SNAKE_PAL.outline}
          strokeWidth={2.5}
        />
        <path
          d={`M ${r * 0.22} ${-r * 0.25} Q ${r * 0.68} ${-r * 0.42} ${r * 0.85} ${0.08 * r} Q ${r * 0.55} ${r * 0.45} ${r * 0.25} ${r * 0.18} Z`}
          fill={molten > 0.5 ? '#4A1D17' : SNAKE_PAL.earthLandDark}
          stroke={SNAKE_PAL.outline}
          strokeWidth={2.5}
        />
        {/* Polar cap */}
        {molten < 0.35 ? (
          <ellipse cx={0} cy={-r * 0.92} rx={r * 0.52} ry={r * 0.18} fill="#EAF2FF" opacity={0.85} />
        ) : null}
        {/* Drifting cloud bands */}
        {molten < 0.5 ? (
          <g transform={`translate(${cloudDrift * 0.35} 0)`} opacity={0.55}>
            <rect x={-r * 0.8} y={-r * 0.38} width={r * 0.75} height={r * 0.12} rx={r * 0.06} fill="#EAF2FF" />
            <rect x={-r * 0.1} y={r * 0.28} width={r * 0.9} height={r * 0.11} rx={r * 0.055} fill="#EAF2FF" />
          </g>
        ) : null}
        {/* Glowing magma fractures when molten > 0 */}
        {molten > 0 ? (
          <g opacity={clamp(molten)}>
            <path
              d={`M ${-r * 0.7} ${-r * 0.1} L ${-r * 0.18} ${r * 0.12} L ${r * 0.24} ${-r * 0.2} L ${r * 0.68} ${r * 0.08}`}
              fill="none"
              stroke={SNAKE_PAL.moltenOrange}
              strokeWidth={4 + molten * 4}
              strokeLinecap="round"
            />
            <path
              d={`M ${-r * 0.2} ${-r * 0.65} L ${0} ${-r * 0.05} L ${r * 0.18} ${r * 0.62}`}
              fill="none"
              stroke={SNAKE_PAL.moltenGold}
              strokeWidth={2.5 + molten * 2.5}
              strokeLinecap="round"
            />
          </g>
        ) : null}
        <circle cx={0} cy={0} r={r} fill={`url(#${id}shade)`} />
      </g>
      {/* Atmosphere rim highlight + bold dark outline */}
      <path
        d={`M ${-r * 0.74} ${-r * 0.56} A ${r * 0.95} ${r * 0.95} 0 0 1 ${r * 0.32} ${-r * 0.88}`}
        fill="none"
        stroke={molten > 0.4 ? SNAKE_PAL.moltenGold : '#8CD6FF'}
        strokeWidth={3.5}
        strokeLinecap="round"
        opacity={0.78}
      />
      <circle cx={0} cy={0} r={r} fill="none" stroke={SNAKE_PAL.outline} strokeWidth={OUTLINE} />
      {label ? <BrandChip x={0} y={r + 36} t={t + 4} text={label} color={PALETTE.sky} /> : null}
    </g>
  );
};

/** Moon globe prop around (0, 0), radius ~80. Supports pp.label, pp.r, pp.glow. */
export const MoonProp: React.FC<PropProps> = ({ t, pp, id }) => {
  const r = typeof pp.r === 'number' ? pp.r : 76;
  const label = typeof pp.label === 'string' ? pp.label : '';
  const pop = pp.instant ? 1 : backOut(clamp(t / 7));
  const craters: [number, number, number][] = [
    [-0.32, -0.28, 0.19],
    [0.26, -0.18, 0.14],
    [-0.12, 0.34, 0.22],
    [0.36, 0.3, 0.11],
    [-0.45, 0.12, 0.1],
  ];

  return (
    <g transform={`scale(${pop})`}>
      <defs>
        <clipPath id={`${id}clip`}>
          <circle cx={0} cy={0} r={r} />
        </clipPath>
      </defs>
      <Glow x={0} y={0} r={r * 1.5} kind="cool" o={0.35} />
      <circle cx={0} cy={0} r={r} fill={SNAKE_PAL.moonBase} />
      <g clipPath={`url(#${id}clip)`}>
        <path
          d={`M ${r * 0.1} ${-r} A ${r} ${r} 0 0 1 ${r * 0.1} ${r} L ${r * 1.2} ${r} L ${r * 1.2} ${-r} Z`}
          fill={SNAKE_PAL.moonDark}
          opacity={0.72}
        />
        {craters.map(([cx, cy, cr], i) => (
          <g key={i}>
            <circle
              cx={cx * r}
              cy={cy * r}
              r={cr * r}
              fill={SNAKE_PAL.moonCrater}
              stroke={SNAKE_PAL.outline}
              strokeWidth={2.5}
            />
            <path
              d={`M ${(cx - cr * 0.65) * r} ${(cy - cr * 0.2) * r} A ${cr * r} ${cr * r} 0 0 1 ${(cx + cr * 0.5) * r} ${(cy - cr * 0.6) * r}`}
              fill="none"
              stroke="#C9D0E0"
              strokeWidth={2}
              opacity={0.65}
            />
          </g>
        ))}
      </g>
      <circle cx={0} cy={0} r={r} fill="none" stroke={SNAKE_PAL.outline} strokeWidth={OUTLINE} />
      {label ? <BrandChip x={0} y={r + 34} t={t + 4} text={label} color={PALETTE.cream} /> : null}
    </g>
  );
};

/** Coiled snake ball prop (no face!), overlapping scale bands & 4px dark outlines. */
export const CoilProp: React.FC<PropProps> = ({ t, pp, id }) => {
  const r = typeof pp.r === 'number' ? pp.r : 122;
  const label = typeof pp.label === 'string' ? pp.label : '';
  const molten = typeof pp.molten === 'number' ? pp.molten : 0;
  const stretchX = typeof pp.stretchX === 'number' ? pp.stretchX : 1;
  const stretchY = typeof pp.stretchY === 'number' ? pp.stretchY : 1;
  const pop = pp.instant ? 1 : backOut(clamp(t / 7));
  const breathe = 1 + 0.014 * Math.sin(t * 0.09);

  // Coiled tubular rings from top pole to bottom pole (zero face detail)
  const bands = [-0.66, -0.34, 0, 0.34, 0.66];
  const baseFill = molten > 0.5 ? '#5E241C' : SNAKE_PAL.scaleDeep;
  const midFill = molten > 0.5 ? SNAKE_PAL.moltenOrange : SNAKE_PAL.scaleMid;
  const rimCol = molten > 0.4 ? SNAKE_PAL.moltenGold : SNAKE_PAL.scaleHighlight;

  return (
    <g transform={`scale(${pop * stretchX * breathe} ${pop * stretchY / breathe})`}>
      <defs>
        <clipPath id={`${id}clip`}>
          <circle cx={0} cy={0} r={r} />
        </clipPath>
      </defs>
      <Glow x={0} y={0} r={r * 1.55} kind={molten > 0.4 ? 'warm' : 'cool'} o={0.42} />
      <circle cx={0} cy={0} r={r} fill={SNAKE_PAL.scaleDark} />
      <g clipPath={`url(#${id}clip)`}>
        {bands.map((by, idx) => {
          const y = by * r;
          const shift = Math.sin(t * 0.06 + idx * 1.1) * 5;
          const bandH = r * 0.36;
          return (
            <g key={idx} transform={`translate(${shift} 0)`}>
              <ellipse
                cx={0}
                cy={y}
                rx={r * 1.15}
                ry={bandH * 0.58}
                fill={idx % 2 === 0 ? midFill : baseFill}
                stroke={SNAKE_PAL.outline}
                strokeWidth={OUTLINE}
              />
              {/* Diamond scale chevrons along coil band */}
              {Array.from({ length: 7 }).map((_, k) => {
                const sx = (k - 3) * (r * 0.34) + (idx % 2) * (r * 0.14);
                return (
                  <polygon
                    key={k}
                    points={`${sx},${y - bandH * 0.25} ${sx + r * 0.12},${y} ${sx},${y + bandH * 0.25} ${sx - r * 0.12},${y}`}
                    fill={idx % 2 === 0 ? SNAKE_PAL.scaleBright : SNAKE_PAL.scaleMid}
                    opacity={0.48}
                    stroke={SNAKE_PAL.outline}
                    strokeWidth={2}
                  />
                );
              })}
              {/* Rim highlight along top ridge of each coil */}
              <path
                d={`M ${-r * 0.85} ${y - bandH * 0.38} Q 0 ${y - bandH * 0.62} ${r * 0.72} ${y - bandH * 0.32}`}
                fill="none"
                stroke={rimCol}
                strokeWidth={3}
                opacity={0.62}
                strokeLinecap="round"
              />
            </g>
          );
        })}
        {/* Spherical shadow side */}
        <path
          d={`M ${r * 0.2} ${-r} A ${r} ${r} 0 0 1 ${r * 0.2} ${r} L ${r * 1.2} ${r} L ${r * 1.2} ${-r} Z`}
          fill="#060A10"
          opacity={0.46}
        />
      </g>
      <circle cx={0} cy={0} r={r} fill="none" stroke={SNAKE_PAL.outline} strokeWidth={OUTLINE + 0.5} />
      {label ? <BrandChip x={0} y={r + 36} t={t + 4} text={label} color={PALETTE.green} /> : null}
    </g>
  );
};

/** Big counter / calendar card prop with gold digits counting up smoothly. */
export const CountCalProp: React.FC<PropProps> = ({ t, pp }) => {
  const target = typeof pp.n === 'number' ? pp.n : 162000000;
  const label = typeof pp.label === 'string' ? pp.label : 'IMPACT COUNT';
  const color = typeof pp.color === 'string' ? pp.color : PALETTE.gold;
  const instant = Boolean(pp.instant);
  const prog = instant ? 1 : easeOut(clamp(t / 24));
  const val = Math.round(target * prog);
  const txt = fmtNum(val);
  const pop = instant ? 1 : backOut(clamp(t / 7));
  const w = Math.max(360, txt.length * 36 + 90);
  const h = 136;
  const pulse = 0.55 + 0.45 * Math.sin(t * 0.25);

  return (
    <g transform={`scale(${pop})`}>
      <Glow x={0} y={0} r={w * 0.55} kind="warm" o={0.28} />
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={20}
        fill={SNAKE_PAL.cardBg}
        stroke={SNAKE_PAL.outline}
        strokeWidth={OUTLINE + 2}
      />
      <rect
        x={-w / 2 + 4}
        y={-h / 2 + 4}
        width={w - 8}
        height={h - 8}
        rx={17}
        fill="none"
        stroke={color}
        strokeWidth={2.5}
        opacity={0.85}
      />
      <circle cx={-w / 2 + 28} cy={-h / 2 + 26} r={7} fill={color} opacity={pulse} />
      <text
        x={0}
        y={-h / 2 + 34}
        textAnchor="middle"
        fontFamily={FONTS.ui}
        fontSize={22}
        letterSpacing={3}
        fill={PALETTE.cream}
        opacity={0.85}
      >
        {label}
      </text>
      <text
        x={0}
        y={34}
        textAnchor="middle"
        fontFamily={FONTS.ui}
        fontWeight={700}
        fontSize={52}
        letterSpacing={2}
        fill={color}
      >
        {txt}
      </text>
    </g>
  );
};

/** Jagged asteroid rock prop with optional entry flame cone. */
export const AsteroidProp: React.FC<PropProps> = ({ t, pp }) => {
  const r = typeof pp.r === 'number' ? pp.r : 64;
  const fire = pp.fire !== false;
  const rot = (typeof pp.rot === 'number' ? pp.rot : 0) + t * 0.6;
  const pop = pp.instant ? 1 : backOut(clamp(t / 6));
  const flicker = 1 + 0.12 * Math.sin(t * 0.65);

  return (
    <g transform={`scale(${pop})`}>
      {fire ? (
        <g transform={`scale(${flicker} 1)`}>
          <Glow x={-r * 0.4} y={0} r={r * 2.2} kind="warm" o={0.55} />
          <path
            d={`M ${r * 0.35} ${-r * 0.9} L ${-r * 3.1} ${-r * 0.18} L ${-r * 2.5} 0 L ${-r * 3.3} ${r * 0.25} L ${r * 0.35} ${r * 0.9} Z`}
            fill={SNAKE_PAL.moltenOrange}
            opacity={0.78}
          />
          <path
            d={`M ${r * 0.25} ${-r * 0.55} L ${-r * 1.9} 0 L ${r * 0.25} ${r * 0.55} Z`}
            fill={SNAKE_PAL.moltenGold}
            opacity={0.9}
          />
        </g>
      ) : null}
      <g transform={`rotate(${rot})`}>
        <polygon
          points={`${-r * 0.95},${-r * 0.28} ${-r * 0.52},${-r * 0.88} ${r * 0.26},${-r * 0.92} ${r * 0.94},${-r * 0.35} ${r * 0.86},${r * 0.45} ${r * 0.18},${r * 0.92} ${-r * 0.68},${r * 0.74} ${-r * 0.98},${r * 0.12}`}
          fill="#6E5D55"
          stroke={SNAKE_PAL.outline}
          strokeWidth={OUTLINE}
          strokeLinejoin="round"
        />
        <polygon
          points={`${-r * 0.1},${-r * 0.78} ${r * 0.72},${-r * 0.28} ${r * 0.68},${r * 0.38} ${r * 0.08},${r * 0.75} ${-r * 0.22},${r * 0.15}`}
          fill="#4A3D37"
          opacity={0.65}
        />
        <circle cx={-r * 0.32} cy={-r * 0.2} r={r * 0.2} fill="#463A34" stroke={SNAKE_PAL.outline} strokeWidth={2.5} />
        <circle cx={r * 0.28} cy={r * 0.26} r={r * 0.14} fill="#463A34" stroke={SNAKE_PAL.outline} strokeWidth={2.5} />
      </g>
    </g>
  );
};

/** Blue whale silhouette prop around (0, 0), facing right by default, ZERO face/eye detail. */
export const WhaleProp: React.FC<PropProps> = ({ t, pp }) => {
  const s = typeof pp.s === 'number' ? pp.s : 1;
  const fill = typeof pp.fill === 'string' ? pp.fill : '#236696';
  const pop = pp.instant ? 1 : backOut(clamp(t / 7));
  const tailBob = Math.sin(t * 0.12 + rnd(3, s) * 4) * 5;

  return (
    <g transform={`scale(${pop * s})`}>
      <path
        d={`M -165 ${-8 + tailBob} L -208 ${-38 + tailBob} Q -188 ${-6 + tailBob} -176 ${0 + tailBob} Q -188 ${10 + tailBob} -206 ${34 + tailBob} L -162 ${12 + tailBob} Q -95 26 20 32 Q 115 34 162 8 Q 178 -4 166 -20 Q 130 -40 40 -36 Q -65 -32 -165 ${-8 + tailBob} Z`}
        fill={fill}
        stroke={SNAKE_PAL.outline}
        strokeWidth={OUTLINE}
        strokeLinejoin="round"
      />
      {/* Dorsal ridge & clean ventral belly lines — zero eye or mouth */}
      <path d="M -98 -28 L -116 -42 L -112 -24 Z" fill={fill} stroke={SNAKE_PAL.outline} strokeWidth={3} strokeLinejoin="round" />
      <path d="M 15 24 Q 82 28 138 14" fill="none" stroke="#76B9E3" strokeWidth={3.5} opacity={0.65} strokeLinecap="round" />
      <path d="M 35 16 Q 90 19 135 8" fill="none" stroke="#76B9E3" strokeWidth={2.5} opacity={0.5} strokeLinecap="round" />
      <path
        d="M -2 24 L -32 54 Q -12 52 18 28 Z"
        fill="#1B4F75"
        stroke={SNAKE_PAL.outline}
        strokeWidth={3.2}
        strokeLinejoin="round"
      />
    </g>
  );
};

export const PROPS: Registry['props'] = {
  earth: EarthProp,
  moon: MoonProp,
  countcal: CountCalProp,
  coil: CoilProp,
  asteroid: AsteroidProp,
  whale: WhaleProp,
};
