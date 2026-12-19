import React from 'react';
import { clamp, easeInOut, easeOut, rnd } from '../../engine/anim';
import { Glow, Dust } from '../../engine/light';
import { Rays, Stars } from '../../engine/kit';
import { GroundPlane, PALETTE, FONTS } from '../../brand';

export const INK = '#121019';
export const SKY_NAVY = PALETTE.space; // #080614

/** Extract numeric shot index from render.tsx id (e.g. "S12mid" -> 12). */
export const parseShotNum = (id: string): number => {
  const m = /\d+/.exec(id);
  return m ? parseInt(m[0], 10) : 1;
};

/** Helper to read typed sp fields with fallback. */
export const spStr = (sp: Record<string, unknown>, key: string, fb = ''): string =>
  typeof sp[key] === 'string' ? (sp[key] as string) : fb;
export const spNum = (sp: Record<string, unknown>, key: string, fb: number): number =>
  typeof sp[key] === 'number' && Number.isFinite(sp[key] as number) ? (sp[key] as number) : fb;
export const spBool = (sp: Record<string, unknown>, key: string, fb: boolean): boolean =>
  typeof sp[key] === 'boolean' ? (sp[key] as boolean) : fb;

/** Responsive safe-zone anchor coordinates for both 16:9 (1920x1080) and 9:16 (1080x1920). */
export const stageLayout = (W: number, H: number, ground: number) => {
  const vert = H > W;
  return {
    vert,
    // Primary focal prop / globe / clock zone: right flank in 16:9, upper-mid below text slots in 9:16
    heroX: vert ? W * 0.48 : W * 0.79,
    heroY: vert ? 840 : ground - 310,
    // Secondary flank clear of Pip (0.28..0.64) and Shorts right UI
    leftX: vert ? W * 0.16 : W * 0.13,
    rightX: vert ? W * 0.80 : W * 0.86,
    // Arc zone sitting above Pip's head (head top ~530 in 16:9, ~1090 in 9:16) and below top text slots
    arcCx: vert ? W * 0.48 : W * 0.54,
    arcBaseY: vert ? 1020 : ground - 160,
    arcRx: vert ? W * 0.34 : W * 0.33,
    arcRy: vert ? 280 : 370,
    skySafeTop: vert ? 650 : 235,
  };
};

/** Full-bleed vertical gradient sky covering zoom-outs and both 16:9 / 9:16 aspects. */
export const FullSky: React.FC<{
  id: string;
  W: number;
  H: number;
  top: string;
  mid: string;
  bot: string;
  horizonY: number;
}> = ({ id, W, H, top, mid, bot, horizonY }) => (
  <g>
    <defs>
      <linearGradient id={`${id}fsky`} x1="0" y1={-1200} x2="0" y2={horizonY + 120} gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor={top} />
        <stop offset="58%" stopColor={mid} />
        <stop offset="100%" stopColor={bot} />
      </linearGradient>
    </defs>
    <rect x={-1600} y={-1600} width={W + 3200} height={H + 3200} fill={`url(#${id}fsky)`} />
  </g>
);

/** Generous twinkling starfield covering both aspect ratios and camera pans. */
export const WideStars: React.FC<{ seed: number; W: number; horizonY: number; t: number; n?: number; o?: number }> = ({
  seed, W, horizonY, t, n = 90, o = 0.85,
}) => <Stars seed={seed} x0={-900} y0={-900} w={W + 1800} h={horizonY + 950} t={t} n={n} o={o} />;

/** Subtle atmospheric glow band along the horizon. */
export const HorizonBand: React.FC<{ id: string; W: number; y: number; h: number; color: string; o?: number }> = ({
  id, W, y, h, color, o = 0.35,
}) => (
  <g>
    <defs>
      <linearGradient id={`${id}hb`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={color} stopOpacity={0} />
        <stop offset="50%" stopColor={color} stopOpacity={o} />
        <stop offset="100%" stopColor={color} stopOpacity={0} />
      </linearGradient>
    </defs>
    <rect x={-1400} y={y - h / 2} width={W + 2800} height={h} fill={`url(#${id}hb)`} />
  </g>
);

/** Layered geometric hill ridge spanning full generous width with pale top rim. */
export const RidgeLine: React.FC<{
  W: number;
  baseY: number;
  amp: number;
  seed: number;
  fill: string;
  rim?: string;
  rimO?: number;
}> = ({ W, baseY, amp, seed, fill, rim, rimO = 0.45 }) => {
  const xStart = -1300;
  const xEnd = W + 1300;
  const step = 220;
  let d = `M ${xStart} ${baseY + 400} L ${xStart} ${baseY}`;
  let rimD = `M ${xStart} ${baseY}`;
  let i = 0;
  for (let x = xStart + step; x <= xEnd; x += step) {
    const y = baseY - (0.2 + 0.8 * rnd(seed, i)) * amp;
    d += ` L ${x} ${y}`;
    rimD += ` L ${x} ${y}`;
    i++;
  }
  d += ` L ${xEnd} ${baseY + 400} Z`;
  return (
    <g>
      <path d={d} fill={fill} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      {rim ? <path d={rimD} fill="none" stroke={rim} strokeWidth={3} opacity={rimO} /> : null}
    </g>
  );
};

/** Flat-vector geometric winter/northern rooftops with lit windows and dark 3.8px outlines. */
export const RooftopRow: React.FC<{
  W: number;
  ground: number;
  seed: number;
  fill: string;
  snowCap?: boolean;
  lit?: number;
  maxH?: number;
}> = ({ W, ground, seed, fill, snowCap = false, lit = 0.65, maxH = 140 }) => {
  const xStart = -900;
  const xEnd = W + 900;
  const items: React.ReactNode[] = [];
  let x = xStart;
  let i = 0;
  while (x < xEnd) {
    const bw = 90 + rnd(seed, i) * 110;
    const bh = 55 + rnd(seed + 1, i) * maxH;
    const peak = rnd(seed + 2, i) > 0.42 ? 22 + rnd(seed + 3, i) * 28 : 0;
    const topY = ground - bh;
    const roofPath = peak > 0
      ? `M ${x} ${ground + 10} L ${x} ${topY} L ${x + bw * 0.5} ${topY - peak} L ${x + bw} ${topY} L ${x + bw} ${ground + 10} Z`
      : `M ${x} ${ground + 10} L ${x} ${topY} L ${x + bw} ${topY} L ${x + bw} ${ground + 10} Z`;
    const cols = Math.max(1, Math.floor(bw / 38));
    const rows = Math.max(1, Math.floor(bh / 42));
    items.push(
      <g key={i}>
        <path d={roofPath} fill={fill} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
        {snowCap ? (
          <path
            d={peak > 0
              ? `M ${x - 2} ${topY + 2} L ${x + bw * 0.5} ${topY - peak} L ${x + bw + 2} ${topY + 2}`
              : `M ${x} ${topY + 2} L ${x + bw} ${topY + 2}`}
            fill="none"
            stroke="#DCE8FA"
            strokeWidth={5}
            strokeLinecap="round"
          />
        ) : null}
        {Array.from({ length: cols }).map((_, c) =>
          Array.from({ length: rows }).map((__, r) => {
            if (rnd(seed + 9, i * 17 + c * 5 + r) > lit) return null;
            return (
              <rect
                key={`${c}-${r}`}
                x={x + 14 + c * 34}
                y={topY + 14 + r * 36}
                width={14}
                height={18}
                rx={2}
                fill="#FFD17A"
                opacity={0.78}
              />
            );
          }),
        )}
      </g>,
    );
    x += bw - 4;
    i++;
  }
  return <g>{items}</g>;
};

/** Glowing sun orb in vector Jump style with dark outline, soft bloom, and rotating rays. */
export const SunOrb: React.FC<{
  x: number;
  y: number;
  r: number;
  t: number;
  rays?: boolean;
  glowO?: number;
  rayO?: number;
  color?: string;
  outline?: boolean;
}> = ({ x, y, r, t, rays = true, glowO = 0.65, rayO = 0.14, color = '#FFD26A', outline = true }) => (
  <g>
    <Glow x={x} y={y} r={r * 4.5} kind="warm" o={glowO} />
    {rays ? <Rays x={x} y={y} t={t} len={r * 14} n={12} o={rayO} color="#FFE4A0" /> : null}
    <circle
      cx={x}
      cy={y}
      r={r}
      fill={color}
      stroke={outline ? INK : undefined}
      strokeWidth={outline ? 3.5 : undefined}
    />
    <circle cx={x - r * 0.25} cy={y - r * 0.25} r={r * 0.28} fill="#FFF4D2" opacity={0.55} />
  </g>
);

/** Crisp vector dial clock with radial ticks, animated hands, and optional tag. */
export const DialClock: React.FC<{
  cx: number;
  cy: number;
  r: number;
  hour: number;
  minute: number;
  t: number;
  label?: string;
  dark?: boolean;
  accent?: string;
  sweepMin?: boolean;
}> = ({ cx, cy, r, hour, minute, t, label, dark = false, accent = PALETTE.gold, sweepMin = true }) => {
  const mVal = minute + (sweepMin ? (t * 0.15) % 4 : 0);
  const hDeg = ((hour % 12) + mVal / 60) * 30 - 90;
  const mDeg = mVal * 6 - 90;
  const sDeg = ((t * 6) % 360) - 90;
  const faceFill = dark ? '#14172C' : PALETTE.cream;
  const handFill = dark ? PALETTE.cream : INK;
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <Glow x={0} y={0} r={r * 1.9} kind={dark ? 'cool' : 'warm'} o={0.35} />
      <circle r={r + 10} fill={accent} stroke={INK} strokeWidth={4} />
      <circle r={r} fill={faceFill} stroke={INK} strokeWidth={3.5} />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * 30 * Math.PI) / 180;
        const inner = i % 3 === 0 ? r * 0.72 : r * 0.82;
        return (
          <line
            key={i}
            x1={Math.cos(a) * inner}
            y1={Math.sin(a) * inner}
            x2={Math.cos(a) * (r * 0.9)}
            y2={Math.sin(a) * (r * 0.9)}
            stroke={dark ? '#9BB2E0' : '#423E58'}
            strokeWidth={i % 3 === 0 ? 4 : 2.5}
            strokeLinecap="round"
          />
        );
      })}
      {/* Hour hand */}
      <line
        x1={0}
        y1={0}
        x2={Math.cos((hDeg * Math.PI) / 180) * (r * 0.52)}
        y2={Math.sin((hDeg * Math.PI) / 180) * (r * 0.52)}
        stroke={handFill}
        strokeWidth={6}
        strokeLinecap="round"
      />
      {/* Minute hand */}
      <line
        x1={0}
        y1={0}
        x2={Math.cos((mDeg * Math.PI) / 180) * (r * 0.76)}
        y2={Math.sin((mDeg * Math.PI) / 180) * (r * 0.76)}
        stroke={handFill}
        strokeWidth={4}
        strokeLinecap="round"
      />
      {/* Sweeping second needle */}
      <line
        x1={0}
        y1={0}
        x2={Math.cos((sDeg * Math.PI) / 180) * (r * 0.82)}
        y2={Math.sin((sDeg * Math.PI) / 180) * (r * 0.82)}
        stroke={accent}
        strokeWidth={2}
        strokeLinecap="round"
      />
      <circle r={6} fill={accent} stroke={INK} strokeWidth={2.5} />
      {label ? (
        <g transform={`translate(0 ${r + 34})`}>
          <rect x={-Math.max(66, label.length * 9.5 + 22)} y={-18} width={Math.max(132, label.length * 19 + 44)} height={36} rx={10} fill={PALETTE.pill} stroke={accent} strokeWidth={3} />
          <text y={7} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={accent}>
            {label}
          </text>
        </g>
      ) : null}
    </g>
  );
};

/** Tear-off calendar page card in cream with red/gold header and gentle paper flutter. */
export const CalendarCard: React.FC<{
  cx: number;
  cy: number;
  w?: number;
  h?: number;
  month: string;
  day: string;
  sub?: string;
  t: number;
  accent?: string;
}> = ({ cx, cy, w = 118, h = 128, month, day, sub, t, accent = '#E65347' }) => {
  const curl = 4 + Math.sin(t / 14) * 3;
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <rect x={-w / 2 + 5} y={-h / 2 + 7} width={w} height={h} rx={12} fill="#000" opacity={0.35} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={12} fill={PALETTE.cream} stroke={INK} strokeWidth={3.8} />
      <path
        d={`M ${-w / 2} ${-h / 2 + 12} Q ${-w / 2} ${-h / 2} ${-w / 2 + 12} ${-h / 2} L ${w / 2 - 12} ${-h / 2} Q ${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 12} L ${w / 2} ${-h / 2 + 36} L ${-w / 2} ${-h / 2 + 36} Z`}
        fill={accent}
        stroke={INK}
        strokeWidth={3.5}
      />
      {/* Twin binding rings */}
      <rect x={-w * 0.28} y={-h / 2 - 9} width={10} height={18} rx={4} fill="#D5DCF0" stroke={INK} strokeWidth={2.5} />
      <rect x={w * 0.28 - 10} y={-h / 2 - 9} width={10} height={18} rx={4} fill="#D5DCF0" stroke={INK} strokeWidth={2.5} />
      <text y={-h / 2 + 26} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={20} fill={PALETTE.cream}>
        {month}
      </text>
      <text y={14} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={44} fill={PALETTE.pill}>
        {day}
      </text>
      {sub ? (
        <text y={h / 2 - 14} textAnchor="middle" fontFamily={FONTS.ui} fontSize={16} fill={PALETTE.pill}>
          {sub}
        </text>
      ) : null}
      {/* Subtle corner page curl */}
      <polygon
        points={`${w / 2 - 16 - curl},${h / 2} ${w / 2},${h / 2 - 16 - curl} ${w / 2 - 16 - curl},${h / 2 - 16 - curl}`}
        fill="#D8CEBA"
        stroke={INK}
        strokeWidth={2}
      />
    </g>
  );
};

/**
 * Tilted Earth globe in flat vector Jump style: ocean, drifting continents, crisp day/night terminator,
 * axis rod, and optional angle wedge. Never has faces.
 */
export const EarthGlobe: React.FC<{
  id: string;
  cx: number;
  cy: number;
  r: number;
  tiltDeg: number;
  sunFrom?: 'right' | 'left';
  t: number;
  showAngle?: boolean;
  showEquator?: boolean;
  accent?: string;
}> = ({ id, cx, cy, r, tiltDeg, sunFrom = 'right', t, showAngle = true, showEquator = true, accent = PALETTE.gold }) => {
  const drift = ((t * 1.1) % (r * 2.4)) - r * 1.2;
  const clipId = `${id}egclip`;
  // Shadow covers the side opposite sunFrom (vertical terminator in world space, independent of tilt!)
  const darkSideD = sunFrom === 'right'
    ? `M 0 ${-r - 4} A ${r + 4} ${r + 4} 0 0 0 0 ${r + 4} L ${-r - 8} ${r + 8} L ${-r - 8} ${-r - 8} Z`
    : `M 0 ${-r - 4} A ${r + 4} ${r + 4} 0 0 1 0 ${r + 4} L ${r + 8} ${r + 8} L ${r + 8} ${-r - 8} Z`;
  const axisRad = (tiltDeg * Math.PI) / 180;
  const poleLen = r * 1.38;
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <defs>
        <clipPath id={clipId}>
          <circle cx={0} cy={0} r={r - 1} />
        </clipPath>
      </defs>
      <Glow x={0} y={0} r={r * 1.9} kind="cool" o={0.35} />
      {/* Vertical 0-deg reference dotted line */}
      {showAngle && Math.abs(tiltDeg) > 1 ? (
        <line x1={0} y1={-r * 1.48} x2={0} y2={r * 1.48} stroke="#6E82B5" strokeWidth={2.5} strokeDasharray="7 7" opacity={0.6} />
      ) : null}
      {/* Globe body */}
      <circle cx={0} cy={0} r={r} fill="#1E6DA8" />
      <g clipPath={`url(#${clipId})`}>
        {/* Rotating landmass layer rotated with planet tilt */}
        <g transform={`rotate(${tiltDeg})`}>
          <g transform={`translate(${drift} 0)`}>
            <path d={`M ${-r * 0.65} ${-r * 0.55} Q ${-r * 0.25} ${-r * 0.72} ${r * 0.05} ${-r * 0.35} Q ${-r * 0.1} ${-r * 0.05} ${-r * 0.45} ${-r * 0.12} Z`} fill="#43B58F" />
            <path d={`M ${-r * 0.2} ${r * 0.08} Q ${r * 0.12} ${r * 0.02} ${r * 0.22} ${r * 0.52} Q ${-r * 0.1} ${r * 0.72} ${-r * 0.28} ${r * 0.35} Z`} fill="#3DA382" />
            <path d={`M ${r * 0.48} ${-r * 0.45} Q ${r * 0.85} ${-r * 0.55} ${r * 0.92} ${-r * 0.15} Q ${r * 0.65} ${r * 0.08} ${r * 0.42} ${-r * 0.15} Z`} fill="#43B58F" />
            <path d={`M ${-r * 1.65} ${-r * 0.5} Q ${-r * 1.25} ${-r * 0.65} ${-r * 1.02} ${-r * 0.25} Q ${-r * 1.35} ${r * 0.05} ${-r * 1.62} ${-r * 0.1} Z`} fill="#43B58F" />
          </g>
          {/* Polar ice caps */}
          <ellipse cx={0} cy={-r * 0.92} rx={r * 0.42} ry={r * 0.16} fill="#E4EFFC" opacity={0.85} />
          <ellipse cx={0} cy={r * 0.92} rx={r * 0.42} ry={r * 0.16} fill="#E4EFFC" opacity={0.85} />
          {/* Equator line */}
          {showEquator ? (
            <line x1={-r} y1={0} x2={r} y2={0} stroke="#A8E2FF" strokeWidth={2.5} strokeDasharray="8 6" opacity={0.7} />
          ) : null}
        </g>
        {/* Crisp night-side terminator shadow (remains perpendicular to sun rays!) */}
        <path d={darkSideD} fill="#090B1C" opacity={0.62} />
      </g>
      {/* Atmosphere rim + 4px outline */}
      <circle cx={0} cy={0} r={r} fill="none" stroke="#85CEFF" strokeWidth={3} opacity={0.35} />
      <circle cx={0} cy={0} r={r} fill="none" stroke={INK} strokeWidth={4} />
      {/* Tilted axis rod */}
      <g transform={`rotate(${tiltDeg})`}>
        <line x1={0} y1={-poleLen} x2={0} y2={-r} stroke={accent} strokeWidth={5} strokeLinecap="round" />
        <line x1={0} y1={r} x2={0} y2={poleLen} stroke={accent} strokeWidth={5} strokeLinecap="round" />
        <circle cx={0} cy={-poleLen} r={6} fill={accent} stroke={INK} strokeWidth={2.5} />
        <circle cx={0} cy={poleLen} r={5} fill="#89A4D8" stroke={INK} strokeWidth={2.5} />
      </g>
      {/* Tilt angle arc indicator */}
      {showAngle && Math.abs(tiltDeg) > 1 ? (
        <path
          d={`M 0 ${-r * 1.24} A ${r * 1.24} ${r * 1.24} 0 0 ${tiltDeg > 0 ? 1 : 0} ${Math.sin(axisRad) * r * 1.24} ${-Math.cos(axisRad) * r * 1.24}`}
          fill="none"
          stroke={accent}
          strokeWidth={3.5}
          strokeLinecap="round"
        />
      ) : null}
    </g>
  );
};

/** Shimmering wavy northern aurora curtain ribbons. */
export const AuroraRibbon: React.FC<{ id: string; W: number; baseY: number; t: number; o?: number }> = ({
  id, W, baseY, t, o = 0.65,
}) => {
  const pts: string[] = [];
  const step = 120;
  for (let x = -400; x <= W + 400; x += step) {
    const y = baseY + Math.sin(x / 240 + t / 28) * 34 + Math.cos(x / 130 - t / 19) * 18;
    pts.push(`${x},${y}`);
  }
  const dTop = `M ${pts[0]} ` + pts.slice(1).map((p) => `L ${p}`).join(' ');
  const dRibbon = `${dTop} L ${W + 400} ${baseY - 190} L -400 ${baseY - 190} Z`;
  return (
    <g opacity={o} style={{ mixBlendMode: 'screen' }}>
      <defs>
        <linearGradient id={`${id}aur`} x1="0" y1={baseY - 190} x2="0" y2={baseY + 50} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7C4DFF" stopOpacity={0} />
          <stop offset="55%" stopColor="#35E0B0" stopOpacity={0.55} />
          <stop offset="88%" stopColor="#6BFFCE" stopOpacity={0.85} />
          <stop offset="100%" stopColor="#6BFFCE" stopOpacity={0} />
        </linearGradient>
      </defs>
      <path d={dRibbon} fill={`url(#${id}aur)`} filter="url(#blur6)" />
      <path d={dTop} fill="none" stroke="#8CFFE0" strokeWidth={4} opacity={0.55} filter="url(#blur6)" />
    </g>
  );
};

/** 24-hour horizontal daylight comparison bar with animated fill. */
export const DaylightBar: React.FC<{
  x: number;
  y: number;
  w: number;
  h?: number;
  dayHours: number;
  startHour?: number;
  t: number;
  label: string;
  valueText: string;
  color?: string;
  ghostHours?: number;
}> = ({ x, y, w, h = 28, dayHours, startHour = 8, t, label, valueText, color = PALETTE.gold, ghostHours }) => {
  const anim = easeOut(clamp((t + 4) / 18));
  const x0 = x + (startHour / 24) * w;
  const dw = Math.max(8, (dayHours / 24) * w * anim);
  return (
    <g>
      <rect x={x - 10} y={y - 34} width={w + 20} height={h + 46} rx={12} fill={PALETTE.pill} opacity={0.85} stroke="#2B3354" strokeWidth={2.5} />
      <text x={x} y={y - 10} fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.cream}>
        {label}
      </text>
      <text x={x + w} y={y - 10} textAnchor="end" fontFamily={FONTS.ui} fontWeight={700} fontSize={20} fill={color}>
        {valueText}
      </text>
      <rect x={x} y={y} width={w} height={h} rx={8} fill="#090B18" stroke={INK} strokeWidth={3} />
      {ghostHours ? (
        <rect
          x={x + ((12 - ghostHours / 2) / 24) * w}
          y={y + 3}
          width={(ghostHours / 24) * w}
          height={h - 6}
          rx={5}
          fill="#2D4A73"
          opacity={0.45}
        />
      ) : null}
      <rect x={x0} y={y + 3} width={dw} height={h - 6} rx={6} fill={color} />
    </g>
  );
};

/** Edge-only foreground silhouettes moving at 1.3x parallax without crossing Pip or text slots. */
export const EdgeSilhouettes: React.FC<{
  W: number;
  H: number;
  ground: number;
  fill?: string;
  kind?: 'pine' | 'stone' | 'leaf' | 'city' | 'ice';
  t?: number;
}> = ({ W, H, ground, fill = '#070812', kind = 'stone', t = 0 }) => {
  const sway = Math.sin(t / 24) * 8;
  if (kind === 'leaf') {
    return (
      <g>
        <g transform={`translate(-10 ${H * 0.16}) rotate(${sway * 0.5})`}>
          <ellipse cx={28} cy={0} rx={58} ry={22} fill={fill} stroke={INK} strokeWidth={3} />
          <ellipse cx={16} cy={46} rx={48} ry={18} fill={fill} stroke={INK} strokeWidth={3} />
        </g>
        <g transform={`translate(${W + 10} ${H * 0.22}) rotate(${-sway * 0.5})`}>
          <ellipse cx={-28} cy={0} rx={58} ry={22} fill={fill} stroke={INK} strokeWidth={3} />
          <ellipse cx={-18} cy={48} rx={44} ry={18} fill={fill} stroke={INK} strokeWidth={3} />
        </g>
      </g>
    );
  }
  if (kind === 'pine') {
    return (
      <g>
        <polygon points={`-40,${H + 40} -40,${ground - 90} ${54 + sway * 0.3},${ground - 40} 92,${H + 40}`} fill={fill} stroke={INK} strokeWidth={3} />
        <polygon points={`${W + 40},${H + 40} ${W + 40},${ground - 110} ${W - 56 - sway * 0.3},${ground - 45} ${W - 92},${H + 40}`} fill={fill} stroke={INK} strokeWidth={3} />
      </g>
    );
  }
  if (kind === 'ice') {
    return (
      <g>
        <polygon points={`-40,${H + 40} -40,${ground + 10} 68,${ground - 35} 115,${H + 40}`} fill={fill} stroke={INK} strokeWidth={3.5} />
        <polygon points={`${W + 40},${H + 40} ${W + 40},${ground + 15} ${W - 65},${ground - 45} ${W - 115},${H + 40}`} fill={fill} stroke={INK} strokeWidth={3.5} />
      </g>
    );
  }
  if (kind === 'city') {
    return (
      <g>
        <rect x={-50} y={ground - 40} width={110} height={H - ground + 140} fill={fill} stroke={INK} strokeWidth={3.5} />
        <rect x={W - 60} y={ground - 55} width={110} height={H - ground + 155} fill={fill} stroke={INK} strokeWidth={3.5} />
      </g>
    );
  }
  return (
    <g>
      <polygon points={`-50,${H + 40} -50,${ground + 20} 58,${ground + 8} 105,${H + 40}`} fill={fill} stroke={INK} strokeWidth={3.5} />
      <polygon points={`${W + 50},${H + 40} ${W + 50},${ground + 20} ${W - 58},${ground + 8} ${W - 105},${H + 40}`} fill={fill} stroke={INK} strokeWidth={3.5} />
    </g>
  );
};

/** Helper for smooth pulsing values without popping. */
export const pulse = (t: number, period = 30, min = 0.5, max = 1) =>
  min + (max - min) * (0.5 + 0.5 * Math.sin((t / period) * Math.PI * 2));

/** Standard GroundPlane wrapper with subtle ambient occlusion band. */
export const StageGround: React.FC<{ y: number; fill: string; rim?: string; W: number }> = ({
  y, fill, rim = '#D5DCF0', W,
}) => (
  <g>
    <GroundPlane y={y} fill={fill} rim={rim} />
    <rect x={-1200} y={y + 4} width={W + 2400} height={24} fill="#000" opacity={0.18} />
  </g>
);

export const DarkGroundDust: React.FC<{ t: number; seed: number; W: number; ground: number; o?: number }> = ({
  t, seed, W, ground, o = 0.45,
}) => <Dust t={t} seed={seed} x0={60} y0={Math.max(180, ground - 640)} w={W - 120} h={620} n={34} o={o} />;

export const smoothArcPt = (cx: number, baseY: number, rx: number, ry: number, u: number) => {
  const ang = Math.PI * (1 - clamp(u));
  return { x: cx + Math.cos(ang) * rx, y: baseY - Math.sin(ang) * ry };
};

export const arcPathD = (cx: number, baseY: number, rx: number, ry: number) =>
  `M ${cx - rx} ${baseY} A ${rx} ${ry} 0 0 1 ${cx + rx} ${baseY}`;

export const mixEase = (p: number) => easeInOut(clamp(p));
