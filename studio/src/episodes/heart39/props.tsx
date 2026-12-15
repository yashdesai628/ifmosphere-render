import React from 'react';
import { clamp, lerp, easeOut, backOut } from '../../engine/anim';
import { FONTS, PALETTE } from '../../brand';
import type { PropProps } from './render';
import { H39, beatPulse, HeartVector, EcgTrace, Glow } from './motif';

const popScale = (t: number) => 0.84 + 0.16 * backOut(clamp(t / 8));

export const HeartProp: React.FC<PropProps> = ({ t, pp }) => {
  const size = typeof pp.size === 'number' ? pp.size : 1;
  const beat = pp.beat === false ? 0 : beatPulse(t, 36);
  const s = popScale(t) * 0.72 * size;
  const over = Boolean(pp.over);
  const fill = typeof pp.color === 'string' ? pp.color : H39.heart;

  return (
    <g opacity={over ? 0.52 : 1}>
      <HeartVector
        x={0}
        y={over ? -52 : 0}
        scale={over ? s * 0.48 : s}
        sx={1 + beat * 0.09}
        sy={1 - beat * 0.06}
        fill={fill}
        glow={!over}
        twistPhase={pp.twist ? t / 14 : undefined}
      />
      {pp.dots && !over ? (
        <g transform={`scale(${s})`}>
          {[
            [-48, -42],
            [0, -34],
            [48, -42],
            [-36, 12],
            [36, 12],
            [0, 62],
          ].map(([dx, dy], i) => (
            <circle key={i} cx={dx} cy={dy} r={6} fill={i % 2 ? H39.gold : H39.cream} stroke={H39.ink} strokeWidth={2.5} />
          ))}
        </g>
      ) : null}
    </g>
  );
};

export const CounterProp: React.FC<PropProps> = ({ t, p, pp }) => {
  const pop = popScale(t);
  const raw = pp.n;
  const label = typeof pp.label === 'string' ? pp.label : '';
  const col = typeof pp.color === 'string' ? pp.color : PALETTE.gold;
  const display =
    typeof raw === 'number'
      ? Math.round(lerp(0, raw, easeOut(clamp(p * 1.4)))).toLocaleString()
      : typeof raw === 'string'
        ? raw
        : Math.round(lerp(0, 39, easeOut(clamp(p * 1.4)))).toString();
  const w = Math.max(230, display.length * 34 + 68);
  const h = label ? 124 : 96;

  return (
    <g transform={`scale(${pop})`}>
      <Glow x={0} y={0} r={170} kind="warm" o={0.32} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill="#19081E" stroke={H39.ink} strokeWidth={4} />
      <rect x={-w / 2 + 5} y={-h / 2 + 5} width={w - 10} height={h - 10} rx={14} fill="none" stroke={col} strokeWidth={2.5} opacity={0.85} />
      {label ? (
        <text y={-20} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.cream} letterSpacing={2.5}>
          {label}
        </text>
      ) : null}
      <text y={label ? 32 : 16} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={48} fill={col}>
        {display}
      </text>
      <circle cx={w / 2 - 22} cy={-h / 2 + 22} r={5} fill={H39.green} opacity={0.45 + 0.55 * (Math.sin(t / 7) * 0.5 + 0.5)} />
    </g>
  );
};

export const PhoneProp: React.FC<PropProps> = ({ t, pp }) => {
  const pop = popScale(t);
  const alert = Boolean(pp.alert);

  return (
    <g transform={`scale(${pop})`}>
      <Glow x={0} y={0} r={160} kind={alert ? 'red' : 'cool'} o={0.42} />
      <rect x={-56} y={-98} width={112} height={196} rx={18} fill="#2A1534" stroke={H39.ink} strokeWidth={4} />
      <line x1={-40} y1={-90} x2={22} y2={-90} stroke={H39.cream} strokeWidth={3} strokeLinecap="round" opacity={0.45} />
      <rect x={-44} y={-78} width={88} height={150} rx={10} fill="#13061B" stroke={alert ? H39.red : H39.cyan} strokeWidth={2.5} />
      <EcgTrace x0={-38} x1={38} y={-6} t={t} amp={24} beatW={64} color={alert ? H39.red : H39.cyan} o={0.92} />
      <circle cx={26} cy={-58} r={6} fill={alert ? H39.red : H39.gold} opacity={0.45 + 0.55 * (Math.sin(t / 6) * 0.5 + 0.5)} />
      <rect x={-16} y={79} width={32} height={6} rx={3} fill={H39.plumBorder} />
    </g>
  );
};

export const CoffeeProp: React.FC<PropProps> = ({ t, pp }) => {
  const pop = popScale(t);
  const steam = pp.steam !== false;

  return (
    <g transform={`scale(${pop})`}>
      <Glow x={0} y={-10} r={130} kind="warm" o={0.28} />
      {steam
        ? [-18, 0, 18].map((sx, i) => {
            const wv = Math.sin(t / 12 + i * 1.4) * 8;
            return (
              <path
                key={i}
                d={`M ${sx} -62 Q ${sx + wv} -92 ${sx - wv * 0.6} -122`}
                fill="none"
                stroke={H39.cream}
                strokeWidth={4}
                strokeLinecap="round"
                opacity={0.62}
              />
            );
          })
        : null}
      {/* Handle */}
      <path d="M 42 -36 C 74 -36 74 16 38 16" fill="none" stroke={H39.ink} strokeWidth={11} strokeLinecap="round" />
      <path d="M 42 -36 C 74 -36 74 16 38 16" fill="none" stroke={H39.cream} strokeWidth={5} strokeLinecap="round" />
      {/* Cup body */}
      <path d="M -44 -50 L 44 -50 L 34 48 L -34 48 Z" fill={H39.cream} stroke={H39.ink} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 8 -50 L 44 -50 L 34 48 L 4 48 Z" fill="#E2D3BE" opacity={0.65} />
      <polygon points="-40,-16 40,-16 37,16 -37,16" fill={H39.heartDeep} stroke={H39.ink} strokeWidth={2.5} />
      {/* Coffee rim & liquid */}
      <ellipse cx={0} cy={-50} rx={44} ry={11} fill="#3B1D16" stroke={H39.ink} strokeWidth={3.5} />
      <path d="M -32 -42 L -28 36" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" opacity={0.55} />
    </g>
  );
};

export const ClockProp: React.FC<PropProps> = ({ t, pp }) => {
  const pop = popScale(t);
  const speed = typeof pp.speed === 'number' ? pp.speed : 1;
  const minAng = t * 4.5 * speed;
  const hrAng = t * 0.45 * speed;

  return (
    <g transform={`scale(${pop})`}>
      <Glow x={0} y={0} r={135} kind="warm" o={0.3} />
      <circle r={68} fill="#2B1232" stroke={H39.ink} strokeWidth={4} />
      <circle r={56} fill={H39.cream} stroke={H39.ink} strokeWidth={3.5} />
      <path d="M 28 -48 A 56 56 0 0 1 28 48 A 48 56 0 0 0 28 -48 Z" fill="#E2D3BE" opacity={0.55} />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <line
            key={i}
            x1={Math.cos(a) * 43}
            y1={Math.sin(a) * 43}
            x2={Math.cos(a) * 50}
            y2={Math.sin(a) * 50}
            stroke={H39.ink}
            strokeWidth={i % 3 === 0 ? 3.5 : 2}
            strokeLinecap="round"
          />
        );
      })}
      {/* Hour hand */}
      <line
        x1={0}
        y1={0}
        x2={Math.sin((hrAng * Math.PI) / 180) * 26}
        y2={-Math.cos((hrAng * Math.PI) / 180) * 26}
        stroke={H39.ink}
        strokeWidth={7}
        strokeLinecap="round"
      />
      <line
        x1={0}
        y1={0}
        x2={Math.sin((hrAng * Math.PI) / 180) * 26}
        y2={-Math.cos((hrAng * Math.PI) / 180) * 26}
        stroke={H39.gold}
        strokeWidth={3.5}
        strokeLinecap="round"
      />
      {/* Minute hand */}
      <line
        x1={0}
        y1={0}
        x2={Math.sin((minAng * Math.PI) / 180) * 40}
        y2={-Math.cos((minAng * Math.PI) / 180) * 40}
        stroke={H39.ink}
        strokeWidth={6}
        strokeLinecap="round"
      />
      <line
        x1={0}
        y1={0}
        x2={Math.sin((minAng * Math.PI) / 180) * 40}
        y2={-Math.cos((minAng * Math.PI) / 180) * 40}
        stroke={H39.gold}
        strokeWidth={3}
        strokeLinecap="round"
      />
      <circle r={6} fill={H39.gold} stroke={H39.ink} strokeWidth={2.5} />
    </g>
  );
};

const DIR_ANGLE: Record<string, number> = {
  right: 0,
  down: 90,
  left: 180,
  up: -90,
};

export const ArrowProp: React.FC<PropProps> = ({ t, pp }) => {
  const pop = popScale(t);
  const dir = typeof pp.dir === 'string' && pp.dir in DIR_ANGLE ? pp.dir : 'right';
  const ang = DIR_ANGLE[dir];
  const col = typeof pp.color === 'string' ? pp.color : H39.gold;
  const nudge = Math.sin(t / 9) * 6;

  return (
    <g transform={`rotate(${ang}) translate(${nudge} 0) scale(${pop})`}>
      <Glow x={10} y={0} r={115} kind="warm" o={0.34} />
      {/* Curved arrow shaft */}
      <path d="M -56 26 Q -8 -28 42 -6" fill="none" stroke={H39.ink} strokeWidth={18} strokeLinecap="round" />
      <path d="M -56 26 Q -8 -28 42 -6" fill="none" stroke={col} strokeWidth={10} strokeLinecap="round" />
      <path d="M -46 18 Q -8 -22 30 -8" fill="none" stroke={H39.cream} strokeWidth={2.5} strokeLinecap="round" opacity={0.6} />
      {/* Arrowhead */}
      <polygon points="62,2 26,-26 24,18" fill={col} stroke={H39.ink} strokeWidth={4} strokeLinejoin="round" />
    </g>
  );
};

export const PROPS: Record<string, React.FC<PropProps>> = {
  heart: HeartProp,
  counter: CounterProp,
  phone: PhoneProp,
  coffee: CoffeeProp,
  clock: ClockProp,
  arrow: ArrowProp,
};
