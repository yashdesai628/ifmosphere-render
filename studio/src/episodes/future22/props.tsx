// Recurring flat-vector props for Future22 (Jump treatment: 3.5-4 px dark outlines, Glow blooms, smooth t/p motion).
// Props draw around (0, 0) at scale 1 and read pp for per-shot parameters.
import React from 'react';
import { clamp, easeOut, backOut } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { BrandChip, PALETTE, FONTS } from '../../brand';
import type { PropProps, Registry } from './render';

const INK = '#121019';
const CYAN = '#39E5FF';
const GOLD = '#F2B33D';
const AMBER = '#FFB15A';
const RED = '#FF4D5A';
const CREAM = '#F6EFE3';

export type ShipVariantProps = {
  t: number;
  p: number;
  id: string;
  label?: string;
  burn?: number;
  angle?: number;
  shield?: boolean;
  wireframe?: boolean;
};

/** Sleek starship with glowing cyan/amber engines and optional wireframe/shield variants. */
export const ShipVisual: React.FC<ShipVariantProps> = ({
  t,
  id,
  label,
  burn = 1,
  angle = -14,
  shield = false,
  wireframe = false,
}) => {
  const pop = backOut(clamp(t / 10));
  const hover = Math.sin(t / 11) * 5;
  const flicker = 0.8 + 0.2 * Math.sin(t * 0.9);
  const plumeLen = (48 + 26 * flicker) * burn;
  return (
    <g transform={`translate(0 ${hover}) rotate(${angle}) scale(${pop})`}>
      {burn > 0.05 && !wireframe ? (
        <g>
          <Glow x={-96} y={0} r={95 * burn} kind="cool" o={0.55 * flicker} />
          <path
            d={`M -68 -16 Q ${-68 - plumeLen * 0.55} -22 ${-74 - plumeLen} 0 Q ${-68 - plumeLen * 0.55} 22 -68 16 Z`}
            fill={CYAN}
            opacity={0.45 * flicker}
          />
          <path
            d={`M -66 -9 Q ${-66 - plumeLen * 0.4} -12 ${-68 - plumeLen * 0.68} 0 Q ${-66 - plumeLen * 0.4} 12 -66 9 Z`}
            fill={CREAM}
            opacity={0.85 * flicker}
          />
        </g>
      ) : null}
      {/* Fins */}
      <polygon
        points="-54,-18 -82,-54 -22,-22"
        fill={wireframe ? 'none' : '#1E2440'}
        stroke={wireframe ? CYAN : INK}
        strokeWidth={wireframe ? 2.5 : 4}
        strokeDasharray={wireframe ? '6 5' : undefined}
        strokeLinejoin="round"
      />
      <polygon
        points="-54,18 -82,54 -22,22"
        fill={wireframe ? 'none' : '#1E2440'}
        stroke={wireframe ? CYAN : INK}
        strokeWidth={wireframe ? 2.5 : 4}
        strokeDasharray={wireframe ? '6 5' : undefined}
        strokeLinejoin="round"
      />
      {/* Engine nozzle */}
      <polygon
        points="-72,-18 -56,-22 -56,22 -72,18"
        fill={wireframe ? 'none' : '#2E3558'}
        stroke={wireframe ? CYAN : INK}
        strokeWidth={wireframe ? 2.5 : 4}
      />
      {/* Main sleek fuselage */}
      <path
        d="M -60 -24 C -10 -32 55 -24 106 0 C 55 24 -10 32 -60 24 Z"
        fill={wireframe ? 'none' : '#29304E'}
        stroke={wireframe ? CYAN : INK}
        strokeWidth={wireframe ? 2.5 : 4}
        strokeDasharray={wireframe ? '8 5' : undefined}
      />
      {!wireframe ? (
        <>
          <path d="M -52 -6 L 78 -6 L 92 0 L 78 6 L -52 6 Z" fill={CYAN} opacity={0.85} />
          <path d="M -45 -22 C 0 -28 45 -21 82 -7" stroke="#6E82B8" strokeWidth={3} fill="none" opacity={0.65} />
          {/* Cockpit canopy */}
          <path d="M 28 -14 C 52 -14 70 -7 78 0 C 70 7 52 14 28 14 Z" fill="#131930" stroke={INK} strokeWidth={3.5} />
          <path d="M 36 -8 C 52 -8 64 -4 69 0" stroke={CREAM} strokeWidth={3} fill="none" opacity={0.75} strokeLinecap="round" />
        </>
      ) : null}
      {shield ? (
        <path
          d="M 78 -68 C 142 -42 142 42 78 68"
          fill="none"
          stroke={CYAN}
          strokeWidth={4.5}
          opacity={0.55 + 0.25 * Math.sin(t / 4)}
          strokeLinecap="round"
        />
      ) : null}
      {label ? (
        <g transform={`translate(0 68)`}>
          <BrandChip x={0} y={0} t={t} text={label} color={PALETTE.cyan} />
        </g>
      ) : null}
      <defs>
        <linearGradient id={`${id}hull`} x1="0" y1="-30" x2="0" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B456D" />
          <stop offset="100%" stopColor="#1B213A" />
        </linearGradient>
      </defs>
    </g>
  );
};

export type ClockVariantProps = {
  t: number;
  p: number;
  r?: number;
  speed?: number;
  accent?: string;
  label?: string;
  countText?: string;
  cracked?: boolean;
};

/** Twin clock dial with rotating hands, glowing rim ring, and crisp digital readout. */
export const ClockVisual: React.FC<ClockVariantProps> = ({
  t,
  r = 76,
  speed = 1,
  accent = GOLD,
  label,
  countText,
  cracked = false,
}) => {
  const pop = backOut(clamp(t / 8));
  const secAng = t * 4.2 * speed;
  const minAng = t * 0.48 * speed;
  return (
    <g transform={`scale(${pop})`}>
      <Glow x={0} y={0} r={r * 1.9} kind={accent === RED ? 'red' : accent === CYAN ? 'cool' : 'warm'} o={0.45} />
      <circle r={r + 10} fill="none" stroke={accent} strokeWidth={3} opacity={0.38} strokeDasharray="10 7" />
      <circle r={r} fill="#14112B" stroke={INK} strokeWidth={4} />
      <circle r={r - 6} fill="none" stroke={accent} strokeWidth={4} opacity={0.9} />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        const inner = i % 3 === 0 ? r - 20 : r - 14;
        return (
          <line
            key={i}
            x1={Math.cos(a) * inner}
            y1={Math.sin(a) * inner}
            x2={Math.cos(a) * (r - 8)}
            y2={Math.sin(a) * (r - 8)}
            stroke={i % 3 === 0 ? CREAM : accent}
            strokeWidth={i % 3 === 0 ? 3.5 : 2}
            strokeLinecap="round"
          />
        );
      })}
      {cracked ? (
        <path
          d={`M ${-r * 0.35} ${-r * 0.65} L ${-r * 0.08} ${-r * 0.15} L ${r * 0.18} ${r * 0.1} L ${r * 0.45} ${r * 0.65}`}
          stroke={RED}
          strokeWidth={3.5}
          fill="none"
          strokeLinecap="round"
        />
      ) : null}
      <line x1={0} y1={0} x2={0} y2={-r * 0.56} transform={`rotate(${minAng})`} stroke={CREAM} strokeWidth={5} strokeLinecap="round" />
      <line x1={0} y1={0} x2={0} y2={-r * 0.74} transform={`rotate(${secAng})`} stroke={accent} strokeWidth={3.5} strokeLinecap="round" />
      <circle r={6} fill={accent} stroke={INK} strokeWidth={2.5} />
      {label ? (
        <text y={-r - 20} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.cream} letterSpacing={2}>
          {label}
        </text>
      ) : null}
      {countText ? (
        <g transform={`translate(0 ${r + 30})`}>
          <rect x={-74} y={-20} width={148} height={38} rx={10} fill="#0E0B1D" stroke={accent} strokeWidth={2.5} />
          <text y={6} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={22} fill={PALETTE.gold}>
            {countText}
          </text>
        </g>
      ) : null}
    </g>
  );
};

/** Peeling calendar block with flying pages fluttering outward. */
export const CalendarVisual: React.FC<{ t: number; p: number; yearLabel?: string; pages?: number }> = ({
  t,
  p,
  yearLabel = 'YEAR 01',
  pages = 4,
}) => {
  const pop = backOut(clamp(t / 9));
  return (
    <g transform={`scale(${pop})`}>
      <rect x={-64} y={-54} width={128} height={124} rx={12} fill="#1B1733" stroke={INK} strokeWidth={4} />
      <rect x={-56} y={-48} width={112} height={110} rx={8} fill={CREAM} stroke={INK} strokeWidth={3.5} />
      <rect x={-56} y={-48} width={112} height={28} rx={6} fill={RED} stroke={INK} strokeWidth={3} />
      <circle cx={-30} cy={-48} r={6} fill={GOLD} stroke={INK} strokeWidth={2.5} />
      <circle cx={30} cy={-48} r={6} fill={GOLD} stroke={INK} strokeWidth={2.5} />
      <rect x={-46} y={-12} width={92} height={42} rx={6} fill="#141028" stroke={INK} strokeWidth={2.5} />
      <text y={17} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={22} fill={PALETTE.cream}>
        {yearLabel}
      </text>
      {Array.from({ length: pages }).map((_, i) => {
        const phase = (p * 1.4 + i * 0.24) % 1;
        const fx = easeOut(phase) * (95 + i * 24);
        const fy = -20 - Math.sin(phase * Math.PI) * 58 + phase * 42;
        const rot = phase * (38 + i * 14);
        const op = Math.sin(phase * Math.PI);
        return (
          <g key={i} transform={`translate(${fx} ${fy}) rotate(${rot}) scale(${1 - phase * 0.3})`} opacity={op}>
            <rect x={-26} y={-28} width={52} height={58} rx={5} fill={CREAM} stroke={INK} strokeWidth={3} />
            <rect x={-26} y={-28} width={52} height={12} rx={4} fill={AMBER} stroke={INK} strokeWidth={2.5} />
          </g>
        );
      })}
    </g>
  );
};

/** Flat-vector Earth globe with atmospheric Glow, continents, and drifting cloud bands. */
export const EarthVisual: React.FC<{ t: number; id: string; r?: number; shrink?: number; pin?: boolean }> = ({
  t,
  id,
  r = 90,
  shrink = 1,
  pin = false,
}) => {
  const pop = backOut(clamp(t / 10));
  const cloudShift = (t * 0.8) % (r * 1.4);
  return (
    <g transform={`scale(${pop * shrink})`}>
      <defs>
        <clipPath id={`${id}clip`}>
          <circle cx={0} cy={0} r={r} />
        </clipPath>
      </defs>
      <Glow x={0} y={0} r={r * 1.85} kind="cool" o={0.5} />
      <circle r={r} fill="#1E5EA8" stroke={INK} strokeWidth={4} />
      <g clipPath={`url(#${id}clip)`}>
        <path
          d={`M ${-r * 0.72} ${-r * 0.35} Q ${-r * 0.2} ${-r * 0.65} ${r * 0.1} ${-r * 0.2} Q ${r * 0.28} ${r * 0.05} ${-r * 0.1} ${r * 0.45} Q ${-r * 0.5} ${r * 0.25} ${-r * 0.72} ${-r * 0.35} Z`}
          fill="#2FB7A6"
          stroke={INK}
          strokeWidth={2.5}
        />
        <path
          d={`M ${r * 0.28} ${-r * 0.55} Q ${r * 0.72} ${-r * 0.35} ${r * 0.62} ${r * 0.25} Q ${r * 0.28} ${r * 0.12} ${r * 0.28} ${-r * 0.55} Z`}
          fill="#3CC4A8"
          stroke={INK}
          strokeWidth={2.5}
        />
        <g transform={`translate(${cloudShift - r * 0.7} 0)`} opacity={0.45}>
          <rect x={-r * 0.4} y={-r * 0.42} width={r * 0.9} height={10} rx={5} fill={CREAM} />
          <rect x={-r * 0.2} y={r * 0.22} width={r * 0.8} height={9} rx={4.5} fill={CREAM} />
        </g>
        <path d={`M ${r * 0.18} ${-r} A ${r} ${r} 0 0 1 ${r * 0.18} ${r} A ${r * 0.78} ${r} 0 0 0 ${r * 0.18} ${-r} Z`} fill="#0B1330" opacity={0.42} />
      </g>
      <circle r={r} fill="none" stroke={CYAN} strokeWidth={3} opacity={0.65} />
      {pin ? (
        <g transform={`translate(${-r * 0.22} ${-r * 0.32}) scale(${1 + 0.08 * Math.sin(t / 5)})`}>
          <path d="M 0 0 C -14 -20 -14 -38 0 -38 C 14 -38 14 -20 0 0 Z" fill={RED} stroke={INK} strokeWidth={3} />
          <circle cx={0} cy={-24} r={5} fill={CREAM} />
        </g>
      ) : null}
    </g>
  );
};

/** Clean canine silhouette with collar and optional grey muzzle / faded memory variant (no eyes or mouth). */
export const DogVisual: React.FC<{ t: number; grey?: boolean; ghost?: boolean; facing?: 1 | -1 }> = ({
  t,
  grey = false,
  ghost = false,
  facing = 1,
}) => {
  const pop = backOut(clamp(t / 10));
  const tailWag = Math.sin(t / 4.5) * (ghost ? 4 : 18);
  const breathe = 1 + 0.025 * Math.sin(t / 9);
  const bodyFill = ghost ? '#24294A' : '#262038';
  const strokeCol = ghost ? CYAN : INK;
  return (
    <g transform={`scale(${facing * pop} ${pop})`} opacity={ghost ? 0.45 : 1}>
      <ellipse cx={0} cy={38} rx={48} ry={9} fill="#000" opacity={ghost ? 0.15 : 0.4} />
      {/* Wagging tail */}
      <path
        d="M -36 16 Q -58 2 -52 -16"
        transform={`rotate(${tailWag} -36 16)`}
        stroke={strokeCol}
        strokeWidth={10}
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M -36 16 Q -58 2 -52 -16"
        transform={`rotate(${tailWag} -36 16)`}
        stroke={bodyFill}
        strokeWidth={5}
        strokeLinecap="round"
        fill="none"
      />
      {/* Sitting dog silhouette */}
      <g transform={`scale(1 ${breathe})`}>
        <path
          d="M -38 34 C -42 8 -28 -10 -10 -16 L -4 -42 L 10 -60 L 22 -52 L 32 -54 L 46 -44 L 44 -34 L 26 -30 L 22 -14 L 26 34 L 12 34 L 10 6 L -12 24 L -10 34 Z"
          fill={bodyFill}
          stroke={strokeCol}
          strokeWidth={ghost ? 3 : 4}
          strokeDasharray={ghost ? '6 5' : undefined}
          strokeLinejoin="round"
        />
        {/* Ear silhouette */}
        <polygon points="4,-50 -4,-68 12,-54" fill={bodyFill} stroke={strokeCol} strokeWidth={3.5} strokeLinejoin="round" />
        {/* Grey muzzle highlight on aged variant */}
        {grey ? (
          <path d="M 24 -44 L 45 -43 L 43 -34 L 23 -32 Z" fill="#B5BFD6" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
        ) : null}
        {/* Collar + tag */}
        <path d="M -5 -22 L 22 -17" stroke={RED} strokeWidth={6} strokeLinecap="round" />
        <circle cx={21} cy={-12} r={4.5} fill={GOLD} stroke={INK} strokeWidth={2} />
      </g>
    </g>
  );
};

/** Golden boarding ticket with shimmer sweep and optional red stamp. */
export const TicketVisual: React.FC<{ t: number; label?: string; stamp?: string; cracked?: boolean; holo?: boolean }> = ({
  t,
  label = '1 YEAR PASS',
  stamp,
  cracked = false,
  holo = false,
}) => {
  const pop = backOut(clamp(t / 9));
  const shimmer = ((t * 5) % 340) - 170;
  return (
    <g transform={`rotate(${Math.sin(t / 15) * 2.5}) scale(${pop})`}>
      <Glow x={0} y={0} r={160} kind={holo ? 'cool' : 'warm'} o={0.42} />
      <path
        d="M -126 -54 L 126 -54 L 126 -16 A 16 16 0 0 0 126 16 L 126 54 L -126 54 L -126 16 A 16 16 0 0 0 -126 -16 Z"
        fill={holo ? '#162845' : GOLD}
        stroke={holo ? CYAN : INK}
        strokeWidth={4}
        strokeDasharray={holo ? '9 6' : undefined}
      />
      <line x1={62} y1={-46} x2={62} y2={46} stroke={holo ? CYAN : INK} strokeWidth={3} strokeDasharray="6 6" />
      <rect x={-110} y={-40} width={156} height={80} rx={8} fill="#12142B" stroke={holo ? CYAN : INK} strokeWidth={3} opacity={0.94} />
      <line x1={shimmer} y1={-50} x2={shimmer + 28} y2={50} stroke={CREAM} strokeWidth={10} opacity={0.28} />
      <text x={-32} y={-10} textAnchor="middle" fontFamily={FONTS.ui} fontSize={15} fill={PALETTE.cyan} letterSpacing={2}>
        EARTH DEPARTURE
      </text>
      <text x={-32} y={24} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={26} fill={PALETTE.gold}>
        {label}
      </text>
      {cracked ? (
        <path d="M -20 -54 L 6 -8 L -14 14 L 12 54" stroke={RED} strokeWidth={4} fill="none" strokeLinecap="round" />
      ) : null}
      {stamp ? (
        <g transform="translate(18 8) rotate(-14)">
          <rect x={-72} y={-19} width={144} height={38} rx={6} fill="#180814" opacity={0.85} stroke={RED} strokeWidth={3.5} />
          <text y={7} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={18} fill={PALETTE.red} letterSpacing={2}>
            {stamp}
          </text>
        </g>
      ) : null}
    </g>
  );
};

export const PROPS: Registry['props'] = {
  ship: ({ t, p, pp, id }) => (
    <ShipVisual
      t={t}
      p={p}
      id={id}
      label={pp.label as string | undefined}
      burn={(pp.burn as number | undefined) ?? 1}
      angle={(pp.angle as number | undefined) ?? -12}
      shield={Boolean(pp.shield)}
      wireframe={Boolean(pp.wireframe)}
    />
  ),
  clock: ({ t, p, pp }) => (
    <ClockVisual
      t={t}
      p={p}
      speed={(pp.speed as number | undefined) ?? 1}
      accent={(pp.color as string | undefined) ?? GOLD}
      countText={pp.n !== undefined ? String(pp.n) : undefined}
      cracked={Boolean(pp.cracked)}
    />
  ),
  calendar: ({ t, p, pp }) => (
    <CalendarVisual
      t={t}
      p={p}
      yearLabel={(pp.label as string | undefined) ?? 'YEAR 01'}
      pages={(pp.pages as number | undefined) ?? 4}
    />
  ),
  earth: ({ t, pp, id }) => (
    <EarthVisual
      t={t}
      id={id}
      shrink={(pp.shrink as number | undefined) ?? 1}
      pin={Boolean(pp.pin)}
    />
  ),
  dog: ({ t, pp }) => (
    <DogVisual
      t={t}
      grey={Boolean(pp.grey)}
      ghost={Boolean(pp.ghost)}
      facing={(pp.facing as 1 | -1 | undefined) ?? 1}
    />
  ),
  ticket: ({ t, pp }) => (
    <TicketVisual
      t={t}
      label={(pp.label as string | undefined) ?? '1 YEAR PASS'}
      stamp={pp.stamp as string | undefined}
      cracked={Boolean(pp.cracked)}
      holo={Boolean(pp.holo)}
    />
  ),
};
