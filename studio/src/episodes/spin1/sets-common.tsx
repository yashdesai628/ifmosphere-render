import React from 'react';
import { SetProps } from './render';
import { clamp, lerp, easeOut, backOut, rnd } from '../../engine/anim';
import { Glow, LightVeil, Dust } from '../../engine/light';
import { Stars, Rays, Bokeh, Foreground } from '../../engine/kit';
import { BrandChip, BrandLabel, PALETTE, FONTS } from '../../brand';

export const INK = '#121019';

export const makeSet = (
  far: (m: Metrics, props: SetProps) => React.ReactNode,
  mid: (m: Metrics, props: SetProps) => React.ReactNode,
  near: (m: Metrics, props: SetProps) => React.ReactNode,
): React.FC<SetProps> => (props) => {
  const m = metrics(props.W, props.H, props.ground);
  if (props.layer === 'far') return <g>{far(m, props)}</g>;
  if (props.layer === 'near') return <g>{near(m, props)}</g>;
  return <g>{mid(m, props)}</g>;
};

export type Metrics = {
  W: number;
  H: number;
  ground: number;
  vert: boolean;
  hx: number;
  hy: number;
  lx: number;
  rx: number;
  s: number;
};

/** Responsive coordinates safe for 16:9 (1920x1080) and 9:16 (1080x1920) text slots and Shorts UI. */
export const metrics = (W: number, H: number, ground: number): Metrics => {
  const vert = H > W;
  return {
    W,
    H,
    ground,
    vert,
    hx: vert ? 0.46 * W : 0.50 * W,
    hy: vert ? 0.45 * H : 0.48 * H,
    lx: vert ? 0.24 * W : 0.18 * W,
    rx: vert ? 0.72 * W : 0.82 * W,
    s: Math.min(W, H) / 1080,
  };
};

/** Entry pop that stays visible at Frame 0 (>=0.88) while settling smoothly. */
export const pop0 = (t: number, d = 0, dur = 9) => lerp(0.88, 1, backOut(clamp((t - d) / dur)));

/** Counting number helper with easeOut. */
export const countUp = (p: number, to: number, from = 0, speed = 1.45) =>
  Math.round(lerp(from, to, easeOut(clamp(p * speed))));

// ===================================================================== FAR LAYERS (6 Families)

export const FarSpaceLimb: React.FC<{
  t: number; W: number; H: number; ground: number; id: string;
  alarm?: boolean; tilt?: number; limbShift?: number;
}> = ({ t, W, H, ground, id, alarm = false, tilt = -12, limbShift = 0 }) => {
  const vert = H > W;
  const r = vert ? 760 : 980;
  const cx = W * 0.54 + limbShift;
  const cy = ground + (vert ? 380 : 510);
  const pulse = 0.5 + 0.5 * Math.sin(t * 0.08);
  return (
    <g>
      <rect x={-1400} y={-1500} width={W + 2800} height={H + 3000} fill="#080614" />
      <Stars seed={103} x0={-1100} y0={-1200} w={W + 2200} h={ground + 1100} t={t} n={140} o={0.92} />
      <Glow x={W * 0.22} y={H * 0.26} r={420} kind={alarm ? 'red' : 'cool'} o={0.22 + 0.08 * pulse} />
      <Rays x={cx} y={cy - r + 40} t={t} len={1700} n={10} o={0.07} color={alarm ? '#FF6A74' : '#7CE8FF'} />
      {/* Curved Earth limb */}
      <g transform={`rotate(${tilt} ${cx} ${cy})`}>
        <circle cx={cx} cy={cy} r={r + 42} fill={alarm ? '#FF4D5A' : '#38C8F2'} opacity={0.14} />
        <circle cx={cx} cy={cy} r={r + 16} fill={alarm ? '#FF6B78' : '#70E4FF'} opacity={0.24} />
        <circle cx={cx} cy={cy} r={r} fill="#114075" stroke={INK} strokeWidth={4} />
        <path
          d={`M ${cx - r * 0.65} ${cy - r * 0.72} Q ${cx - r * 0.2} ${cy - r * 0.9} ${cx + r * 0.15} ${cy - r * 0.76} Q ${cx + r * 0.05} ${cy - r * 0.55} ${cx - r * 0.45} ${cy - r * 0.58} Z`}
          fill="#269A8E"
          opacity={0.78}
        />
        <path
          d={`M ${cx + r * 0.22} ${cy - r * 0.85} Q ${cx + r * 0.55} ${cy - r * 0.72} ${cx + r * 0.68} ${cy - r * 0.52} Q ${cx + r * 0.35} ${cy - r * 0.48} ${cx + r * 0.16} ${cy - r * 0.72} Z`}
          fill="#2CA893"
          opacity={0.72}
        />
        {/* Atmosphere bright rim */}
        <circle cx={cx} cy={cy} r={r - 2} fill="none" stroke={alarm ? '#FF9098' : '#96F0FF'} strokeWidth={5} opacity={0.85} />
      </g>
    </g>
  );
};

export const FarAlarmDusk: React.FC<{
  t: number; W: number; H: number; ground: number; id: string;
  alarm?: number; rayX?: number;
}> = ({ t, W, H, ground, id, alarm = 0.7, rayX }) => {
  const rx = rayX ?? W * 0.5;
  const ry = ground - H * 0.28;
  const pulse = 0.5 + 0.5 * Math.sin(t * 0.13);
  return (
    <g>
      <defs>
        <linearGradient id={`${id}dusk`} x1="0" y1={-1200} x2="0" y2={ground + 200} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#080614" />
          <stop offset="55%" stopColor="#1B1336" />
          <stop offset="100%" stopColor={alarm > 0.4 ? '#4F162B' : '#2C1B4E'} />
        </linearGradient>
      </defs>
      <rect x={-1400} y={-1500} width={W + 2800} height={H + 3000} fill={`url(#${id}dusk)`} />
      <Stars seed={211} x0={-1000} y0={-1100} w={W + 2000} h={ground + 600} t={t} n={85} o={0.72} />
      <Rays x={rx} y={ry} t={t} len={1800} n={14} o={0.11 + 0.04 * pulse} color={alarm > 0.3 ? '#FF8B80' : '#FFD38A'} />
      <Glow x={rx} y={ground - 40} r={480} kind={alarm > 0.3 ? 'red' : 'warm'} o={0.35 + 0.18 * pulse * alarm} />
      {/* Far mountain ridge silhouette */}
      <path
        d={`M -1200 ${ground} L -600 ${ground - 130} L -200 ${ground - 75} L 240 ${ground - 160} L 640 ${ground - 90} L 1080 ${ground - 175} L 1540 ${ground - 85} L 2040 ${ground - 150} L ${W + 1200} ${ground} Z`}
        fill="#130D24"
        stroke={INK}
        strokeWidth={3.5}
      />
    </g>
  );
};

export const FarNightCity: React.FC<{
  t: number; W: number; H: number; ground: number; id: string;
  seed?: number; london?: boolean; nyc?: boolean;
}> = ({ t, W, H, ground, id, seed = 41, london = false, nyc = false }) => {
  const cols = ['#16152B', '#1C1B36'];
  return (
    <g>
      <defs>
        <linearGradient id={`${id}nc`} x1="0" y1={-1200} x2="0" y2={ground + 100} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#080614" />
          <stop offset="65%" stopColor="#121432" />
          <stop offset="100%" stopColor="#1E254D" />
        </linearGradient>
      </defs>
      <rect x={-1400} y={-1500} width={W + 2800} height={H + 3000} fill={`url(#${id}nc)`} />
      <Stars seed={seed + 7} x0={-1000} y0={-1100} w={W + 2000} h={ground + 800} t={t} n={110} o={0.85} />
      <Glow x={W * 0.5} y={ground - 60} r={600} kind="cool" o={0.28} />
      {/* Far skyline */}
      {Array.from({ length: 24 }).map((_, i) => {
        const bx = -900 + i * 165;
        const bw = 110 + rnd(seed, i) * 60;
        const bh = 110 + rnd(seed + 1, i) * 190;
        const col = cols[i % 2];
        return (
          <g key={i}>
            <rect x={bx} y={ground - bh} width={bw} height={bh + 40} fill={col} stroke={INK} strokeWidth={3} />
            {i % 4 === 1 ? (
              <circle cx={bx + bw / 2} cy={ground - bh - 16} r={3.5} fill={PALETTE.red} opacity={0.4 + 0.6 * Math.sin(t * 0.16 + i)} />
            ) : null}
            {Array.from({ length: 6 }).map((__, k) => (
              <rect
                key={k}
                x={bx + 16 + (k % 2) * 38}
                y={ground - bh + 22 + Math.floor(k / 2) * 34}
                width={16}
                height={18}
                rx={2}
                fill={k % 3 === 0 ? PALETTE.cyan : PALETTE.gold}
                opacity={0.18 + 0.35 * rnd(seed + 9, i * 10 + k)}
              />
            ))}
          </g>
        );
      })}
      {london ? (
        <g transform={`translate(${W * 0.78} ${ground})`} opacity={0.68}>
          <rect x={-28} y={-260} width={56} height={260} fill="#181938" stroke={INK} strokeWidth={3.5} />
          <polygon points="-34,-260 0,-340 34,-260" fill="#181938" stroke={INK} strokeWidth={3.5} />
          <circle cx={0} cy={-215} r={16} fill={PALETTE.gold} opacity={0.85} />
        </g>
      ) : null}
      {nyc ? (
        <g transform={`translate(${W * 0.24} ${ground})`} opacity={0.68}>
          <rect x={-36} y={-240} width={72} height={240} fill="#181938" stroke={INK} strokeWidth={3.5} />
          <rect x={-20} y={-295} width={40} height={55} fill="#181938" stroke={INK} strokeWidth={3.5} />
          <line x1={0} y1={-295} x2={0} y2={-355} stroke={PALETTE.cyan} strokeWidth={4} />
        </g>
      ) : null}
    </g>
  );
};

export const FarOceanMoon: React.FC<{
  t: number; W: number; H: number; ground: number; id: string;
}> = ({ t, W, H, ground, id }) => {
  const mx = W * 0.74;
  const my = H * 0.28;
  const shimmer = Math.sin(t * 0.1) * 14;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}om`} x1="0" y1={-1200} x2="0" y2={ground + 100} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#080614" />
          <stop offset="65%" stopColor="#0D223D" />
          <stop offset="100%" stopColor="#174D66" />
        </linearGradient>
      </defs>
      <rect x={-1400} y={-1500} width={W + 2800} height={H + 3000} fill={`url(#${id}om)`} />
      <Stars seed={313} x0={-1000} y0={-1100} w={W + 2000} h={ground + 700} t={t} n={95} o={0.82} />
      <Glow x={mx} y={my} r={340} kind="cool" o={0.6} />
      <Rays x={mx} y={my} t={t} len={1400} n={12} o={0.09} color="#DCEBFF" />
      <circle cx={mx} cy={my} r={52} fill="#EAEFF8" stroke={INK} strokeWidth={4} />
      <circle cx={mx - 14} cy={my - 10} r={10} fill="#CBD6EB" />
      <circle cx={mx + 16} cy={my + 12} r={7} fill="#CBD6EB" />
      {/* Distant teal ocean band */}
      <rect x={-1400} y={ground - 90} width={W + 2800} height={140} fill="#144D63" />
      <line x1={-1400} y1={ground - 90} x2={W + 1400} y2={ground - 90} stroke="#5BE3D2" strokeWidth={3} opacity={0.45} />
      {[0, 1, 2, 3].map((i) => (
        <ellipse
          key={i}
          cx={mx + shimmer * (0.4 + i * 0.15)}
          cy={ground - 68 + i * 18}
          rx={95 - i * 16}
          ry={4}
          fill="#CFE6FF"
          opacity={0.35 - i * 0.06}
        />
      ))}
    </g>
  );
};

export const FarStageRings: React.FC<{
  t: number; W: number; H: number; ground: number; id: string; color?: string;
}> = ({ t, W, H, ground, id, color = PALETTE.cyan }) => {
  const cx = W * 0.5;
  const cy = H * 0.45;
  const pulse = (t * 0.015) % 1;
  return (
    <g>
      <defs>
        <radialGradient id={`${id}sr`} cx="50%" cy="45%" r="65%">
          <stop offset="0%" stopColor="#1B193D" />
          <stop offset="100%" stopColor="#080614" />
        </radialGradient>
      </defs>
      <rect x={-1400} y={-1500} width={W + 2800} height={H + 3000} fill={`url(#${id}sr)`} />
      <Stars seed={509} x0={-1000} y0={-1100} w={W + 2000} h={ground + 900} t={t} n={55} o={0.45} />
      <Glow x={cx} y={cy} r={520} kind="cool" o={0.3} />
      {[180, 320, 470, 640, 820].map((r, i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r={r + pulse * 60}
          fill="none"
          stroke={color}
          strokeWidth={2}
          strokeDasharray={i % 2 === 0 ? '14 10' : undefined}
          opacity={0.14 + (i % 2) * 0.08}
        />
      ))}
      <line x1={-1200} y1={cy} x2={W + 1200} y2={cy} stroke={color} strokeWidth={1.5} opacity={0.12} />
      <line x1={cx} y1={-1200} x2={cx} y2={H + 1200} stroke={color} strokeWidth={1.5} opacity={0.12} />
    </g>
  );
};

export const FarPolarAurora: React.FC<{
  t: number; W: number; H: number; ground: number; id: string;
}> = ({ t, W, H, ground, id }) => {
  const wave = (amp: number, phase: number) => Math.sin(t * 0.04 + phase) * amp;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}pol`} x1="0" y1={-1200} x2="0" y2={ground + 100} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#080614" />
          <stop offset="60%" stopColor="#0B1F38" />
          <stop offset="100%" stopColor="#163E5C" />
        </linearGradient>
      </defs>
      <rect x={-1400} y={-1500} width={W + 2800} height={H + 3000} fill={`url(#${id}pol)`} />
      <Stars seed={701} x0={-1000} y0={-1100} w={W + 2000} h={ground + 700} t={t} n={125} o={0.88} />
      {/* Aurora ribbons */}
      <g style={{ mixBlendMode: 'screen' }}>
        <path
          d={`M -900 ${ground - 340 + wave(22, 0)} Q ${W * 0.25} ${ground - 460 + wave(28, 1)} ${W * 0.55} ${ground - 310 + wave(20, 2)} T ${W + 900} ${ground - 380}`}
          fill="none"
          stroke="#4BF2D8"
          strokeWidth={54}
          opacity={0.22}
          filter="url(#blur10)"
        />
        <path
          d={`M -900 ${ground - 260 + wave(18, 2)} Q ${W * 0.35} ${ground - 350 + wave(26, 3)} ${W * 0.65} ${ground - 240 + wave(18, 4)} T ${W + 900} ${ground - 310}`}
          fill="none"
          stroke={PALETTE.cyan}
          strokeWidth={36}
          opacity={0.2}
          filter="url(#blur6)"
        />
      </g>
      {/* Distant polar ice ridges */}
      <path
        d={`M -1200 ${ground} L -650 ${ground - 135} L -280 ${ground - 55} L 140 ${ground - 170} L 540 ${ground - 70} L 960 ${ground - 150} L 1420 ${ground - 65} L 1880 ${ground - 165} L ${W + 1200} ${ground} Z`}
        fill="#1B4363"
        stroke={INK}
        strokeWidth={3.5}
      />
      <path
        d={`M -650 ${ground - 135} L -280 ${ground - 55} M 140 ${ground - 170} L 540 ${ground - 70} M 960 ${ground - 150} L 1420 ${ground - 65}`}
        stroke="#86F2FF"
        strokeWidth={3}
        opacity={0.65}
      />
    </g>
  );
};

// ===================================================================== NEAR LAYERS (Edge-only, zero face clutter)

export const NearDebrisStreaks: React.FC<{ t: number; W: number; H: number; reverse?: boolean }> = ({ t, W, H, reverse = false }) => {
  const dir = reverse ? -1 : 1;
  return (
    <g>
      {Array.from({ length: 14 }).map((_, i) => {
        const topBand = i % 2 === 0;
        const y = topBand ? 24 + (i * 29) % 150 : H - 150 + ((i * 37) % 130);
        const speed = 12 + rnd(41, i) * 14;
        const rawX = ((rnd(42, i) * (W + 600) + dir * t * speed) % (W + 600)) - 300;
        const x = rawX < -300 ? rawX + W + 600 : rawX;
        const len = 48 + rnd(43, i) * 84;
        return (
          <g key={i}>
            <line x1={x} y1={y} x2={x + len} y2={y} stroke={i % 3 === 0 ? PALETTE.gold : PALETTE.cyan} strokeWidth={3} strokeLinecap="round" opacity={0.55} />
            <circle cx={x + (dir > 0 ? len : 0)} cy={y} r={4} fill="#F6EFE3" stroke={INK} strokeWidth={2} opacity={0.75} />
          </g>
        );
      })}
    </g>
  );
};

export const NearEdgeSilhouettes: React.FC<{ t: number; W: number; H: number; ground: number }> = ({ t, W, H, ground }) => {
  const sway = Math.sin(t * 0.05) * 6;
  return (
    <g>
      <Foreground blur={6}>
        <polygon points={`-400,${H + 300} -400,${ground - 120} ${W * 0.07 + sway},${ground + 40} ${W * 0.11},${H + 300}`} fill="#06040D" opacity={0.85} />
        <polygon points={`${W + 400},${H + 300} ${W + 400},${ground - 140} ${W * 0.93 - sway},${ground + 50} ${W * 0.89},${H + 300}`} fill="#06040D" opacity={0.85} />
      </Foreground>
      <Dust t={t} seed={601} x0={0} y0={ground - 180} w={W} h={240} n={24} o={0.4} />
    </g>
  );
};

export const NearDustMotes: React.FC<{ t: number; W: number; H: number; seed?: number }> = ({ t, W, H, seed = 77 }) => (
  <Dust t={t} seed={seed} x0={0} y0={0} w={W} h={H} n={34} o={0.5} />
);

export const NearSpray: React.FC<{ t: number; W: number; H: number; ground: number }> = ({ t, W, H, ground }) => (
  <g>
    {Array.from({ length: 18 }).map((_, i) => {
      const rightSide = i % 2 === 1;
      const x = (rightSide ? W * 0.88 : W * 0.04) + Math.sin(t * 0.1 + i) * 28 + rnd(91, i) * (W * 0.08);
      const y = ground - 140 + ((rnd(92, i) * 260 - t * 2.2) % 260 + 260) % 260;
      return <circle key={i} cx={x} cy={y} r={3 + rnd(93, i) * 4} fill="#D8F6FF" opacity={0.45} />;
    })}
    <Dust t={t} seed={95} x0={0} y0={H * 0.6} w={W} h={H * 0.4} n={18} o={0.35} />
  </g>
);

export const NearBokehSparks: React.FC<{ t: number; W: number; H: number }> = ({ t, W, H }) => (
  <g>
    <Bokeh seed={812} n={6} x0={-60} y0={H * 0.72} w={W * 0.16} h={H * 0.25} t={t} o={0.25} />
    <Bokeh seed={819} n={6} x0={W * 0.84} y0={H * 0.72} w={W * 0.18} h={H * 0.25} t={t} o={0.25} />
  </g>
);

export const NearSnowStreaks: React.FC<{ t: number; W: number; H: number }> = ({ t, W, H }) => (
  <g>
    {Array.from({ length: 20 }).map((_, i) => {
      const edgeLeft = i % 2 === 0;
      const bx = edgeLeft ? rnd(121, i) * W * 0.14 : W * 0.86 + rnd(121, i) * W * 0.14;
      const x = bx + ((t * 5 + i * 31) % 120) - 60;
      const y = ((rnd(122, i) * H + t * 2.4) % H);
      return <line key={i} x1={x} y1={y} x2={x + 22} y2={y + 8} stroke="#DFF8FF" strokeWidth={2.5} strokeLinecap="round" opacity={0.55} />;
    })}
  </g>
);

// ===================================================================== MID GROUND + LIGHT VEIL

export const MidGround: React.FC<{
  W: number; H: number; ground: number;
  fill?: string; rim?: string; tilt?: number; cracks?: boolean;
  horizon?: 'ridge' | 'city' | 'ice' | 'coast' | 'grid' | 'none';
}> = ({ W, H, ground, fill = '#1E1B33', rim = '#9BB8F0', tilt = 0, cracks = false, horizon = 'ridge' }) => (
  <g transform={tilt ? `rotate(${tilt} ${W / 2} ${ground})` : undefined}>
    {/* Plane 1: distant mid-layer silhouette bank */}
    {horizon === 'ridge' ? (
      <path
        d={`M -1400 ${ground} L -700 ${ground - 72} L -180 ${ground - 34} L 280 ${ground - 86} L 760 ${ground - 40} L 1280 ${ground - 78} L 1760 ${ground - 32} L ${W + 1400} ${ground} Z`}
        fill="#151428"
        stroke={INK}
        strokeWidth={3.5}
      />
    ) : horizon === 'ice' ? (
      <path
        d={`M -1400 ${ground} L -520 ${ground - 64} L 40 ${ground - 28} L 540 ${ground - 74} L 1060 ${ground - 30} L 1640 ${ground - 68} L ${W + 1400} ${ground} Z`}
        fill="#1C3F5D"
        stroke={INK}
        strokeWidth={3.5}
      />
    ) : horizon === 'city' ? (
      <path
        d={`M -1400 ${ground} L -600 ${ground - 85} L -450 ${ground - 85} L -450 ${ground - 42} L 120 ${ground - 92} L 280 ${ground - 92} L 280 ${ground - 38} L 980 ${ground - 88} L 1140 ${ground - 88} L 1140 ${ground - 45} L ${W + 1400} ${ground} Z`}
        fill="#171933"
        stroke={INK}
        strokeWidth={3.5}
      />
    ) : horizon === 'coast' ? (
      <rect x={-1400} y={ground - 36} width={W + 2800} height={36} fill="#185C72" stroke={INK} strokeWidth={3.5} />
    ) : null}
    {/* Plane 3: Ground plane with tonal band and pale rim line */}
    <rect x={-1400} y={ground} width={W + 2800} height={H + 1600} fill={fill} />
    <rect x={-1400} y={ground} width={W + 2800} height={26} fill="#FFFFFF" opacity={0.055} />
    <line x1={-1400} y1={ground} x2={W + 1400} y2={ground} stroke={rim} strokeWidth={4} opacity={0.85} />
    {cracks ? (
      <g stroke={INK} strokeWidth={3.5} fill="none">
        <polyline points={`${W * 0.22},${ground} ${W * 0.24},${ground + 45} ${W * 0.21},${ground + 85}`} />
        <polyline points={`${W * 0.72},${ground} ${W * 0.75},${ground + 52} ${W * 0.71},${ground + 98}`} />
      </g>
    ) : null}
  </g>
);

export const VeilDust: React.FC<{
  t: number; W: number; H: number; ground: number; id: string;
  hx?: number; hy?: number; veil?: number; seed?: number;
}> = ({ t, W, H, ground, id, hx, hy, veil = 0.34, seed = 41 }) => {
  const m = metrics(W, H, ground);
  const cx = hx ?? m.hx;
  const cy = hy ?? m.hy;
  return (
    <g>
      <LightVeil
        id={`${id}veil`}
        lights={[
          [cx, cy, 560],
          [W * 0.46, ground - 150, 520],
        ]}
        o={veil}
      />
      <Dust t={t} seed={seed} x0={0} y0={H * 0.15} w={W} h={H * 0.75} n={28} o={0.42} />
    </g>
  );
};

// ===================================================================== REUSABLE MID-LAYER HERO WIDGETS

export const SpeedArrow: React.FC<{
  x: number; y: number; w?: number; t: number; reverse?: boolean; color?: string; label?: string;
}> = ({ x, y, w = 360, t, reverse = false, color = PALETTE.gold, label }) => {
  const dir = reverse ? -1 : 1;
  const pulse = Math.sin(t * 0.18) * 10;
  return (
    <g transform={`translate(${x} ${y})`}>
      <Glow x={0} y={0} r={w * 0.55} kind={color === PALETTE.red ? 'red' : 'warm'} o={0.35} />
      <g transform={`scale(${dir} 1) translate(${pulse * 0.4} 0)`}>
        <polygon
          points={`${-w / 2},-22 ${w / 2 - 58},-22 ${w / 2 - 58},-48 ${w / 2},0 ${w / 2 - 58},48 ${w / 2 - 58},22 ${-w / 2},22`}
          fill={color}
          stroke={INK}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        {[-1, 0, 1].map((i) => (
          <line
            key={i}
            x1={-w / 2 - 22 - i * 24}
            y1={-16 + Math.abs(i) * 5}
            x2={-w / 2 - 54 - i * 24}
            y2={-16 + Math.abs(i) * 5}
            stroke={color}
            strokeWidth={4}
            strokeLinecap="round"
            opacity={0.75 - i * 0.2}
          />
        ))}
      </g>
      {label ? <BrandChip x={0} y={-68} t={t} text={label} color={color} /> : null}
    </g>
  );
};

export const EarthGlobe: React.FC<{
  x: number; y: number; r?: number; t: number; tilt?: number;
  stopped?: boolean; reverse?: boolean; highlightEq?: boolean; polesGlow?: boolean;
  latLines?: boolean; id: string;
}> = ({ x, y, r = 135, t, tilt = 23.4, stopped = false, reverse = false, highlightEq = true, polesGlow = false, latLines = true, id }) => {
  const drift = stopped ? 0 : ((t * 1.4) % 160) * (reverse ? -1 : 1);
  return (
    <g transform={`translate(${x} ${y}) scale(${pop0(t)})`}>
      <Glow x={0} y={0} r={r * 2.1} kind={highlightEq && stopped ? 'red' : 'cool'} o={0.5} />
      <defs>
        <clipPath id={`${id}eg`}>
          <circle cx={0} cy={0} r={r} />
        </clipPath>
      </defs>
      <circle cx={0} cy={0} r={r} fill="#185C9E" />
      <g clipPath={`url(#${id}eg)`}>
        <g transform={`translate(${(drift - 80) * 0.35} 0)`}>
          <path d={`M ${-r * 0.7} ${-r * 0.55} Q ${-r * 0.25} ${-r * 0.7} ${-r * 0.05} ${-r * 0.35} Q ${-r * 0.2} 0 ${-r * 0.45} ${r * 0.1} Q ${-r * 0.75} ${-r * 0.1} ${-r * 0.7} ${-r * 0.55} Z`} fill="#2FB7A6" stroke={INK} strokeWidth={3.5} />
          <path d={`M ${r * 0.12} ${-r * 0.68} Q ${r * 0.6} ${-r * 0.72} ${r * 0.8} ${-r * 0.3} Q ${r * 0.55} ${-r * 0.08} ${r * 0.22} ${-r * 0.18} Z`} fill="#3CC48D" stroke={INK} strokeWidth={3.5} />
          <path d={`M ${-r * 0.42} ${r * 0.18} Q ${-r * 0.05} ${r * 0.1} ${r * 0.15} ${r * 0.45} Q ${-r * 0.1} ${r * 0.78} ${-r * 0.48} ${r * 0.62} Z`} fill="#2FB7A6" stroke={INK} strokeWidth={3.5} />
        </g>
        <g transform={`rotate(${tilt})`}>
          {latLines ? [-0.62, -0.32, 0.32, 0.62].map((f, i) => (
            <ellipse key={i} cx={0} cy={r * f} rx={r * Math.sqrt(1 - f * f)} ry={r * 0.14} fill="none" stroke={PALETTE.cyan} strokeWidth={2.5} strokeDasharray="7 6" opacity={0.6} />
          )) : null}
          {highlightEq ? (
            <ellipse cx={0} cy={0} rx={r + 4} ry={r * 0.2} fill="none" stroke={stopped ? PALETTE.red : PALETTE.gold} strokeWidth={5} />
          ) : null}
        </g>
        <path d={`M ${r * 0.22} ${-r} A ${r} ${r} 0 0 1 ${r * 0.22} ${r} A ${r * 0.65} ${r} 0 0 0 ${r * 0.22} ${-r} Z`} fill="#060412" opacity={0.44} />
      </g>
      <circle cx={0} cy={0} r={r} fill="none" stroke={INK} strokeWidth={4} />
      {polesGlow ? (
        <g transform={`rotate(${tilt})`}>
          <circle cx={0} cy={-r} r={14} fill={PALETTE.green} stroke={INK} strokeWidth={3.5} />
          <circle cx={0} cy={r} r={14} fill={PALETTE.green} stroke={INK} strokeWidth={3.5} />
        </g>
      ) : null}
    </g>
  );
};

export const DataCard: React.FC<{
  x: number; y: number; w?: number; h?: number; t: number; delay?: number;
  title: string; value: string; color?: string; sub?: string;
}> = ({ x, y, w = 240, h = 128, t, delay = 0, title, value, color = PALETTE.gold, sub }) => {
  const s = pop0(t, delay);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill={PALETTE.pill} opacity={0.94} stroke={color} strokeWidth={4} />
      <text y={-h * 0.16} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.pillSub} letterSpacing={2.5}>
        {title}
      </text>
      <text y={sub ? 12 : 22} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={36} fill={color}>
        {value}
      </text>
      {sub ? (
        <text y={h * 0.36} textAnchor="middle" fontFamily={FONTS.ui} fontSize={17} fill={PALETTE.cream} opacity={0.85}>
          {sub}
        </text>
      ) : null}
    </g>
  );
};

export const BarMeter: React.FC<{
  x: number; y: number; w?: number; label: string; valueText: string;
  frac: number; t: number; p: number; color?: string;
}> = ({ x, y, w = 440, label, valueText, frac, t, p, color = PALETTE.gold }) => {
  const fillW = w * clamp(frac * easeOut(clamp(p * 1.4)));
  return (
    <g transform={`translate(${x} ${y}) scale(${pop0(t)})`}>
      <text x={-w / 2} y={-16} textAnchor="start" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.cream} letterSpacing={2}>
        {label}
      </text>
      <text x={w / 2} y={-16} textAnchor="end" fontFamily={FONTS.ui} fontWeight={700} fontSize={22} fill={color}>
        {valueText}
      </text>
      <rect x={-w / 2} y={0} width={w} height={32} rx={10} fill="#121024" stroke={INK} strokeWidth={4} />
      <rect x={-w / 2 + 4} y={4} width={Math.max(8, fillW - 8)} height={24} rx={7} fill={color} />
    </g>
  );
};

export const JetSilhouette: React.FC<{ x: number; y: number; s?: number; t: number; angle?: number }> = ({ x, y, s = 1, t, angle = 0 }) => {
  const bob = Math.sin(t * 0.12) * 5;
  return (
    <g transform={`translate(${x} ${y + bob}) rotate(${angle}) scale(${s})`}>
      <Glow x={-70} y={4} r={75} kind="cool" o={0.35} />
      <line x1={-170} y1={6} x2={-65} y2={6} stroke={PALETTE.cyan} strokeWidth={4} strokeDasharray="12 8" opacity={0.75} />
      <path
        d="M -85 4 L -50 -10 L 62 -12 Q 96 -12 112 2 Q 96 14 55 14 L -52 14 Z"
        fill="#DCEBFF"
        stroke={INK}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <polygon points="-78,4 -96,-34 -68,-34 -48,4" fill="#A4BFE0" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <polygon points="-14,6 28,6 4,40 -26,40" fill="#88A9D6" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M 78 -7 Q 95 -7 104 1 L 78 1 Z" fill="#234873" />
    </g>
  );
};

export const CarSilhouette: React.FC<{ x: number; y: number; s?: number; color?: string; angle?: number }> = ({ x, y, s = 1, color = PALETTE.orange, angle = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${s})`}>
    <path d="M -78 16 L -74 -4 L -40 -28 L 28 -28 L 58 -4 L 82 2 L 82 18 Z" fill={color} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <polygon points="-32,-20 22,-20 44,-4 -40,-4" fill="#8BE9FD" stroke={INK} strokeWidth={3} />
    <circle cx={-44} cy={18} r={16} fill="#1E1B30" stroke={INK} strokeWidth={4} />
    <circle cx={-44} cy={18} r={6} fill="#DCEBFF" />
    <circle cx={46} cy={18} r={16} fill="#1E1B30" stroke={INK} strokeWidth={4} />
    <circle cx={46} cy={18} r={6} fill="#DCEBFF" />
  </g>
);

export const BuildingBlock: React.FC<{ x: number; ground: number; w: number; h: number; shear?: number; color?: string }> = ({
  x, ground, w, h, shear = 0, color = '#2A2948',
}) => (
  <g transform={`translate(${x} ${ground}) skewX(${shear})`}>
    <rect x={-w / 2} y={-h} width={w} height={h} fill={color} stroke={INK} strokeWidth={4} />
    {Array.from({ length: 8 }).map((_, i) => (
      <rect
        key={i}
        x={-w / 2 + 16 + (i % 2) * (w * 0.42)}
        y={-h + 24 + Math.floor(i / 2) * (h * 0.2)}
        width={w * 0.24}
        height={24}
        rx={3}
        fill={i % 3 === 0 ? PALETTE.gold : PALETTE.cyan}
        opacity={0.75}
      />
    ))}
  </g>
);

export const WallWave: React.FC<{ x: number; ground: number; h: number; t: number; reverse?: boolean }> = ({ x, ground, h, t, reverse = false }) => {
  const dir = reverse ? -1 : 1;
  const sw = Math.sin(t * 0.14) * 10;
  return (
    <g transform={`translate(${x} ${ground}) scale(${dir} 1)`}>
      <Glow x={-40} y={-h * 0.6} r={h * 1.1} kind="cool" o={0.45} />
      <path
        d={`M -340 0 Q -210 ${-h * 0.35} -120 ${-h * 0.85} Q -20 ${-h * 1.18} 90 ${-h * 0.92} Q 150 ${-h * 0.65} 95 ${-h * 0.42} Q 40 ${-h * 0.6} 18 ${-h * 0.35} Q -5 ${-h * 0.1} 120 0 Z`}
        fill="#1F7E94"
        stroke={INK}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <path
        d={`M -115 ${-h * 0.82 + sw * 0.3} Q -20 ${-h * 1.15} 88 ${-h * 0.9} Q 145 ${-h * 0.65} 92 ${-h * 0.44} Q 52 ${-h * 0.62} 14 ${-h * 0.48} Q -65 ${-h * 0.68} -115 ${-h * 0.82 + sw * 0.3} Z`}
        fill="#2FB7A6"
        stroke={INK}
        strokeWidth={3.5}
      />
      <path
        d={`M 18 ${-h * 0.98} Q 96 ${-h * 1.05} 125 ${-h * 0.64} Q 96 ${-h * 0.5} 74 ${-h * 0.68} Q 52 ${-h * 0.82} 18 ${-h * 0.98} Z`}
        fill={PALETTE.cream}
        stroke={INK}
        strokeWidth={3.5}
      />
    </g>
  );
};

export const RedCrossBadge: React.FC<{ x: number; y: number; r?: number; t: number }> = ({ x, y, r = 46, t }) => (
  <g transform={`translate(${x} ${y}) scale(${pop0(t)})`}>
    <Glow x={0} y={0} r={r * 1.8} kind="red" o={0.5} />
    <circle cx={0} cy={0} r={r} fill={PALETTE.red} stroke={INK} strokeWidth={4} />
    <line x1={-r * 0.44} y1={-r * 0.44} x2={r * 0.44} y2={r * 0.44} stroke={PALETTE.cream} strokeWidth={8} strokeLinecap="round" />
    <line x1={r * 0.44} y1={-r * 0.44} x2={-r * 0.44} y2={r * 0.44} stroke={PALETTE.cream} strokeWidth={8} strokeLinecap="round" />
  </g>
);

export const SonicCone: React.FC<{ x: number; y: number; w?: number; h?: number; t: number; mach?: string }> = ({
  x, y, w = 360, h = 210, t, mach,
}) => {
  const pulse = (t * 0.05) % 1;
  return (
    <g transform={`translate(${x} ${y})`}>
      <Glow x={w * 0.25} y={0} r={w * 0.7} kind="cool" o={0.45} />
      <polygon points={`${w * 0.45},0 ${-w * 0.55},${-h * 0.55} ${-w * 0.55},${h * 0.55}`} fill="#38C8F2" opacity={0.14} />
      <polyline points={`${-w * 0.55},${-h * 0.55} ${w * 0.45},0 ${-w * 0.55},${h * 0.55}`} fill="none" stroke={PALETTE.gold} strokeWidth={5} strokeLinejoin="round" />
      {[0, 1, 2].map((i) => {
        const f = (pulse + i * 0.33) % 1;
        return (
          <ellipse
            key={i}
            cx={w * 0.38 - f * w * 0.85}
            cy={0}
            rx={16 + f * 30}
            ry={32 + f * (h * 0.48)}
            fill="none"
            stroke={PALETTE.cyan}
            strokeWidth={3}
            opacity={(1 - f) * 0.75}
          />
        );
      })}
      {mach ? <BrandChip x={0} y={-h * 0.58} t={t} text={mach} color={PALETTE.gold} /> : null}
    </g>
  );
};

export const HelperLabel: React.FC<{ x: number; y: number; t: number; text: string; color?: string }> = ({ x, y, t, text, color = PALETTE.cyan }) => (
  <BrandLabel x={x} y={y} t={t} text={text} size={24} color={color} />
);
