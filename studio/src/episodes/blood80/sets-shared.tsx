import React from 'react';
import { rnd } from '../../engine/anim';
import { Glow, LightVeil, Dust } from '../../engine/light';
import { Stars, Rays, Bokeh, Foreground } from '../../engine/kit';
import { GroundPlane, PALETTE } from '../../brand';

export const LINE_DARK = '#120C1E';

export const BLOOD_PALETTE = {
  space: PALETTE.space,
  navyMid: '#120E28',
  navyDeep: '#0B091A',
  crimson: '#C41E3A',
  crimsonBright: '#F04862',
  crimsonDark: '#5B0B1D',
  crimsonDeep: '#2C0713',
  gold: PALETTE.gold,
  goldBright: '#FFE49E',
  goldDim: '#9A6C1E',
  sky: PALETTE.sky,
  cyan: PALETTE.cyan,
  cream: PALETTE.cream,
  orange: PALETTE.orange,
  red: PALETTE.red,
  green: PALETTE.green,
  rim: '#D5DCF0',
};

export type SetMeta = {
  shotNum: number;
  seed: number;
  light: 'warm' | 'cool' | 'red' | 'dim';
  damage: number;
  alert: boolean;
  fast: boolean;
  slow: boolean;
  guard: number;
  veil: number;
  mode: string;
  time: 'night' | 'dusk' | 'deep';
};

export const parseSetMeta = (id: string, sp: Record<string, unknown>, baseSeed = 101): SetMeta => {
  const m = id.match(/\d+/);
  const shotNum = m ? parseInt(m[0], 10) : 1;
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) | 0;
  const seed = baseSeed + shotNum * 17 + (Math.abs(hash) % 97);

  const rawLight = typeof sp.light === 'string' ? sp.light : '';
  const light: SetMeta['light'] =
    rawLight === 'cool' || rawLight === 'red' || rawLight === 'dim' || rawLight === 'warm'
      ? rawLight
      : shotNum % 5 === 0
      ? 'cool'
      : 'warm';

  const damage =
    typeof sp.damage === 'number'
      ? Math.max(0, Math.min(1, sp.damage))
      : sp.damage === true || sp.broken === true
      ? 0.85
      : 0;
  const alert = Boolean(sp.alert) || damage > 0.55;
  const fast = Boolean(sp.fast);
  const slow = Boolean(sp.slow);
  const guard = typeof sp.guard === 'number' ? Math.max(0, Math.min(1, sp.guard)) : damage > 0.5 ? 0.25 : 1;
  const veil = typeof sp.veil === 'number' ? sp.veil : 0.34;
  const mode = typeof sp.mode === 'string' ? sp.mode : typeof sp.variant === 'string' ? sp.variant : '';
  const rawTime = typeof sp.time === 'string' ? sp.time : '';
  const time: SetMeta['time'] = rawTime === 'dusk' || rawTime === 'deep' ? rawTime : 'night';

  return { shotNum, seed, light, damage, alert, fast, slow, guard, veil, mode, time };
};

export const heroLayout = (W: number, H: number, ground: number) => {
  const vert = H > W;
  return {
    vert,
    hx: vert ? W * 0.72 : W * 0.79,
    hy: vert ? ground - 405 : ground - 265,
    hs: vert ? 0.84 : 1.0,
    lx: vert ? W * 0.14 : W * 0.12,
    ly: vert ? ground - 255 : ground - 190,
  };
};

export const DarkBackdrop: React.FC<{
  id: string;
  W: number;
  H: number;
  ground: number;
  t: number;
  seed: number;
  topColor?: string;
  midColor?: string;
  horizonColor?: string;
  starsN?: number;
  bokehN?: number;
  rays?: { x: number; y: number; color?: string; o?: number };
}> = ({
  id,
  W,
  H,
  ground,
  t,
  seed,
  topColor = '#080614',
  midColor = '#100D26',
  horizonColor = '#21153B',
  starsN = 85,
  bokehN = 0,
  rays,
}) => (
  <g>
    <defs>
      <linearGradient id={`${id}sky`} x1="0" y1={-600} x2="0" y2={ground + 120} gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor={topColor} />
        <stop offset="60%" stopColor={midColor} />
        <stop offset="100%" stopColor={horizonColor} />
      </linearGradient>
    </defs>
    <rect x={-1600} y={-1600} width={W + 3200} height={H + 3200} fill={`url(#${id}sky)`} />
    {starsN > 0 ? <Stars seed={seed} x0={-900} y0={-1000} w={W + 1800} h={ground + 1000} t={t} n={starsN} o={0.78} /> : null}
    {bokehN > 0 ? <Bokeh seed={seed + 9} n={bokehN} x0={-300} y0={120} w={W + 600} h={ground - 120} t={t} o={0.2} /> : null}
    {rays ? <Rays x={rays.x} y={rays.y} t={t} color={rays.color ?? '#FFE2B0'} o={rays.o ?? 0.1} len={Math.max(W, H) * 1.1} /> : null}
  </g>
);

export const SetFloor: React.FC<{
  ground: number;
  fill?: string;
  rim?: string;
  W: number;
}> = ({ ground, fill = '#120F24', rim = BLOOD_PALETTE.rim, W }) => (
  <g>
    <GroundPlane y={ground} fill={fill} rim={rim} />
    <rect x={-1200} y={ground + 4} width={W + 2400} height={52} fill="#000" opacity={0.18} />
  </g>
);

export const SetAtmosphere: React.FC<{
  id: string;
  t: number;
  W: number;
  ground: number;
  seed: number;
  lights: [number, number, number][];
  veil?: number;
  dustN?: number;
}> = ({ id, t, W, ground, seed, lights, veil = 0.34, dustN = 36 }) => (
  <g>
    <LightVeil id={`${id}veil`} lights={lights} o={veil} />
    <Dust t={t} seed={seed + 41} x0={40} y0={Math.max(220, ground - 620)} w={W - 80} h={600} n={dustN} o={0.5} />
  </g>
);

export const EdgeSilhouettes: React.FC<{
  W: number;
  H: number;
  ground: number;
  color?: string;
  kind?: 'pillars' | 'bulbs' | 'cells' | 'reels';
  t: number;
  seed: number;
}> = ({ W, H, ground, color = '#090614', kind = 'pillars', t, seed }) => {
  const drift = Math.sin(t / 28) * 10;
  return (
    <Foreground blur={10}>
      <g fill={color} opacity={0.86}>
        {kind === 'cells' ? (
          <>
            <ellipse cx={-30} cy={ground - 140 + drift} rx={95} ry={66} transform={`rotate(-18 -30 ${ground - 140})`} />
            <ellipse cx={W + 30} cy={ground - 220 - drift} rx={110} ry={74} transform={`rotate(22 ${W + 30} ${ground - 220})`} />
            <ellipse cx={W * 0.05} cy={H * 0.94} rx={130} ry={58} />
            <ellipse cx={W * 0.96} cy={H * 0.92} rx={140} ry={64} />
          </>
        ) : kind === 'reels' ? (
          <>
            <circle cx={-18} cy={ground - 120} r={115} />
            <circle cx={W + 24} cy={ground - 160} r={128} />
            <rect x={-160} y={ground + 82} width={W * 0.24} height={H - ground} rx={24} />
            <rect x={W * 0.88} y={ground + 76} width={W * 0.28} height={H - ground} rx={24} />
          </>
        ) : kind === 'bulbs' ? (
          <>
            <path d={`M -120 ${H + 60} L -120 ${ground - 260} Q 70 ${ground - 250} 75 ${ground + 60} L 95 ${H + 60} Z`} />
            <path d={`M ${W + 120} ${H + 60} L ${W + 120} ${ground - 280} Q ${W - 75} ${ground - 270} ${W - 80} ${ground + 60} L ${W - 105} ${H + 60} Z`} />
            <circle cx={W * 0.03} cy={ground - 120 + drift * 0.6} r={46} />
            <circle cx={W * 0.97} cy={ground - 150 - drift * 0.6} r={52} />
          </>
        ) : (
          <>
            <rect x={-140} y={H > W ? ground - 420 : 250} width={W * 0.065 + 140} height={H + 300} />
            <rect x={W * 0.935} y={H > W ? ground - 420 : 250} width={W * 0.065 + 140} height={H + 300} />
            <ellipse cx={W * 0.06} cy={ground + 120} rx={140} ry={58} />
            <ellipse cx={W * 0.94} cy={ground + 120} rx={150} ry={62} />
          </>
        )}
        {/* Subtle bottom bevel edge shadow well below Pip and text */}
        <rect x={-400} y={ground + 140} width={W + 800} height={H - ground + 400} opacity={0.42} />
      </g>
    </Foreground>
  );
};

export const SoftBeam: React.FC<{ x: number; y: number; r?: number; kind?: 'warm' | 'cool' | 'red'; o?: number }> = ({
  x,
  y,
  r = 240,
  kind = 'warm',
  o = 0.45,
}) => <Glow x={x} y={y} r={r} kind={kind} o={o} />;

export const shotPhase = (seed: number, i: number) => rnd(seed, i) * Math.PI * 2;
