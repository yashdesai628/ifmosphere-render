import React from 'react';
import { PALETTE, FONTS, GroundPlane } from '../../brand';
import { clamp, easeOut, backOut, rnd } from '../../engine/anim';
import { Glow, LightVeil, Dust } from '../../engine/light';
import { Stars, Sun, Rays, Foreground } from '../../engine/kit';

export const OUTLINE = '#121019';
export const SW = 4;
export const SW_FINE = 3.5;

export const OPAL = {
  space: '#080614',
  abyss: '#040B1D',
  deepBlue: '#0A1E46',
  oceanDark: '#123A7A',
  oceanMid: '#1C5EC2',
  oceanBright: '#2D8BFF',
  oceanFoam: '#9BE7FF',
  icePale: '#DCF8FF',
  iceCyan: '#A8ECFF',
  iceShade: '#5DB5DC',
  salt: '#EFEAE0',
  saltShade: '#C8BFA8',
  dryBrown: '#8C593A',
  dryTan: '#BA8963',
  dryBasin: '#C9BEA8',
  dryCrust: '#4F342C',
  moonGrey: '#7B8296',
  moonSlate: '#53596E',
  moonLit: '#AEB6CB',
  moonRim: '#D5DCF0',
  earthGreen: '#3CA46B',
  stage: '#131122',
  alertRed: '#FF6B6B',
};

export const shotTag = (id: string) => id.replace(/(far|mid|near)$/, '');

export const heroBox = (W: number, H: number) => {
  const vert = H > W;
  return {
    vert,
    hx: vert ? 0.56 * W : 0.74 * W,
    hy: vert ? 0.43 * H : 0.46 * H,
    scale: vert ? 0.88 : 1,
  };
};

export const BackdropRect: React.FC<{ fill: string }> = ({ fill }) => (
  <rect x={-1500} y={-1500} width={5000} height={4500} fill={fill} />
);

export const GradientSky: React.FC<{
  id: string;
  top: string;
  mid: string;
  bot: string;
  y0?: number;
  y1?: number;
}> = ({ id, top, mid, bot, y0 = -900, y1 = 1600 }) => (
  <g>
    <defs>
      <linearGradient id={id} x1="0" y1={y0} x2="0" y2={y1} gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor={top} />
        <stop offset="55%" stopColor={mid} />
        <stop offset="100%" stopColor={bot} />
      </linearGradient>
    </defs>
    <BackdropRect fill={`url(#${id})`} />
  </g>
);

export const SpaceFar: React.FC<{
  t: number;
  id: string;
  seed?: number;
  rays?: { x: number; y: number; color?: string; o?: number };
  sun?: { x: number; y: number; r?: number; red?: number };
  tint?: string;
}> = ({ t, id, seed = 41, rays, sun, tint }) => (
  <g>
    <BackdropRect fill={OPAL.space} />
    {tint ? (
      <>
        <defs>
          <radialGradient id={`${id}neb`} cx="65%" cy="40%" r="70%">
            <stop offset="0%" stopColor={tint} stopOpacity={0.34} />
            <stop offset="100%" stopColor={OPAL.space} stopOpacity={0} />
          </radialGradient>
        </defs>
        <BackdropRect fill={`url(#${id}neb)`} />
      </>
    ) : null}
    <Stars seed={seed} x0={-900} y0={-1100} w={3700} h={3400} t={t} n={140} o={0.88} />
    {sun ? <Sun x={sun.x} y={sun.y} r={sun.r ?? 54} t={t} red={sun.red ?? 0} /> : null}
    {rays ? <Rays x={rays.x} y={rays.y} t={t} color={rays.color ?? '#9BE7FF'} o={rays.o ?? 0.13} /> : null}
  </g>
);

export const MidAtmosphere: React.FC<{
  id: string;
  t: number;
  W: number;
  H: number;
  ground: number;
  lights: [number, number, number][];
  veil?: number;
  dustSeed?: number;
  dustCount?: number;
  dustO?: number;
}> = ({ id, t, W, H, ground, lights, veil = 0.25, dustSeed = 101, dustCount = 32, dustO = 0.42 }) => (
  <g>
    <LightVeil
      id={`${id}veil`}
      lights={[...lights, [0.46 * W, ground - 210, Math.max(W, H) * 0.36]]}
      o={veil}
    />
    <Dust t={t} seed={dustSeed} x0={-120} y0={80} w={W + 240} h={H - 120} n={dustCount} o={dustO} />
  </g>
);

export const ShoreGround: React.FC<{
  W: number;
  ground: number;
  fill: string;
  rim?: string;
  subFill?: string;
  cracks?: boolean;
  seed?: number;
}> = ({ W, ground, fill, rim = OPAL.moonRim, subFill, cracks = false, seed = 17 }) => (
  <g>
    <GroundPlane y={ground} fill={fill} rim={rim} />
    {subFill ? <rect x={-1200} y={ground + 52} width={4400} height={2200} fill={subFill} opacity={0.55} /> : null}
    {cracks ? (
      <g stroke={OUTLINE} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.7}>
        {Array.from({ length: 14 }).map((_, i) => {
          const cx = -100 + (i / 13) * (W + 200);
          const dy = 26 + rnd(seed, i) * 70;
          const dx = (rnd(seed + 1, i) - 0.5) * 90;
          return (
            <path
              key={i}
              d={`M ${cx} ${ground + 6} L ${cx + dx * 0.5} ${ground + dy * 0.6} L ${cx + dx} ${ground + dy} M ${cx + dx * 0.5} ${ground + dy * 0.6} L ${cx + dx * 0.5 + 48} ${ground + dy * 0.9}`}
            />
          );
        })}
      </g>
    ) : null}
  </g>
);

export type NearMode = 'rocks' | 'ice' | 'crystals' | 'clouds' | 'bubbles' | 'steam' | 'panel';

export const NearEdges: React.FC<{
  W: number;
  H: number;
  ground: number;
  t: number;
  mode?: NearMode;
  color?: string;
  rim?: string;
}> = ({ W, H, ground, t, mode = 'rocks', color = '#120F22', rim = '#3A4366' }) => {
  const drift = Math.sin(t / 28) * 10;
  if (mode === 'clouds') {
    return (
      <Foreground blur={6}>
        <g opacity={0.45}>
          <ellipse cx={-30 + drift} cy={0.34 * H} rx={155} ry={48} fill={color} />
          <ellipse cx={W + 40 - drift} cy={0.42 * H} rx={170} ry={52} fill={color} />
          <ellipse cx={0.05 * W} cy={H - 40} rx={190} ry={58} fill={color} />
          <ellipse cx={0.95 * W} cy={H - 35} rx={210} ry={62} fill={color} />
        </g>
      </Foreground>
    );
  }
  if (mode === 'bubbles') {
    return (
      <g opacity={0.55}>
        {[0.04, 0.07, 0.92, 0.96].map((rx, i) => {
          const by = ((H - ((t * (1.2 + i * 0.35) + i * 240) % (H + 120))) + H + 120) % (H + 120) - 60;
          const r = 14 + (i % 2) * 10;
          return (
            <g key={i} transform={`translate(${rx * W + Math.sin(t / 14 + i) * 8} ${by})`}>
              <circle r={r} fill={OPAL.oceanFoam} opacity={0.28} stroke={OPAL.oceanFoam} strokeWidth={3} />
              <path d={`M ${-r * 0.45} ${-r * 0.35} A ${r * 0.6} ${r * 0.6} 0 0 1 ${r * 0.25} ${-r * 0.55}`} stroke="#fff" strokeWidth={2.5} fill="none" />
            </g>
          );
        })}
      </g>
    );
  }
  if (mode === 'steam') {
    return (
      <Foreground blur={10}>
        <g opacity={0.34}>
          <circle cx={-20 + drift} cy={0.62 * H} r={130} fill={OPAL.icePale} />
          <circle cx={W + 30 - drift} cy={0.55 * H} r={145} fill={OPAL.icePale} />
          <circle cx={0.04 * W} cy={ground + 90} r={115} fill={OPAL.iceCyan} />
          <circle cx={0.96 * W} cy={ground + 85} r={120} fill={OPAL.iceCyan} />
        </g>
      </Foreground>
    );
  }
  if (mode === 'ice' || mode === 'crystals') {
    const fill = mode === 'ice' ? '#173A5E' : '#2D3759';
    const edge = mode === 'ice' ? OPAL.iceCyan : OPAL.salt;
    return (
      <g>
        <polygon
          points={`-120,${H + 120} -120,${ground - 60} ${0.07 * W},${ground + 10} ${0.11 * W},${H + 120}`}
          fill={fill}
          stroke={OUTLINE}
          strokeWidth={SW}
        />
        <polyline points={`-80,${ground - 40} ${0.07 * W},${ground + 10}`} stroke={edge} strokeWidth={3} opacity={0.6} fill="none" />
        <polygon
          points={`${W + 120},${H + 120} ${W + 120},${ground - 75} ${0.91 * W},${ground + 15} ${0.88 * W},${H + 120}`}
          fill={fill}
          stroke={OUTLINE}
          strokeWidth={SW}
        />
        <polyline points={`${W + 90},${ground - 55} ${0.91 * W},${ground + 15}`} stroke={edge} strokeWidth={3} opacity={0.6} fill="none" />
      </g>
    );
  }
  return (
    <g>
      <path
        d={`M -160 ${H + 140} L -160 ${ground - 35} L ${0.05 * W} ${ground + 5} L ${0.09 * W} ${ground + 65} L ${0.14 * W} ${H + 140} Z`}
        fill={color}
        stroke={OUTLINE}
        strokeWidth={SW}
      />
      <path d={`M -80 ${ground - 12} L ${0.05 * W} ${ground + 5}`} stroke={rim} strokeWidth={3} opacity={0.5} fill="none" />
      <path
        d={`M ${W + 160} ${H + 140} L ${W + 160} ${ground - 45} L ${0.94 * W} ${ground - 2} L ${0.89 * W} ${ground + 60} L ${0.85 * W} ${H + 140} Z`}
        fill={color}
        stroke={OUTLINE}
        strokeWidth={SW}
      />
      <path d={`M ${W + 80} ${ground - 20} L ${0.94 * W} ${ground - 2}`} stroke={rim} strokeWidth={3} opacity={0.5} fill="none" />
    </g>
  );
};

export const MoonGlobe: React.FC<{
  id: string;
  x: number;
  y: number;
  r: number;
  t: number;
  variant?: 'grey' | 'blue' | 'ice' | 'frozen' | 'tidal';
  tideAngle?: number;
  cracks?: number;
}> = ({ id, x, y, r, t, variant = 'blue', tideAngle = 0, cracks = 0 }) => {
  const isGrey = variant === 'grey';
  const isFrozen = variant === 'frozen' || variant === 'ice';
  const isTidal = variant === 'tidal';
  const waveShift = (t * 2.2) % 80;
  const bulgeX = isTidal ? 1.18 + 0.03 * Math.sin(t / 12) : 1;
  const bulgeY = isTidal ? 0.9 : 1;

  return (
    <g transform={`translate(${x} ${y}) rotate(${tideAngle}) scale(${bulgeX} ${bulgeY})`}>
      <Glow x={0} y={0} r={r * 1.65} kind="cool" o={isGrey ? 0.28 : 0.62} />
      <defs>
        <clipPath id={`${id}mclip`}>
          <circle cx={0} cy={0} r={r} />
        </clipPath>
        <radialGradient id={`${id}mgrad`} cx="35%" cy="32%" r="72%">
          <stop
            offset="0%"
            stopColor={isGrey ? OPAL.moonLit : isFrozen ? OPAL.icePale : OPAL.oceanFoam}
          />
          <stop
            offset="48%"
            stopColor={isGrey ? OPAL.moonGrey : isFrozen ? OPAL.iceCyan : OPAL.oceanBright}
          />
          <stop
            offset="100%"
            stopColor={isGrey ? OPAL.moonSlate : isFrozen ? OPAL.iceShade : OPAL.oceanDark}
          />
        </radialGradient>
      </defs>

      <circle cx={0} cy={0} r={r} fill={`url(#${id}mgrad)`} />

      <g clipPath={`url(#${id}mclip)`}>
        {isGrey ? (
          <g fill={OPAL.moonSlate} opacity={0.46}>
            <ellipse cx={-r * 0.34} cy={-r * 0.22} rx={r * 0.16} ry={r * 0.12} />
            <ellipse cx={r * 0.28} cy={-r * 0.38} rx={r * 0.11} ry={r * 0.09} />
            <ellipse cx={r * 0.14} cy={r * 0.28} rx={r * 0.2} ry={r * 0.14} />
            <ellipse cx={-r * 0.22} cy={r * 0.42} rx={r * 0.1} ry={r * 0.08} />
          </g>
        ) : (
          <g opacity={0.55} fill="none" stroke={isFrozen ? '#FFFFFF' : OPAL.oceanFoam} strokeWidth={3}>
            {[-0.45, -0.1, 0.28, 0.6].map((f, idx) => (
              <path
                key={idx}
                d={`M ${-r * 1.2 + waveShift} ${r * f} Q ${-r * 0.4 + waveShift} ${r * f - 18} ${r * 0.3 + waveShift} ${r * f} T ${r * 1.4 + waveShift} ${r * f}`}
              />
            ))}
          </g>
        )}

        {(cracks > 0 || isFrozen) ? (
          <g
            stroke={variant === 'frozen' ? '#6FB8DC' : OPAL.oceanBright}
            strokeWidth={variant === 'frozen' ? 3 : 3.5}
            fill="none"
            opacity={0.75}
          >
            <path d={`M ${-r * 0.7} ${-r * 0.18} L ${-r * 0.15} ${-r * 0.05} L ${r * 0.25} ${-r * 0.35} L ${r * 0.75} ${-r * 0.1}`} />
            <path d={`M ${-r * 0.15} ${-r * 0.05} L ${r * 0.08} ${r * 0.42} L ${r * 0.55} ${r * 0.65}`} />
            {cracks > 1 ? (
              <path d={`M ${-r * 0.6} ${r * 0.35} L ${-r * 0.12} ${r * 0.2} L ${r * 0.35} ${r * 0.15}`} />
            ) : null}
          </g>
        ) : null}

        {/* Dark shadow crescent on lower-right */}
        <path
          d={`M ${r * 0.2} ${-r * 1.05} A ${r * 1.08} ${r * 1.08} 0 0 1 ${-r * 0.85} ${r * 0.88} A ${r * 1.15} ${r * 1.15} 0 0 0 ${r * 0.2} ${-r * 1.05} Z`}
          fill="#050816"
          opacity={0.34}
        />
      </g>

      {/* Pale bright rim highlight */}
      <path
        d={`M ${-r * 0.72} ${-r * 0.42} A ${r * 0.86} ${r * 0.86} 0 0 1 ${r * 0.22} ${-r * 0.82}`}
        stroke="#FFFFFF"
        strokeWidth={4}
        strokeLinecap="round"
        fill="none"
        opacity={0.58}
      />
      <circle cx={0} cy={0} r={r} fill="none" stroke={OUTLINE} strokeWidth={SW} />
    </g>
  );
};

export const EarthGlobe: React.FC<{
  id: string;
  x: number;
  y: number;
  r: number;
  t: number;
  dry?: boolean;
}> = ({ id, x, y, r, t, dry = false }) => {
  const drift = (t * 0.8) % (r * 0.8);
  return (
    <g transform={`translate(${x} ${y})`}>
      <Glow x={0} y={0} r={r * 1.65} kind={dry ? 'warm' : 'cool'} o={dry ? 0.34 : 0.56} />
      <defs>
        <clipPath id={`${id}eclip`}>
          <circle cx={0} cy={0} r={r} />
        </clipPath>
        <radialGradient id={`${id}egrad`} cx="35%" cy="32%" r="72%">
          <stop offset="0%" stopColor={dry ? OPAL.salt : '#4CC3FF'} />
          <stop offset="52%" stopColor={dry ? OPAL.dryBasin : OPAL.oceanMid} />
          <stop offset="100%" stopColor={dry ? OPAL.dryCrust : OPAL.deepBlue} />
        </radialGradient>
      </defs>
      <circle cx={0} cy={0} r={r} fill={`url(#${id}egrad)`} />

      <g clipPath={`url(#${id}eclip)`}>
        {/* Continents */}
        <g fill={dry ? OPAL.dryBrown : OPAL.earthGreen} stroke={OUTLINE} strokeWidth={2.5}>
          <path d={`M ${-r * 0.58} ${-r * 0.55} Q ${-r * 0.12} ${-r * 0.45} ${-r * 0.22} ${-r * 0.05} T ${-r * 0.45} ${r * 0.52} Q ${-r * 0.72} ${r * 0.15} ${-r * 0.58} ${-r * 0.55} Z`} />
          <path d={`M ${r * 0.12} ${-r * 0.42} Q ${r * 0.65} ${-r * 0.38} ${r * 0.72} ${r * 0.08} Q ${r * 0.32} ${r * 0.34} ${r * 0.18} ${-r * 0.08} Z`} />
          <path d={`M ${r * 0.25} ${r * 0.32} Q ${r * 0.58} ${r * 0.35} ${r * 0.48} ${r * 0.68} Q ${r * 0.18} ${r * 0.62} ${r * 0.25} ${r * 0.32} Z`} />
        </g>
        {dry ? (
          <g stroke={OUTLINE} strokeWidth={2} opacity={0.45} fill="none">
            <path d={`M ${-r * 0.35} ${-r * 0.1} L ${r * 0.15} ${r * 0.1} L ${r * 0.05} ${r * 0.45}`} />
            <path d={`M ${-r * 0.05} ${-r * 0.48} L ${r * 0.22} ${-r * 0.25}`} />
          </g>
        ) : (
          <g fill="#FFFFFF" opacity={0.48} transform={`translate(${drift * 0.2} 0)`}>
            <rect x={-r * 0.6} y={-r * 0.24} width={r * 0.72} height={r * 0.12} rx={r * 0.06} />
            <rect x={-r * 0.1} y={r * 0.18} width={r * 0.68} height={r * 0.1} rx={r * 0.05} />
          </g>
        )}
        <path
          d={`M ${r * 0.25} ${-r * 1.05} A ${r * 1.05} ${r * 1.05} 0 0 1 ${-r * 0.85} ${r * 0.88} A ${r * 1.1} ${r * 1.1} 0 0 0 ${r * 0.25} ${-r * 1.05} Z`}
          fill="#050816"
          opacity={0.34}
        />
      </g>
      <circle cx={0} cy={0} r={r} fill="none" stroke={OUTLINE} strokeWidth={SW} />
    </g>
  );
};

export const OceanStream: React.FC<{
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  t: number;
}> = ({ x0, y0, x1, y1, t }) => {
  const cx = (x0 + x1) * 0.52;
  const cy = Math.min(y0, y1) - 110;
  const d = `M ${x0} ${y0} Q ${cx} ${cy} ${x1} ${y1}`;
  const dashOffset = -(t * 14);
  return (
    <g>
      <path d={d} fill="none" stroke={OPAL.oceanFoam} strokeWidth={46} strokeLinecap="round" opacity={0.22} />
      <path d={d} fill="none" stroke={OUTLINE} strokeWidth={30} strokeLinecap="round" />
      <path d={d} fill="none" stroke={OPAL.oceanBright} strokeWidth={22} strokeLinecap="round" />
      <path
        d={d}
        fill="none"
        stroke={OPAL.icePale}
        strokeWidth={8}
        strokeLinecap="round"
        strokeDasharray="34 26"
        strokeDashoffset={dashOffset}
        opacity={0.85}
      />
      {[0, 1, 2, 3].map((i) => {
        const u = ((t * 0.03 + i * 0.25) % 1);
        const ix = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * cx + u * u * x1;
        const iy = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * cy + u * u * y1;
        return <circle key={i} cx={ix} cy={iy} r={6 + (i % 2) * 3} fill={OPAL.icePale} opacity={0.85} />;
      })}
      {/* Splash crown at Moon impact */}
      <g transform={`translate(${x1} ${y1})`}>
        <Glow x={0} y={0} r={85} kind="cool" o={0.7} />
        {[-28, -10, 14, 30].map((dx, i) => {
          const bounce = Math.abs(Math.sin(t / 7 + i * 1.4)) * 22;
          return (
            <circle
              key={i}
              cx={dx}
              cy={-16 - bounce}
              r={5 + (i % 2) * 3}
              fill={OPAL.oceanFoam}
              stroke={OUTLINE}
              strokeWidth={2.5}
            />
          );
        })}
      </g>
    </g>
  );
};

export const WaterColumn: React.FC<{
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  t: number;
  seed?: number;
}> = ({ id, x, y, w, h, t, seed = 23 }) => {
  const wave = Math.sin(t / 10) * 8;
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <linearGradient id={`${id}wcol`} x1="0" y1="0" x2="0" y2={h} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={OPAL.oceanBright} stopOpacity={0.76} />
          <stop offset="50%" stopColor={OPAL.oceanMid} stopOpacity={0.86} />
          <stop offset="100%" stopColor={OPAL.deepBlue} stopOpacity={0.94} />
        </linearGradient>
      </defs>
      <path
        d={`M 0 ${wave} Q ${w * 0.25} ${-wave} ${w * 0.5} ${wave} T ${w} ${wave} L ${w} ${h} L 0 ${h} Z`}
        fill={`url(#${id}wcol)`}
        stroke={OUTLINE}
        strokeWidth={SW}
      />
      <path
        d={`M 0 ${wave} Q ${w * 0.25} ${-wave} ${w * 0.5} ${wave} T ${w} ${wave}`}
        fill="none"
        stroke={OPAL.icePale}
        strokeWidth={4}
        opacity={0.85}
      />
      {Array.from({ length: 10 }).map((_, i) => {
        const bx = 22 + rnd(seed, i) * (w - 44);
        const by = ((h - ((t * (1.2 + rnd(seed + 1, i)) + i * 70) % h)) + h) % h;
        return (
          <circle
            key={i}
            cx={bx + Math.sin(t / 11 + i) * 5}
            cy={by}
            r={3.5 + rnd(seed + 2, i) * 5}
            fill={OPAL.icePale}
            opacity={0.48}
          />
        );
      })}
    </g>
  );
};

export const DepthRuler: React.FC<{
  x: number;
  y0: number;
  y1: number;
  t: number;
  maxKm: number;
  unit?: string;
  color?: string;
  ticks?: number;
}> = ({ x, y0, y1, t, maxKm, unit = 'KM', color = PALETTE.gold, ticks = 4 }) => {
  const prog = easeOut(clamp(t / 22));
  const val = Math.round(maxKm * prog);
  return (
    <g>
      <line x1={x} y1={y0} x2={x} y2={y1} stroke={color} strokeWidth={4} strokeLinecap="round" />
      {Array.from({ length: ticks + 1 }).map((_, i) => {
        const ty = y0 + ((y1 - y0) * i) / ticks;
        return <line key={i} x1={x - 14} y1={ty} x2={x + 14} y2={ty} stroke={color} strokeWidth={3.5} />;
      })}
      <g transform={`translate(${x + 26} ${(y0 + y1) / 2}) scale(${backOut(clamp(t / 8))})`}>
        <rect x={0} y={-28} width={154} height={56} rx={12} fill={OPAL.stage} stroke={color} strokeWidth={3.5} />
        <text x={77} y={10} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={26} fill={color}>
          {val} {unit}
        </text>
      </g>
    </g>
  );
};

export const PanelCard: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  t: number;
  accent?: string;
  children?: React.ReactNode;
}> = ({ x, y, w, h, t, accent = PALETTE.gold, children }) => {
  const s = backOut(clamp(t / 8));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Glow x={0} y={0} r={Math.max(w, h) * 0.7} kind="cool" o={0.32} />
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={22}
        fill={OPAL.stage}
        opacity={0.94}
        stroke={accent}
        strokeWidth={SW}
      />
      <rect
        x={-w / 2 + 12}
        y={-h / 2 + 12}
        width={w - 24}
        height={h - 24}
        rx={14}
        fill="none"
        stroke={OUTLINE}
        strokeWidth={2.5}
      />
      {children}
    </g>
  );
};

export const EverestShape: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
}> = ({ x, y, w, h }) => (
  <g transform={`translate(${x} ${y})`}>
    <polygon
      points={`${-w / 2},0 ${-w * 0.14},${-h * 0.72} 0,${-h} ${w * 0.18},${-h * 0.68} ${w / 2},0`}
      fill="#2C3558"
      stroke={OUTLINE}
      strokeWidth={SW}
      strokeLinejoin="round"
    />
    <polygon
      points={`0,${-h} ${w * 0.18},${-h * 0.68} ${w / 2},0 0,0`}
      fill="#1A213C"
      opacity={0.55}
    />
    <polygon
      points={`${-w * 0.14},${-h * 0.65} 0,${-h} ${w * 0.16},${-h * 0.62} ${w * 0.06},${-h * 0.56} ${-w * 0.04},${-h * 0.6}`}
      fill={OPAL.salt}
      stroke={OUTLINE}
      strokeWidth={3}
      strokeLinejoin="round"
    />
  </g>
);
