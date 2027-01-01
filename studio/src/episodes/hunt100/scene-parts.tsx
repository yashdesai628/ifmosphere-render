import React from 'react';
import { clamp, lerp, easeOut, backOut, settle, rnd } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { BrandChip, PALETTE, FONTS } from '../../brand';

export const OUTLINE = '#090714';
export const RIM_PALE = '#D5DCF0';

export type DeerPose = 'stand' | 'alert' | 'stalk' | 'sprint' | 'leap' | 'swim' | 'sit';
export type EyeKind = 'amber' | 'red' | 'cyan';

const EYE_HEX: Record<EyeKind, { core: string; glow: 'warm' | 'red' | 'cool' }> = {
  amber: { core: '#FFD166', glow: 'warm' },
  red: { core: '#FF4D5A', glow: 'red' },
  cyan: { core: '#5FD2E8', glow: 'cool' },
};

/** Flat-vector white-tailed deer silhouette, feet at y=0, facing right by default. */
export const DeerSilhouette: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  facing?: 1 | -1;
  t: number;
  pose?: DeerPose;
  eyeColor?: EyeKind;
  antlerScale?: number;
  label?: string;
}> = ({
  x = 0,
  y = 0,
  scale = 1,
  facing = 1,
  t,
  pose = 'stand',
  eyeColor = 'amber',
  antlerScale = 1,
  label,
}) => {
  const breath = Math.sin(t / 11) * 1.6;
  const stride = pose === 'sprint' ? Math.sin(t * 0.55) : pose === 'stalk' ? Math.sin(t * 0.22) * 0.5 : 0;
  const leapY = pose === 'leap' ? -Math.abs(Math.sin(t * 0.28)) * 18 : 0;
  const bodyTilt = pose === 'leap' ? -14 : pose === 'sprint' ? 6 : pose === 'stalk' ? 4 : 0;
  const earWiggle = Math.sin(t / 17) * 5;
  const eye = EYE_HEX[eyeColor];

  // Leg articulation angles
  const flA = pose === 'leap' ? -42 : pose === 'sit' ? 62 : pose === 'sprint' ? stride * 34 - 12 : stride * 18;
  const frA = pose === 'leap' ? -22 : pose === 'sit' ? 58 : pose === 'sprint' ? -stride * 30 + 10 : -stride * 18;
  const blA = pose === 'leap' ? 46 : pose === 'sit' ? -72 : pose === 'sprint' ? -stride * 36 + 10 : -stride * 16;
  const brA = pose === 'leap' ? 32 : pose === 'sit' ? -68 : pose === 'sprint' ? stride * 32 - 12 : stride * 16;

  const isSwim = pose === 'swim';
  const yShift = pose === 'sit' ? 42 : isSwim ? 54 + Math.sin(t / 9) * 3 : leapY;

  const Leg: React.FC<{ lx: number; ly: number; a: number; back?: boolean }> = ({ lx, ly, a, back }) => (
    <g transform={`translate(${lx} ${ly}) rotate(${a})`}>
      <path
        d="M -7 0 L 7 0 L 4 46 L 6 88 L -3 88 L -5 44 Z"
        fill={back ? '#120E21' : '#1E1733'}
        stroke={OUTLINE}
        strokeWidth={3.6}
        strokeLinejoin="round"
      />
    </g>
  );

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g transform={`scale(${facing} 1) translate(0 ${yShift}) rotate(${bodyTilt})`}>
        {/* Waterline wake behind neck if swimming */}
        {isSwim ? (
          <g transform="translate(0 -52)">
            <ellipse cx={22} cy={0} rx={88} ry={12} fill="#164E5C" opacity={0.7} />
          </g>
        ) : null}

        {/* Legs (hidden when swimming) */}
        {!isSwim ? (
          <g>
            <Leg lx={-42} ly={-88} a={blA} back />
            <Leg lx={36} ly={-88} a={frA} back />
            <Leg lx={-32} ly={-88} a={brA} />
            <Leg lx={46} ly={-88} a={flA} />
          </g>
        ) : null}

        {/* White-tail alert flag */}
        <path
          d={
            pose === 'alert' || pose === 'leap' || pose === 'sprint'
              ? 'M -62 -118 Q -84 -144 -72 -162 Q -56 -144 -54 -116 Z'
              : 'M -62 -116 Q -80 -104 -70 -84 Q -58 -96 -54 -112 Z'
          }
          fill="#EAE6DF"
          stroke={OUTLINE}
          strokeWidth={3.5}
          strokeLinejoin="round"
        />

        {/* Torso + muscular haunch + neck */}
        <path
          d={`M -62 ${-108 + breath * 0.4} Q -58 ${-132 + breath} -24 ${-126 + breath} Q 14 ${-120 + breath} 44 ${-128 + breath} L 64 ${-166 + breath * 0.6} L 84 ${-158 + breath * 0.6} L 58 ${-92 + breath * 0.5} Q 20 ${-80 + breath * 0.4} -52 ${-86 + breath * 0.4} Z`}
          fill="#1F1835"
          stroke={OUTLINE}
          strokeWidth={4}
          strokeLinejoin="round"
        />

        {/* Pale chest/belly rim */}
        <path
          d={`M 48 ${-124 + breath * 0.5} Q 58 ${-102 + breath * 0.4} 38 ${-88 + breath * 0.4}`}
          fill="none"
          stroke={RIM_PALE}
          strokeWidth={3}
          strokeLinecap="round"
          opacity={0.45}
        />

        {/* Head & muzzle */}
        <g transform={`translate(72 ${-168 + breath * 0.5})`}>
          {/* Ears */}
          <path
            d={`M -6 -10 Q -26 -38 -10 -44 Q 2 -28 2 -12 Z`}
            transform={`rotate(${earWiggle - 12})`}
            fill="#241C3C"
            stroke={OUTLINE}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
          <path
            d={`M 2 -10 Q -8 -40 10 -42 Q 14 -24 10 -10 Z`}
            transform={`rotate(${-earWiggle + 6})`}
            fill="#19132B"
            stroke={OUTLINE}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />

          {/* Branching antlers */}
          <g transform={`scale(${antlerScale})`}>
            <path
              d="M -2 -14 C -10 -38 -32 -54 -36 -74 M -14 -40 L -4 -66 M -26 -54 L -48 -56 M 4 -14 C 10 -42 -2 -62 -10 -80 M 5 -42 L 24 -64 M -2 -58 L 12 -74"
              fill="none"
              stroke={OUTLINE}
              strokeWidth={9}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M -2 -14 C -10 -38 -32 -54 -36 -74 M -14 -40 L -4 -66 M -26 -54 L -48 -56 M 4 -14 C 10 -42 -2 -62 -10 -80 M 5 -42 L 24 -64 M -2 -58 L 12 -74"
              fill="none"
              stroke="#C99B63"
              strokeWidth={4.2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Angular cervid head profile */}
          <path
            d="M -14 -14 Q 6 -22 24 -12 L 42 -2 L 38 10 L 14 14 Q -4 14 -14 2 Z"
            fill="#241C3C"
            stroke={OUTLINE}
            strokeWidth={3.8}
            strokeLinejoin="round"
          />
          {/* Piercing glowing animal eye slit */}
          <Glow x={14} y={-5} r={26} kind={eye.glow} o={0.75} />
          <ellipse cx={14} cy={-5} rx={5.5} ry={3.2} fill={eye.core} />
        </g>

        {/* Swimming front ripples */}
        {isSwim ? (
          <g transform="translate(0 -50)">
            <path
              d="M -72 4 Q -30 -4 16 4 T 104 4"
              fill="none"
              stroke="#5FD2E8"
              strokeWidth={3.5}
              strokeLinecap="round"
              opacity={0.85}
            />
            <path
              d="M -52 14 Q 0 8 56 14"
              fill="none"
              stroke={RIM_PALE}
              strokeWidth={2.5}
              strokeLinecap="round"
              opacity={0.55}
            />
          </g>
        ) : null}
      </g>

      {label ? <BrandChip x={0} y={32} t={t} text={label} color={PALETTE.gold} /> : null}
    </g>
  );
};

/** Towering front/3Q buck head & massive antlers silhouette for dramatic close/looming shots. */
export const DeerHeadPortrait: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  t: number;
  eyeColor?: EyeKind;
  earTurn?: number;
  wideEyes?: boolean;
  antlerTone?: string;
}> = ({
  x = 0,
  y = 0,
  scale = 1,
  t,
  eyeColor = 'amber',
  earTurn = 0,
  wideEyes = false,
  antlerTone = '#2D213B',
}) => {
  const pulse = 0.72 + 0.28 * Math.sin(t / 7);
  const bob = Math.sin(t / 14) * 3;
  const eye = EYE_HEX[eyeColor];
  const lEar = -18 + Math.sin(t / 15) * 14 - earTurn;
  const rEar = 18 + Math.cos(t / 11) * 16 + earTurn;

  return (
    <g transform={`translate(${x} ${y + bob}) scale(${scale})`}>
      {/* Massive crown of antlers */}
      <g>
        {/* Left beam & tines */}
        <path
          d="M -28 -72 C -78 -110 -145 -158 -152 -232 M -66 -108 L -58 -174 M -108 -144 L -108 -216 M -134 -182 L -178 -196 M -144 -206 L -120 -248"
          fill="none"
          stroke={OUTLINE}
          strokeWidth={14}
          strokeLinecap="round"
        />
        <path
          d="M -28 -72 C -78 -110 -145 -158 -152 -232 M -66 -108 L -58 -174 M -108 -144 L -108 -216 M -134 -182 L -178 -196 M -144 -206 L -120 -248"
          fill="none"
          stroke={antlerTone}
          strokeWidth={7}
          strokeLinecap="round"
        />
        {/* Right beam & tines */}
        <path
          d="M 28 -72 C 78 -110 145 -158 152 -232 M 66 -108 L 58 -174 M 108 -144 L 108 -216 M 134 -182 L 178 -196 M 144 -206 L 120 -248"
          fill="none"
          stroke={OUTLINE}
          strokeWidth={14}
          strokeLinecap="round"
        />
        <path
          d="M 28 -72 C 78 -110 145 -158 152 -232 M 66 -108 L 58 -174 M 108 -144 L 108 -216 M 134 -182 L 178 -196 M 144 -206 L 120 -248"
          fill="none"
          stroke={antlerTone}
          strokeWidth={7}
          strokeLinecap="round"
        />
      </g>

      {/* Independent swivelling ears */}
      <g transform={`translate(-46 -60) rotate(${lEar})`}>
        <path
          d="M 0 0 Q -48 -46 -68 -16 Q -44 12 -6 14 Z"
          fill="#1D1631"
          stroke={OUTLINE}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <path d="M -10 -4 Q -36 -26 -50 -10" fill="none" stroke="#8C6D6B" strokeWidth={2.5} opacity={0.55} />
      </g>
      <g transform={`translate(46 -60) rotate(${rEar})`}>
        <path
          d="M 0 0 Q 48 -46 68 -16 Q 44 12 6 14 Z"
          fill="#1D1631"
          stroke={OUTLINE}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <path d="M 10 -4 Q 36 -26 50 -10" fill="none" stroke="#8C6D6B" strokeWidth={2.5} opacity={0.55} />
      </g>

      {/* Strong neck base */}
      <path
        d="M -62 128 L -42 8 L 42 8 L 62 128 Z"
        fill="#130E24"
        stroke={OUTLINE}
        strokeWidth={4}
        strokeLinejoin="round"
      />

      {/* Sculpted triangular buck head */}
      <path
        d="M -52 -56 Q 0 -92 52 -56 L 40 4 L 22 46 L -22 46 L -40 4 Z"
        fill="#1B1430"
        stroke={OUTLINE}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      {/* Snout bridge & nose pad (no mouth) */}
      <path d="M -18 28 L 0 46 L 18 28 L 10 14 L -10 14 Z" fill="#0B0914" />
      <path d="M -38 -52 Q 0 -78 38 -52" fill="none" stroke={RIM_PALE} strokeWidth={2.5} opacity={0.38} />

      {/* Piercing glowing eyes */}
      <Glow x={-26} y={-24} r={44} kind={eye.glow} o={0.75 * pulse} />
      <Glow x={26} y={-24} r={44} kind={eye.glow} o={0.75 * pulse} />
      {wideEyes ? (
        <>
          <circle cx={-26} cy={-24} r={10} fill={eye.core} stroke={OUTLINE} strokeWidth={2.5} />
          <circle cx={26} cy={-24} r={10} fill={eye.core} stroke={OUTLINE} strokeWidth={2.5} />
          <ellipse cx={-26} cy={-24} rx={2.5} ry={6.5} fill={OUTLINE} />
          <ellipse cx={26} cy={-24} rx={2.5} ry={6.5} fill={OUTLINE} />
        </>
      ) : (
        <>
          <path d="M -38 -27 Q -26 -17 -14 -23 Q -24 -32 -38 -27 Z" fill={eye.core} />
          <path d="M 38 -27 Q 26 -17 14 -23 Q 24 -32 38 -27 Z" fill={eye.core} />
        </>
      )}
    </g>
  );
};

/** Gold-ring countdown clock around (0,0), showing eased p.n. */
export const ClockGauge: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  t: number;
  p: number;
  n?: number;
  from?: number;
  urgent?: boolean;
  label?: string;
  suffix?: string;
}> = ({ x = 0, y = 0, scale = 1, t, p, n = 60, from, urgent = false, label, suffix = 's' }) => {
  const pop = backOut(clamp(t / 7));
  const val = from !== undefined ? Math.round(lerp(from, n, easeOut(clamp(p / 0.72)))) : Math.round(n * (1 - 0.15 * easeOut(p)));
  const r = 82;
  const circ = 2 * Math.PI * r;
  const frac = clamp(val / Math.max(60, n, from ?? 60));
  const ringCol = urgent ? PALETTE.red : PALETTE.gold;
  const handAng = -90 + (1 - frac) * 360 + Math.sin(t * 0.4) * 2;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale * pop})`}>
      <Glow x={0} y={0} r={145} kind={urgent ? 'red' : 'warm'} o={0.38} />
      <circle cx={0} cy={0} r={96} fill="#110E22" stroke={OUTLINE} strokeWidth={4} />
      <circle cx={0} cy={0} r={r} fill="none" stroke="#262040" strokeWidth={10} />
      <circle
        cx={0}
        cy={0}
        r={r}
        fill="none"
        stroke={ringCol}
        strokeWidth={10}
        strokeDasharray={`${circ * frac} ${circ}`}
        strokeLinecap="round"
        transform="rotate(-90)"
      />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * 360;
        return (
          <line
            key={i}
            x1={0}
            y1={-70}
            x2={0}
            y2={-62}
            stroke={RIM_PALE}
            strokeWidth={i % 3 === 0 ? 3.5 : 2}
            opacity={0.7}
            transform={`rotate(${a})`}
          />
        );
      })}
      <line
        x1={0}
        y1={0}
        x2={0}
        y2={-58}
        stroke={ringCol}
        strokeWidth={4}
        strokeLinecap="round"
        transform={`rotate(${handAng})`}
        opacity={0.45}
      />
      <text
        y={16}
        textAnchor="middle"
        fontFamily={FONTS.ui}
        fontWeight={700}
        fontSize={46}
        fill={urgent ? PALETTE.red : PALETTE.gold}
      >
        {val}
        {suffix}
      </text>
      {label ? (
        <text y={-24} textAnchor="middle" fontFamily={FONTS.ui} fontSize={17} fill={PALETTE.cream} letterSpacing={2}>
          {label}
        </text>
      ) : null}
    </g>
  );
};

/** Semi-circular speedometer around (0,0), red needle sweeping to p.n. */
export const SpeedoDial: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  t: number;
  p: number;
  n?: number;
  max?: number;
  unit?: string;
  label?: string;
}> = ({ x = 0, y = 0, scale = 1, t, p, n = 50, max = 70, unit = 'KM/H', label }) => {
  const pop = backOut(clamp(t / 7));
  const cur = lerp(0, n, easeOut(clamp(p / 0.6)));
  const frac = clamp(cur / max);
  const ang = -120 + frac * 240 + Math.sin(t * 0.85) * 1.4;
  const isRed = n >= 45;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale * pop})`}>
      <Glow x={0} y={-10} r={140} kind={isRed ? 'red' : 'cool'} o={0.35} />
      <circle cx={0} cy={0} r={96} fill="#100D22" stroke={OUTLINE} strokeWidth={4} />
      {/* Colored arc track */}
      <path d="M -68 40 A 78 78 0 1 1 68 40" fill="none" stroke="#24203B" strokeWidth={12} strokeLinecap="round" />
      <path d="M -68 40 A 78 78 0 0 1 -14 -76" fill="none" stroke={PALETTE.cyan} strokeWidth={10} strokeLinecap="round" opacity={0.85} />
      <path d="M -8 -77 A 78 78 0 0 1 54 -56" fill="none" stroke={PALETTE.gold} strokeWidth={10} strokeLinecap="round" opacity={0.85} />
      <path d="M 58 -51 A 78 78 0 0 1 68 40" fill="none" stroke={PALETTE.red} strokeWidth={10} strokeLinecap="round" opacity={0.95} />

      {Array.from({ length: 9 }).map((_, i) => {
        const a = -120 + (i / 8) * 240;
        return (
          <line
            key={i}
            x1={0}
            y1={-66}
            x2={0}
            y2={-56}
            stroke={RIM_PALE}
            strokeWidth={2.5}
            transform={`rotate(${a})`}
          />
        );
      })}

      {/* Needle in red */}
      <g transform={`rotate(${ang})`}>
        <polygon points="-4,10 0,-66 4,10" fill={PALETTE.red} stroke={OUTLINE} strokeWidth={2} />
      </g>
      <circle cx={0} cy={0} r={11} fill={PALETTE.red} stroke={OUTLINE} strokeWidth={3} />

      <text
        y={52}
        textAnchor="middle"
        fontFamily={FONTS.ui}
        fontWeight={700}
        fontSize={34}
        fill={isRed ? PALETTE.red : PALETTE.gold}
      >
        {Math.round(cur)}
      </text>
      <text y={72} textAnchor="middle" fontFamily={FONTS.ui} fontSize={14} fill={PALETTE.cream} letterSpacing={2}>
        {unit}
      </text>
      {label ? (
        <text y={-24} textAnchor="middle" fontFamily={FONTS.ui} fontSize={15} fill={PALETTE.sky} letterSpacing={2}>
          {label}
        </text>
      ) : null}
    </g>
  );
};

/** Layered pine or broad oak tree around (0,0) with trunk base at y=+60. */
export const PineTree: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  t: number;
  seed?: number;
  variant?: 'pine' | 'oak';
  tint?: string;
}> = ({ x = 0, y = 0, scale = 1, t, seed = 11, variant = 'pine', tint }) => {
  const sway = Math.sin(t / 20 + seed) * 1.8;
  const c1 = tint ?? '#14383F';
  const c2 = '#1C4D54';
  const c3 = '#26666B';

  if (variant === 'oak') {
    return (
      <g transform={`translate(${x} ${y}) scale(${scale})`}>
        <path
          d="M -14 60 L -10 -50 L -54 -90 L -42 -96 L -8 -62 L 8 -62 L 42 -92 L 52 -84 L 12 -46 L 14 60 Z"
          fill="#2D202A"
          stroke={OUTLINE}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <g transform={`rotate(${sway} 0 -90)`}>
          <ellipse cx={-38} cy={-105} rx={52} ry={40} fill={c1} stroke={OUTLINE} strokeWidth={4} />
          <ellipse cx={38} cy={-102} rx={50} ry={38} fill={c1} stroke={OUTLINE} strokeWidth={4} />
          <ellipse cx={0} cy={-128} rx={64} ry={46} fill={c2} stroke={OUTLINE} strokeWidth={4} />
          <path d="M -38 -152 Q 0 -174 38 -150" fill="none" stroke={RIM_PALE} strokeWidth={3} opacity={0.35} />
        </g>
      </g>
    );
  }

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x={-11} y={-20} width={22} height={80} rx={4} fill="#2F212C" stroke={OUTLINE} strokeWidth={4} />
      <g transform={`rotate(${sway} 0 10)`}>
        <polygon points="0,-90 -68,18 68,18" fill={c1} stroke={OUTLINE} strokeWidth={4} strokeLinejoin="round" />
        <polygon points="0,-130 -54,-36 54,-36" fill={c2} stroke={OUTLINE} strokeWidth={4} strokeLinejoin="round" />
        <polygon points="0,-168 -40,-88 40,-88" fill={c3} stroke={OUTLINE} strokeWidth={4} strokeLinejoin="round" />
        <path d="M 0 -164 L -36 -92" fill="none" stroke={RIM_PALE} strokeWidth={3} opacity={0.4} strokeLinecap="round" />
      </g>
    </g>
  );
};

/** Wooden fence around (0,0) with ground base around y=+55. */
export const WoodenFence: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  t: number;
  tall?: boolean;
  locked?: boolean;
}> = ({ x = 0, y = 0, scale = 1, t, tall = false, locked = false }) => {
  const wobble = settle(t - 8, 1.8, 1.5, 10);
  const topY = tall ? -125 : -78;
  const posts = [-110, -36, 36, 110];

  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${wobble})`}>
      {/* Horizontal rails */}
      <rect x={-132} y={topY + 26} width={264} height={16} rx={3} fill="#5C3E32" stroke={OUTLINE} strokeWidth={3.8} />
      <rect x={-132} y={-10} width={264} height={16} rx={3} fill="#4D3329" stroke={OUTLINE} strokeWidth={3.8} />
      {tall ? <rect x={-132} y={-48} width={264} height={14} rx={3} fill="#54382D" stroke={OUTLINE} strokeWidth={3.8} /> : null}

      {/* Vertical posts */}
      {posts.map((px, i) => (
        <g key={i} transform={`translate(${px} 0)`}>
          <path
            d={`M -12 56 L -12 ${topY + 12} L 0 ${topY} L 12 ${topY + 12} L 12 56 Z`}
            fill="#6E4B3B"
            stroke={OUTLINE}
            strokeWidth={3.8}
            strokeLinejoin="round"
          />
          <circle cx={0} cy={topY + 34} r={3} fill="#1D1A2B" />
          <circle cx={0} cy={-2} r={3} fill="#1D1A2B" />
        </g>
      ))}
      <line x1={-128} y1={topY + 27} x2={128} y2={topY + 27} stroke="#F5C08D" strokeWidth={2.5} opacity={0.4} />

      {locked ? (
        <g transform="translate(0 -16)">
          <Glow x={0} y={8} r={42} kind="warm" o={0.5} />
          <path d="M -10 -4 V -16 A 10 10 0 0 1 10 -16 V -4" fill="none" stroke="#B7C4D8" strokeWidth={5} />
          <rect x={-15} y={-4} width={30} height={26} rx={5} fill={PALETTE.gold} stroke={OUTLINE} strokeWidth={3.6} />
          <circle cx={0} cy={8} r={4} fill={OUTLINE} />
        </g>
      ) : null}
    </g>
  );
};

/** Solid door with glowing deadbolt/lock around (0,0), base at y=+108. */
export const SolidDoor: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  t: number;
  locked?: boolean;
  openGlow?: boolean;
  label?: string;
}> = ({ x = 0, y = 0, scale = 1, t, locked = true, openGlow = true, label }) => {
  const lockBounce = settle(t - 10, 4, 1.8, 7);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {openGlow ? <Glow x={0} y={-10} r={145} kind="warm" o={0.42} /> : null}
      {/* Door frame */}
      <rect x={-68} y={-122} width={136} height={230} rx={6} fill="#261D36" stroke={OUTLINE} strokeWidth={4} />
      {/* Threshold light */}
      <polygon points="-58,108 58,108 92,126 -92,126" fill={PALETTE.gold} opacity={0.28} />
      {/* Heavy wood slab */}
      <rect x={-56} y={-110} width={112} height={214} rx={3} fill="#4E343B" stroke={OUTLINE} strokeWidth={3.8} />
      {/* Recessed panels */}
      <rect x={-40} y={-92} width={80} height={74} rx={4} fill="#3B252C" stroke={OUTLINE} strokeWidth={3} />
      <rect x={-40} y={-2} width={80} height={86} rx={4} fill="#3B252C" stroke={OUTLINE} strokeWidth={3} />
      {/* Iron hinges */}
      <rect x={-56} y={-76} width={18} height={10} rx={2} fill="#8FA0B8" stroke={OUTLINE} strokeWidth={2.5} />
      <rect x={-56} y={48} width={18} height={10} rx={2} fill="#8FA0B8" stroke={OUTLINE} strokeWidth={2.5} />

      {/* Handle & deadbolt */}
      <circle cx={34} cy={12} r={9} fill={PALETTE.gold} stroke={OUTLINE} strokeWidth={3} />
      {locked ? (
        <g transform={`translate(30 ${-16 + lockBounce})`}>
          <Glow x={0} y={0} r={34} kind="warm" o={0.65} />
          <rect x={-20} y={-7} width={34} height={14} rx={4} fill={PALETTE.gold} stroke={OUTLINE} strokeWidth={3} />
          <circle cx={-8} cy={0} r={3} fill={OUTLINE} />
        </g>
      ) : null}

      {label ? <BrandChip x={0} y={-146} t={t} text={label} color={PALETTE.green} /> : null}
    </g>
  );
};

/** Brass/silver referee whistle with pulsing sound rings. */
export const WhistleGraphic: React.FC<{ x?: number; y?: number; scale?: number; t: number }> = ({
  x = 0,
  y = 0,
  scale = 1,
  t,
}) => {
  const bob = Math.sin(t / 10) * 4;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${scale})`}>
      {[0, 1, 2].map((i) => {
        const phase = ((t / 28 + i / 3) % 1);
        return (
          <circle
            key={i}
            cx={-58}
            cy={-26}
            r={28 + phase * 82}
            fill="none"
            stroke={PALETTE.gold}
            strokeWidth={3.5}
            opacity={(1 - phase) * 0.72}
          />
        );
      })}
      <Glow x={0} y={0} r={115} kind="warm" o={0.35} />
      <path d="M 38 -20 Q 74 -48 92 -18 Q 74 12 38 -6" fill="none" stroke={PALETTE.gold} strokeWidth={5} />
      <path
        d="M -66 -18 L -18 -18 A 34 34 0 1 1 -14 26 L -14 -4 L -66 -4 Z"
        fill="#DCE4F2"
        stroke={OUTLINE}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <circle cx={14} cy={14} r={16} fill="#8FA0B8" stroke={OUTLINE} strokeWidth={3.5} />
      <rect x={-38} y={-22} width={14} height={8} rx={2} fill={OUTLINE} />
    </g>
  );
};

/** Jump-style basketball hoop (3.05 m reference) with dark outlines. */
export const BasketballHoopGraphic: React.FC<{ x?: number; y?: number; scale?: number }> = ({
  x = 0,
  y = 0,
  scale = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path d="M 30 0 L 30 -240 L -16 -262" fill="none" stroke={OUTLINE} strokeWidth={12} strokeLinejoin="round" />
    <path d="M 30 0 L 30 -240 L -16 -262" fill="none" stroke="#5A4B5E" strokeWidth={5} strokeLinejoin="round" />
    <rect x={-24} y={-308} width={14} height={88} rx={3} fill="#F4EFE6" stroke={OUTLINE} strokeWidth={3.6} />
    <ellipse cx={-52} cy={-248} rx={26} ry={6} fill="none" stroke={PALETTE.orange} strokeWidth={6} />
    <path
      d="M -75 -246 L -64 -210 M -29 -246 L -40 -210 M -61 -246 L -57 -210 M -43 -246 L -47 -210 M -70 -228 L -34 -228"
      stroke="#DCE2EE"
      strokeWidth={2.5}
      opacity={0.85}
    />
  </g>
);

/** Sleek flat-vector bus (~9 m length visual) with dark 4px outline. */
export const BusGraphic: React.FC<{ x?: number; y?: number; scale?: number; t: number }> = ({
  x = 0,
  y = 0,
  scale = 1,
  t,
}) => (
  <g transform={`translate(${x} ${y + Math.sin(t / 12) * 1.2}) scale(${scale})`}>
    <rect x={-165} y={-88} width={330} height={74} rx={14} fill="#E6A13A" stroke={OUTLINE} strokeWidth={4} />
    <rect x={-165} y={-44} width={330} height={10} fill={OUTLINE} />
    {[-140, -90, -40, 10, 60, 110].map((wx) => (
      <rect key={wx} x={wx} y={-76} width={38} height={24} rx={4} fill="#25344E" stroke={OUTLINE} strokeWidth={3} />
    ))}
    <circle cx={-105} cy={-12} r={20} fill="#1E1B2E" stroke={OUTLINE} strokeWidth={4} />
    <circle cx={-105} cy={-12} r={8} fill="#8FA0B8" />
    <circle cx={105} cy={-12} r={20} fill="#1E1B2E" stroke={OUTLINE} strokeWidth={4} />
    <circle cx={105} cy={-12} r={8} fill="#8FA0B8" />
    <circle cx={158} cy={-30} r={6} fill="#FFE299" />
  </g>
);

/** Escape car silhouette with glowing headlights. */
export const CarGraphic: React.FC<{ x?: number; y?: number; scale?: number; t: number }> = ({
  x = 0,
  y = 0,
  scale = 1,
  t,
}) => (
  <g transform={`translate(${x} ${y + Math.sin(t / 9) * 1.2}) scale(${scale})`}>
    <Glow x={120} y={-28} r={75} kind="warm" o={0.45} />
    <path
      d="M -112 -14 L -102 -46 L -54 -74 L 34 -74 L 74 -44 L 116 -36 L 116 -14 Z"
      fill="#274E63"
      stroke={OUTLINE}
      strokeWidth={4}
      strokeLinejoin="round"
    />
    <polygon points="-44,-66 28,-66 56,-44 -68,-44" fill="#82D4E8" stroke={OUTLINE} strokeWidth={3} />
    <circle cx={-66} cy={-12} r={19} fill="#151324" stroke={OUTLINE} strokeWidth={4} />
    <circle cx={-66} cy={-12} r={7} fill="#B8C4D8" />
    <circle cx={68} cy={-12} r={19} fill="#151324" stroke={OUTLINE} strokeWidth={4} />
    <circle cx={68} cy={-12} r={7} fill="#B8C4D8" />
    <circle cx={112} cy={-28} r={6} fill="#FFF0BA" />
  </g>
);

/** Clean dark-outlined wolf & cougar silhouettes (for predator comparison shots). */
export const PredatorSilhouettes: React.FC<{ x?: number; y?: number; scale?: number; crossed?: boolean }> = ({
  x = 0,
  y = 0,
  scale = 1,
  crossed = false,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {/* Wolf profile left */}
    <g transform="translate(-105 0)">
      <path
        d="M -68 0 L -54 -56 L -12 -64 L 28 -78 L 42 -106 L 56 -96 L 74 -84 L 54 -62 L 46 0 L 28 0 L 26 -38 L -28 -38 L -38 0 Z"
        fill="#19162B"
        stroke={OUTLINE}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <circle cx={48} cy={-86} r={3.5} fill={PALETTE.red} />
      {crossed ? (
        <path d="M -64 -96 L 64 4 M 64 -96 L -64 4" stroke={PALETTE.red} strokeWidth={7} strokeLinecap="round" opacity={0.85} />
      ) : null}
    </g>
    {/* Lion / cougar profile right */}
    <g transform="translate(105 0)">
      <path
        d="M -70 0 L -56 -58 L -10 -66 L 26 -96 L 56 -94 L 74 -72 L 54 -48 L 48 0 L 28 0 L 22 -34 L -32 -34 L -40 0 Z"
        fill="#24182C"
        stroke={OUTLINE}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <circle cx={50} cy={-80} r={3.5} fill={PALETTE.red} />
      {crossed ? (
        <path d="M -64 -96 L 64 4 M 64 -96 L -64 4" stroke={PALETTE.red} strokeWidth={7} strokeLinecap="round" opacity={0.85} />
      ) : null}
    </g>
  </g>
);

/** Stylized crocodile silhouette for the zigzag myth card. */
export const CrocOutline: React.FC<{ x?: number; y?: number; scale?: number }> = ({ x = 0, y = 0, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path
      d="M -140 12 Q -80 -12 -20 -8 L 45 -18 L 118 -8 L 136 -2 L 106 8 L 42 12 L -56 18 L -140 12 Z"
      fill="#1F4A40"
      stroke={OUTLINE}
      strokeWidth={4}
      strokeLinejoin="round"
    />
    <path d="M 55 -16 L 62 -24 L 68 -16 M 82 -14 L 88 -22 L 94 -12" fill="none" stroke={RIM_PALE} strokeWidth={2.5} />
    <circle cx={52} cy={-10} r={3.5} fill={PALETTE.gold} />
  </g>
);

/** Clean dark telemetry card with animated pop, optional big value & subtitle. */
export const StatCard: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  t: number;
  delay?: number;
  title: string;
  value: string;
  accent?: string;
  badge?: string;
}> = ({ x, y, w = 240, h = 116, t, delay = 0, title, value, accent = PALETTE.gold, badge }) => {
  const s = backOut(clamp((t - delay) / 7));
  if (t < delay) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill="#100D22" stroke={OUTLINE} strokeWidth={4} />
      <rect x={-w / 2 + 4} y={-h / 2 + 4} width={w - 8} height={h - 8} rx={13} fill="none" stroke={accent} strokeWidth={2.5} opacity={0.75} />
      <text y={-14} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.cream} letterSpacing={2.2}>
        {title}
      </text>
      <text y={28} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={36} fill={accent}>
        {value}
      </text>
      {badge ? (
        <g transform={`translate(${w / 2 - 22} ${-h / 2 + 4}) rotate(8)`}>
          <rect x={-36} y={-14} width={72} height={26} rx={7} fill={PALETTE.red} stroke={OUTLINE} strokeWidth={2.8} />
          <text y={5} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={15} fill={PALETTE.cream}>
            {badge}
          </text>
        </g>
      ) : null}
    </g>
  );
};

/** Direction signpost with 4 arms for crossroads/choices. */
export const SignpostGraphic: React.FC<{ x?: number; y?: number; scale?: number; t: number }> = ({
  x = 0,
  y = 0,
  scale = 1,
  t,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <rect x={-10} y={-195} width={20} height={250} rx={4} fill="#4E352D" stroke={OUTLINE} strokeWidth={4} />
    {[
      { dy: -165, dir: -1, text: 'FENCE', col: PALETTE.orange },
      { dy: -122, dir: 1, text: 'RIVER', col: PALETTE.cyan },
      { dy: -80, dir: -1, text: 'TREE', col: PALETTE.gold },
      { dy: -38, dir: 1, text: 'DOOR', col: PALETTE.green },
    ].map((arm, i) => {
      const s = backOut(clamp((t - i * 3) / 7));
      return (
        <g key={arm.text} transform={`translate(0 ${arm.dy}) scale(${s})`}>
          <polygon
            points={arm.dir > 0 ? '-12,-15 92,-15 112,0 92,15 -12,15' : '12,-15 -92,-15 -112,0 -92,15 12,15'}
            fill="#1A152E"
            stroke={OUTLINE}
            strokeWidth={3.6}
            strokeLinejoin="round"
          />
          <text
            x={arm.dir * 42}
            y={6}
            textAnchor="middle"
            fontFamily={FONTS.ui}
            fontWeight={700}
            fontSize={19}
            fill={arm.col}
          >
            {arm.text}
          </text>
        </g>
      );
    })}
  </g>
);

/** Deterministic decorative firefly/spark ring helper. */
export const SparkCluster: React.FC<{ x: number; y: number; r: number; t: number; seed: number; color?: string }> = ({
  x,
  y,
  r,
  t,
  seed,
  color = PALETTE.gold,
}) => (
  <g style={{ mixBlendMode: 'screen' }}>
    {Array.from({ length: 14 }).map((_, i) => {
      const ang = rnd(seed, i) * Math.PI * 2 + t * 0.015 * (0.5 + rnd(seed + 1, i));
      const dist = (0.3 + 0.7 * rnd(seed + 2, i)) * r;
      const op = 0.35 + 0.55 * Math.sin(t / 8 + i);
      return (
        <circle
          key={i}
          cx={x + Math.cos(ang) * dist}
          cy={y + Math.sin(ang) * dist * 0.65}
          r={2 + rnd(seed + 3, i) * 3.5}
          fill={color}
          opacity={op}
        />
      );
    })}
  </g>
);
