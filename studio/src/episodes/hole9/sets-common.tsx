import React from 'react';
import { PALETTE, FONTS, GroundPlane } from '../../brand';
import { clamp, lerp, rnd, easeOut, backOut, settle } from '../../engine/anim';
import { Glow, LightVeil, Dust, Cone, WallTexture, RoomCorners } from '../../engine/light';
import { Stars, Rays, DuskSky } from '../../engine/kit';

export const INK = '#121019';
export const C = {
  bg: PALETTE.space,
  hullDark: '#1A1C30',
  hullMid: '#2D324D',
  hullLight: '#8E9BB8',
  hullWhite: '#DCE4F4',
  panelRim: '#A5B4D8',
  solarTop: '#3C94FF',
  solarBot: '#18438C',
  solarGrid: '#8AD0FF',
  earthDeep: '#153F7B',
  earthSea: '#2269BE',
  earthLand: '#328262',
  earthGlow: '#6AC8FF',
  air: '#D8F1FF',
  airBright: '#FFFFFF',
  alarm: '#FF495C',
  gold: PALETTE.gold,
  green: PALETTE.green,
  cyan: PALETTE.cyan,
  sky: PALETTE.sky,
  cream: PALETTE.cream,
  orange: PALETTE.orange,
};

/** Responsive layout metrics shared across 1920x1080 and 1080x1920. */
export const geo = (W: number, H: number, ground: number) => {
  const vert = H > W;
  const cx = W / 2;
  const u = Math.min(W, H) / 1080;
  // Keeps hero graphics in y=660..1040 in 9:16 (above Pip's head & below top text) and y=260..700 in 16:9.
  const heroY = vert ? H * 0.435 : H * 0.455;
  const spread = vert ? 0.56 : 1;
  return { vert, cx, heroY, u, spread, ground, W, H };
};

/** Deep space far backdrop with twinkling stars, optional Earth curvature, sun rays, or alert tint. */
export const SpaceFar: React.FC<{
  t: number;
  id: string;
  W: number;
  H: number;
  seed?: number;
  earth?: 'right' | 'bottom' | 'crescent' | 'none';
  sun?: { x: number; y: number };
  alert?: number;
  dawn?: boolean;
}> = ({ t, id, W, H, seed = 42, earth = 'right', sun, alert = 0, dawn = false }) => {
  const vert = H > W;
  const ex = earth === 'right' ? (vert ? W * 0.85 : W * 0.78) : W * 0.5;
  const ey = earth === 'bottom' ? H * 1.48 : earth === 'crescent' ? H * 1.25 : vert ? H * 0.92 : H * 1.18;
  const er = vert ? 640 : 720;

  return (
    <g>
      <defs>
        <radialGradient id={`${id}_neb`} cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor={alert > 0.3 ? '#320B1B' : dawn ? '#261D4A' : '#141B3B'} />
          <stop offset="100%" stopColor={C.bg} />
        </radialGradient>
        <radialGradient id={`${id}_atm`} cx="50%" cy="50%" r="50%">
          <stop offset="82%" stopColor={dawn ? '#FFB96A' : C.earthGlow} stopOpacity={0} />
          <stop offset="93%" stopColor={dawn ? '#FFC57A' : C.earthGlow} stopOpacity={0.55} />
          <stop offset="100%" stopColor={C.earthGlow} stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-1400} y={-1500} width={4800} height={4500} fill={`url(#${id}_neb)`} />
      <Stars seed={seed} x0={-900} y0={-1200} w={3720} h={3400} t={t} n={105} o={0.9} />
      {sun ? (
        <g>
          <Glow x={sun.x} y={sun.y} r={340} kind="warm" o={0.55} />
          <Rays x={sun.x} y={sun.y} t={t} len={1800} n={12} o={0.14} color={dawn ? '#FFD796' : '#DCEBFF'} />
          <circle cx={sun.x} cy={sun.y} r={34} fill="#FFF7DF" />
        </g>
      ) : null}
      {earth !== 'none' ? (
        <g>
          <circle cx={ex} cy={ey} r={er + 42} fill={`url(#${id}_atm)`} />
          <circle cx={ex} cy={ey} r={er} fill={C.earthSea} stroke={INK} strokeWidth={4} />
          {/* Continents & clouds */}
          <path
            d={`M ${ex - er * 0.48} ${ey - er * 0.65} Q ${ex - er * 0.15} ${ey - er * 0.78} ${ex + er * 0.12} ${ey - er * 0.56} Q ${ex + er * 0.02} ${ey - er * 0.35} ${ex - er * 0.32} ${ey - er * 0.44} Z`}
            fill={C.earthLand}
            opacity={0.75}
          />
          <path
            d={`M ${ex + er * 0.18} ${ey - er * 0.5} Q ${ex + er * 0.52} ${ey - er * 0.58} ${ex + er * 0.55} ${ey - er * 0.32} Q ${ex + er * 0.28} ${ey - er * 0.28} ${ex + er * 0.14} ${ey - er * 0.38} Z`}
            fill={C.earthLand}
            opacity={0.68}
          />
          <path
            d={`M ${ex - er * 0.65} ${ey - er * 0.52} Q ${ex} ${ey - er * 0.85} ${ex + er * 0.55} ${ey - er * 0.55}`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={14}
            strokeLinecap="round"
            opacity={0.28}
          />
          <path
            d={`M ${ex - er * 0.25} ${ey - er * 0.68} Q ${ex + er * 0.22} ${ey - er * 0.92} ${ex + er * 0.72} ${ey - er * 0.42}`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={10}
            strokeLinecap="round"
            opacity={0.22}
          />
          {/* Night shadow crescent */}
          <circle cx={ex + er * 0.28} cy={ey + er * 0.18} r={er * 0.96} fill="#080A1C" opacity={0.48} />
          <circle cx={ex} cy={ey} r={er} fill="none" stroke={dawn ? '#FFCC80' : '#8FD8FF'} strokeWidth={4} opacity={0.65} />
        </g>
      ) : null}
    </g>
  );
};

/** Interior module far wall with recessed panels, optional porthole Earth window. */
export const ModuleFar: React.FC<{
  t: number;
  id: string;
  W: number;
  H: number;
  alert?: boolean;
  calm?: boolean;
  windowEarth?: boolean;
  dawn?: boolean;
}> = ({ t, id, W, H, alert = false, calm = false, windowEarth = false, dawn = false }) => {
  const vert = H > W;
  const wx = vert ? W * 0.5 : W * 0.56;
  const wy = vert ? H * 0.42 : H * 0.42;
  const ww = vert ? 380 : 480;
  const wh = vert ? 250 : 280;

  return (
    <g>
      <defs>
        <linearGradient id={`${id}_mwall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={alert ? '#261020' : calm ? '#141B36' : '#131428'} />
          <stop offset="100%" stopColor={alert ? '#180B18' : '#1B1F38'} />
        </linearGradient>
        {windowEarth ? (
          <clipPath id={`${id}_wclip`}>
            <rect x={wx - ww / 2} y={wy - wh / 2} width={ww} height={wh} rx={34} />
          </clipPath>
        ) : null}
      </defs>
      <rect x={-1400} y={-1500} width={4800} height={4500} fill={`url(#${id}_mwall)`} />
      <WallTexture rect={[-400, -400, W + 800, H + 800]} />
      {/* Subtle recessed bulkhead bays */}
      {[-0.2, 0.15, 0.5, 0.85].map((fx, i) => (
        <rect
          key={i}
          x={fx * W}
          y={-200}
          width={W * 0.28}
          height={H + 400}
          fill={i % 2 === 0 ? '#181B32' : '#1E223C'}
          opacity={0.45}
          stroke="#0D0C18"
          strokeWidth={3}
        />
      ))}
      {windowEarth ? (
        <g>
          <g clipPath={`url(#${id}_wclip)`}>
            <rect x={wx - ww / 2} y={wy - wh / 2} width={ww} height={wh} fill={C.bg} />
            <Stars seed={77} x0={wx - ww / 2} y0={wy - wh / 2} w={ww} h={wh} t={t} n={36} o={0.85} />
            {dawn ? <DuskSky id={`${id}_wdusk`} x0={wx - ww / 2} y0={wy - wh / 2} w={ww} h={wh} horizonY={wy + 40} /> : null}
            <circle cx={wx + 40} cy={wy + wh * 0.85} r={wh * 0.92} fill={C.earthSea} stroke={dawn ? '#FFC578' : '#7FD4FF'} strokeWidth={5} />
            <path d={`M ${wx - 90} ${wy + 24} Q ${wx + 10} ${wy - 22} ${wx + 130} ${wy + 28}`} fill="none" stroke="#FFF" strokeWidth={8} opacity={0.35} />
          </g>
          <rect x={wx - ww / 2} y={wy - wh / 2} width={ww} height={wh} rx={34} fill="none" stroke="#363B59" strokeWidth={14} />
          <rect x={wx - ww / 2} y={wy - wh / 2} width={ww} height={wh} rx={34} fill="none" stroke={INK} strokeWidth={4} />
          <Glow x={wx} y={wy} r={ww * 0.85} kind={dawn ? 'warm' : 'cool'} o={0.4} />
        </g>
      ) : null}
    </g>
  );
};

/** Dark technical blueprint grid far backdrop for physics/diagram shots. */
export const BlueprintFar: React.FC<{
  t: number;
  id: string;
  W: number;
  H: number;
  mood?: 'navy' | 'red' | 'amber' | 'green';
}> = ({ t, id, W, H, mood = 'navy' }) => {
  const glowKind = mood === 'red' ? 'red' : mood === 'amber' ? 'warm' : 'cool';
  const topCol = mood === 'red' ? '#240915' : mood === 'amber' ? '#21182E' : mood === 'green' ? '#0D222B' : '#0F1532';
  const gridCol = mood === 'red' ? '#FF5E74' : mood === 'green' ? '#4BE39E' : '#4E7BFF';

  return (
    <g>
      <defs>
        <radialGradient id={`${id}_bp`} cx="50%" cy="46%" r="68%">
          <stop offset="0%" stopColor={topCol} />
          <stop offset="100%" stopColor={C.bg} />
        </radialGradient>
      </defs>
      <rect x={-1400} y={-1500} width={4800} height={4500} fill={`url(#${id}_bp)`} />
      <Stars seed={31} x0={-900} y0={-1200} w={3720} h={3400} t={t} n={55} o={0.45} />
      {/* Subtle blueprint grid */}
      <g opacity={0.11} stroke={gridCol} strokeWidth={1.5}>
        {Array.from({ length: 16 }).map((_, i) => {
          const x = -200 + i * 160;
          return <line key={`v${i}`} x1={x} y1={-400} x2={x} y2={H + 400} />;
        })}
        {Array.from({ length: 14 }).map((_, i) => {
          const y = -200 + i * 160;
          return <line key={`h${i}`} x1={-400} y1={y} x2={W + 400} y2={y} />;
        })}
      </g>
      <Glow x={W * 0.5} y={H * 0.45} r={540} kind={glowKind} o={0.35} />
    </g>
  );
};

/** Station interior mid-layer frame: 3 tonal planes (recessed bay, ribs/equipment, deck floor with pale rim). */
export const ModuleMidFrame: React.FC<{
  t: number;
  id: string;
  W: number;
  H: number;
  ground: number;
  alert?: boolean;
  calm?: boolean;
  racks?: boolean;
  lights?: [number, number, number][];
  veil?: number;
}> = ({ t, id, W, H, ground, alert = false, calm = false, racks = true, lights, veil = 0.28 }) => {
  const pulse = 0.55 + 0.45 * Math.sin(t / 6);
  const deckFill = alert ? '#211528' : '#1E233A';
  const deckRim = alert ? '#FF7588' : calm ? '#7CEEC0' : '#A9BEEA';
  const ribX = [W * 0.09, W * 0.91];

  return (
    <g>
      {/* Back wall band */}
      <rect x={-400} y={ground - 640} width={W + 800} height={640} fill={alert ? '#1E1124' : '#191D34'} opacity={0.62} />
      <RoomCorners x0={0} x1={W} y0={Math.max(0, ground - 640)} y1={ground} />

      {/* Mid-plane structural ribs & equipment consoles */}
      {racks ? (
        <g>
          {[0.14, 0.78].map((rx, idx) => (
            <g key={idx} transform={`translate(${rx * W} ${ground - 260})`}>
              <rect x={-72} y={-20} width={144} height={280} rx={10} fill="#282D48" stroke={INK} strokeWidth={4} />
              <rect x={-56} y={6} width={112} height={70} rx={6} fill="#14182B" stroke={INK} strokeWidth={3} />
              <circle cx={-34} cy={26} r={5} fill={alert ? C.alarm : C.green} opacity={alert ? pulse : 0.9} />
              <circle cx={-16} cy={26} r={5} fill={C.cyan} opacity={0.75} />
              <rect x={-44} y={96} width={88} height={140} rx={6} fill="#20243C" stroke={INK} strokeWidth={3} />
              <line x1={-32} y1={130} x2={32} y2={130} stroke="#4C567D" strokeWidth={3} />
              <line x1={-32} y1={160} x2={32} y2={160} stroke="#4C567D" strokeWidth={3} />
              <line x1={-32} y1={190} x2={32} y2={190} stroke="#4C567D" strokeWidth={3} />
            </g>
          ))}
        </g>
      ) : null}

      {ribX.map((x, i) => (
        <g key={i}>
          <rect x={x - 24} y={-300} width={48} height={ground + 300} fill="#2B304A" stroke={INK} strokeWidth={4} />
          <circle cx={x} cy={ground - 460} r={10} fill={alert ? C.alarm : '#FFE6A8'} stroke={INK} strokeWidth={3} />
          <Cone
            d={`M ${x - 16} ${ground - 454} L ${x + 16} ${ground - 454} L ${x + 140} ${ground} L ${x - 140} ${ground} Z`}
            o={alert ? 0.14 * pulse : 0.18}
          />
          <Glow x={x} y={ground - 460} r={130} kind={alert ? 'red' : 'warm'} o={alert ? 0.5 * pulse : 0.4} />
        </g>
      ))}

      {/* Ground plane with pale rim line */}
      <GroundPlane y={ground} fill={deckFill} rim={deckRim} />
      {/* Subtle floor grating panels */}
      <g opacity={0.35} stroke={INK} strokeWidth={3}>
        {[-0.2, 0.05, 0.3, 0.55, 0.8, 1.05].map((fx, i) => (
          <line key={i} x1={fx * W} y1={ground} x2={(fx - 0.08) * W} y2={ground + 380} />
        ))}
      </g>

      <LightVeil
        id={`${id}_veil`}
        lights={lights ?? [[W * 0.5, ground - 260, 680]]}
        o={veil}
      />
      <Dust t={t} seed={91} x0={40} y0={Math.max(120, ground - 620)} w={W - 80} h={600} n={32} o={0.45} />
    </g>
  );
};

/** Detailed multi-module space station around (cx, cy) with optional vent, dark or highlighted modules. */
export const StationModel: React.FC<{
  cx: number;
  cy: number;
  scale?: number;
  t: number;
  solar?: boolean;
  darkIdx?: number;
  highlightIdx?: number;
  ventAt?: 'left' | 'right' | 'center';
  docked?: boolean;
}> = ({ cx, cy, scale = 1, t, solar = true, darkIdx = -1, highlightIdx = -1, ventAt, docked = false }) => {
  const bob = Math.sin(t / 20) * 5;
  const modFill = (idx: number, base: string) =>
    darkIdx === idx ? '#1B1E30' : highlightIdx === idx ? '#FFE394' : base;

  return (
    <g transform={`translate(${cx} ${cy + bob}) scale(${scale})`}>
      {/* Backbone Truss */}
      <rect x={-320} y={-14} width={640} height={28} rx={6} fill="#8895B2" stroke={INK} strokeWidth={4} />
      {[-270, -210, -150, -90, 90, 150, 210, 270].map((tx, i) => (
        <line key={i} x1={tx} y1={-12} x2={tx} y2={12} stroke={INK} strokeWidth={3} />
      ))}

      {/* Solar arrays */}
      {solar
        ? [-280, -220, 220, 280].map((sx, i) => (
            <g key={i}>
              <rect x={sx - 20} y={-190} width={40} height={164} rx={4} fill={C.solarTop} stroke={INK} strokeWidth={3.5} />
              <rect x={sx - 20} y={26} width={40} height={164} rx={4} fill={C.solarBot} stroke={INK} strokeWidth={3.5} />
              <line x1={sx} y1={-186} x2={sx} y2={-30} stroke={C.solarGrid} strokeWidth={2} opacity={0.75} />
              <line x1={sx} y1={30} x2={sx} y2={186} stroke={C.solarGrid} strokeWidth={2} opacity={0.75} />
            </g>
          ))
        : null}

      {/* Pressurized Modules */}
      <rect x={-165} y={-34} width={110} height={68} rx={14} fill={modFill(0, '#B9C4DA')} stroke={INK} strokeWidth={4} />
      <rect x={-55} y={-40} width={110} height={80} rx={16} fill={modFill(1, '#DCE4F4')} stroke={INK} strokeWidth={4} />
      <rect x={55} y={-34} width={110} height={68} rx={14} fill={modFill(2, '#C8D3E8')} stroke={INK} strokeWidth={4} />
      <rect x={-32} y={-110} width={64} height={74} rx={12} fill={modFill(3, '#D0DAEE')} stroke={INK} strokeWidth={4} />
      <rect x={-32} y={36} width={64} height={78} rx={12} fill={modFill(4, '#B5C2D9')} stroke={INK} strokeWidth={4} />

      {/* Cupola viewport */}
      <circle cx={0} cy={0} r={16} fill="#214474" stroke={INK} strokeWidth={3.5} />
      <circle cx={0} cy={0} r={8} fill="#8AE0FF" />

      {/* Docked capsule if requested */}
      {docked ? (
        <g transform="translate(185 0)">
          <rect x={-22} y={-16} width={22} height={32} rx={4} fill="#F2B33D" stroke={INK} strokeWidth={3.5} />
          <polygon points="0,-24 44,-16 44,16 0,24" fill="#DCE4F4" stroke={INK} strokeWidth={4} />
          <rect x={44} y={-20} width={38} height={40} rx={8} fill="#95A4C2" stroke={INK} strokeWidth={4} />
          <rect x={52} y={-74} width={22} height={50} rx={3} fill={C.solarTop} stroke={INK} strokeWidth={3} />
          <rect x={52} y={24} width={22} height={50} rx={3} fill={C.solarBot} stroke={INK} strokeWidth={3} />
        </g>
      ) : null}

      {/* Optional venting plume */}
      {ventAt ? (
        <g transform={`translate(${ventAt === 'left' ? -135 : ventAt === 'right' ? 135 : 0} -32)`}>
          <AirPlume x={0} y={0} angle={-52} len={170} spread={46} t={t} alarm={false} />
        </g>
      ) : null}
    </g>
  );
};

/** Pressurized supersonic air jet plume with particles & optional Mach shock rings. */
export const AirPlume: React.FC<{
  x: number;
  y: number;
  angle?: number;
  len?: number;
  spread?: number;
  t: number;
  mach?: boolean;
  alarm?: boolean;
}> = ({ x, y, angle = 0, len = 340, spread = 90, t, mach = false, alarm = false }) => {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <Glow x={len * 0.25} y={0} r={len * 0.55} kind={alarm ? 'red' : 'cool'} o={0.45} />
      <path
        d={`M 0 -4 L ${len} ${-spread} L ${len} ${spread} L 0 4 Z`}
        fill={C.air}
        opacity={0.22}
      />
      <path
        d={`M 0 -2 L ${len * 0.82} ${-spread * 0.48} L ${len * 0.82} ${spread * 0.48} L 0 2 Z`}
        fill={C.airBright}
        opacity={0.34}
      />
      {mach
        ? [0.16, 0.34, 0.54, 0.74].map((f, i) => {
            const px = ((f + t * 0.015) % 0.85) * len + 18;
            const d = 14 + i * 7;
            return (
              <polygon
                key={i}
                points={`${px - d},0 ${px},${-d * 0.58} ${px + d},0 ${px},${d * 0.58}`}
                fill="#E8F9FF"
                stroke="#76D2FF"
                strokeWidth={2.5}
                opacity={0.82 * (1 - px / len)}
              />
            );
          })
        : null}
      {/* High-speed gas streaks */}
      {Array.from({ length: 12 }).map((_, i) => {
        const ph = (t * 0.075 + rnd(13, i)) % 1;
        const px = ph * len;
        const py = (rnd(17, i) - 0.5) * spread * 1.4 * ph;
        const sl = 24 + rnd(23, i) * 44;
        return (
          <line
            key={i}
            x1={px}
            y1={py}
            x2={px + sl}
            y2={py * 1.08}
            stroke={i % 3 === 0 ? '#FFFFFF' : '#9EE2FF'}
            strokeWidth={2.5 + (i % 2)}
            strokeLinecap="round"
            opacity={(1 - ph) * 0.9}
          />
        );
      })}
    </g>
  );
};

/** Edge-only near foreground layer (parallax 1.3x): never covers Pip's face or text slots! */
export const NearEdges: React.FC<{
  W: number;
  H: number;
  t: number;
  kind:
    | 'sparks'
    | 'cables'
    | 'streaks'
    | 'stars'
    | 'rivets'
    | 'embers'
    | 'handrails'
    | 'papers'
    | 'straps'
    | 'tools'
    | 'leaves'
    | 'bubblesStars'
    | 'debris'
    | 'frame';
  seed?: number;
}> = ({ W, H, t, kind, seed = 55 }) => {
  if (kind === 'stars') {
    return (
      <g>
        {Array.from({ length: 18 }).map((_, i) => {
          const left = i % 2 === 0;
          const x = left ? rnd(seed, i) * 140 : W - rnd(seed, i) * 140;
          const y = rnd(seed + 1, i) * H;
          const tw = 0.4 + 0.6 * Math.sin(t / 8 + i);
          return <circle key={i} cx={x} cy={y} r={1.8 + (i % 3)} fill="#EAF4FF" opacity={0.7 * tw} />;
        })}
      </g>
    );
  }

  if (kind === 'sparks' || kind === 'embers') {
    const col = kind === 'embers' ? '#FF6A58' : '#FFE08A';
    return (
      <g>
        {Array.from({ length: 16 }).map((_, i) => {
          const side = i % 2 === 0 ? 0.05 : 0.95;
          const drift = ((t * (1.2 + (i % 3) * 0.5) + i * 70) % (H * 0.9));
          const x = side * W + Math.sin(t / 14 + i) * 35 + (i % 2 === 0 ? 30 : -30);
          const y = kind === 'embers' ? H - drift : (drift + 80) % H;
          return <circle key={i} cx={x} cy={y} r={2.2 + (i % 3) * 1.4} fill={col} opacity={0.78} />;
        })}
      </g>
    );
  }

  if (kind === 'streaks') {
    return (
      <g>
        {Array.from({ length: 14 }).map((_, i) => {
          const top = i % 2 === 0;
          const y = top ? 36 + (i * 19) % 130 : H - 45 - ((i * 23) % 140);
          const x = ((t * 28 + i * 190) % (W + 400)) - 200;
          return (
            <line
              key={i}
              x1={x}
              y1={y}
              x2={x + 95}
              y2={y}
              stroke="#BCE9FF"
              strokeWidth={3}
              strokeLinecap="round"
              opacity={0.48}
            />
          );
        })}
      </g>
    );
  }

  if (kind === 'cables' || kind === 'straps') {
    const sway = Math.sin(t / 15) * 10;
    return (
      <g>
        <path d={`M -20 40 Q ${80 + sway} ${H * 0.35} 18 ${H * 0.72}`} fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />
        <path d={`M -20 40 Q ${80 + sway} ${H * 0.35} 18 ${H * 0.72}`} fill="none" stroke="#2D324D" strokeWidth={7} strokeLinecap="round" />
        <path d={`M ${W + 20} 80 Q ${W - 75 - sway} ${H * 0.45} ${W - 14} ${H * 0.85}`} fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />
        <path d={`M ${W + 20} 80 Q ${W - 75 - sway} ${H * 0.45} ${W - 14} ${H * 0.85}`} fill="none" stroke={kind === 'straps' ? '#C9963A' : '#3B4263'} strokeWidth={7} strokeLinecap="round" />
      </g>
    );
  }

  if (kind === 'handrails') {
    return (
      <g>
        <rect x={16} y={H * 0.25} width={16} height={H * 0.52} rx={8} fill="#F2B33D" stroke={INK} strokeWidth={4} />
        <rect x={W - 32} y={H * 0.25} width={16} height={H * 0.52} rx={8} fill="#F2B33D" stroke={INK} strokeWidth={4} />
      </g>
    );
  }

  if (kind === 'rivets' || kind === 'frame') {
    return (
      <g>
        <path d={`M 0 0 L 110 0 L 0 110 Z M ${W} 0 L ${W - 110} 0 L ${W} 110 Z M 0 ${H} L 110 ${H} L 0 ${H - 110} Z M ${W} ${H} L ${W - 110} ${H} L ${W} ${H - 110} Z`} fill="#141526" stroke={INK} strokeWidth={4} />
        {[
          [28, 28],
          [W - 28, 28],
          [28, H - 28],
          [W - 28, H - 28],
        ].map(([rx, ry], i) => (
          <circle key={i} cx={rx} cy={ry} r={6} fill="#6F7A99" stroke={INK} strokeWidth={2.5} />
        ))}
      </g>
    );
  }

  if (kind === 'papers' || kind === 'debris') {
    return (
      <g>
        {Array.from({ length: 8 }).map((_, i) => {
          const left = i % 2 === 0;
          const x = left ? 45 + (i * 15) % 60 : W - 45 - (i * 15) % 60;
          const y = ((t * 14 + i * 160) % (H * 0.85)) + 60;
          const rot = t * (3 + (i % 3)) + i * 35;
          return (
            <rect
              key={i}
              x={-14}
              y={-18}
              width={28}
              height={36}
              rx={3}
              transform={`translate(${x} ${y}) rotate(${rot})`}
              fill={kind === 'papers' ? '#E9EFFA' : '#64708F'}
              stroke={INK}
              strokeWidth={3}
              opacity={0.78}
            />
          );
        })}
      </g>
    );
  }

  if (kind === 'tools') {
    const bob = Math.sin(t / 12) * 8;
    return (
      <g>
        <g transform={`translate(56 ${H - 110 + bob}) rotate(-28)`}>
          <rect x={-10} y={-44} width={20} height={88} rx={6} fill="#A7B4CF" stroke={INK} strokeWidth={4} />
          <circle cx={0} cy={-44} r={16} fill="#A7B4CF" stroke={INK} strokeWidth={4} />
        </g>
        <g transform={`translate(${W - 56} ${H - 120 - bob}) rotate(22)`}>
          <rect x={-26} y={-14} width={52} height={28} rx={8} fill="#F2B33D" stroke={INK} strokeWidth={4} />
        </g>
      </g>
    );
  }

  if (kind === 'leaves') {
    return (
      <g>
        {[
          [38, H - 70, -25],
          [75, H - 40, 15],
          [W - 42, H - 65, 28],
          [W - 78, H - 36, -18],
        ].map(([lx, ly, rot], i) => (
          <ellipse
            key={i}
            cx={0}
            cy={0}
            rx={34}
            ry={14}
            transform={`translate(${lx} ${ly + Math.sin(t / 16 + i) * 4}) rotate(${rot})`}
            fill="#2E8B63"
            stroke={INK}
            strokeWidth={3.5}
          />
        ))}
      </g>
    );
  }

  // bubblesStars
  return (
    <g>
      {Array.from({ length: 12 }).map((_, i) => {
        const x = i % 2 === 0 ? 36 + (i * 19) % 85 : W - 36 - (i * 19) % 85;
        const isTop = i < 6;
        const y = isTop ? 70 + (i * 45) % 180 : H - 80 - ((t * 1.4 + i * 38) % 240);
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={isTop ? 2.5 : 7 + (i % 3) * 3}
            fill={isTop ? '#EAF2FF' : 'none'}
            stroke={isTop ? undefined : '#8CE2FF'}
            strokeWidth={isTop ? undefined : 2.5}
            opacity={0.7}
          />
        );
      })}
    </g>
  );
};

/** Helper to draw a sleek circular glowing diagram badge / ring at (x,y). */
export const CountdownRing: React.FC<{
  x: number;
  y: number;
  r: number;
  t: number;
  p: number;
  label: string;
  sub?: string;
  color?: string;
  alarm?: boolean;
}> = ({ x, y, r, t, p, label, sub, color = C.gold, alarm = false }) => {
  const pop = backOut(clamp(t / 8));
  const circ = 2 * Math.PI * r;
  const frac = clamp(1 - easeOut(p) * 0.65);
  const pulse = 0.72 + 0.28 * Math.sin(t / 5);

  return (
    <g transform={`translate(${x} ${y}) scale(${pop})`}>
      <Glow x={0} y={0} r={r * 1.85} kind={alarm ? 'red' : 'warm'} o={0.5 * pulse} />
      <circle cx={0} cy={0} r={r + 16} fill="#121326" stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={0} r={r} fill="none" stroke="#282C46" strokeWidth={14} />
      <circle
        cx={0}
        cy={0}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={14}
        strokeDasharray={`${circ * frac} ${circ}`}
        strokeLinecap="round"
        transform="rotate(-90)"
      />
      <text y={sub ? -4 : 16} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={r * 0.44} fill={color}>
        {label}
      </text>
      {sub ? (
        <text y={r * 0.34} textAnchor="middle" fontFamily={FONTS.ui} fontSize={r * 0.18} fill={C.cream} letterSpacing={2}>
          {sub}
        </text>
      ) : null}
    </g>
  );
};

/** Helper to draw a sleek analog gauge in sets. */
export const DialGauge: React.FC<{
  x: number;
  y: number;
  r: number;
  pct: number;
  label: string;
  color?: string;
}> = ({ x, y, r, pct, label, color }) => {
  const clamped = clamp(pct, 0, 1);
  const ang = lerp(-125, 125, clamped);
  const col = color ?? (clamped > 0.6 ? C.green : clamped > 0.35 ? C.gold : C.alarm);
  return (
    <g transform={`translate(${x} ${y})`}>
      <Glow x={0} y={0} r={r * 1.5} kind={clamped <= 0.35 ? 'red' : 'cool'} o={0.42} />
      <circle cx={0} cy={0} r={r} fill="#23273E" stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={0} r={r * 0.84} fill="#0E101E" stroke="#4D5578" strokeWidth={3} />
      <path d={`M ${-r * 0.6} ${r * 0.36} A ${r * 0.68} ${r * 0.68} 0 0 1 ${-r * 0.52} ${-r * 0.42}`} fill="none" stroke={C.alarm} strokeWidth={8} strokeLinecap="round" />
      <path d={`M ${-r * 0.44} ${-r * 0.5} A ${r * 0.68} ${r * 0.68} 0 0 1 ${r * 0.25} ${-r * 0.62}`} fill="none" stroke={C.gold} strokeWidth={8} strokeLinecap="round" />
      <path d={`M ${r * 0.32} ${-r * 0.58} A ${r * 0.68} ${r * 0.68} 0 0 1 ${r * 0.6} ${r * 0.36}`} fill="none" stroke={C.green} strokeWidth={8} strokeLinecap="round" />
      <g transform={`rotate(${ang})`}>
        <polygon points={`-4,10 0,${-r * 0.66} 4,10`} fill={col} stroke={INK} strokeWidth={2} />
      </g>
      <circle cx={0} cy={0} r={9} fill={C.hullWhite} stroke={INK} strokeWidth={3} />
      <text y={r * 0.56} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={r * 0.22} fill={C.cream}>
        {label}
      </text>
    </g>
  );
};

/** Helper to draw a large round pressure hatch with spinning wheel. */
export const RoundHatch: React.FC<{
  x: number;
  y: number;
  r: number;
  t: number;
  spin?: number;
  led?: string;
}> = ({ x, y, r, t, spin = 0, led = C.green }) => {
  const rot = spin + settle(t - 10, 12);
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-r * 1.18} y={-r * 1.18} width={r * 2.36} height={r * 2.36} rx={26} fill="#313650" stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={0} r={r} fill="#B3BED6" stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={0} r={r * 0.78} fill="#8390AE" stroke={INK} strokeWidth={3.5} />
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return <circle key={i} cx={Math.cos(a) * r * 0.89} cy={Math.sin(a) * r * 0.89} r={4} fill="#25293E" />;
      })}
      <g transform={`rotate(${rot})`}>
        {[0, 60, 120].map((d) => (
          <line key={d} x1={-r * 0.42} y1={0} x2={r * 0.42} y2={0} transform={`rotate(${d})`} stroke={INK} strokeWidth={9} strokeLinecap="round" />
        ))}
        {[0, 60, 120].map((d) => (
          <line key={`c${d}`} x1={-r * 0.41} y1={0} x2={r * 0.41} y2={0} transform={`rotate(${d})`} stroke="#E8535B" strokeWidth={4.5} strokeLinecap="round" />
        ))}
        <circle cx={0} cy={0} r={r * 0.44} fill="none" stroke={INK} strokeWidth={10} />
        <circle cx={0} cy={0} r={r * 0.44} fill="none" stroke="#EE5A5A" strokeWidth={5} />
        <circle cx={0} cy={0} r={10} fill={C.hullWhite} stroke={INK} strokeWidth={3.5} />
      </g>
      <circle cx={r * 0.88} cy={-r * 0.88} r={9} fill={led} stroke={INK} strokeWidth={3} />
      <Glow x={r * 0.88} y={-r * 0.88} r={38} kind={led === C.alarm ? 'red' : 'cool'} o={0.55} />
    </g>
  );
};
