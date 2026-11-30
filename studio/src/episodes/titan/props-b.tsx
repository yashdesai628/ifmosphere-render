import React from 'react';
import { clamp, lerp, easeOut, rnd } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { PALETTE, FONTS } from '../../brand';
import type { PropProps } from './render';
import { accentOf, popScale } from './props-a';

const INK = '#121019';

const RtgProp: React.FC<PropProps> = ({ t, pp }) => {
  const s = popScale(t, pp);
  const pulse = 0.58 + 0.28 * Math.sin(t / 7);

  return (
    <g transform={`scale(${s})`}>
      <Glow x={0} y={0} r={120} kind="warm" o={pulse} />
      {/* Eight cooling fins */}
      {[-52, -37, -22, -7, 7, 22, 37, 52].map((fy, i) => (
        <g key={i}>
          <rect x={-72} y={fy - 4} width={144} height={8} rx={3} fill="#4D5268" stroke={INK} strokeWidth={3} />
          <line x1={-66} y1={fy + 5} x2={66} y2={fy + 5} stroke={PALETTE.orange} strokeWidth={2.5} opacity={pulse} />
        </g>
      ))}
      {/* Main dark grey cylinder */}
      <rect x={-44} y={-64} width={88} height={128} rx={14} fill="#36394C" stroke={INK} strokeWidth={4} />
      <rect x={-36} y={-56} width={22} height={112} rx={8} fill="#51566E" opacity={0.6} />
      {/* Yellow radiation trefoil sticker */}
      <g transform="translate(8 -12)">
        <circle r={18} fill={PALETTE.gold} stroke={INK} strokeWidth={3} />
        <circle r={3.5} fill={INK} />
        {[0, 120, 240].map((a) => (
          <path key={a} transform={`rotate(${a})`} d="M -3 -5 L -8 -13 A 14 14 0 0 1 8 -13 L 3 -5 Z" fill={INK} />
        ))}
      </g>
    </g>
  );
};

const DrillProp: React.FC<PropProps> = ({ t, pp }) => {
  const s = popScale(t, pp);
  const spin = Boolean(pp.spin);
  const vib = spin ? Math.sin(t * 2.2) * 2.2 : Math.sin(t / 14) * 1.5;
  const fluteShift = spin ? (t * 2.5) % 14 : 0;

  return (
    <g transform={`scale(${s})`}>
      {/* Jointed grey arm */}
      <path d="M -68 -56 L -14 -42 L 0 -6" fill="none" stroke={INK} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M -68 -56 L -14 -42 L 0 -6" fill="none" stroke="#6E748E" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={-14} cy={-42} r={11} fill="#9BA2BC" stroke={INK} strokeWidth={3.5} />
      {/* Chuck & silver drill bit */}
      <g transform={`translate(${vib} 0)`}>
        <rect x={-14} y={-10} width={28} height={22} rx={4} fill="#464A60" stroke={INK} strokeWidth={3.5} />
        <polygon points="-9,12 9,12 0,74" fill="#D2D9EA" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
        {[18, 32, 46, 60].map((y0, i) => {
          const yy = y0 + fluteShift * 0.4;
          if (yy > 66) return null;
          const hw = lerp(8, 1.5, (yy - 12) / 62);
          return <line key={i} x1={-hw} y1={yy - 3} x2={hw} y2={yy + 3} stroke={INK} strokeWidth={2.5} />;
        })}
        {spin ? (
          <g stroke={PALETTE.cream} strokeWidth={2.5} opacity={0.7}>
            <path d="M -20 34 Q -26 40 -18 46" fill="none" />
            <path d="M 20 34 Q 26 40 18 46" fill="none" />
          </g>
        ) : null}
      </g>
      {/* Dust puffs at tip */}
      {[0, 1, 2, 3].map((i) => {
        const cyc = ((t * 0.7 + i * 11) % 36) / 36;
        const dx = (i % 2 === 0 ? -1 : 1) * (10 + cyc * 32);
        const dy = 72 - cyc * 16;
        return <circle key={i} cx={dx} cy={dy} r={6 + cyc * 8} fill="#B38968" opacity={0.65 * (1 - cyc)} />;
      })}
    </g>
  );
};

const SeismoProp: React.FC<PropProps> = ({ t, p, pp }) => {
  const s = popScale(t, pp);
  const drawP = easeOut(clamp(p / 0.75));
  let trace = 'M 32 14';
  for (let i = 1; i <= 26; i++) {
    const x = 32 + i * 5.2;
    const amp = i > 5 && i < 20 ? Math.sin(i * 1.4 + t * 0.35) * (14 - Math.abs(i - 12)) : Math.sin(i + t * 0.2) * 2;
    trace += ` L ${x.toFixed(1)} ${(14 + amp).toFixed(1)}`;
  }

  return (
    <g transform={`scale(${s})`}>
      {/* Three short legs */}
      <line x1={-34} y1={16} x2={-44} y2={38} stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <line x1={0} y1={18} x2={0} y2={42} stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <line x1={34} y1={16} x2={44} y2={38} stroke={INK} strokeWidth={8} strokeLinecap="round" />
      {/* Puck body */}
      <ellipse cx={0} cy={14} rx={48} ry={16} fill="#383B52" stroke={INK} strokeWidth={4} />
      <path d="M -48 14 L -48 -8 A 48 15 0 0 1 48 -8 L 48 14 A 48 16 0 0 1 -48 14 Z" fill="#D5A158" stroke={INK} strokeWidth={4} />
      <ellipse cx={0} cy={-8} rx={48} ry={14} fill={PALETTE.cream} stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={-8} r={10} fill={PALETTE.cyan} stroke={INK} strokeWidth={3} />
      {/* Wavy seismograph line */}
      <path d={trace} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" strokeDasharray="240" strokeDashoffset={240 * (1 - drawP)} />
      <path d={trace} fill="none" stroke={PALETTE.cream} strokeWidth={3} strokeLinecap="round" strokeDasharray="240" strokeDashoffset={240 * (1 - drawP)} />
    </g>
  );
};

const LedProp: React.FC<PropProps> = ({ t, pp }) => {
  const s = popScale(t, pp);
  const uvOnly = Boolean(pp.uv);
  const bulbs: { x: number; col: string; kind: 'red' | 'warm' | 'cool'; isUv?: boolean }[] = [
    { x: -115, col: '#FF3648', kind: 'red' },
    { x: -69, col: '#FF9838', kind: 'warm' },
    { x: -23, col: '#FFF2C8', kind: 'warm' },
    { x: 23, col: '#6AE4FF', kind: 'cool' },
    { x: 69, col: '#6978FF', kind: 'cool' },
    { x: 115, col: '#B56BFF', kind: 'cool', isUv: true },
  ];

  return (
    <g transform={`scale(${s})`}>
      <rect x={-148} y={-34} width={296} height={68} rx={18} fill="#252338" stroke={INK} strokeWidth={4} />
      {bulbs.map((b, i) => {
        const wave = 0.65 + 0.35 * Math.sin(t / 6 - i * 0.9);
        const strength = uvOnly ? (b.isUv ? 1 : 0.16) : wave;
        return (
          <g key={i} transform={`translate(${b.x} 0)`}>
            <Glow x={0} y={0} r={uvOnly && b.isUv ? 78 : 42} kind={b.kind} o={0.62 * strength} />
            <circle r={17} fill={b.col} stroke={INK} strokeWidth={3.5} opacity={0.3 + 0.7 * strength} />
            <circle cx={-5} cy={-5} r={4.5} fill="#FFFFFF" opacity={0.75 * strength} />
          </g>
        );
      })}
    </g>
  );
};

const SaturnProp: React.FC<PropProps> = ({ t, pp }) => {
  const s = popScale(t, pp);
  const tilt = -20 + Math.sin(t / 28) * 1.5;

  return (
    <g transform={`scale(${s}) rotate(${tilt})`}>
      <Glow x={0} y={0} r={140} kind="warm" o={0.28} />
      {/* Back ring half */}
      <path d="M -126 0 A 126 34 0 0 1 126 0" fill="none" stroke={INK} strokeWidth={24} />
      <path d="M -126 0 A 126 34 0 0 1 126 0" fill="none" stroke={PALETTE.cream} strokeWidth={16} />
      <path d="M -104 0 A 104 26 0 0 1 104 0" fill="none" stroke="#D5BC8B" strokeWidth={5} />
      {/* Planet globe */}
      <circle r={58} fill="#F2CF88" stroke={INK} strokeWidth={4} />
      <path d="M -52 -16 Q 0 -6 52 -16 M -56 8 Q 0 18 56 8 M -44 30 Q 0 38 44 30" fill="none" stroke="#C79B52" strokeWidth={4} opacity={0.65} />
      {/* Front ring half */}
      <path d="M -126 0 A 126 34 0 0 0 126 0" fill="none" stroke={INK} strokeWidth={24} strokeLinecap="round" />
      <path d="M -126 0 A 126 34 0 0 0 126 0" fill="none" stroke={PALETTE.cream} strokeWidth={16} strokeLinecap="round" />
      <path d="M -104 0 A 104 26 0 0 0 104 0" fill="none" stroke="#D5BC8B" strokeWidth={5} />
    </g>
  );
};

const EarthProp: React.FC<PropProps> = ({ t, pp, id }) => {
  const s = popScale(t, pp);
  const drift = (t * 0.4) % 40;

  return (
    <g transform={`scale(${s})`}>
      <defs>
        <clipPath id={`${id}_clip`}>
          <circle r={68} />
        </clipPath>
      </defs>
      <Glow x={0} y={0} r={115} kind="cool" o={0.35} />
      <circle r={68} fill="#2A74C8" stroke={INK} strokeWidth={4} />
      <g clipPath={`url(#${id}_clip)`}>
        {/* Green continents */}
        <path d="M -46 -32 Q -10 -44 6 -18 Q 22 4 -14 26 Q -48 16 -46 -32 Z" fill="#46B87A" stroke={INK} strokeWidth={3} />
        <path d="M 22 -40 Q 58 -24 52 18 Q 30 42 18 14 Q 14 -14 22 -40 Z" fill="#46B87A" stroke={INK} strokeWidth={3} />
        {/* Cloud swirls */}
        <g transform={`translate(${drift - 18} 0)`} opacity={0.85}>
          <rect x={-38} y={-24} width={44} height={9} rx={4.5} fill="#F4F8FF" />
          <rect x={4} y={14} width={48} height={10} rx={5} fill="#F4F8FF" />
        </g>
      </g>
      <circle r={68} fill="none" stroke={INK} strokeWidth={4} />
    </g>
  );
};

const MoonProp: React.FC<PropProps> = ({ t, pp }) => {
  const s = popScale(t, pp);

  return (
    <g transform={`scale(${s})`}>
      <circle r={64} fill="#AEB6C8" stroke={INK} strokeWidth={4} />
      <path d="M 16 -60 A 64 64 0 0 1 16 60 A 50 64 0 0 0 16 -60 Z" fill="#828BA0" opacity={0.65} />
      {[
        [-22, -18, 13],
        [18, 16, 16],
        [-14, 28, 9],
        [24, -22, 8],
      ].map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="#858EA3" stroke={INK} strokeWidth={3} />
      ))}
    </g>
  );
};

const TitanballProp: React.FC<PropProps> = ({ t, pp }) => {
  const s = popScale(t, pp);
  const pulse = 0.55 + 0.15 * Math.sin(t / 12);

  return (
    <g transform={`scale(${s})`}>
      <Glow x={0} y={0} r={126} kind="warm" o={pulse} />
      <circle r={78} fill="#FF9F43" opacity={0.22} />
      <circle r={66} fill="#E68834" stroke={INK} strokeWidth={4} />
      <ellipse cx={-12} cy={-16} rx={36} ry={18} fill="#F8B562" opacity={0.45} />
      <circle r={72} fill="none" stroke="#FFBC6E" strokeWidth={3.5} opacity={0.65} />
    </g>
  );
};

const SunProp: React.FC<PropProps> = ({ t, pp }) => {
  const dim = Boolean(pp.dim);
  const s = popScale(t, pp) * (dim ? 0.56 : 1);
  const rot = t * 0.4;

  return (
    <g transform={`scale(${s})`} opacity={dim ? 0.72 : 1}>
      <Glow x={0} y={0} r={dim ? 95 : 150} kind="warm" o={dim ? 0.35 : 0.75} />
      <g transform={`rotate(${rot})`}>
        {Array.from({ length: 12 }).map((_, i) => (
          <line
            key={i}
            transform={`rotate(${i * 30})`}
            x1={0}
            y1={-56}
            x2={0}
            y2={-74}
            stroke={dim ? '#E9E2C8' : PALETTE.gold}
            strokeWidth={5}
            strokeLinecap="round"
          />
        ))}
      </g>
      <circle r={46} fill={dim ? '#EAE5D4' : '#FFE066'} stroke={INK} strokeWidth={4} />
    </g>
  );
};

const CarProp: React.FC<PropProps> = ({ t, pp }) => {
  const s = popScale(t, pp);
  const bob = Math.sin(t / 8) * 1.5;

  return (
    <g transform={`translate(0 ${bob}) scale(${s})`}>
      {/* Car body */}
      <path
        d="M -118 22 L -114 -4 L -78 -10 L -48 -42 L 38 -42 L 74 -8 L 116 0 L 118 22 Z"
        fill={PALETTE.cream}
        stroke={INK}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      {/* Windows */}
      <polygon points="-66,-10 -44,-33 -4,-33 -4,-10" fill="#2A314A" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <polygon points="6,-10 6,-33 34,-33 60,-10" fill="#2A314A" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      {/* Wheels */}
      {[-66, 68].map((wx, i) => (
        <g key={i} transform={`translate(${wx} 24)`}>
          <circle r={22} fill="#252336" stroke={INK} strokeWidth={4} />
          <circle r={9} fill={PALETTE.cream} stroke={INK} strokeWidth={3} />
        </g>
      ))}
    </g>
  );
};

const GrainProp: React.FC<PropProps> = ({ t, pp }) => {
  const s = popScale(t, pp);
  const grains: [number, number, number][] = [
    [-46, -12, 24],
    [-8, -28, 28],
    [38, -14, 25],
    [-22, 16, 22],
    [20, 18, 26],
  ];

  return (
    <g transform={`scale(${s})`}>
      {grains.map(([gx, gy, gr], i) => (
        <g key={i} transform={`translate(${gx} ${gy + Math.sin(t / 12 + i) * 1.5})`}>
          <circle r={gr} fill="#46281A" stroke={INK} strokeWidth={4} />
          <circle cx={-gr * 0.3} cy={-gr * 0.3} r={gr * 0.24} fill="#8B583E" opacity={0.8} />
        </g>
      ))}
      {/* 1 mm scale bar */}
      <g transform="translate(0 64)">
        <line x1={-48} y1={0} x2={48} y2={0} stroke={PALETTE.cream} strokeWidth={3.5} />
        <line x1={-48} y1={-8} x2={-48} y2={8} stroke={PALETTE.cream} strokeWidth={3.5} />
        <line x1={48} y1={-8} x2={48} y2={8} stroke={PALETTE.cream} strokeWidth={3.5} />
        <text y={28} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={PALETTE.cream} letterSpacing={2}>
          1 MM
        </text>
      </g>
    </g>
  );
};

const PlaylistProp: React.FC<PropProps> = ({ t, pp, id }) => {
  const s = popScale(t, pp);
  const scroll = (t * 1.6) % 34;

  return (
    <g transform={`scale(${s})`}>
      <defs>
        <clipPath id={`${id}_list`}>
          <rect x={-72} y={-28} width={144} height={110} rx={6} />
        </clipPath>
      </defs>
      <rect x={-86} y={-96} width={172} height={192} rx={16} fill={PALETTE.cream} stroke={INK} strokeWidth={4} />
      {/* Play header */}
      <circle cx={-48} cy={-60} r={18} fill={PALETTE.orange} stroke={INK} strokeWidth={3.5} />
      <polygon points="-53,-68 -53,-52 -39,-60" fill={PALETTE.cream} />
      <rect x={-20} y={-68} width={84} height={8} rx={4} fill={PALETTE.pill} />
      <rect x={-20} y={-52} width={58} height={6} rx={3} fill="#7B748B" />
      {/* Long scrolling tracks */}
      <g clipPath={`url(#${id}_list)`}>
        {Array.from({ length: 12 }).map((_, i) => {
          const yy = -18 + i * 24 - scroll;
          return (
            <g key={i} transform={`translate(0 ${yy})`}>
              <circle cx={-58} cy={0} r={4} fill={i % 3 === 0 ? PALETTE.orange : '#888099'} />
              <rect x={-44} y={-4} width={72 + (i % 3) * 16} height={8} rx={4} fill="#36324A" opacity={0.85} />
            </g>
          );
        })}
      </g>
    </g>
  );
};

const TagProp: React.FC<PropProps> = ({ t, pp }) => {
  const s = popScale(t, pp);
  const col = accentOf(pp.color ?? 'gold');
  const txt = String(pp.text ?? 'CH4 + C2H6').slice(0, 12);
  const sway = Math.sin(t / 13) * 4;
  const w = Math.max(180, txt.length * 18 + 58);

  return (
    <g transform={`scale(${s}) rotate(${sway})`}>
      <line x1={0} y1={-90} x2={0} y2={-32} stroke={col} strokeWidth={4} strokeLinecap="round" />
      <path
        d={`M ${-w / 2} -24 L ${w / 2 - 22} -24 L ${w / 2} 0 L ${w / 2 - 22} 24 L ${-w / 2} 24 Z`}
        fill={PALETTE.cream}
        stroke={INK}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <circle cx={0} cy={-30} r={7} fill={PALETTE.pill} stroke={INK} strokeWidth={3} />
      <line x1={-w / 2 + 22} y1={14} x2={w / 2 - 34} y2={14} stroke={col} strokeWidth={4} strokeLinecap="round" />
      <text x={-8} y={5} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={24} fill={PALETTE.pill} letterSpacing={1.5}>
        {txt}
      </text>
    </g>
  );
};

const ParkaProp: React.FC<PropProps> = ({ t }) => {
  // Overlay drawn in PipLocal space (head centre 0,-176, r 62): never cover face, hoodie/shoes remain visible
  return (
    <g>
      {/* Fur-trimmed hood halo framing outer rim of head */}
      <path
        d="M -68 -136 A 74 74 0 1 1 68 -136"
        fill="none"
        stroke={INK}
        strokeWidth={24}
        strokeLinecap="round"
      />
      <path
        d="M -68 -136 A 74 74 0 1 1 68 -136"
        fill="none"
        stroke={PALETTE.orange}
        strokeWidth={16}
        strokeLinecap="round"
      />
      <path
        d="M -63 -140 A 67 67 0 1 1 63 -140"
        fill="none"
        stroke={PALETTE.cream}
        strokeWidth={8}
        strokeLinecap="round"
      />
      {/* Puffy open-front winter parka panels over shoulders (center stays open for hoodie/drawstrings) */}
      <path
        d="M -50 -108 Q -58 -68 -52 -24 L -18 -24 Q -22 -68 -20 -106 Z"
        fill={PALETTE.orange}
        stroke={INK}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <path
        d="M 50 -108 Q 58 -68 52 -24 L 18 -24 Q 22 -68 20 -106 Z"
        fill={PALETTE.orange}
        stroke={INK}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <path d="M -52 -66 L -20 -66 M 20 -66 L 52 -66" stroke={INK} strokeWidth={3} />
      {/* Three tiny white breath puffs rising from mouth area */}
      {[0, 1, 2].map((i) => {
        const cyc = ((t * 0.9 + i * 11) % 33) / 33;
        const bx = 56 + cyc * 32 + Math.sin(t / 5 + i) * 4;
        const by = -164 - cyc * 36;
        return (
          <circle
            key={i}
            cx={bx}
            cy={by}
            r={4.5 + cyc * 5}
            fill={PALETTE.cream}
            opacity={0.75 * (1 - cyc)}
          />
        );
      })}
    </g>
  );
};

const EuropaProp: React.FC<PropProps> = ({ t, pp, id }) => {
  const s = popScale(t, pp);

  return (
    <g transform={`scale(${s})`}>
      <defs>
        <clipPath id={`${id}_clip`}>
          <circle r={66} />
        </clipPath>
      </defs>
      <Glow x={0} y={0} r={115} kind="cool" o={0.38} />
      <circle r={66} fill="#ECEFF6" stroke={INK} strokeWidth={4} />
      <g clipPath={`url(#${id}_clip)`}>
        <ellipse cx={-22} cy={-26} rx={30} ry={18} fill="#D9C6A8" opacity={0.55} />
        <ellipse cx={26} cy={30} rx={34} ry={16} fill="#D6BE9C" opacity={0.5} />
        <ellipse cx={34} cy={-34} rx={16} ry={10} fill="#E2D2B8" opacity={0.6} />
        <path d="M -66 -30 L -40 -24 L -18 -30 L 6 -20 L 30 -26 L 66 -14" fill="none" stroke="#A8624A" strokeWidth={2.2} strokeLinejoin="round" />
        <path d="M -60 18 L -34 10 L -12 16 L 14 6 L 40 12 L 66 2" fill="none" stroke="#A8624A" strokeWidth={2} strokeLinejoin="round" />
        <path d="M -30 -60 L -24 -36 L -32 -8 L -20 18 L -26 48" fill="none" stroke="#B87358" strokeWidth={1.6} strokeLinejoin="round" opacity={0.85} />
        <path d="M 22 -62 L 14 -34 L 24 -6 L 16 30 L 26 60" fill="none" stroke="#B87358" strokeWidth={1.6} strokeLinejoin="round" opacity={0.85} />
        <path d="M -50 40 L -28 34 L -6 44 L 20 38" fill="none" stroke="#C08468" strokeWidth={1.3} opacity={0.75} />
        <path d="M -8 -52 L 10 -46 L 30 -52 L 48 -44" fill="none" stroke="#C08468" strokeWidth={1.3} opacity={0.75} />
      </g>
      <circle r={66} fill="none" stroke={INK} strokeWidth={4} />
    </g>
  );
};

const GlowdotProp: React.FC<PropProps> = ({ t, pp }) => {
  const s = Number(pp.s ?? 1);
  const dots: [number, number, number][] = [
    [-64, 8, 4.5],
    [-28, -14, 5.5],
    [12, 10, 4],
    [46, -6, 6],
    [72, 16, 4.5],
    [-8, 22, 3.8],
    [24, -22, 4.2],
  ];

  return (
    <g transform={`scale(${s})`}>
      {dots.map(([dx, dy, r], i) => {
        const tw = 0.55 + 0.45 * Math.sin(t / 7 + i * 1.4);
        return (
          <g key={i} transform={`translate(${dx} ${dy})`}>
            <Glow x={0} y={0} r={24} kind="cool" o={0.65 * tw} />
            <circle r={r} fill={i % 2 === 0 ? PALETTE.cyan : '#C38BFF'} opacity={tw} />
          </g>
        );
      })}
    </g>
  );
};

export const PROPS_B: Record<string, React.FC<PropProps>> = {
  rtg: RtgProp,
  drill: DrillProp,
  seismo: SeismoProp,
  led: LedProp,
  saturn: SaturnProp,
  earth: EarthProp,
  moon: MoonProp,
  titanball: TitanballProp,
  sun: SunProp,
  car: CarProp,
  grain: GrainProp,
  playlist: PlaylistProp,
  tag: TagProp,
  parka: ParkaProp,
  europa: EuropaProp,
  glowdot: GlowdotProp,
};
