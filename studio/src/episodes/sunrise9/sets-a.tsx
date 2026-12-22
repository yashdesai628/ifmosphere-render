import React from 'react';
import type { Registry, SetProps } from './render';
import {
  C, INK, SW, shotMeta, layoutOf, SkyGrad, FrostMotes, WinterRooftops, NearEdges, ClockDial, PanelCard,
  clamp, lerp, easeInOut, easeOut, backOut, rnd, Glow, Dust, LightVeil, Cone, Stars, Rays, GroundPlane, PALETTE, FONTS,
} from './helpers';

// 1. ALARMDARK — Hero Frame 0: pitch-dark morning, Pip tiny beside huge glowing alarm clock 08:06, sun below horizon, 9 days late.
const AlarmDarkSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { num, seed, variant, spStr } = shotMeta(id, sp);
  const L = layoutOf(W, H, ground);
  const vert = L.vert;
  const times = ['08:06', '08:05', '08:06', '08:04', '08:06'];
  const timeStr = num === 1 ? '08:06' : spStr('time', times[variant]);
  const clockX = vert ? W * 0.72 : W * 0.78;
  const clockY = vert ? ground - 310 : ground - 265;
  const clockR = vert ? 148 : 185;
  const sunX = vert ? W * 0.34 : W * 0.38;
  const horizonY = vert ? ground - 165 : ground - 125;
  // Sun stays stubbornly below horizon, dipping slightly deeper on darker variants
  const sunDepth = 54 + (variant % 3) * 14 + Math.sin(t / 30) * 4;

  if (layer === 'far') {
    return (
      <g>
        <SkyGrad id={`${id}sky`} top="#050410" mid="#0B0B24" bot="#15193D" W={W} H={H} horizonY={horizonY} />
        <Stars seed={seed} x0={-800} y0={-1000} w={W + 1600} h={horizonY + 1000} t={t} n={130} o={0.88} />
        {/* Faint teal-indigo pre-dawn ribbon far below horizon */}
        <Glow x={sunX} y={horizonY + 40} r={340} kind="cool" o={0.28} />
        <Glow x={sunX} y={horizonY + sunDepth} r={220} kind="warm" o={0.34} />
        <Rays x={sunX} y={horizonY + sunDepth} t={t} len={780} n={10} o={0.07} color={C.amber} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges kind="window" W={W} H={H} t={t} accent={C.frost} />;
  }

  // mid layer: bedroom window looking onto dark rooftops + sun below horizon + colossal glowing alarm clock + ground
  const vib = Math.sin(t * 2.1) * (num === 1 ? 2.4 : 1.8);
  const minHand = 36 + p * 6 + variant * 1.5;
  const secHand = t * 6;
  const winX = vert ? W * 0.08 : W * 0.09;
  const winY = vert ? H * 0.42 : H * 0.25;
  const winW = vert ? W * 0.48 : W * 0.46;
  const winH = vert ? 390 : 385;
  return (
    <g>
      {/* Back bedroom wall in deep winter navy */}
      <rect x={-1200} y={-900} width={W + 2400} height={ground + 900} fill="#0E0E24" />
      {/* Subtle vertical wallpaper stripes */}
      {Array.from({ length: 18 }).map((_, i) => (
        <rect key={i} x={-400 + i * 160} y={-600} width={44} height={ground + 600} fill="#141533" opacity={0.38} />
      ))}

      {/* Giant dark bedroom window showing pitch-dark sky and sun trapped BELOW the horizon line */}
      <g>
        <defs>
          <clipPath id={`${id}winclip`}>
            <rect x={winX} y={winY} width={winW} height={winH} rx={12} />
          </clipPath>
        </defs>
        <rect x={winX - 16} y={winY - 16} width={winW + 32} height={winH + 32} rx={18} fill="#1C1D3A" stroke={INK} strokeWidth={4.2} />
        <g clipPath={`url(#${id}winclip)`}>
          <rect x={winX} y={winY} width={winW} height={winH} fill="#08081B" />
          <Stars seed={seed + 5} x0={winX} y0={winY} w={winW} h={winH * 0.72} t={t} n={38} o={0.9} />
          {/* Dashed horizon line inside window */}
          <line x1={winX} y1={winY + winH * 0.7} x2={winX + winW} y2={winY + winH * 0.7} stroke={C.tealRim} strokeWidth={3} strokeDasharray="10 8" opacity={0.75} />
          {/* Sun trapped BELOW the horizon line — glowing amber crown peeking */}
          <Glow x={winX + winW * 0.52} y={winY + winH * 0.7 + sunDepth * 0.7} r={160} kind="warm" o={0.58} />
          <circle cx={winX + winW * 0.52} cy={winY + winH * 0.7 + sunDepth * 0.72} r={44} fill={C.gold} stroke={INK} strokeWidth={3.5} opacity={0.92} />
          {/* Dark earth/rooftop horizon mask above the buried sun */}
          <rect x={winX} y={winY + winH * 0.7} width={winW} height={winH * 0.35} fill="#0D1025" opacity={0.72} />
          <WinterRooftops y={winY + winH * 0.72} W={winX + winW} seed={seed + 9} fill="#12142B" rim={C.frost} lit={false} hScale={0.55} />
          {/* Frost ferns along window glass edges */}
          <path d={`M ${winX} ${winY} L ${winX + 85} ${winY} Q ${winX + 42} ${winY + 38} ${winX} ${winY + 95} Z`} fill={C.frost} opacity={0.22} />
          <path d={`M ${winX + winW} ${winY} L ${winX + winW - 95} ${winY} Q ${winX + winW - 44} ${winY + 46} ${winX + winW} ${winY + 100} Z`} fill={C.frost} opacity={0.22} />
          <text x={winX + winW * 0.52} y={winY + winH * 0.88} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.sky} letterSpacing={2.5}>
            SUN BELOW HORIZON
          </text>
        </g>
        {/* Window mullions */}
        <line x1={winX + winW * 0.5} y1={winY} x2={winX + winW * 0.5} y2={winY + winH} stroke="#1C1D3A" strokeWidth={10} />
        <line x1={winX} y1={winY + winH * 0.5} x2={winX + winW} y2={winY + winH * 0.5} stroke="#1C1D3A" strokeWidth={10} />
        <rect x={winX} y={winY} width={winW} height={winH} rx={12} fill="none" stroke={INK} strokeWidth={4} />
        {/* Frosted sill */}
        <rect x={winX - 28} y={winY + winH + 6} width={winW + 56} height={24} rx={8} fill="#25284E" stroke={INK} strokeWidth={SW} />
        <line x1={winX - 24} y1={winY + winH + 9} x2={winX + winW + 24} y2={winY + winH + 9} stroke={C.frost} strokeWidth={3} opacity={0.55} />
      </g>

      {/* Floor plane with frosty pale rim */}
      <GroundPlane y={ground} fill="#141830" rim={C.tealRim} />
      {/* Cast light pool on floor from huge alarm clock */}
      <ellipse cx={clockX} cy={ground + 24} rx={clockR * 1.45} ry={28} fill={C.amber} opacity={0.18} />

      {/* COLOSSAL HERO ALARM CLOCK on the right — unmistakable Frame 0 anchor */}
      <g transform={`translate(${clockX} ${clockY}) rotate(${vib * 0.35})`}>
        <Glow x={0} y={0} r={clockR * 2.3} kind="warm" o={0.62} />
        <Cone d={`M ${-clockR * 0.9} ${clockR * 0.2} L ${-clockR * 2.5} ${ground - clockY + 35} L ${clockR * 0.3} ${ground - clockY + 35} Z`} o={0.18} />
        {/* Heavy brass legs sitting on ground */}
        <line x1={-clockR * 0.55} y1={clockR * 0.8} x2={-clockR * 0.78} y2={ground - clockY + 4} stroke={C.gold} strokeWidth={18} strokeLinecap="round" />
        <line x1={-clockR * 0.55} y1={clockR * 0.8} x2={-clockR * 0.78} y2={ground - clockY + 4} stroke={INK} strokeWidth={4} strokeLinecap="round" />
        <line x1={clockR * 0.55} y1={clockR * 0.8} x2={clockR * 0.78} y2={ground - clockY + 4} stroke={C.gold} strokeWidth={18} strokeLinecap="round" />
        <line x1={clockR * 0.55} y1={clockR * 0.8} x2={clockR * 0.78} y2={ground - clockY + 4} stroke={INK} strokeWidth={4} strokeLinecap="round" />
        {/* Twin trembling brass bells */}
        <g transform={`translate(${-clockR * 0.72} ${-clockR * 0.85}) rotate(${-35 + vib * 1.8})`}>
          <path d={`M ${-clockR * 0.36} 12 A ${clockR * 0.36} ${clockR * 0.34} 0 0 1 ${clockR * 0.36} 12 Z`} fill={C.gold} stroke={INK} strokeWidth={4.2} />
        </g>
        <g transform={`translate(${clockR * 0.72} ${-clockR * 0.85}) rotate(${35 - vib * 1.8})`}>
          <path d={`M ${-clockR * 0.36} 12 A ${clockR * 0.36} ${clockR * 0.34} 0 0 1 ${clockR * 0.36} 12 Z`} fill={C.gold} stroke={INK} strokeWidth={4.2} />
        </g>
        {/* Hammer post */}
        <line x1={0} y1={-clockR * 0.96} x2={vib * 4} y2={-clockR * 1.28} stroke={C.gold} strokeWidth={9} strokeLinecap="round" />
        <circle cx={vib * 4} cy={-clockR * 1.28} r={14} fill={C.red} stroke={INK} strokeWidth={4} />
        {/* Ringing vibration arcs */}
        <g stroke={C.gold} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.45 + 0.45 * Math.abs(Math.sin(t * 0.55))}>
          <path d={`M ${-clockR * 1.12} ${-clockR * 0.95} Q ${-clockR * 1.32} ${-clockR * 0.72} ${-clockR * 1.18} ${-clockR * 0.48}`} />
          <path d={`M ${clockR * 1.12} ${-clockR * 0.95} Q ${clockR * 1.32} ${-clockR * 0.72} ${clockR * 1.18} ${-clockR * 0.48}`} />
        </g>
        {/* Outer crimson casing */}
        <circle r={clockR + 24} fill={C.red} stroke={INK} strokeWidth={5} />
        <ClockDial x={0} y={0} r={clockR} hourDeg={243 + p * 2} minDeg={minHand} secDeg={secHand} rimColor={C.gold} glow={0} />
        {/* Glowing digital plaque mounted at base of giant alarm */}
        <g transform={`translate(0 ${clockR + 48})`}>
          <rect x={-130} y={-28} width={260} height={56} rx={14} fill={C.card} stroke={C.gold} strokeWidth={3.5} />
          <text y={11} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={34} fill={PALETTE.gold} letterSpacing={3}>
            {timeStr} · -9d
          </text>
        </g>
      </g>

      <LightVeil id={`${id}veil`} lights={[[clockX, clockY, 540], [winX + winW * 0.5, winY + winH * 0.65, 420], [W * 0.4, ground - 140, 360]]} o={0.42} />
      <FrostMotes t={t} seed={seed + 2} W={W} H={H} n={24} o={0.55} />
      <Dust t={t} seed={seed + 3} x0={0} y0={180} w={W} h={ground - 120} n={30} o={0.48} />
    </g>
  );
};

// 2. SPLITDAY — Half dark morning left, half golden evening right, daylight bar sliding right.
const SplitDaySet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { seed, variant } = shotMeta(id, sp);
  const vert = H > W;
  const splitX = W * 0.5;
  const barY = vert ? H * 0.51 : H * 0.44;
  const barW = vert ? W * 0.78 : W * 0.72;
  const barX0 = (W - barW) / 2;
  const slide = lerp(-36, 78 + variant * 12, easeInOut(p));

  if (layer === 'far') {
    return (
      <g>
        <SkyGrad id={`${id}skyL`} top="#060513" mid="#0E102C" bot="#1B2147" W={W} H={H} horizonY={ground} />
        <defs>
          <linearGradient id={`${id}skyR`} x1="0" y1={-H * 0.4} x2="0" y2={ground + 80} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1B133A" />
            <stop offset="56%" stopColor="#6E3554" />
            <stop offset="100%" stopColor="#F0944D" />
          </linearGradient>
        </defs>
        <rect x={splitX} y={-1600} width={W + 1600} height={H + 3200} fill={`url(#${id}skyR)`} />
        <Stars seed={seed} x0={-600} y0={-800} w={splitX + 600} h={ground + 800} t={t} n={85} o={0.9} />
        <Glow x={W * 0.82} y={ground - 140} r={360} kind="warm" o={0.68} />
        <Rays x={W * 0.82} y={ground - 140} t={t} len={1200} n={14} o={0.14} color={C.gold} />
        <circle cx={W * 0.82} cy={ground - 140} r={54} fill={C.gold} stroke={INK} strokeWidth={3.5} opacity={0.92} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges kind="rooftop" W={W} H={H} t={t} accent={C.gold} />;
  }

  return (
    <g>
      {/* Distant rooftops split cold left / warm right */}
      <WinterRooftops y={ground - 6} W={W} seed={seed + 4} fill="#13162D" rim={C.frost} lit={true} t={t} hScale={0.75} />
      {/* Glowing vertical seam */}
      <line x1={splitX} y1={-400} x2={splitX} y2={ground} stroke={C.gold} strokeWidth={3.5} strokeDasharray="12 10" opacity={0.65} />

      {/* Ground plane split frost-teal left, warm dusk right */}
      <GroundPlane y={ground} fill="#181D38" rim={C.frost} />
      <rect x={splitX} y={ground} width={W + 1600} height={1800} fill="#2A1D3D" opacity={0.65} />
      <line x1={splitX} y1={ground} x2={W + 1600} y2={ground} stroke={C.amber} strokeWidth={3.5} opacity={0.75} />

      {/* Hero sliding daylight bar spanning the middle plane */}
      <PanelCard x={W / 2} y={barY} w={barW + 84} h={168} accent={C.gold}>
        <text x={-barW * 0.36} y={-50} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={PALETTE.sky} letterSpacing={2.5}>
          MORNING: DARKER
        </text>
        <text x={barW * 0.36} y={-50} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={PALETTE.gold} letterSpacing={2.5}>
          EVENING: BRIGHTER
        </text>
        {/* Dark night track */}
        <rect x={-barW / 2} y={-24} width={barW} height={52} rx={12} fill="#09091A" stroke={INK} strokeWidth={3.5} />
        {/* Sliding golden daylight block */}
        <g transform={`translate(${slide} 0)`}>
          <Glow x={0} y={2} r={160} kind="warm" o={0.35} />
          <rect x={-barW * 0.28} y={-20} width={barW * 0.56} height={44} rx={10} fill={C.gold} stroke={INK} strokeWidth={3.5} />
          <rect x={-barW * 0.28 + 6} y={-14} width={barW * 0.56 - 12} height={12} rx={5} fill={C.cream} opacity={0.45} />
          {/* Left sunrise arrow & right sunset arrow */}
          <path d={`M ${-barW * 0.28 - 28} 2 L ${-barW * 0.28 - 6} 2`} stroke={C.red} strokeWidth={5} strokeLinecap="round" />
          <polygon points={`${-barW * 0.28 - 4},2 ${-barW * 0.28 - 16},-8 ${-barW * 0.28 - 16},12`} fill={C.red} />
          <path d={`M ${barW * 0.28 + 6} 2 L ${barW * 0.28 + 34} 2`} stroke={C.green} strokeWidth={5} strokeLinecap="round" />
          <polygon points={`${barW * 0.28 + 42},2 ${barW * 0.28 + 26},-9 ${barW * 0.28 + 26},13`} fill={C.green} />
        </g>
        <text y={56} textAnchor="middle" fontFamily={FONTS.ui} fontSize={21} fill={PALETTE.cream} letterSpacing={2.5}>
          DAYLIGHT BLOCK SLIDING RIGHT →
        </text>
      </PanelCard>
      {/* Hidden reference to barX0 to ensure clean layout */}
      <circle cx={barX0} cy={barY} r={0} opacity={0} />

      <LightVeil id={`${id}veil`} lights={[[W / 2, barY, 560], [W * 0.8, ground - 140, 440]]} o={0.32} />
      <FrostMotes t={t} seed={seed + 7} W={W * 0.5} H={H} n={16} o={0.6} />
      <Dust t={t} seed={seed + 8} x0={splitX} y0={160} w={W * 0.5} h={ground - 160} n={26} o={0.55} />
    </g>
  );
};

// 3. COUNTDOWN — Calendar pages 22 to 30 Dec flipping, big glowing 9 counter.
const CountdownSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { seed, variant } = shotMeta(id, sp);
  const L = layoutOf(W, H, ground);
  const vert = L.vert;

  if (layer === 'far') {
    return (
      <g>
        <SkyGrad id={`${id}sky`} top="#070615" mid="#111030" bot="#1B1B46" W={W} H={H} horizonY={ground} />
        <Stars seed={seed} x0={-800} y0={-900} w={W + 1600} h={ground + 900} t={t} n={110} o={0.82} />
        <Rays x={L.hx} y={L.hy} t={t} len={1300} n={12} o={0.1} color={C.gold} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges kind="bezel" W={W} H={H} t={t} accent={C.gold} />;
  }

  // Flip progress across 22..30 (9 days)
  const dayFloat = lerp(22, 30, easeOut(clamp(p * 1.15)));
  const activeDay = Math.min(30, Math.floor(dayFloat));
  const flipFrac = dayFloat - Math.floor(dayFloat);
  const countNum = Math.max(1, Math.min(9, Math.round(lerp(1, 9, easeOut(clamp(p * 1.25))))));
  const displayN = variant % 2 === 0 ? 9 : countNum;
  const rowY = vert ? H * 0.46 : H * 0.43;
  const cardSpan = vert ? W * 0.82 : W * 0.56;
  const startX = vert ? W * 0.09 : W * 0.1;
  const heroX = vert ? W * 0.74 : W * 0.81;
  const heroY = vert ? H * 0.59 : H * 0.52;

  return (
    <g>
      {/* Back timeline wall glow */}
      <Glow x={heroX} y={heroY} r={340} kind="warm" o={0.5} />
      <GroundPlane y={ground} fill="#14162E" rim={C.gold} />

      {/* Cascading row of calendar pages 22 -> 30 DEC */}
      {[22, 23, 24, 25, 26, 27, 28, 29, 30].map((d, idx) => {
        const cx = startX + (idx / 8) * cardSpan;
        const passed = d < activeDay;
        const current = d === activeDay;
        const yOff = current ? -18 * backOut(clamp(flipFrac * 2)) : passed ? 8 : 0;
        const tilt = passed ? -8 : current ? Math.sin(t / 8) * 3 : 0;
        const accent = d === 30 ? C.red : current ? C.gold : C.slate;
        return (
          <g key={d} transform={`translate(${cx} ${rowY + yOff}) rotate(${tilt})`}>
            <rect x={-42} y={-58} width={84} height={116} rx={11} fill={passed ? '#1B1D3B' : C.cream} stroke={INK} strokeWidth={3.6} opacity={passed ? 0.65 : 1} />
            <rect x={-42} y={-58} width={84} height={26} rx={8} fill={accent} stroke={INK} strokeWidth={3} />
            <text y={-40} textAnchor="middle" fontFamily={FONTS.ui} fontSize={14} fill={PALETTE.cream} letterSpacing={2}>
              DEC
            </text>
            <rect x={-30} y={-22} width={60} height={64} rx={8} fill={C.card} stroke={INK} strokeWidth={2.5} />
            <text y={22} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={34} fill={d === 30 ? PALETTE.orange : current ? PALETTE.gold : PALETTE.cream}>
              {d}
            </text>
          </g>
        );
      })}

      {/* Big glowing 9 countdown monolith */}
      <PanelCard x={heroX} y={heroY} w={vert ? 230 : 270} h={vert ? 250 : 300} accent={C.gold}>
        <text y={-88} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={PALETTE.sky} letterSpacing={3}>
          DAYS LATE
        </text>
        <text y={36} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={vert ? 132 : 162} fill={PALETTE.gold}>
          {displayN}
        </text>
        <text y={102} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={PALETTE.orange} letterSpacing={2.5}>
          21 → 30 DEC
        </text>
      </PanelCard>

      <LightVeil id={`${id}veil`} lights={[[heroX, heroY, 480], [startX + cardSpan * 0.5, rowY, 520]]} o={0.38} />
      <Dust t={t} seed={seed + 4} x0={0} y0={160} w={W} h={ground - 120} n={34} o={0.5} />
    </g>
  );
};

// 4. LATESTSUNRISE — Pre-dawn gradient, sun disc just touching rooftops, clock 08:06, frost.
const LatestSunriseSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { seed, variant } = shotMeta(id, sp);
  const L = layoutOf(W, H, ground);
  const vert = L.vert;
  const sunX = vert ? W * 0.35 : W * 0.44;
  const roofY = ground - 24;
  // Sun disc barely kisses the roofline, creeping a hair up/down
  const sunY = roofY - 46 - easeOut(p) * 14 + (variant % 3) * 6;

  if (layer === 'far') {
    return (
      <g>
        <SkyGrad id={`${id}sky`} top="#090A22" mid="#1A224D" bot="#6B4D5C" W={W} H={H} horizonY={roofY} />
        <Stars seed={seed} x0={-800} y0={-900} w={W + 1600} h={roofY * 0.65 + 900} t={t} n={80} o={0.58} />
        <Glow x={sunX} y={sunY} r={420} kind="warm" o={0.74} />
        <Rays x={sunX} y={sunY} t={t} len={1350} n={14} o={0.16} color={C.gold} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges kind="rooftop" W={W} H={H} t={t} accent={C.frost} />;
  }

  const clockX = vert ? W * 0.72 : W * 0.79;
  const clockY = vert ? H * 0.52 : H * 0.49;
  return (
    <g>
      {/* Distant low ridge */}
      <path d={`M -600 ${roofY} L -100 ${roofY - 90} L 420 ${roofY - 58} L 980 ${roofY - 105} L 1640 ${roofY - 65} L ${W + 600} ${roofY} Z`} fill="#191F3E" />
      {/* Sun disc just touching the rooftop ridge */}
      <circle cx={sunX} cy={sunY} r={66} fill={C.gold} stroke={INK} strokeWidth={4} />
      <circle cx={sunX} cy={sunY} r={52} fill={C.cream} opacity={0.32} />
      {/* Frosty winter rooftops silhouettes */}
      <WinterRooftops y={roofY + 6} W={W} seed={seed + 3} fill="#12142A" rim={C.frost} lit={true} t={t} hScale={0.85} />
      <GroundPlane y={ground} fill="#151C36" rim={C.frost} />

      {/* Observatory frosted clock reading 08:06 */}
      <ClockDial
        x={clockX}
        y={clockY}
        r={vert ? 120 : 142}
        hourDeg={243 + p * 1.5}
        minDeg={36 + p * 5}
        secDeg={t * 6}
        rimColor={C.frost}
        glow={0.45}
        digital="08:06"
      />
      {/* Date badge above clock */}
      <PanelCard x={clockX} y={clockY - (vert ? 175 : 200)} w={210} h={52} accent={C.gold}>
        <text y={9} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={24} fill={PALETTE.gold} letterSpacing={3}>
          30 DEC · UK
        </text>
      </PanelCard>

      <LightVeil id={`${id}veil`} lights={[[sunX, sunY, 520], [clockX, clockY, 440]]} o={0.34} />
      <FrostMotes t={t} seed={seed + 6} W={W} H={H} n={32} o={0.68} />
      <Dust t={t} seed={seed + 7} x0={0} y0={160} w={W} h={ground - 120} n={28} o={0.45} />
    </g>
  );
};

// 5. SOLSTICE — Winter dusk, tiny low sun arc, longest night dome, calendar Dec 21, snowy ground.
const SolsticeSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { seed } = shotMeta(id, sp);
  const vert = H > W;
  const arcY = ground - 36;
  const arcW = vert ? W * 0.78 : W * 0.62;
  const arcX0 = vert ? W * 0.11 : W * 0.08;
  const arcH = vert ? 150 : 165;
  const sunP = lerp(0.16, 0.84, easeInOut(p));
  const sx = arcX0 + sunP * arcW;
  const sy = arcY - Math.sin(sunP * Math.PI) * arcH;

  if (layer === 'far') {
    return (
      <g>
        <SkyGrad id={`${id}sky`} top="#07071A" mid="#14183B" bot="#2E3664" W={W} H={H} horizonY={ground} />
        <Stars seed={seed} x0={-800} y0={-900} w={W + 1600} h={ground * 0.75 + 900} t={t} n={125} o={0.85} />
        {/* Huge dark night dome arch symbolizing longest night */}
        <path
          d={`M ${arcX0 - 80} ${arcY} A ${arcW * 0.64} ${arcH * 2.7} 0 0 1 ${arcX0 + arcW + 80} ${arcY}`}
          fill="none"
          stroke={C.sky}
          strokeWidth={3}
          strokeDasharray="10 12"
          opacity={0.32}
        />
        <Glow x={sx} y={sy} r={260} kind="warm" o={0.6} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges kind="snow" W={W} H={H} t={t} accent={C.frost} />;
  }

  const calX = vert ? W * 0.76 : W * 0.82;
  const calY = vert ? H * 0.49 : H * 0.47;
  return (
    <g>
      {/* Distant snow hills */}
      <path d={`M -500 ${ground} Q ${W * 0.2} ${ground - 95} ${W * 0.55} ${ground - 40} T ${W + 500} ${ground} Z`} fill="#192342" stroke={INK} strokeWidth={3.5} />
      <GroundPlane y={ground} fill="#1E2B4D" rim={C.cream} />

      {/* Low winter sun arc hugging the horizon */}
      <path
        d={`M ${arcX0} ${arcY} Q ${arcX0 + arcW / 2} ${arcY - arcH * 2} ${arcX0 + arcW} ${arcY}`}
        fill="none"
        stroke={C.gold}
        strokeWidth={5}
        strokeDasharray="12 8"
        opacity={0.85}
      />
      {/* Tiny winter sun moving along the low arc */}
      <Glow x={sx} y={sy} r={140} kind="warm" o={0.65} />
      <Rays x={sx} y={sy} t={t} len={260} n={10} o={0.22} color={C.gold} />
      <circle cx={sx} cy={sy} r={34} fill={C.gold} stroke={INK} strokeWidth={SW} />
      {/* Horizon sunrise / sunset ticks */}
      <text x={arcX0 + 10} y={arcY - 12} fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.sky}>
        08:04
      </text>
      <text x={arcX0 + arcW - 85} y={arcY - 12} fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.orange}>
        15:53
      </text>

      {/* DEC 21 Solstice calendar card */}
      <g transform={`translate(${calX} ${calY})`}>
        <rect x={-96} y={-114} width={192} height={228} rx={18} fill={C.cream} stroke={INK} strokeWidth={4.2} />
        <rect x={-96} y={-114} width={192} height={50} rx={14} fill={C.indigo2} stroke={INK} strokeWidth={4} />
        <text y={-81} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={24} fill={PALETTE.cream} letterSpacing={3}>
          DEC
        </text>
        <rect x={-74} y={-48} width={148} height={112} rx={12} fill={C.card} stroke={INK} strokeWidth={3.2} />
        <text y={30} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={78} fill={PALETTE.gold}>
          21
        </text>
        <rect x={-74} y={72} width={148} height={30} rx={8} fill={C.tealDark} />
        <text y={93} textAnchor="middle" fontFamily={FONTS.ui} fontSize={16} fill={PALETTE.cyan} letterSpacing={2}>
          SHORTEST DAY
        </text>
      </g>

      <LightVeil id={`${id}veil`} lights={[[sx, sy, 420], [calX, calY, 400]]} o={0.34} />
      <FrostMotes t={t} seed={seed + 5} W={W} H={H} n={34} o={0.72} />
    </g>
  );
};

// 6. THIEF — Dark stage; sunrise sun disc inside a tied sack silhouette dragged later along a clock timeline (NO character faces).
const ThiefSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { seed } = shotMeta(id, sp);
  const vert = H > W;
  const trackY = vert ? H * 0.56 : H * 0.62;
  const x0 = vert ? W * 0.14 : W * 0.2;
  const x1 = vert ? W * 0.86 : W * 0.84;
  const dragX = lerp(x0 + 110, x1 - 150, easeInOut(p));
  const bob = Math.sin(t / 7) * 4;

  if (layer === 'far') {
    return (
      <g>
        <SkyGrad id={`${id}sky`} top="#060512" mid="#100D26" bot="#1B173D" W={W} H={H} horizonY={ground} />
        <Stars seed={seed} x0={-600} y0={-800} w={W + 1200} h={ground + 800} t={t} n={70} o={0.55} />
        {/* Theatrical overhead searchlight cone */}
        <Cone d={`M ${dragX - 60} -200 L ${dragX + 60} -200 L ${dragX + 280} ${ground + 60} L ${dragX - 280} ${ground + 60} Z`} o={0.22} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges kind="bezel" W={W} H={H} t={t} accent={C.orange} />;
  }

  return (
    <g>
      <GroundPlane y={ground} fill="#121024" rim={C.amber} />

      {/* Timeline rail on stage */}
      <g transform={`translate(0 ${trackY})`}>
        <rect x={x0} y={-8} width={x1 - x0} height={16} rx={8} fill="#1E1E3E" stroke={INK} strokeWidth={3.5} />
        {['08:00', '08:02', '08:04', '08:06'].map((lbl, i) => {
          const tx = lerp(x0 + 40, x1 - 40, i / 3);
          return (
            <g key={lbl} transform={`translate(${tx} 0)`}>
              <line x1={0} y1={-22} x2={0} y2={22} stroke={C.gold} strokeWidth={3.5} />
              <text y={52} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={i === 3 ? PALETTE.orange : PALETTE.cream}>
                {lbl}
              </text>
            </g>
          );
        })}
      </g>

      {/* Clockwork winch gear on the right pulling the taut rope */}
      <g transform={`translate(${x1 - 24} ${trackY - 76})`}>
        <g transform={`rotate(${t * 2.2})`}>
          <circle r={44} fill={C.indigo2} stroke={C.gold} strokeWidth={5} strokeDasharray="16 10" />
          <circle r={24} fill={C.gold} stroke={INK} strokeWidth={3.5} />
          <circle r={8} fill={INK} />
        </g>
      </g>
      {/* Dragging rope */}
      <line x1={dragX + 52} y1={trackY - 82 + bob} x2={x1 - 24} y2={trackY - 76} stroke={C.amber} strokeWidth={5} strokeDasharray="10 6" />

      {/* Tied shadow sack carrying the glowing sunrise sun disc (pure object, zero character/face) */}
      <g transform={`translate(${dragX} ${trackY - 68 + bob}) rotate(${4 + Math.sin(t / 10) * 3})`}>
        <Glow x={0} y={-24} r={190} kind="warm" o={0.62} />
        {/* Sun glowing out the top neck of the sack */}
        <circle cx={0} cy={-54} r={46} fill={C.gold} stroke={INK} strokeWidth={SW} />
        <Rays x={0} y={-54} t={t} len={180} n={10} o={0.25} color={C.gold} />
        {/* Sack silhouette body */}
        <path
          d="M -68 58 Q -84 -10 -34 -36 L -48 -56 L 48 -56 L 34 -36 Q 84 -10 68 58 Q 0 74 -68 58 Z"
          fill="#221E3A"
          stroke={INK}
          strokeWidth={4.2}
          strokeLinejoin="round"
        />
        {/* Rope knot cinching the sack */}
        <rect x={-36} y={-40} width={72} height={14} rx={6} fill={C.amber} stroke={INK} strokeWidth={3.2} />
        <text y={26} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={22} fill={PALETTE.gold} letterSpacing={2}>
          SUNRISE
        </text>
      </g>

      <LightVeil id={`${id}veil`} lights={[[dragX, trackY - 70, 440], [x1 - 24, trackY - 76, 260]]} o={0.44} />
      <Dust t={t} seed={seed + 9} x0={0} y0={150} w={W} h={ground - 120} n={34} o={0.5} />
    </g>
  );
};

// 7. SLIDINGDAY — Block of daylight with sunrise, noon, sunset markers sliding right along clock ruler.
const SlidingDaySet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { seed, variant } = shotMeta(id, sp);
  const vert = H > W;
  const yMid = vert ? H * 0.51 : H * 0.45;
  const railW = vert ? W * 0.84 : W * 0.78;
  const shift = lerp(-55, 85 + variant * 10, easeInOut(p));

  if (layer === 'far') {
    return (
      <g>
        <SkyGrad id={`${id}sky`} top="#070615" mid="#101330" bot="#1B214A" W={W} H={H} horizonY={ground} />
        <Stars seed={seed} x0={-700} y0={-900} w={W + 1400} h={ground + 900} t={t} n={110} o={0.82} />
        {/* Faint concentric observatory arcs */}
        <circle cx={W / 2} cy={ground + 420} r={vert ? 720 : 880} fill="none" stroke={C.sky} strokeWidth={2} opacity={0.14} />
        <circle cx={W / 2} cy={ground + 420} r={vert ? 880 : 1060} fill="none" stroke={C.gold} strokeWidth={2} opacity={0.12} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges kind="bezel" W={W} H={H} t={t} accent={C.gold} />;
  }

  const blockW = railW * 0.48;
  return (
    <g>
      <GroundPlane y={ground} fill="#141831" rim={C.sky} />
      <PanelCard x={W / 2} y={yMid} w={railW + 70} h={240} accent={C.gold}>
        {/* Clock ruler scale across top */}
        <line x1={-railW / 2} y1={-46} x2={railW / 2} y2={-46} stroke={C.frost} strokeWidth={3} opacity={0.7} />
        {['07:00', '09:00', '11:00', '12:00', '14:00', '16:00', '17:00'].map((lbl, i) => {
          const rx = lerp(-railW / 2 + 20, railW / 2 - 20, i / 6);
          return (
            <g key={lbl} transform={`translate(${rx} -46)`}>
              <line x1={0} y1={-12} x2={0} y2={12} stroke={i === 3 ? C.gold : C.frost} strokeWidth={i === 3 ? 4 : 2.5} />
              <text y={-22} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={i === 3 ? PALETTE.gold : PALETTE.sky}>
                {lbl}
              </text>
            </g>
          );
        })}

        {/* Sliding Daylight Block carrying SUNRISE, NOON, SUNSET pins together */}
        <g transform={`translate(${shift} 16)`}>
          <Glow x={0} y={0} r={220} kind="warm" o={0.38} />
          <rect x={-blockW / 2} y={-34} width={blockW} height={68} rx={14} fill={C.gold} stroke={INK} strokeWidth={4} />
          <rect x={-blockW / 2 + 8} y={-26} width={blockW - 16} height={16} rx={6} fill={C.cream} opacity={0.45} />
          {/* Three pinned beacons */}
          {[
            { x: -blockW / 2 + 12, t1: 'SUNRISE', col: PALETTE.red },
            { x: 0, t1: 'NOON', col: PALETTE.cream },
            { x: blockW / 2 - 12, t1: 'SUNSET', col: PALETTE.orange },
          ].map((m, idx) => (
            <g key={idx} transform={`translate(${m.x} 0)`}>
              <line x1={0} y1={-48} x2={0} y2={48} stroke={INK} strokeWidth={4} />
              <circle cx={0} cy={-48} r={8} fill={m.col} stroke={INK} strokeWidth={3} />
              <text y={68} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={18} fill={m.col}>
                {m.t1}
              </text>
            </g>
          ))}
        </g>

        {/* Velocity slide indicator along bottom */}
        <text y={100} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.gold} letterSpacing={3}>
          WHOLE BLOCK SLIDES +30s / DAY →→
        </text>
      </PanelCard>

      <LightVeil id={`${id}veil`} lights={[[W / 2 + shift, yMid, 580]]} o={0.34} />
      <Dust t={t} seed={seed + 3} x0={0} y0={150} w={W} h={ground - 120} n={32} o={0.48} />
    </g>
  );
};

// 8. CALENDARSET — December calendar pages 12, 21, 25, 30 highlighted.
const CalendarSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { num, seed } = shotMeta(id, sp);
  const vert = H > W;
  // Map shot numbers to the focal date: S14->21, S29->25, S43->30, S52->12
  const focusIdx = num === 52 ? 0 : num === 14 ? 1 : num === 29 ? 2 : 3;
  const items = [
    { d: '12', sub: 'EARLY SUNSET', col: PALETTE.orange, accent: C.orange },
    { d: '21', sub: 'SOLSTICE', col: PALETTE.sky, accent: C.sky },
    { d: '25', sub: '+20s GAIN', col: PALETTE.green, accent: C.green },
    { d: '30', sub: 'LATE SUNRISE', col: PALETTE.gold, accent: C.gold },
  ];

  if (layer === 'far') {
    return (
      <g>
        <SkyGrad id={`${id}sky`} top="#070615" mid="#121433" bot="#1D224C" W={W} H={H} horizonY={ground} />
        <Stars seed={seed} x0={-800} y0={-900} w={W + 1600} h={ground + 900} t={t} n={100} o={0.8} />
        <Rays x={W * 0.5} y={H * 0.3} t={t} len={1400} n={12} o={0.09} color={C.frost} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges kind="bezel" W={W} H={H} t={t} accent={C.sky} />;
  }

  const cy = vert ? H * 0.5 : H * 0.46;
  const span = vert ? W * 0.74 : W * 0.68;
  return (
    <g>
      <GroundPlane y={ground} fill="#151833" rim={C.frost} />
      {/* Connecting timeline bar */}
      <line x1={W / 2 - span / 2} y1={cy} x2={W / 2 + span / 2} y2={cy} stroke={C.gold} strokeWidth={5} opacity={0.55} />

      {items.map((it, i) => {
        const x = W / 2 - span / 2 + (i / 3) * span;
        const active = i === focusIdx;
        const sc = (vert ? 0.88 : 1.05) * (active ? lerp(1.0, 1.14, backOut(clamp(p * 1.5))) : 0.92);
        const bob = active ? Math.sin(t / 10) * 5 : 0;
        return (
          <g key={it.d} transform={`translate(${x} ${cy + bob}) scale(${sc})`}>
            {active ? <Glow x={0} y={0} r={190} kind="warm" o={0.58} /> : null}
            <rect x={-82} y={-106} width={164} height={212} rx={16} fill={C.cream} stroke={INK} strokeWidth={4.2} />
            <rect x={-82} y={-106} width={164} height={44} rx={12} fill={active ? it.accent : C.indigo2} stroke={INK} strokeWidth={3.6} />
            <text y={-77} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={20} fill={PALETTE.cream} letterSpacing={3}>
              DEC
            </text>
            <rect x={-64} y={-48} width={128} height={102} rx={11} fill={C.card} stroke={INK} strokeWidth={3} />
            <text y={24} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={68} fill={it.col}>
              {it.d}
            </text>
            <rect x={-70} y={64} width={140} height={30} rx={8} fill={C.cardAlt} stroke={it.accent} strokeWidth={2} />
            <text y={84} textAnchor="middle" fontFamily={FONTS.ui} fontSize={14} fill={it.col} letterSpacing={1.2}>
              {it.sub}
            </text>
          </g>
        );
      })}

      <LightVeil id={`${id}veil`} lights={[[W / 2 - span / 2 + (focusIdx / 3) * span, cy, 480]]} o={0.38} />
      <FrostMotes t={t} seed={seed + 4} W={W} H={H} n={26} o={0.6} />
    </g>
  );
};

// 9. LONDONDONDAY — Grey-indigo winter sky, London rooftops (St Paul's, Big Ben, Shard), short sun arc 08:04 to 15:53, daylight bar 7h 49m.
const LondonDaySet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { seed } = shotMeta(id, sp);
  const vert = H > W;
  const arcY = ground - 95;
  const arcX0 = vert ? W * 0.1 : W * 0.14;
  const arcX1 = vert ? W * 0.9 : W * 0.86;
  const arcH = vert ? 160 : 185;
  const sp2 = lerp(0.12, 0.88, easeInOut(p));
  const sx = lerp(arcX0, arcX1, sp2);
  const sy = arcY - Math.sin(sp2 * Math.PI) * arcH;

  if (layer === 'far') {
    return (
      <g>
        <SkyGrad id={`${id}sky`} top="#11162B" mid="#26314F" bot="#4C5A76" W={W} H={H} horizonY={ground} />
        <Glow x={sx} y={sy} r={300} kind="warm" o={0.55} />
        <Rays x={sx} y={sy} t={t} len={1000} n={12} o={0.14} color={C.gold} />
        {/* Drifting winter clouds */}
        {[0, 1, 2].map((i) => {
          const cx = ((W * (0.2 + i * 0.32) + t * (0.4 + i * 0.2)) % (W + 400)) - 200;
          const cy = (vert ? 480 : 250) + i * 55;
          return <ellipse key={i} cx={cx} cy={cy} rx={160 + i * 30} ry={34} fill="#364264" opacity={0.45} />;
        })}
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges kind="rooftop" W={W} H={H} t={t} accent={C.sky} />;
  }

  const bigBenX = vert ? W * 0.78 : W * 0.78;
  const domeX = vert ? W * 0.24 : W * 0.22;
  const shardX = vert ? W * 0.56 : W * 0.62;
  return (
    <g>
      {/* Low London sun arc 08:04 -> 15:53 */}
      <path d={`M ${arcX0} ${arcY} Q ${W / 2} ${arcY - arcH * 2} ${arcX1} ${arcY}`} fill="none" stroke={C.gold} strokeWidth={4.5} strokeDasharray="12 8" opacity={0.85} />
      <circle cx={sx} cy={sy} r={34} fill={C.gold} stroke={INK} strokeWidth={SW} />

      {/* 7h 49m Daylight gauge bar cleanly above the London skyline */}
      <PanelCard x={W / 2} y={vert ? H * 0.46 : H * 0.34} w={vert ? 440 : 490} h={92} accent={C.gold}>
        <text x={-165} y={-12} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.sky}>
          08:04
        </text>
        <text x={0} y={-10} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={30} fill={PALETTE.gold}>
          7h 49m DAYLIGHT
        </text>
        <text x={165} y={-12} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.orange}>
          15:53
        </text>
        <rect x={-195} y={14} width={390} height={18} rx={9} fill="#090B1A" stroke={INK} strokeWidth={2.5} />
        <rect x={-192} y={17} width={384 * easeOut(clamp(p * 1.3))} height={12} rx={6} fill={C.gold} />
      </PanelCard>

      {/* Iconic London Skyline silhouettes */}
      <WinterRooftops y={ground} W={W} seed={seed + 2} fill="#181F38" rim={C.sky} lit={true} t={t} hScale={0.75} />
      {/* St Paul's Dome */}
      <g transform={`translate(${domeX} ${ground})`}>
        <rect x={-72} y={-110} width={144} height={110} fill="#171E36" stroke={INK} strokeWidth={3.5} />
        <path d="M -52 -110 A 52 56 0 0 1 52 -110 Z" fill="#1E2745" stroke={INK} strokeWidth={3.5} />
        <line x1={0} y1={-166} x2={0} y2={-196} stroke={C.gold} strokeWidth={4} />
      </g>
      {/* The Shard spire */}
      <polygon points={`${shardX - 28},${ground} ${shardX},${ground - 265} ${shardX + 28},${ground}`} fill="#1F2948" stroke={INK} strokeWidth={3.5} />
      <line x1={shardX} y1={ground - 265} x2={shardX + 18} y2={ground} stroke={C.frost} strokeWidth={2.5} opacity={0.45} />
      {/* Elizabeth Tower (Big Ben) with glowing clock face */}
      <g transform={`translate(${bigBenX} ${ground})`}>
        <rect x={-32} y={-230} width={64} height={230} fill="#181F38" stroke={INK} strokeWidth={3.8} />
        <polygon points="-36,-230 0,-292 36,-230" fill="#212B4A" stroke={INK} strokeWidth={3.8} />
        <circle cx={0} cy={-192} r={20} fill={C.gold} stroke={INK} strokeWidth={3.2} />
        <line x1={0} y1={-192} x2={-9} y2={-186} stroke={INK} strokeWidth={3} />
        <line x1={0} y1={-192} x2={4} y2={-205} stroke={INK} strokeWidth={2.5} />
      </g>

      {/* Embankment / Thames ground plane */}
      <GroundPlane y={ground} fill="#121A30" rim={C.sky} />

      <LightVeil id={`${id}veil`} lights={[[sx, sy, 480], [bigBenX, ground - 190, 260]]} o={0.32} />
      <Dust t={t} seed={seed + 5} x0={0} y0={150} w={W} h={ground - 120} n={28} o={0.45} />
    </g>
  );
};

// 10. DAYLIGHTBAR — Horizontal daylight bar growing by seconds, eased counters.
const DaylightBarSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { num, seed } = shotMeta(id, sp);
  const vert = H > W;
  // Tailor target growth to the shot's narration (S18: +1s, S30: +40s, S31: +65s, S46/S47/S55: +10m, S72/S135: turning)
  const targetVal = num === 30 ? 40 : num === 31 ? 65 : num === 47 || num === 55 ? 10 : num === 72 || num === 135 ? 90 : 1;
  const unit = num === 47 || num === 55 ? ' MIN' : ' SEC';
  const cur = Math.max(1, Math.round(lerp(0, targetVal, easeOut(clamp(p * 1.2)))));
  const growthFrac = clamp((targetVal / 90) * easeOut(clamp(p * 1.25)), 0.04, 1);

  if (layer === 'far') {
    return (
      <g>
        <SkyGrad id={`${id}sky`} top="#070615" mid="#10132E" bot="#1B2148" W={W} H={H} horizonY={ground} />
        <Stars seed={seed} x0={-700} y0={-900} w={W + 1400} h={ground + 900} t={t} n={95} o={0.8} />
        <Rays x={W * 0.5} y={H * 0.45} t={t} len={1300} n={12} o={0.08} color={C.gold} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges kind="bezel" W={W} H={H} t={t} accent={C.green} />;
  }

  const barW = vert ? W * 0.78 : W * 0.74;
  const cy = vert ? H * 0.5 : H * 0.46;
  const baseFill = barW * 0.52;
  const extraFill = barW * 0.34 * growthFrac;
  return (
    <g>
      <GroundPlane y={ground} fill="#141832" rim={C.green} />
      <PanelCard x={W / 2} y={cy} w={barW + 84} h={235} accent={C.gold}>
        <text x={-barW * 0.25} y={-68} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={PALETTE.sky} letterSpacing={2.5}>
          BASE DAYLIGHT (7h 49m)
        </text>
        <text x={barW * 0.3} y={-64} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={44} fill={PALETTE.green}>
          +{cur}{unit}
        </text>
        {/* Full track */}
        <rect x={-barW / 2} y={-24} width={barW} height={64} rx={14} fill="#090A1A" stroke={INK} strokeWidth={4} />
        {/* Base daylight gold fill */}
        <rect x={-barW / 2 + 5} y={-19} width={baseFill} height={54} rx={10} fill={C.gold} stroke={INK} strokeWidth={3} />
        {/* Growing green-cyan increment extension */}
        <g>
          <Glow x={-barW / 2 + 5 + baseFill + extraFill} y={8} r={110} kind="cool" o={0.55} />
          <rect x={-barW / 2 + 5 + baseFill} y={-19} width={Math.max(12, extraFill)} height={54} rx={8} fill={C.green} stroke={INK} strokeWidth={3} />
        </g>
        {/* Ruler ticks beneath bar */}
        {Array.from({ length: 13 }).map((_, i) => {
          const tx = lerp(-barW / 2 + 12, barW / 2 - 12, i / 12);
          return <line key={i} x1={tx} y1={52} x2={tx} y2={i % 3 === 0 ? 74 : 64} stroke={C.frost} strokeWidth={2.5} opacity={0.65} />;
        })}
        <text y={98} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.cream} letterSpacing={2.5}>
          DAILY DAYLIGHT GAIN
        </text>
      </PanelCard>

      <LightVeil id={`${id}veil`} lights={[[W / 2 + extraFill * 0.4, cy, 560]]} o={0.34} />
      <Dust t={t} seed={seed + 6} x0={0} y0={150} w={W} h={ground - 120} n={32} o={0.5} />
    </g>
  );
};

export const SETS_A: Registry['sets'] = {
  alarmdark: AlarmDarkSet,
  splitday: SplitDaySet,
  countdown: CountdownSet,
  latestsunrise: LatestSunriseSet,
  solstice: SolsticeSet,
  thief: ThiefSet,
  slidingday: SlidingDaySet,
  calendarset: CalendarSet,
  londonday: LondonDaySet,
  daylightbar: DaylightBarSet,
};
