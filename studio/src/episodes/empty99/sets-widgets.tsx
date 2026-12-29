import React from 'react';
import { clamp, easeOut, backOut, rnd } from '../../engine/anim';
import { Glow, Cone } from '../../engine/light';
import { BrandChip, FONTS, PALETTE } from '../../brand';
import { C, INK } from './sets-shared';

/** Pitched-roof townhouse / shopfront anchored at baseline y=0. */
export const TownHouse: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  t: number;
  seed?: number;
  wallColor?: string;
  roofColor?: string;
}> = ({ x, y, w = 104, h = 148, t, seed = 3, wallColor = '#2E2B48', roofColor = '#4B324C' }) => {
  const rows = Math.max(2, Math.floor((h - 46) / 34));
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y={-h} width={w} height={h} rx={4} fill={wallColor} stroke={INK} strokeWidth={4} />
      <polygon
        points={`${-w / 2 - 10},${-h} 0,${-h - 38} ${w / 2 + 10},${-h}`}
        fill={roofColor}
        stroke={INK}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      {/* Chimney */}
      <rect x={w * 0.18} y={-h - 34} width={16} height={24} fill="#362A3E" stroke={INK} strokeWidth={3.5} />
      {/* Warm windows */}
      {Array.from({ length: rows }).map((_, r) =>
        [-1, 1].map((col, c) => (
          <rect
            key={`${r}-${c}`}
            x={col * (w * 0.24) - 11}
            y={-h + 18 + r * 32}
            width={22}
            height={20}
            rx={3}
            fill={C.windowWarm}
            stroke={INK}
            strokeWidth={2.5}
            opacity={0.55 + 0.4 * Math.sin(t / 16 + seed + r * 2 + c)}
          />
        )),
      )}
      {/* Door */}
      <rect x={-13} y={-38} width={26} height={38} rx={3} fill="#5C3B35" stroke={INK} strokeWidth={3} />
      <circle cx={6} cy={-18} r={2.5} fill={C.windowWarm} />
    </g>
  );
};

/** Streetlamp post anchored at y=0, casting a soft warm cone & glow. */
export const StreetLamp: React.FC<{ x: number; y: number; h?: number; t: number; alert?: boolean }> = ({
  x, y, h = 210, t, alert = false,
}) => {
  const pulse = 0.88 + 0.12 * Math.sin(t / 11 + x * 0.01);
  return (
    <g transform={`translate(${x} ${y})`}>
      <line x1={0} y1={0} x2={0} y2={-h} stroke="#232036" strokeWidth={8} strokeLinecap="round" />
      <path d={`M 0 ${-h} Q 18 ${-h - 18} 36 ${-h - 6}`} fill="none" stroke="#232036" strokeWidth={6} strokeLinecap="round" />
      <rect x={26} y={-h - 8} width={22} height={12} rx={4} fill={alert ? C.alarmRed : C.windowWarm} stroke={INK} strokeWidth={3} />
      <Cone d={`M 26 ${-h + 4} L 48 ${-h + 4} L 125 6 L -50 6 Z`} o={0.2 * pulse} />
      <Glow x={37} y={-h - 2} r={115} kind={alert ? 'red' : 'warm'} o={0.55 * pulse} />
    </g>
  );
};

/** Stylized world-map card/projection with dissolving land mass and surviving glowing city pins. */
export const WorldMapGraphic: React.FC<{
  cx: number;
  cy: number;
  scale?: number;
  t: number;
  collapse?: number;
  grey?: boolean;
  flip?: number;
  chip?: string;
}> = ({ cx, cy, scale = 1, t, collapse = 0.45, grey = false, flip = 1, chip }) => {
  const w = 540;
  const h = 290;
  const landColor = grey ? '#485266' : C.landTeal;
  const landBright = grey ? '#5B677E' : C.landGreen;
  const landAlpha = clamp(1 - collapse * 0.78, 0.12, 1);
  const sink = collapse * 32;
  const pins: [number, number][] = [
    [-168, -44], [-145, -18], [-116, 48], [-22, -52], [4, -36],
    [22, 12], [78, -28], [134, -34], [156, -8], [174, 58],
  ];
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale * flip} ${scale})`}>
      <Glow x={0} y={0} r={280} kind="cool" o={0.4} />
      {/* Map sea plate */}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={22} fill="#0B1F3A" stroke={INK} strokeWidth={4} />
      <rect x={-w / 2 + 12} y={-h / 2 + 12} width={w - 24} height={h - 24} rx={14} fill="none" stroke="#3674A8" strokeWidth={2} opacity={0.45} />
      {/* Collapsing continents */}
      <g transform={`translate(0 ${sink}) scale(${1 - collapse * 0.22})`} opacity={landAlpha}>
        {/* Americas */}
        <path
          d="M -212 -84 L -132 -92 L -116 -38 L -150 -10 L -112 30 L -126 96 L -158 84 L -162 24 L -198 -24 Z"
          fill={landColor}
          stroke={INK}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        {/* Eurasia & Africa */}
        <path
          d="M -46 -84 L 182 -90 L 210 -40 L 166 12 L 106 2 L 62 -16 L 38 78 L 2 84 L -8 10 L -46 -18 Z"
          fill={landBright}
          stroke={INK}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        {/* Australia */}
        <path
          d="M 142 36 L 204 34 L 212 82 L 154 88 Z"
          fill={landColor}
          stroke={INK}
          strokeWidth={4}
          strokeLinejoin="round"
        />
      </g>
      {/* Dissolving coastal fragments drifting down into ocean */}
      {collapse > 0.1
        ? Array.from({ length: 14 }).map((_, i) => {
            const fx = -210 + rnd(17, i) * 420;
            const fy = -70 + rnd(23, i) * 140 + ((t * 0.8 + i * 19) % 46) * collapse;
            return (
              <rect
                key={i}
                x={fx}
                y={fy}
                width={10 + rnd(31, i) * 14}
                height={8 + rnd(37, i) * 10}
                rx={2}
                fill={C.landRim}
                opacity={0.55 * collapse * (1 - ((t * 0.8 + i * 19) % 46) / 46)}
              />
            );
          })
        : null}
      {/* Surviving glowing city pin beacons */}
      {pins.map(([px, py], i) => {
        const pulse = 1 + 0.25 * Math.sin(t / 8 + i);
        return (
          <g key={i} transform={`translate(${px} ${py})`}>
            <circle r={11 * pulse} fill={C.grainGold} opacity={0.28} />
            <circle r={5.5} fill={C.windowWarm} stroke={INK} strokeWidth={2.5} />
          </g>
        );
      })}
      {chip ? <BrandChip x={0} y={h / 2 + 30} t={t + 6} text={chip} color={PALETTE.gold} /> : null}
    </g>
  );
};

/** Golden grain sack in world space with 4px outline. */
export const WorldGrainSack: React.FC<{ x: number; y: number; scale?: number; t: number; dim?: boolean }> = ({
  x, y, scale = 1, t, dim = false,
}) => (
  <g transform={`translate(${x} ${y + Math.sin(t / 15 + x) * 2}) scale(${scale})`} opacity={dim ? 0.5 : 1}>
    <path
      d="M -20 -44 L 20 -44 L 11 -26 C 34 -14 42 16 34 40 C 28 48 -28 48 -34 40 C -42 16 -34 -14 -11 -26 Z"
      fill={C.grainGold}
      stroke={INK}
      strokeWidth={4}
      strokeLinejoin="round"
    />
    <path d="M 5 -26 C 24 -14 32 16 26 40 C 20 46 3 46 3 46 C 10 20 8 -10 5 -26 Z" fill={C.grainDark} opacity={0.65} />
    <rect x={-14} y={-30} width={28} height={7} rx={3} fill="#D4742C" stroke={INK} strokeWidth={3} />
  </g>
);

/** Crisp animated Pie/Donut chart centered at (cx, cy). */
export const PieDiagram: React.FC<{
  cx: number;
  cy: number;
  r: number;
  t: number;
  p: number;
  slices: { frac: number; color: string; pop?: boolean; label?: string }[];
  donut?: number;
  centerText?: string;
  centerSub?: string;
}> = ({ cx, cy, r, t, p, slices, donut = 0, centerText, centerSub }) => {
  const anim = easeOut(clamp(p * 1.4));
  let acc = -Math.PI / 2;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${backOut(clamp(t / 8))})`}>
      <Glow x={0} y={0} r={r * 1.55} kind="warm" o={0.32} />
      {slices.map((s, i) => {
        const span = s.frac * Math.PI * 2 * anim;
        const a0 = acc;
        const a1 = acc + span;
        acc = a1;
        const mid = (a0 + a1) / 2;
        const push = s.pop ? 14 + Math.sin(t / 12) * 3 : 0;
        const ox = Math.cos(mid) * push;
        const oy = Math.sin(mid) * push;
        const x0 = Math.cos(a0) * r;
        const y0 = Math.sin(a0) * r;
        const x1 = Math.cos(a1) * r;
        const y1 = Math.sin(a1) * r;
        const large = span > Math.PI ? 1 : 0;
        const d =
          span >= Math.PI * 1.99
            ? `M ${-r} 0 A ${r} ${r} 0 1 0 ${r} 0 A ${r} ${r} 0 1 0 ${-r} 0 Z`
            : `M 0 0 L ${x0} ${y0} A ${r} ${r} 0 ${large} 1 ${x1} ${y1} Z`;
        return (
          <g key={i} transform={`translate(${ox} ${oy})`}>
            <path d={d} fill={s.color} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          </g>
        );
      })}
      {donut > 0 ? (
        <circle cx={0} cy={0} r={r * donut} fill="#100E20" stroke={INK} strokeWidth={4} />
      ) : null}
      {centerText ? (
        <text
          y={centerSub ? -4 : 12}
          textAnchor="middle"
          fontFamily={FONTS.ui}
          fontWeight={700}
          fontSize={38}
          fill={PALETTE.gold}
        >
          {centerText}
        </text>
      ) : null}
      {centerSub ? (
        <text y={28} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.cream}>
          {centerSub}
        </text>
      ) : null}
    </g>
  );
};

/** Diagonal animated rain curtain over [x0..x0+w, y0..y0+h]. */
export const RainStreaks: React.FC<{ x0: number; y0: number; w: number; h: number; t: number; n?: number; seed?: number }> = ({
  x0, y0, w, h, t, n = 45, seed = 91,
}) => (
  <g stroke={C.waterPale} strokeWidth={2.5} strokeLinecap="round" opacity={0.55}>
    {Array.from({ length: n }).map((_, i) => {
      const rx = x0 + ((rnd(seed, i) * w - t * 4.5) % w + w) % w;
      const ry = y0 + ((rnd(seed + 1, i) * h + t * 14) % h);
      return <line key={i} x1={rx} y1={ry} x2={rx - 10} y2={ry + 28} />;
    })}
  </g>
);

/** Crisp calendar board at (cx, cy). */
export const CalendarBoard: React.FC<{
  cx: number;
  cy: number;
  t: number;
  litCount: number;
  total?: number;
  alert?: boolean;
  chip?: string;
}> = ({ cx, cy, t, litCount, total = 28, alert = false, chip }) => {
  const cols = 7;
  const rows = Math.ceil(total / cols);
  const cw = 38;
  const ch = 34;
  const bw = cols * (cw + 8) + 40;
  const bh = rows * (ch + 8) + 74;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${backOut(clamp(t / 7))})`}>
      <Glow x={0} y={0} r={220} kind={alert ? 'red' : 'warm'} o={0.38} />
      <rect x={-bw / 2} y={-bh / 2} width={bw} height={bh} rx={16} fill="#17152B" stroke={INK} strokeWidth={4} />
      <rect x={-bw / 2} y={-bh / 2} width={bw} height={44} rx={14} fill={alert ? C.alarmDark : '#2B284A'} stroke={INK} strokeWidth={4} />
      {[-bw * 0.28, bw * 0.28].map((rx, k) => (
        <rect key={k} x={rx - 7} y={-bh / 2 - 12} width={14} height={24} rx={5} fill={PALETTE.cream} stroke={INK} strokeWidth={3} />
      ))}
      {Array.from({ length: total }).map((_, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const x = -bw / 2 + 24 + col * (cw + 8);
        const y = -bh / 2 + 60 + row * (ch + 8);
        const lit = i < litCount;
        const pulse = lit ? 0.72 + 0.28 * Math.sin(t / 7 + i) : 0.35;
        return (
          <rect
            key={i}
            x={x}
            y={y}
            width={cw}
            height={ch}
            rx={6}
            fill={lit ? (alert ? C.alarmRed : C.grainGold) : '#26243E'}
            stroke={INK}
            strokeWidth={3}
            opacity={pulse}
          />
        );
      })}
      {chip ? <BrandChip x={0} y={bh / 2 + 28} t={t + 5} text={chip} color={alert ? PALETTE.red : PALETTE.gold} /> : null}
    </g>
  );
};
