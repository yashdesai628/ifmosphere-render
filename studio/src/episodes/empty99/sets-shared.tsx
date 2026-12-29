import React from 'react';
import { rnd } from '../../engine/anim';
import { Glow, LightVeil, Dust } from '../../engine/light';
import { Stars, Rays, Sun, Haze } from '../../engine/kit';
import { GroundPlane, PALETTE } from '../../brand';

export const INK = '#121019';

export const C = {
  bg: '#080614',
  oceanDeep: '#09182E',
  oceanMid: '#102D50',
  oceanSurface: '#184475',
  oceanRim: '#5BB4FF',
  landTeal: '#1F7A6E',
  landGreen: '#2FA87A',
  landRim: '#76E8BE',
  grainGold: '#F5B841',
  grainWarm: '#FFE08A',
  grainDark: '#A66F17',
  dawnGold: '#FFAD5C',
  dawnPink: '#B54B6B',
  duskPurple: '#241740',
  waterBlue: '#3EA8FF',
  waterPale: '#A8DCFF',
  alarmRed: '#FF4B5C',
  alarmDark: '#6E1424',
  cityDark: '#232038',
  cityMid: '#312E4D',
  cityLight: '#454169',
  windowWarm: '#FFD470',
  windowCyan: '#7AE2FF',
  asphalt: '#191828',
  pavement: '#32314A',
  kerb: '#696B8C',
  soilDark: '#2D2129',
  soilMid: '#4A363D',
};

/** Safe-area-aware layout metrics for both 16:9 (1920x1080) and 9:16 (1080x1920). */
export const layout = (W: number, H: number, ground: number) => {
  const vert = H > W;
  return {
    vert,
    cx: W * 0.5,
    heroY: vert ? 905 : 435,
    hs: vert ? 1.1 : 0.9,
    ground,
  };
};

/** Extract deterministic shot-variant index + sp overrides so shared sets still read differently. */
export const variantOf = (id: string, sp: Record<string, unknown>) => {
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) % 997;
  return {
    seed: (hash % 17) + 1,
    vIdx: hash % 4,
    light: (sp.light as string | undefined) ?? 'default',
    time: (sp.time as string | undefined) ?? 'default',
    damage: Number(sp.damage ?? 0),
    alert: Boolean(sp.alert) || sp.light === 'alarm' || sp.light === 'red',
    phase: Number(sp.phase ?? (hash % 3) * 0.15),
  };
};

/** Full-bleed gradient sky covering beyond camera zoom/pan for both 16:9 and 9:16. */
export const FullSky: React.FC<{
  id: string;
  W: number;
  H: number;
  top: string;
  mid: string;
  bottom: string;
  horizon: number;
  stars?: boolean;
  starO?: number;
  t: number;
  seed?: number;
  sun?: { x: number; y: number; r?: number; red?: number };
  rays?: { x: number; y: number; color?: string; o?: number };
  haze?: boolean;
}> = ({ id, W, H, top, mid, bottom, horizon, stars = true, starO = 0.78, t, seed = 41, sun, rays, haze }) => (
  <g>
    <defs>
      <linearGradient id={`${id}fsky`} x1="0" y1={-1200} x2="0" y2={horizon + 240} gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor={top} />
        <stop offset="56%" stopColor={mid} />
        <stop offset="100%" stopColor={bottom} />
      </linearGradient>
    </defs>
    <rect x={-1400} y={-1600} width={W + 2800} height={H + 3200} fill={`url(#${id}fsky)`} />
    {stars ? <Stars seed={seed} x0={-900} y0={-1200} w={W + 1800} h={horizon + 1150} t={t} n={110} o={starO} /> : null}
    {rays ? <Rays x={rays.x} y={rays.y} t={t} color={rays.color ?? '#FFE2B0'} o={rays.o ?? 0.13} /> : null}
    {sun ? <Sun x={sun.x} y={sun.y} r={sun.r ?? 52} t={t} red={sun.red ?? 0} /> : null}
    {haze ? <Haze y={horizon} h={240} o={0.28} /> : null}
  </g>
);

export const FarNight: React.FC<{ id: string; W: number; H: number; ground: number; t: number; seed?: number; warm?: boolean }> = ({
  id, W, H, ground, t, seed = 21, warm = false,
}) => (
  <FullSky
    id={id}
    W={W}
    H={H}
    top="#070614"
    mid={warm ? '#1B1A3A' : '#0E1C3D'}
    bottom={warm ? '#4A3154' : '#1E3A63'}
    horizon={ground}
    t={t}
    seed={seed}
    rays={{ x: W * 0.78, y: H * 0.18, color: warm ? '#FFD8A8' : '#C9E2FF', o: 0.12 }}
  />
);

export const FarDusk: React.FC<{ id: string; W: number; H: number; ground: number; t: number; seed?: number; alert?: boolean }> = ({
  id, W, H, ground, t, seed = 31, alert = false,
}) => (
  <FullSky
    id={id}
    W={W}
    H={H}
    top={alert ? '#260B1A' : '#160E30'}
    mid={alert ? '#6E1E32' : '#4E264F'}
    bottom={alert ? '#C4453E' : '#DE7B4E'}
    horizon={ground}
    t={t}
    seed={seed}
    starO={0.45}
    sun={{ x: W * 0.22, y: ground * 0.56, r: 44, red: alert ? 0.85 : 0 }}
    haze
  />
);

export const FarDawn: React.FC<{ id: string; W: number; H: number; ground: number; t: number; seed?: number }> = ({
  id, W, H, ground, t, seed = 51,
}) => (
  <FullSky
    id={id}
    W={W}
    H={H}
    top="#0E1330"
    mid="#2E2E5E"
    bottom="#EC9E5B"
    horizon={ground}
    t={t}
    seed={seed}
    starO={0.42}
    sun={{ x: W * 0.78, y: ground * 0.62, r: 48 }}
    haze
  />
);

export const FarStage: React.FC<{ id: string; W: number; H: number; ground: number; t: number; seed?: number; glowColor?: string }> = ({
  id, W, H, ground, t, seed = 61, glowColor = '#1E2D52',
}) => {
  const { cx, heroY } = layout(W, H, ground);
  return (
    <g>
      <FullSky id={id} W={W} H={H} top="#080614" mid="#0D0C20" bottom={glowColor} horizon={ground} t={t} seed={seed} starO={0.52} />
      <Rays x={cx} y={heroY - 220} t={t} o={0.09} color="#DDE8FF" />
    </g>
  );
};

export const FarMap: React.FC<{ id: string; W: number; H: number; ground: number; t: number; seed?: number }> = ({
  id, W, H, ground, t, seed = 71,
}) => {
  const drift = (t * 0.4) % 140;
  return (
    <g>
      <FullSky id={id} W={W} H={H} top="#060B18" mid="#0B1933" bottom="#13335A" horizon={ground} t={t} seed={seed} starO={0.58} />
      <g opacity={0.18} stroke="#52A8E8" strokeWidth={1.5}>
        {Array.from({ length: 18 }).map((_, i) => (
          <line key={`v${i}`} x1={-400 + i * 160 + drift} y1={-600} x2={-400 + i * 160 + drift} y2={ground + 400} />
        ))}
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={`h${i}`} x1={-800} y1={-200 + i * 160} x2={W + 800} y2={-200 + i * 160} />
        ))}
      </g>
    </g>
  );
};

export const FarOcean: React.FC<{ id: string; W: number; H: number; ground: number; t: number; seed?: number }> = ({
  id, W, H, ground, t, seed = 81,
}) => (
  <FullSky
    id={id}
    W={W}
    H={H}
    top="#081022"
    mid="#132E52"
    bottom="#2A5E8A"
    horizon={ground}
    t={t}
    seed={seed}
    starO={0.5}
    rays={{ x: W * 0.25, y: H * 0.2, color: '#B4DEFF', o: 0.1 }}
  />
);

/** Animated ocean floor starting at y and filling downward beyond the frame. */
export const OceanPlane: React.FC<{ y: number; W: number; t: number; seed?: number; dark?: boolean }> = ({
  y, W, t, seed = 11, dark = false,
}) => (
  <g>
    <GroundPlane y={y} fill={dark ? C.oceanDeep : C.oceanMid} rim={C.oceanRim} />
    <rect x={-1200} y={y + 65} width={W + 2400} height={1800} fill={C.oceanDeep} opacity={0.45} />
    {Array.from({ length: 16 }).map((_, i) => {
      const rx = -200 + rnd(seed, i) * (W + 300) + Math.sin(t / 22 + i) * 32;
      const ry = y + 26 + rnd(seed + 1, i) * 260;
      const rw = 64 + rnd(seed + 2, i) * 110;
      return (
        <path
          key={i}
          d={`M ${rx} ${ry} Q ${rx + rw * 0.5} ${ry - 7} ${rx + rw} ${ry}`}
          fill="none"
          stroke={C.waterPale}
          strokeWidth={3}
          strokeLinecap="round"
          opacity={0.25 + 0.22 * Math.sin(t / 12 + i)}
        />
      );
    })}
  </g>
);

/** Compact stylized city cluster anchored at baseline y, with lit flickering windows & 4px outlines. */
export const CityCluster: React.FC<{
  x: number;
  y: number;
  t: number;
  seed?: number;
  count?: number;
  scale?: number;
  maxH?: number;
  alert?: boolean;
}> = ({ x, y, t, seed = 9, count = 6, scale = 1, maxH = 220, alert = false }) => {
  const blds = Array.from({ length: count }).map((_, i) => {
    const bw = 38 + rnd(seed, i) * 34;
    const bh = 70 + rnd(seed + 1, i) * (maxH - 70);
    return { bw, bh, i };
  });
  const totalW = blds.reduce((s, b) => s + b.bw - 4, 0);
  let cursor = -totalW / 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <Glow x={0} y={-maxH * 0.45} r={totalW * 0.7} kind={alert ? 'red' : 'warm'} o={0.32} />
      {blds.map((b) => {
        const bx = cursor;
        cursor += b.bw - 4;
        const fill = b.i % 3 === 0 ? C.cityDark : b.i % 3 === 1 ? C.cityMid : C.cityLight;
        const rows = Math.floor((b.bh - 22) / 22);
        return (
          <g key={b.i}>
            <rect x={bx} y={-b.bh} width={b.bw} height={b.bh} rx={3} fill={fill} stroke={INK} strokeWidth={4} />
            {b.i % 2 === 0 ? (
              <line x1={bx + b.bw * 0.5} y1={-b.bh} x2={bx + b.bw * 0.5} y2={-b.bh - 22} stroke={INK} strokeWidth={3.5} />
            ) : null}
            {b.i % 2 === 0 ? (
              <circle
                cx={bx + b.bw * 0.5}
                cy={-b.bh - 24}
                r={4}
                fill={alert ? C.alarmRed : '#FF7F50'}
                opacity={0.5 + 0.5 * Math.sin(t / 7 + b.i)}
              />
            ) : null}
            {Array.from({ length: rows }).map((_, r) => (
              <rect
                key={r}
                x={bx + 8}
                y={-b.bh + 14 + r * 20}
                width={b.bw - 16}
                height={8}
                rx={2}
                fill={r % 3 === 0 ? C.windowCyan : C.windowWarm}
                opacity={0.35 + 0.55 * Math.abs(Math.sin(t / 15 + b.i * 1.7 + r))}
              />
            ))}
          </g>
        );
      })}
    </g>
  );
};

/** Cutaway surviving earth/street island slab sitting in ocean at groundY. */
export const IslandSlab: React.FC<{
  x: number;
  y: number;
  w: number;
  surfaceColor?: string;
  rimColor?: string;
}> = ({ x, y, w, surfaceColor = C.pavement, rimColor = PALETTE.cream }) => (
  <g transform={`translate(${x} ${y})`}>
    {/* Deep earth cliff face */}
    <path
      d={`M ${-w / 2} 0 L ${w / 2} 0 L ${w / 2 - 24} 118 L ${-w / 2 + 24} 118 Z`}
      fill={C.soilDark}
      stroke={INK}
      strokeWidth={4}
      strokeLinejoin="round"
    />
    <path
      d={`M ${-w / 2 + 10} 26 L ${w / 2 - 10} 26 L ${w / 2 - 20} 72 L ${-w / 2 + 20} 72 Z`}
      fill={C.soilMid}
      opacity={0.85}
    />
    {/* Top pavement/land deck */}
    <rect x={-w / 2 - 6} y={-10} width={w + 12} height={22} rx={6} fill={surfaceColor} stroke={INK} strokeWidth={4} />
    <line x1={-w / 2} y1={-8} x2={w / 2} y2={-8} stroke={rimColor} strokeWidth={3} opacity={0.75} />
  </g>
);

/** Near layer: subtle outer-edge sparks/motes that never cross Pip or text slots. */
export const NearSparks: React.FC<{ W: number; H: number; t: number; seed?: number; color?: string }> = ({
  W, H, t, seed = 44, color = '#FFD470',
}) => (
  <g style={{ mixBlendMode: 'screen' }}>
    {Array.from({ length: 18 }).map((_, i) => {
      const left = i % 2 === 0;
      const sx = left ? 25 + rnd(seed, i) * (W * 0.14) : W - 25 - rnd(seed, i) * (W * 0.14);
      const sy = ((rnd(seed + 1, i) * H - t * (0.9 + rnd(seed + 2, i) * 1.1)) % H + H) % H;
      const r = 2 + rnd(seed + 3, i) * 3.5;
      return <circle key={i} cx={sx} cy={sy} r={r} fill={color} opacity={0.35 + 0.4 * Math.sin(t / 10 + i)} />;
    })}
  </g>
);

/** Near layer: low dark foreground corner ledge & optional silhouettes strictly in outer margins. */
export const NearCornerFrame: React.FC<{
  W: number;
  H: number;
  ground: number;
  t: number;
  kind?: 'edge' | 'grass' | 'pine' | 'wheat' | 'waves' | 'rooftops' | 'rocks' | 'pins' | 'crates' | 'reeds' | 'solar' | 'stars';
}> = ({ W, H, ground, t, kind = 'edge' }) => {
  const sway = Math.sin(t / 20) * 4;
  if (kind === 'stars') {
    return (
      <g>
        <Stars seed={307} x0={-200} y0={-200} w={W * 0.22} h={H + 300} t={t} n={22} o={0.75} />
        <Stars seed={409} x0={W * 0.78} y0={-200} w={W * 0.35} h={H + 300} t={t} n={22} o={0.75} />
      </g>
    );
  }
  if (kind === 'waves') {
    const wy = ground + 115;
    return (
      <g>
        <path
          d={`M -300 ${wy + sway} Q ${W * 0.06} ${wy - 22} ${W * 0.16} ${wy + 10} L ${W * 0.16} ${H + 300} L -300 ${H + 300} Z`}
          fill="#050D1D"
          stroke={INK}
          strokeWidth={4}
        />
        <path
          d={`M ${W * 0.84} ${wy + 8} Q ${W * 0.94} ${wy - 22 - sway} ${W + 300} ${wy + 4} L ${W + 300} ${H + 300} L ${W * 0.84} ${H + 300} Z`}
          fill="#050D1D"
          stroke={INK}
          strokeWidth={4}
        />
      </g>
    );
  }
  const by = ground + 96;
  const col = '#0B0917';
  return (
    <g>
      {kind === 'edge' ? (
        <>
          <polygon points={`-200,${by + 45} ${W * 0.14},${by + 45} ${W * 0.11},${H + 200} -200,${H + 200}`} fill={col} opacity={0.85} />
          <polygon points={`${W * 0.86},${by + 45} ${W + 200},${by + 45} ${W + 200},${H + 200} ${W * 0.89},${H + 200}`} fill={col} opacity={0.85} />
        </>
      ) : null}
      {kind === 'grass' || kind === 'wheat' || kind === 'reeds' ? (
        <>
          {[-1, 1].map((side) => {
            const bx = side < 0 ? 48 : W - 48;
            return (
              <g key={side} transform={`translate(${bx} ${by + 70}) skewX(${sway * 0.35})`}>
                {[-26, -8, 12, 28].map((ox, k) => (
                  <path
                    key={k}
                    d={`M ${ox} 160 Q ${ox + side * 10} 20 ${ox + side * 22} ${-110 - k * 24} Q ${ox + side * 4} 20 ${ox + 12} 160 Z`}
                    fill={col}
                    stroke={INK}
                    strokeWidth={3.5}
                  />
                ))}
              </g>
            );
          })}
        </>
      ) : null}
      {kind === 'pine' ? (
        <>
          {[42, W - 42].map((bx, i) => (
            <polygon
              key={i}
              points={`${bx - 75},${H + 160} ${bx},${by - 120} ${bx + 75},${H + 160}`}
              fill={col}
              stroke={INK}
              strokeWidth={4}
            />
          ))}
        </>
      ) : null}
      {kind === 'rooftops' || kind === 'crates' || kind === 'solar' ? (
        <>
          <rect x={-120} y={by + 15} width={W * 0.14 + 120} height={420} rx={6} fill={col} stroke={INK} strokeWidth={4} />
          <rect x={W * 0.86} y={by + 15} width={W * 0.14 + 120} height={420} rx={6} fill={col} stroke={INK} strokeWidth={4} />
        </>
      ) : null}
      {kind === 'rocks' ? (
        <>
          <polygon points={`-100,${H + 120} -40,${by + 5} ${W * 0.11},${by + 45} ${W * 0.14},${H + 120}`} fill={col} stroke={INK} strokeWidth={4} />
          <polygon points={`${W * 0.86},${H + 120} ${W * 0.89},${by + 45} ${W + 40},${by + 5} ${W + 100},${H + 120}`} fill={col} stroke={INK} strokeWidth={4} />
        </>
      ) : null}
      {kind === 'pins' ? (
        <>
          {[W * 0.06, W * 0.94].map((px, i) => (
            <g key={i} transform={`translate(${px} ${by + 25 + Math.sin(t / 14 + i) * 5})`}>
              <circle cx={0} cy={-38} r={22} fill="#18172B" stroke={INK} strokeWidth={4} />
              <polygon points="-12,-24 12,-24 0,16" fill="#18172B" stroke={INK} strokeWidth={4} />
              <circle cx={0} cy={-38} r={8} fill={PALETTE.gold} opacity={0.7} />
            </g>
          ))}
        </>
      ) : null}
    </g>
  );
};

/** Standard Veil + Dust lighting pass for mid layers. */
export const StageAtmosphere: React.FC<{
  id: string;
  t: number;
  W: number;
  ground: number;
  lights: [number, number, number][];
  veil?: number;
  dust?: number;
}> = ({ id, t, W, ground, lights, veil = 0.28, dust = 0.45 }) => (
  <g>
    <LightVeil id={`${id}veil`} lights={lights} o={veil} />
    <Dust t={t} seed={id.length * 19 + 7} x0={40} y0={Math.max(120, ground * 0.2)} w={W - 80} h={ground * 0.78} n={32} o={dust} />
  </g>
);
