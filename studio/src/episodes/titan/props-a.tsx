import React from 'react';
import { clamp, lerp, easeInOut, easeOut, backOut, rnd, settle } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { PALETTE, FONTS } from '../../brand';
import type { PropProps } from './render';

const INK = '#121019';

export const accentOf = (c?: unknown): string => {
  if (c === 'red') return PALETTE.red;
  if (c === 'cyan') return PALETTE.cyan;
  if (c === 'orange') return PALETTE.orange;
  if (c === 'green') return PALETTE.green;
  if (c === 'sky') return PALETTE.sky;
  return PALETTE.gold;
};

export const popScale = (t: number, pp: Record<string, unknown>): number =>
  lerp(0.65, 1, backOut(clamp(t / 8))) * Number(pp.s ?? 1);

export type DragonflyCraftProps = {
  t: number;
  rotors?: number; // 0 = still blades, 0..1 = spinning blur
  bareHubs?: boolean;
  lights?: number; // 0..1 front LED panel glow
  camsLit?: number; // 0..7 cyan camera lenses lit
  rimColor?: string;
  tilt?: number;
  id?: string;
};

/**
 * NASA Dragonfly rotorcraft vector rig: warm orange-gold car-sized hull, dark top deck,
 * white high-gain antenna dish, two skids, and four booms with eight coaxial dark blades.
 */
export const DragonflyCraft: React.FC<DragonflyCraftProps> = ({
  t,
  rotors = 0,
  bareHubs = false,
  lights = 0,
  camsLit = 0,
  rimColor = '#FFB56B',
  tilt = 0,
  id = 'dfly',
}) => {
  const booms: { mx: number; my: number; hx: number; hy: number; front: boolean; phase: number }[] = [
    { mx: -48, my: -14, hx: -118, hy: -26, front: false, phase: 0.2 },
    { mx: 52, my: -18, hx: 116, hy: -34, front: false, phase: 1.4 },
    { mx: -40, my: -4, hx: -102, hy: 10, front: true, phase: 2.6 },
    { mx: 48, my: -6, hx: 106, hy: 6, front: true, phase: 3.8 },
  ];

  const renderCoaxial = (ax: { mx: number; my: number; hx: number; hy: number; front: boolean; phase: number }, i: number) => {
    const spinAmt = clamp(rotors);
    const rotRate = 0.75 + spinAmt * 0.9;
    const wUpper = 46 * Math.abs(Math.cos(t * rotRate + ax.phase));
    const wLower = 46 * Math.abs(Math.cos(t * rotRate + ax.phase + 1.1));
    const blurO = spinAmt > 0.08 ? clamp((spinAmt - 0.08) / 0.5) * 0.34 : 0;

    return (
      <g key={`boom${i}`}>
        <line x1={ax.mx} y1={ax.my} x2={ax.hx} y2={ax.hy} stroke={INK} strokeWidth={12} strokeLinecap="round" />
        <line x1={ax.mx} y1={ax.my} x2={ax.hx} y2={ax.hy} stroke="#4C4A62" strokeWidth={5.5} strokeLinecap="round" />
        {/* Vertical coaxial shaft */}
        <line x1={ax.hx} y1={ax.hy + 6} x2={ax.hx} y2={ax.hy - 30} stroke={INK} strokeWidth={9} strokeLinecap="round" />
        <line x1={ax.hx} y1={ax.hy + 6} x2={ax.hx} y2={ax.hy - 30} stroke="#7A7E96" strokeWidth={3.5} strokeLinecap="round" />
        {bareHubs ? (
          <>
            <circle cx={ax.hx} cy={ax.hy - 11} r={7} fill="#8F96B0" stroke={INK} strokeWidth={3.5} />
            <circle cx={ax.hx} cy={ax.hy - 26} r={7} fill="#C6CEE2" stroke={INK} strokeWidth={3.5} />
          </>
        ) : (
          <>
            {/* Lower coaxial rotor */}
            {blurO > 0 ? (
              <g>
                <ellipse cx={ax.hx} cy={ax.hy - 11} rx={48} ry={9} fill="#DCE8FF" opacity={blurO} />
                <ellipse cx={ax.hx} cy={ax.hy - 11} rx={48} ry={9} fill="none" stroke="#FFF2D6" strokeWidth={2} strokeDasharray="16 12" opacity={blurO * 1.4} />
              </g>
            ) : null}
            <g transform={`translate(${ax.hx} ${ax.hy - 11})`}>
              <ellipse cx={0} cy={0} rx={Math.max(8, spinAmt > 0.15 ? wLower : 44)} ry={4.2} fill="#2B293D" stroke={INK} strokeWidth={3.5} />
              <circle cx={0} cy={0} r={5} fill="#8C93AD" stroke={INK} strokeWidth={3} />
            </g>
            {/* Upper coaxial rotor */}
            {blurO > 0 ? (
              <g>
                <ellipse cx={ax.hx} cy={ax.hy - 26} rx={50} ry={9.5} fill="#FFE8C2" opacity={blurO} />
                <ellipse cx={ax.hx} cy={ax.hy - 26} rx={50} ry={9.5} fill="none" stroke="#FFF4DE" strokeWidth={2} strokeDasharray="20 14" opacity={blurO * 1.5} />
              </g>
            ) : null}
            <g transform={`translate(${ax.hx} ${ax.hy - 26})`}>
              <ellipse cx={0} cy={0} rx={Math.max(8, spinAmt > 0.15 ? wUpper : 46)} ry={4.5} fill="#252336" stroke={INK} strokeWidth={3.5} />
              <circle cx={0} cy={0} r={5.5} fill="#DCE2F0" stroke={INK} strokeWidth={3} />
            </g>
          </>
        )}
      </g>
    );
  };

  // Seven science camera lens positions along the forward/side/belly foam-jacket windows
  const camSpots: [number, number][] = [
    [52, -4],
    [42, 4],
    [18, 6],
    [-12, 8],
    [-36, 4],
    [28, 18],
    [8, 22],
  ];

  const dishTilt = -16 + Math.sin(t / 28) * 2.5;

  return (
    <g transform={`rotate(${tilt})`}>
      {/* Back coaxial rotor booms */}
      {booms.filter((a) => !a.front).map((a, i) => renderCoaxial(a, i))}

      {/* Landing skids */}
      <g>
        <path d="M -52 18 L -64 46 M 38 18 L 52 46" stroke={INK} strokeWidth={11} strokeLinecap="round" />
        <path d="M -52 18 L -64 46 M 38 18 L 52 46" stroke="#53516A" strokeWidth={4.5} strokeLinecap="round" />
        <path d="M -86 44 Q -62 50 -36 46 L 68 46 Q 82 46 88 38" fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" />
        <path d="M -86 44 Q -62 50 -36 46 L 68 46 Q 82 46 88 38" fill="none" stroke="#6E728E" strokeWidth={4.5} strokeLinecap="round" />
      </g>

      {/* Rear MMRTG finned power pack */}
      <g transform="translate(-76 -2)">
        <rect x={-18} y={-14} width={28} height={28} rx={5} fill="#36344B" stroke={INK} strokeWidth={4} />
        {[-8, -2, 4, 10].map((fy, k) => (
          <line key={k} x1={-16} y1={fy} x2={6} y2={fy} stroke="#FF8A3D" strokeWidth={2.5} opacity={0.75} />
        ))}
      </g>

      {/* Main car-sized boxy lander body in warm orange-gold */}
      <path
        d="M -64 -20 L 42 -24 L 68 -8 L 64 20 L -56 22 L -68 6 Z"
        fill={`url(#${id}_hull)`}
        stroke={INK}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id={`${id}_hull`} x1="0" y1="-26" x2="0" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5A64E" />
          <stop offset="55%" stopColor="#DF7A2E" />
          <stop offset="100%" stopColor="#A64E18" />
        </linearGradient>
      </defs>
      {/* Orange rim light along top bevel & nose */}
      <path d="M -60 -19 L 41 -23 L 64 -8" fill="none" stroke={rimColor} strokeWidth={3} strokeLinecap="round" opacity={0.85} />
      {/* Hull panel seams */}
      <path d="M -18 -20 L -18 20 M 22 -21 L 22 19 M -56 2 L 60 2" stroke={INK} strokeWidth={2.5} opacity={0.55} />

      {/* Dark top instrument deck */}
      <path d="M -58 -20 L 38 -24 L 46 -12 L -52 -10 Z" fill="#252338" stroke={INK} strokeWidth={4} strokeLinejoin="round" />

      {/* High-gain round white antenna dish on top deck */}
      <g transform="translate(-14 -24)">
        <line x1={0} y1={4} x2={-4} y2={-20} stroke={INK} strokeWidth={8} strokeLinecap="round" />
        <line x1={0} y1={4} x2={-4} y2={-20} stroke="#8B91AC" strokeWidth={3} strokeLinecap="round" />
        <g transform={`translate(-4 -22) rotate(${dishTilt})`}>
          <ellipse cx={0} cy={3} rx={30} ry={10} fill="#B7C0D6" stroke={INK} strokeWidth={4} />
          <ellipse cx={0} cy={0} rx={30} ry={9} fill="#F6EFE3" stroke={INK} strokeWidth={4} />
          <line x1={0} y1={0} x2={0} y2={-11} stroke={INK} strokeWidth={3} />
          <circle cx={0} cy={-12} r={3.2} fill={PALETTE.gold} stroke={INK} strokeWidth={2} />
        </g>
      </g>

      {/* Seven science camera windows */}
      {camSpots.map(([cx, cy], idx) => {
        const lit = idx < Math.round(camsLit);
        const pulse = lit ? 0.8 + 0.2 * Math.sin(t / 6 + idx) : 0;
        return (
          <g key={`cam${idx}`} transform={`translate(${cx} ${cy})`}>
            <circle r={4.8} fill="#1B192B" stroke={INK} strokeWidth={2.5} />
            <circle r={2.8} fill={lit ? PALETTE.cyan : '#3D4866'} opacity={lit ? pulse : 0.75} />
            {lit ? <Glow x={0} y={0} r={14} kind="cool" o={0.55 * pulse} /> : null}
          </g>
        );
      })}

      {/* Front LED light panel */}
      <g transform="translate(65 -3)">
        <rect x={-4} y={-8} width={8} height={16} rx={2.5} fill="#252338" stroke={INK} strokeWidth={2.5} />
        <rect x={-2} y={-6} width={5} height={12} rx={1.5} fill={lights > 0.05 ? '#FFF2C6' : '#6A718B'} opacity={0.45 + 0.55 * clamp(lights)} />
        {lights > 0.05 ? <Glow x={4} y={0} r={38} kind="warm" o={0.75 * clamp(lights)} /> : null}
      </g>

      {/* Front coaxial rotor booms */}
      {booms.filter((a) => a.front).map((a, i) => renderCoaxial(a, i + 2))}
    </g>
  );
};

// ---------------------------------------------------------------- Props 1..17
const CounterProp: React.FC<PropProps> = ({ t, p, pp }) => {
  const from = Number(pp.from ?? 0);
  const to = Number(pp.to ?? 875);
  const col = accentOf(pp.color ?? 'gold');
  const val = Math.round(lerp(from, to, easeOut(clamp(p / 0.85))));
  const txt = val.toLocaleString('en-US');
  const label = String(pp.label ?? '');
  const s = popScale(t, pp);
  const w = Math.max(280, txt.length * 52 + 80);

  return (
    <g transform={`scale(${s})`}>
      <rect x={-w / 2} y={-78} width={w} height={156} rx={20} fill="#1E1B2E" stroke={INK} strokeWidth={4} />
      <rect x={-w / 2 + 12} y={-64} width={w - 24} height={92} rx={12} fill="#12101D" stroke={col} strokeWidth={2.5} opacity={0.9} />
      <line x1={-w / 2 + 14} y1={-18} x2={w / 2 - 14} y2={-18} stroke={INK} strokeWidth={2.5} opacity={0.7} />
      <Glow x={0} y={-18} r={110} kind={pp.color === 'cyan' ? 'cool' : pp.color === 'red' ? 'red' : 'warm'} o={0.28} />
      <text y={4} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={70} fill={PALETTE.cream} letterSpacing={3}>
        {txt}
      </text>
      {label ? (
        <text y={60} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={col} letterSpacing={3}>
          {label}
        </text>
      ) : null}
    </g>
  );
};

const ClockProp: React.FC<PropProps> = ({ t, p, pp }) => {
  const from = Number(pp.from ?? 0);
  const to = Number(pp.to ?? 1);
  const hours = lerp(from, to, easeInOut(clamp(p / 0.9)));
  const minAng = hours * 360;
  const hrAng = hours * 30;
  const s = popScale(t, pp);

  return (
    <g transform={`scale(${s})`}>
      {pp.glow ? <Glow x={0} y={0} r={150} kind="warm" o={0.55 + 0.15 * Math.sin(t / 8)} /> : null}
      <circle r={92} fill={PALETTE.cream} stroke={INK} strokeWidth={4} />
      <circle r={78} fill="none" stroke="#CBBFA9" strokeWidth={2} />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        const r0 = i % 3 === 0 ? 60 : 68;
        return (
          <line
            key={i}
            x1={Math.sin(a) * r0}
            y1={-Math.cos(a) * r0}
            x2={Math.sin(a) * 76}
            y2={-Math.cos(a) * 76}
            stroke={INK}
            strokeWidth={i % 3 === 0 ? 4 : 2.5}
            strokeLinecap="round"
          />
        );
      })}
      {/* Hour sweep */}
      <line
        x1={0}
        y1={8}
        x2={Math.sin((hrAng * Math.PI) / 180) * 44}
        y2={-Math.cos((hrAng * Math.PI) / 180) * 44}
        stroke="#463E58"
        strokeWidth={6}
        strokeLinecap="round"
      />
      {/* Main minute/indicator hand */}
      <line
        x1={0}
        y1={12}
        x2={Math.sin((minAng * Math.PI) / 180) * 62}
        y2={-Math.cos((minAng * Math.PI) / 180) * 62}
        stroke={PALETTE.orange}
        strokeWidth={5.5}
        strokeLinecap="round"
      />
      <circle r={8} fill={PALETTE.gold} stroke={INK} strokeWidth={3.5} />
    </g>
  );
};

const BarProp: React.FC<PropProps> = ({ t, p, pp }) => {
  const frac = clamp(Number(pp.frac ?? 0.8));
  const fillFrac = frac * easeOut(clamp(p / 0.78));
  const col = accentOf(pp.color ?? 'gold');
  const label = String(pp.label ?? '');
  const s = popScale(t, pp);
  const w = 340;

  return (
    <g transform={`scale(${s})`}>
      {label ? (
        <text x={-w / 2 + 4} y={-28} textAnchor="start" fontFamily={FONTS.ui} fontSize={24} fill={PALETTE.cream} letterSpacing={2.5}>
          {label}
        </text>
      ) : null}
      <rect x={-w / 2} y={-14} width={w} height={42} rx={12} fill="#1E1B2E" stroke={INK} strokeWidth={4} />
      <rect x={-w / 2 + 6} y={-8} width={Math.max(10, (w - 12) * fillFrac)} height={30} rx={8} fill={col} />
      <Glow x={-w / 2 + (w - 12) * fillFrac} y={7} r={55} kind={pp.color === 'cyan' ? 'cool' : pp.color === 'red' ? 'red' : 'warm'} o={0.45} />
    </g>
  );
};

const ArrowProp: React.FC<PropProps> = ({ t, p, pp }) => {
  const col = accentOf(pp.color ?? 'gold');
  const draw = easeOut(clamp(p / 0.65));
  const s = popScale(t, pp);
  const d = 'M -95 36 Q -10 -58 84 -12';
  const headS = backOut(clamp((p - 0.45) / 0.25));

  return (
    <g transform={`scale(${s})`}>
      <path d={d} fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" strokeDasharray="240" strokeDashoffset={240 * (1 - draw)} />
      <path d={d} fill="none" stroke={col} strokeWidth={7} strokeLinecap="round" strokeDasharray="240" strokeDashoffset={240 * (1 - draw)} />
      <g transform={`translate(84 -12) rotate(24) scale(${Math.max(0, headS)})`}>
        <polygon points="-14,-16 20,0 -14,16 -6,0" fill={col} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      </g>
    </g>
  );
};

const FlagProp: React.FC<PropProps> = ({ t, pp }) => {
  const bad = Boolean(pp.bad);
  const s = popScale(t, pp);
  const tw = 0.75 + 0.25 * Math.sin(t / 5);

  return (
    <g transform={`scale(${s})`}>
      <Glow x={0} y={0} r={105} kind={bad ? 'red' : 'cool'} o={0.45} />
      <circle r={54} fill={PALETTE.cream} stroke={INK} strokeWidth={4} />
      {bad ? (
        <path d="M -20 -20 L 20 20 M 20 -20 L -20 20" stroke={PALETTE.red} strokeWidth={10} strokeLinecap="round" />
      ) : (
        <path d="M -22 2 L -6 18 L 24 -16" fill="none" stroke={PALETTE.green} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      )}
      <g transform={`translate(44 -42) scale(${tw})`}>
        <path d="M 0 -14 L 3.5 -3.5 L 14 0 L 3.5 3.5 L 0 14 L -3.5 3.5 L -14 0 L -3.5 -3.5 Z" fill={PALETTE.gold} stroke={INK} strokeWidth={2.5} />
      </g>
    </g>
  );
};

const CalendarProp: React.FC<PropProps> = ({ t, pp }) => {
  const txt = String(pp.text ?? 'JUL 2028').slice(0, 8);
  const s = popScale(t, pp);
  const sway = Math.sin(t / 16) * 2;

  return (
    <g transform={`scale(${s}) rotate(${sway})`}>
      <rect x={-78} y={-68} width={156} height={140} rx={14} fill={PALETTE.cream} stroke={INK} strokeWidth={4} />
      <path d="M -78 -30 L 78 -30 L 78 -54 Q 78 -68 64 -68 L -64 -68 Q -78 -68 -78 -54 Z" fill={PALETTE.red} stroke={INK} strokeWidth={4} />
      {[-42, 42].map((rx, i) => (
        <rect key={i} x={rx - 6} y={-82} width={12} height={26} rx={5} fill="#8890A8" stroke={INK} strokeWidth={3.5} />
      ))}
      <text y={28} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={32} fill={PALETTE.pill}>
        {txt}
      </text>
      <line x1={-52} y1={48} x2={52} y2={48} stroke="#C4B9A3" strokeWidth={3} strokeLinecap="round" />
    </g>
  );
};

const MagnifierProp: React.FC<PropProps> = ({ t, pp }) => {
  const s = popScale(t, pp);
  const scan = Math.sin(t / 14) * 5;

  return (
    <g transform={`scale(${s}) rotate(${scan})`}>
      <line x1={38} y1={38} x2={92} y2={92} stroke={INK} strokeWidth={22} strokeLinecap="round" />
      <line x1={38} y1={38} x2={92} y2={92} stroke={PALETTE.cream} strokeWidth={12} strokeLinecap="round" />
      {pp.glow ? <Glow x={-8} y={-8} r={105} kind="cool" o={0.65 + 0.15 * Math.sin(t / 7)} /> : null}
      <circle cx={-8} cy={-8} r={60} fill="#9EEBFF" opacity={0.28} />
      <circle cx={-8} cy={-8} r={60} fill="none" stroke={PALETTE.cream} strokeWidth={11} />
      <circle cx={-8} cy={-8} r={65} fill="none" stroke={INK} strokeWidth={4} />
      <circle cx={-8} cy={-8} r={54} fill="none" stroke={INK} strokeWidth={3.5} />
      <path d="M -38 -28 A 34 34 0 0 1 -6 -44" fill="none" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.75} />
    </g>
  );
};

const RingProp: React.FC<PropProps> = ({ t, pp }) => {
  const s = Number(pp.s ?? 1);
  const cyc1 = (t % 30) / 30;
  const cyc2 = ((t + 15) % 30) / 30;

  return (
    <g transform={`scale(${s})`}>
      <Glow x={0} y={0} r={120} kind="cool" o={0.4 * (1 - cyc1)} />
      {[cyc1, cyc2].map((c, i) => (
        <circle
          key={i}
          r={24 + easeOut(c) * 86}
          fill="none"
          stroke={PALETTE.cyan}
          strokeWidth={4}
          opacity={(1 - c) * 0.9}
        />
      ))}
    </g>
  );
};

const ScaleProp: React.FC<PropProps> = ({ t, pp }) => {
  const s = popScale(t, pp);
  const label = String(pp.label ?? '');
  const tip = -13 + Math.sin(t / 12) * 3;

  return (
    <g transform={`scale(${s})`}>
      <path d="M -38 64 L 38 64 L 18 46 L -18 46 Z" fill={PALETTE.cream} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <line x1={0} y1={46} x2={0} y2={-48} stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <line x1={0} y1={46} x2={0} y2={-48} stroke={PALETTE.cream} strokeWidth={4.5} strokeLinecap="round" />
      <g transform={`translate(0 -44) rotate(${tip})`}>
        <line x1={-76} y1={0} x2={76} y2={0} stroke={INK} strokeWidth={9} strokeLinecap="round" />
        <line x1={-76} y1={0} x2={76} y2={0} stroke={PALETTE.cream} strokeWidth={4} strokeLinecap="round" />
        {[-72, 72].map((px, i) => (
          <g key={i} transform={`translate(${px} 0) rotate(${-tip})`}>
            <path d="M 0 0 L -22 46 M 0 0 L 22 46" stroke={PALETTE.cream} strokeWidth={3} />
            <path d="M -26 46 Q 0 64 26 46 Z" fill={PALETTE.gold} stroke={INK} strokeWidth={3.5} />
          </g>
        ))}
      </g>
      <circle cx={0} cy={-44} r={7} fill={PALETTE.gold} stroke={INK} strokeWidth={3.5} />
      {label ? (
        <text y={96} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={PALETTE.cream} letterSpacing={2}>
          {label}
        </text>
      ) : null}
    </g>
  );
};

const ProbeOldProp: React.FC<PropProps> = ({ t, pp }) => {
  const s = popScale(t, pp);
  const bob = Math.sin(t / 12) * 5;

  return (
    <g transform={`translate(0 ${bob}) scale(${s})`}>
      {pp.glow ? (
        <g transform="translate(0 38)">
          <Glow x={0} y={18} r={65} kind="warm" o={0.65} />
          <polygon points="-14,0 14,0 0,48" fill={PALETTE.orange} opacity={0.85} />
          <polygon points="-7,0 7,0 0,30" fill="#FFF3C4" />
        </g>
      ) : null}
      {/* Solar wings */}
      <rect x={-124} y={-14} width={76} height={28} rx={4} fill="#25345E" stroke={INK} strokeWidth={4} />
      <rect x={48} y={-14} width={76} height={28} rx={4} fill="#25345E" stroke={INK} strokeWidth={4} />
      <line x1={-86} y1={-14} x2={-86} y2={14} stroke="#5B78BA" strokeWidth={2.5} />
      <line x1={86} y1={-14} x2={86} y2={14} stroke="#5B78BA" strokeWidth={2.5} />
      {/* Gold foil box body */}
      <rect x={-34} y={-24} width={68} height={58} rx={6} fill={PALETTE.gold} stroke={INK} strokeWidth={4} />
      {/* Silver conical sunshield */}
      <polygon points="-46,-24 46,-24 22,-54 -22,-54" fill="#B6C0D4" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {/* Grey dish */}
      <ellipse cx={0} cy={-60} rx={24} ry={8} fill="#7B849C" stroke={INK} strokeWidth={4} />
    </g>
  );
};

const ThermoProp: React.FC<PropProps> = ({ t, pp }) => {
  const s = popScale(t, pp);
  const label = String(pp.label ?? '');
  const shim = 0.55 + 0.45 * Math.sin(t / 8);

  return (
    <g transform={`scale(${s})`}>
      <Glow x={0} y={64} r={75} kind="cool" o={0.42} />
      {/* Glass tube */}
      <rect x={-18} y={-105} width={36} height={156} rx={18} fill={PALETTE.cream} stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={66} r={32} fill={PALETTE.cream} stroke={INK} strokeWidth={4} />
      {/* Inner recessed slot & icy blue liquid sunk to bulb */}
      <rect x={-7} y={-90} width={14} height={145} rx={7} fill="#27314A" />
      <rect x={-7} y={32} width={14} height={36} rx={7} fill={PALETTE.cyan} />
      <circle cx={0} cy={66} r={22} fill={PALETTE.cyan} stroke={INK} strokeWidth={3} />
      {/* Tick marks */}
      {[-75, -50, -25, 0, 25].map((ty, i) => (
        <line key={i} x1={8} y1={ty} x2={16} y2={ty} stroke={INK} strokeWidth={3} strokeLinecap="round" />
      ))}
      {/* Frost crust */}
      <path d="M -22 10 L -14 2 L -20 -12 L -11 -22 M 18 -18 L 24 -8 L 16 4" fill="none" stroke="#9EEBFF" strokeWidth={4} strokeLinecap="round" opacity={shim} />
      {label ? (
        <text y={124} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={PALETTE.cyan} letterSpacing={2.5}>
          {label}
        </text>
      ) : null}
    </g>
  );
};

const DflyProp: React.FC<PropProps> = ({ t, pp, id }) => {
  const s = popScale(t, pp);
  const hover = Math.sin(t / 10) * 6;
  const spin = Boolean(pp.spin);
  const lights = Boolean(pp.lights);

  return (
    <g transform={`translate(0 ${hover}) scale(${s * 1.15})`}>
      <DragonflyCraft t={t} rotors={spin ? 1 : 0} lights={lights ? 1 : 0} camsLit={lights ? 7 : 0} id={id} />
    </g>
  );
};

const CamProp: React.FC<PropProps> = ({ t, p, pp }) => {
  const s = popScale(t, pp);
  const n = Math.max(1, Math.min(9, Math.round(Number(pp.n ?? 1))));
  const flash = Boolean(pp.flash);
  const flashAmt = flash ? Math.exp(-Math.pow((p - 0.4) * 14, 2)) : 0;

  const drawOne = (cx: number, cy: number, sc: number, key: number) => (
    <g key={key} transform={`translate(${cx} ${cy}) scale(${sc})`}>
      <rect x={-46} y={-36} width={92} height={72} rx={16} fill="#252338" stroke={INK} strokeWidth={4} />
      <circle cx={4} cy={0} r={24} fill={PALETTE.gold} stroke={INK} strokeWidth={3.5} />
      <circle cx={4} cy={0} r={18} fill={PALETTE.cyan} stroke={INK} strokeWidth={3} />
      <circle cx={-3} cy={-6} r={5.5} fill="#FFFFFF" opacity={0.75} />
      <circle cx={-32} cy={-20} r={4} fill={PALETTE.red} opacity={0.55 + 0.45 * Math.sin(t / 6 + key)} />
      {flashAmt > 0.05 ? <Glow x={4} y={0} r={95} kind="warm" o={flashAmt} /> : null}
    </g>
  );

  if (n === 1) {
    return (
      <g transform={`scale(${s * 1.35})`}>
        <Glow x={4} y={0} r={90} kind="cool" o={0.45} />
        {drawOne(0, 0, 1, 0)}
      </g>
    );
  }

  // Neat two-row grid when n > 4 so 7 or 9 camera modules fit cleanly inside frame
  const cols = n <= 4 ? n : Math.ceil(n / 2);
  const rows = n <= 4 ? 1 : 2;
  const gapX = n <= 4 ? 102 : 76;
  const gapY = 66;
  const modScale = n <= 4 ? 0.92 : 0.7;

  return (
    <g transform={`scale(${s})`}>
      {Array.from({ length: n }).map((_, i) => {
        const r = Math.floor(i / cols);
        const c = i % cols;
        const rowLen = r === rows - 1 ? n - r * cols : cols;
        const x = (c - (rowLen - 1) / 2) * gapX;
        const y = (r - (rows - 1) / 2) * gapY;
        const pop = backOut(clamp((t - i * 1.5) / 7));
        return drawOne(x, y, modScale * pop, i);
      })}
    </g>
  );
};

const PhoneProp: React.FC<PropProps> = ({ t, pp }) => {
  const s = popScale(t, pp);
  const dead = Boolean(pp.dead);
  const nosignal = Boolean(pp.nosignal);
  const blink = 0.55 + 0.45 * Math.sin(t / 5);

  return (
    <g transform={`scale(${s})`}>
      <rect x={-48} y={-88} width={96} height={176} rx={18} fill={PALETTE.cream} stroke={INK} strokeWidth={4} />
      <rect x={-38} y={-68} width={76} height={134} rx={10} fill="#181728" stroke={INK} strokeWidth={3} />
      {/* Camera dot on corner */}
      <circle cx={26} cy={-78} r={5} fill="#252338" stroke={INK} strokeWidth={2.5} />
      <circle cx={26} cy={-78} r={2} fill={PALETTE.cyan} />
      {dead ? (
        <g>
          <Glow x={0} y={0} r={80} kind="red" o={0.5 * blink} />
          <rect x={-20} y={-34} width={40} height={68} rx={6} fill="none" stroke={PALETTE.red} strokeWidth={4} />
          <rect x={-9} y={-42} width={18} height={8} rx={2} fill={PALETTE.red} />
          <rect x={-13} y={14} width={26} height={13} rx={2} fill={PALETTE.red} opacity={blink} />
        </g>
      ) : nosignal ? (
        <g>
          <Glow x={0} y={0} r={75} kind="red" o={0.4} />
          {[-20, -7, 6, 19].map((bx, i) => (
            <rect key={i} x={bx} y={14 - i * 12} width={8} height={14 + i * 12} rx={2} fill="#505673" />
          ))}
          <path d="M -22 -24 L 22 20 M 22 -24 L -22 20" stroke={PALETTE.red} strokeWidth={6} strokeLinecap="round" opacity={blink} />
        </g>
      ) : (
        <g>
          <circle cx={0} cy={-6} r={22} fill="none" stroke={PALETTE.cyan} strokeWidth={3.5} opacity={0.85} />
          <circle cx={0} cy={-6} r={8} fill={PALETTE.gold} />
        </g>
      )}
    </g>
  );
};

const ChuteProp: React.FC<PropProps> = ({ t, pp }) => {
  const s = popScale(t, pp) * (pp.small ? 0.65 : 1);
  const sway = Math.sin(t / 14) * 5;

  return (
    <g transform={`scale(${s}) rotate(${sway})`}>
      {/* Suspension lines */}
      {[-76, -38, 0, 38, 76].map((lx, i) => (
        <line key={i} x1={lx} y1={-12} x2={0} y2={92} stroke={PALETTE.cream} strokeWidth={2.5} opacity={0.85} />
      ))}
      {/* Orange and cream canopy gores */}
      <path d="M -86 -12 A 86 72 0 0 1 86 -12 Q 44 -20 0 -12 Q -44 -20 -86 -12 Z" fill={PALETTE.orange} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M -46 -14 Q -24 -84 0 -84 Q 24 -84 46 -14 Q 0 -22 -46 -14 Z" fill={PALETTE.cream} stroke={INK} strokeWidth={3.5} />
      <path d="M -18 -13 Q -10 -84 0 -84 Q 10 -84 18 -13 Z" fill={PALETTE.orange} stroke={INK} strokeWidth={3} />
    </g>
  );
};

const DiverProp: React.FC<PropProps> = ({ t, pp }) => {
  const s = popScale(t, pp);

  return (
    <g transform={`scale(${s})`}>
      <Glow x={0} y={-8} r={95} kind="cool" o={0.38} />
      {/* Rising cyan bubbles */}
      {[0, 1, 2, 3].map((i) => {
        const cyc = ((t * 0.8 + i * 16) % 64) / 64;
        const bx = -24 + rnd(21, i) * 54 + Math.sin(t / 8 + i) * 5;
        const by = -58 - cyc * 72;
        return <circle key={i} cx={bx} cy={by} r={4 + (i % 2) * 3} fill={PALETTE.cyan} stroke={INK} strokeWidth={2} opacity={1 - cyc} />;
      })}
      {/* Brass diving helmet */}
      <path d="M -52 54 L 52 54 L 40 34 L -40 34 Z" fill="#C4873B" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <circle cx={0} cy={-8} r={54} fill="#D99B48" stroke={INK} strokeWidth={4} />
      {/* Side ports */}
      <ellipse cx={-48} cy={-6} rx={10} ry={16} fill="#A36B2A" stroke={INK} strokeWidth={3.5} />
      <ellipse cx={48} cy={-6} rx={10} ry={16} fill="#A36B2A" stroke={INK} strokeWidth={3.5} />
      {/* Center round glass port */}
      <circle cx={0} cy={-8} r={26} fill="#8AE4FF" opacity={0.45} stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={-8} r={32} fill="none" stroke="#F0B965" strokeWidth={5} />
      <line x1={-16} y1={-8} x2={16} y2={-8} stroke={INK} strokeWidth={3} opacity={0.6} />
      <line x1={0} y1={-24} x2={0} y2={8} stroke={INK} strokeWidth={3} opacity={0.6} />
    </g>
  );
};

const CoffeeProp: React.FC<PropProps> = ({ t, pp }) => {
  const s = popScale(t, pp);

  return (
    <g transform={`scale(${s})`}>
      {/* Saucer */}
      <ellipse cx={0} cy={46} rx={78} ry={18} fill={PALETTE.cream} stroke={INK} strokeWidth={4} />
      <ellipse cx={0} cy={43} rx={48} ry={9} fill="#DDD3C2" />
      {/* Cup handle */}
      <path d="M 48 -8 C 82 -8 82 32 42 32" fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" />
      <path d="M 48 -8 C 82 -8 82 32 42 32" fill="none" stroke={PALETTE.cream} strokeWidth={6} strokeLinecap="round" />
      {/* Cup body */}
      <path d="M -52 -20 L 52 -20 L 40 36 Q 0 46 -40 36 Z" fill={PALETTE.cream} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {/* Rim & heaped dune of dark coffee grounds */}
      <ellipse cx={0} cy={-20} rx={52} ry={15} fill="#E7DEC9" stroke={INK} strokeWidth={3.5} />
      <path d="M -46 -20 Q -12 -52 0 -52 Q 14 -52 46 -20 Q 0 -10 -46 -20 Z" fill="#3C2318" stroke={INK} strokeWidth={3.5} />
      {[-18, -4, 12, 24, -10, 6].map((gx, i) => (
        <circle key={i} cx={gx} cy={-32 + (i % 3) * 5} r={2.2} fill="#7B4D35" opacity={0.7 + 0.3 * Math.sin(t / 10 + i)} />
      ))}
    </g>
  );
};

export const PROPS_A: Record<string, React.FC<PropProps>> = {
  counter: CounterProp,
  clock: ClockProp,
  bar: BarProp,
  arrow: ArrowProp,
  flag: FlagProp,
  calendar: CalendarProp,
  magnifier: MagnifierProp,
  ring: RingProp,
  scale: ScaleProp,
  _probe_old: ProbeOldProp,
  thermo: ThermoProp,
  dfly: DflyProp,
  cam: CamProp,
  phone: PhoneProp,
  chute: ChuteProp,
  diver: DiverProp,
  coffee: CoffeeProp,
};
