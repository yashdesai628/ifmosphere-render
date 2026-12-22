import React from 'react';
import type { Registry, SetProps } from './render';
import {
  C, INK, SW, shotMeta, layoutOf, SkyGrad, FrostMotes, WinterRooftops, NearEdges, ClockDial, PanelCard,
  clamp, lerp, easeInOut, easeOut, backOut, Glow, Dust, LightVeil, Cone, Stars, Rays, GroundPlane, PALETTE, FONTS,
} from './helpers';

// 11. PROMISE — Hopeful dawn gradient; cheerful sunrise poster torn diagonally by stark frosted dark window reality.
const PromiseSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { seed } = shotMeta(id, sp);
  const vert = H > W;
  const cx = vert ? W * 0.54 : W * 0.64;
  const cy = vert ? H * 0.5 : H * 0.48;
  const pw = vert ? 580 : 680;
  const ph = vert ? 340 : 350;
  const tearShift = easeOut(clamp(p * 1.4)) * 22;

  if (layer === 'far') {
    return (
      <g>
        <SkyGrad id={`${id}sky`} top="#141133" mid="#3B2552" bot="#C97954" W={W} H={H} horizonY={ground} />
        <Glow x={cx - 120} y={cy} r={420} kind="warm" o={0.52} />
        <Rays x={cx - 120} y={cy} t={t} len={1300} n={14} o={0.13} color={C.gold} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges kind="window" W={W} H={H} t={t} accent={C.gold} />;
  }

  const clipId = `${id}torn`;
  return (
    <g>
      <GroundPlane y={ground} fill="#181630" rim={C.amber} />

      <g transform={`translate(${cx} ${cy})`}>
        {/* Left half: Hopeful warm sunrise poster */}
        <g transform={`translate(${-tearShift * 0.4} ${-tearShift * 0.15}) rotate(${-1.5 - tearShift * 0.08})`}>
          <rect x={-pw / 2} y={-ph / 2} width={pw} height={ph} rx={18} fill="#2B1F48" stroke={INK} strokeWidth={4.5} />
          {/* Warm rising sun poster artwork */}
          <rect x={-pw / 2 + 16} y={-ph / 2 + 16} width={pw - 32} height={ph - 32} rx={12} fill="#46285A" />
          <Glow x={-pw * 0.16} y={20} r={190} kind="warm" o={0.75} />
          <circle cx={-pw * 0.16} cy={28} r={74} fill={C.gold} stroke={INK} strokeWidth={3.8} />
          <rect x={-pw / 2 + 16} y={44} width={pw - 32} height={ph / 2 - 60} rx={8} fill="#251A3E" stroke={INK} strokeWidth={3} />
          <text x={-pw * 0.18} y={-ph * 0.28} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={36} fill={PALETTE.gold} letterSpacing={2}>
            LIGHTER MORNINGS
          </text>
          <text x={-pw * 0.18} y={108} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={PALETTE.cream} letterSpacing={3}>
            THE PROMISE
          </text>
        </g>

        {/* Jagged dark-night window tear ripping across the right side of the poster */}
        <defs>
          <clipPath id={clipId}>
            <path d={`M 24 ${-ph / 2 - 20} L ${pw / 2 + 40} ${-ph / 2 - 20} L ${pw / 2 + 40} ${ph / 2 + 20} L -48 ${ph / 2 + 20} L -16 ${ph * 0.22} L 22 ${ph * 0.04} L -10 ${-ph * 0.18} Z`} />
          </clipPath>
        </defs>
        <g transform={`translate(${tearShift * 0.55} ${tearShift * 0.2})`} clipPath={`url(#${clipId})`}>
          <rect x={-pw / 2} y={-ph / 2} width={pw} height={ph} rx={18} fill="#070819" stroke={INK} strokeWidth={4.5} />
          <Stars seed={seed + 2} x0={-60} y0={-ph / 2} w={pw / 2 + 60} h={ph * 0.72} t={t} n={45} o={0.95} />
          {/* Dark window mullions */}
          <line x1={pw * 0.2} y1={-ph / 2} x2={pw * 0.2} y2={ph / 2} stroke="#1B2142" strokeWidth={10} />
          <line x1={-60} y1={0} x2={pw / 2} y2={0} stroke="#1B2142" strokeWidth={10} />
          <rect x={-50} y={ph * 0.22} width={pw / 2 + 50} height={ph * 0.3} fill="#0D1128" />
          <text x={pw * 0.24} y={104} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={22} fill={PALETTE.sky} letterSpacing={2.5}>
            REALITY: 08:06 DARK
          </text>
        </g>
        {/* Crisp jagged paper tear edge */}
        <path
          d={`M ${24 + tearShift * 0.55} ${-ph / 2 + tearShift * 0.2} L ${-10 + tearShift * 0.55} ${-ph * 0.18 + tearShift * 0.2} L ${22 + tearShift * 0.55} ${ph * 0.04 + tearShift * 0.2} L ${-16 + tearShift * 0.55} ${ph * 0.22 + tearShift * 0.2} L ${-48 + tearShift * 0.55} ${ph / 2 + tearShift * 0.2}`}
          fill="none"
          stroke={C.cream}
          strokeWidth={5}
          strokeLinejoin="round"
        />
      </g>

      <LightVeil id={`${id}veil`} lights={[[cx - 90, cy, 520], [cx + 120, cy, 420]]} o={0.35} />
      <FrostMotes t={t} seed={seed + 6} W={W} H={H} n={22} o={0.55} />
      <Dust t={t} seed={seed + 7} x0={0} y0={160} w={W} h={ground - 120} n={26} o={0.48} />
    </g>
  );
};

// 12. WINDOWDARK — Pitch-black winter bedroom window, heavy frost crystals, zero dawn, dim red-amber alarm glow.
const WindowDarkSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { seed } = shotMeta(id, sp);
  const vert = H > W;
  const winW = vert ? W * 0.68 : W * 0.44;
  const winH = vert ? 440 : 450;
  const winX = vert ? (W - winW) / 2 : W * 0.48;
  const winY = vert ? H * 0.36 : H * 0.23;
  const alarmGlowX = vert ? W * 0.8 : W * 0.84;
  const alarmGlowY = ground - 110;
  const flicker = 0.82 + 0.18 * Math.sin(t / 7);

  if (layer === 'far') {
    return (
      <g>
        <SkyGrad id={`${id}sky`} top="#04040E" mid="#080A1D" bot="#101531" W={W} H={H} horizonY={ground} />
        <Stars seed={seed} x0={-800} y0={-900} w={W + 1600} h={ground + 900} t={t} n={140} o={0.92} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges kind="window" W={W} H={H} t={t} accent={C.frost} />;
  }

  return (
    <g>
      {/* Bedroom wall */}
      <rect x={-1200} y={-900} width={W + 2400} height={ground + 900} fill="#0D0E22" />
      {/* Tall dark paned winter window */}
      <rect x={winX - 20} y={winY - 20} width={winW + 40} height={winH + 40} rx={16} fill="#1B1E3B" stroke={INK} strokeWidth={4.5} />
      <rect x={winX} y={winY} width={winW} height={winH} rx={8} fill="#060715" stroke={INK} strokeWidth={4} />
      <Stars seed={seed + 3} x0={winX + 10} y0={winY + 10} w={winW - 20} h={winH * 0.72} t={t} n={44} o={0.95} />
      {/* Pitch-dark silhouette rooftops outside window — zero dawn light */}
      <WinterRooftops y={winY + winH - 20} W={winX + winW} seed={seed + 5} fill="#0B0D1E" rim={C.tealDark} lit={false} hScale={0.5} />
      {/* Frost ferns creeping in from corners */}
      {[
        `M ${winX} ${winY} L ${winX + 125} ${winY} Q ${winX + 65} ${winY + 55} ${winX} ${winY + 140} Z`,
        `M ${winX + winW} ${winY} L ${winX + winW - 125} ${winY} Q ${winX + winW - 65} ${winY + 55} ${winX + winW} ${winY + 140} Z`,
        `M ${winX} ${winY + winH} L ${winX + 140} ${winY + winH} Q ${winX + 55} ${winY + winH - 48} ${winX} ${winY + winH - 110} Z`,
        `M ${winX + winW} ${winY + winH} L ${winX + winW - 140} ${winY + winH} Q ${winX + winW - 55} ${winY + winH - 48} ${winX + winW} ${winY + winH - 110} Z`,
      ].map((d, i) => (
        <path key={i} d={d} fill={C.frost} opacity={0.24 + 0.05 * Math.sin(t / 15 + i)} />
      ))}
      {/* Window mullions */}
      <line x1={winX + winW / 2} y1={winY} x2={winX + winW / 2} y2={winY + winH} stroke="#1B1E3B" strokeWidth={12} />
      <line x1={winX} y1={winY + winH * 0.5} x2={winX + winW} y2={winY + winH * 0.5} stroke="#1B1E3B" strokeWidth={12} />
      {/* Sill */}
      <rect x={winX - 32} y={winY + winH + 10} width={winW + 64} height={26} rx={8} fill="#25294C" stroke={INK} strokeWidth={SW} />
      <line x1={winX - 28} y1={winY + winH + 14} x2={winX + winW + 28} y2={winY + winH + 14} stroke={C.frost} strokeWidth={3} opacity={0.5} />

      {/* Floor plane */}
      <GroundPlane y={ground} fill="#12152B" rim={C.tealRim} />

      {/* Bedside nightstand with pulsing red-amber digital alarm glow */}
      <g transform={`translate(${alarmGlowX} ${ground})`}>
        <rect x={-84} y={-112} width={168} height={112} rx={10} fill="#1A1A34" stroke={INK} strokeWidth={4} />
        <rect x={-64} y={-88} width={128} height={36} rx={6} fill="#131328" stroke={INK} strokeWidth={3} />
        <circle cx={0} cy={-70} r={6} fill={C.gold} />
        {/* Digital alarm box on nightstand */}
        <Glow x={0} y={-136} r={190} kind="red" o={0.55 * flicker} />
        <rect x={-66} y={-162} width={132} height={50} rx={12} fill="#100D1E" stroke={C.red} strokeWidth={3.5} />
        <text y={-127} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={30} fill={PALETTE.red} letterSpacing={2}>
          08:{String(4 + Math.floor(p * 3)).padStart(2, '0')}
        </text>
      </g>
      <Cone d={`M ${alarmGlowX - 20} ${alarmGlowY - 26} L ${alarmGlowX - 260} ${ground + 30} L ${alarmGlowX + 120} ${ground + 30} Z`} o={0.14 * flicker} />

      <LightVeil id={`${id}veil`} lights={[[winX + winW / 2, winY + winH / 2, 460], [alarmGlowX, alarmGlowY - 30, 360], [W * 0.42, ground - 140, 340]]} o={0.48} />
      <FrostMotes t={t} seed={seed + 7} W={W} H={H} n={30} o={0.68} />
    </g>
  );
};

// 13. SECONDS — Giant second hand and tiny glowing daylight slivers counting 1, 20, 40, 65.
const SecondsSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { num, seed } = shotMeta(id, sp);
  const L = layoutOf(W, H, ground);
  const vert = L.vert;
  const cx = vert ? W * 0.56 : W * 0.74;
  const cy = vert ? H * 0.51 : H * 0.48;
  const R = vert ? 175 : 210;
  // Map shot to target seconds count (S26->1, S28->0.5, S32/S69/S82->65/40/20)
  const targetSec = num === 26 ? 1 : num === 28 ? 0.5 : num === 25 ? 20 : num === 32 ? 65 : num === 69 ? 40 : 20;
  const secVal = lerp(0, targetSec, easeOut(clamp(p * 1.25)));
  const handDeg = secVal * 6 + Math.sin(t / 14) * 0.6;
  const slivers = [
    { v: 1, lbl: '1s', col: C.cyan },
    { v: 20, lbl: '20s', col: C.sky },
    { v: 40, lbl: '40s', col: C.gold },
    { v: 65, lbl: '65s', col: C.green },
  ];

  if (layer === 'far') {
    return (
      <g>
        <SkyGrad id={`${id}sky`} top="#060514" mid="#0F112C" bot="#1B1F48" W={W} H={H} horizonY={ground} />
        <Stars seed={seed} x0={-800} y0={-900} w={W + 1600} h={ground + 900} t={t} n={100} o={0.78} />
        <circle cx={cx} cy={cy} r={R * 1.75} fill="none" stroke={C.gold} strokeWidth={2} strokeDasharray="8 12" opacity={0.18} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges kind="bezel" W={W} H={H} t={t} accent={C.gold} />;
  }

  return (
    <g>
      <GroundPlane y={ground} fill="#13162E" rim={C.gold} />

      {/* Giant chronometer dial */}
      <g transform={`translate(${cx} ${cy})`}>
        <Glow x={0} y={0} r={R * 2.1} kind="warm" o={0.44} />
        {/* Stopwatch top crown */}
        <rect x={-26} y={-R - 46} width={52} height={38} rx={10} fill={C.gold} stroke={INK} strokeWidth={4} />
        <circle r={R + 18} fill="#1F2244" stroke={INK} strokeWidth={4.5} />
        <circle r={R} fill="#0C0E22" stroke={C.gold} strokeWidth={4} />
        {/* 60 second ticks */}
        {Array.from({ length: 60 }).map((_, i) => {
          const a = (i / 60) * Math.PI * 2 - Math.PI / 2;
          const maj = i % 5 === 0;
          return (
            <line
              key={i}
              x1={Math.cos(a) * R * (maj ? 0.8 : 0.88)}
              y1={Math.sin(a) * R * (maj ? 0.8 : 0.88)}
              x2={Math.cos(a) * R * 0.94}
              y2={Math.sin(a) * R * 0.94}
              stroke={maj ? C.gold : C.sky}
              strokeWidth={maj ? 4 : 2}
              opacity={maj ? 0.95 : 0.55}
            />
          );
        })}
        {/* Glowing tiny daylight sliver arc */}
        {(() => {
          const sweepDeg = Math.max(4, Math.min(340, handDeg));
          const rad = ((sweepDeg - 90) * Math.PI) / 180;
          const large = sweepDeg > 180 ? 1 : 0;
          return (
            <path
              d={`M 0 0 L 0 ${-R * 0.78} A ${R * 0.78} ${R * 0.78} 0 ${large} 1 ${Math.cos(rad) * R * 0.78} ${Math.sin(rad) * R * 0.78} Z`}
              fill={C.gold}
              opacity={0.34}
              stroke={C.gold}
              strokeWidth={3}
            />
          );
        })()}
        {/* Giant sweeping second hand */}
        <g transform={`rotate(${handDeg})`}>
          <line x1={0} y1={34} x2={0} y2={-R * 0.86} stroke={C.orange} strokeWidth={7} strokeLinecap="round" />
          <polygon points={`0,${-R * 0.92} -10,${-R * 0.76} 10,${-R * 0.76}`} fill={C.gold} stroke={INK} strokeWidth={2.5} />
        </g>
        <circle r={14} fill={C.gold} stroke={INK} strokeWidth={4} />
        {/* Digital seconds inset */}
        <rect x={-96} y={R * 0.28} width={192} height={54} rx={12} fill={C.cardAlt} stroke={C.gold} strokeWidth={3} />
        <text y={R * 0.28 + 38} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={32} fill={PALETTE.gold}>
          +{targetSec < 1 ? secVal.toFixed(1) : Math.round(secVal)}s
        </text>
      </g>

      {/* Four sliver milestone cards stacked cleanly on the left (16:9) or below (9:16) */}
      <g transform={`translate(${vert ? W * 0.5 : W * 0.2} ${vert ? H * 0.7 : H * 0.48})`}>
        {slivers.map((sv, i) => {
          const lit = secVal >= sv.v * 0.75;
          const ox = vert ? (i - 1.5) * 180 : 0;
          const oy = vert ? 0 : (i - 1.5) * 86;
          return (
            <g key={sv.lbl} transform={`translate(${ox} ${oy})`}>
              <rect x={-76} y={-28} width={152} height={56} rx={12} fill={C.card} stroke={lit ? sv.col : C.slate} strokeWidth={lit ? 3.5 : 2.5} opacity={lit ? 1 : 0.65} />
              <rect x={-62} y={-10} width={Math.max(10, (sv.v / 65) * 68)} height={20} rx={5} fill={sv.col} />
              <text x={44} y={8} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={22} fill={lit ? PALETTE.gold : PALETTE.sky}>
                {sv.lbl}
              </text>
            </g>
          );
        })}
      </g>

      <LightVeil id={`${id}veil`} lights={[[cx, cy, 520]]} o={0.36} />
      <Dust t={t} seed={seed + 5} x0={0} y0={160} w={W} h={ground - 120} n={32} o={0.48} />
    </g>
  );
};

// 14. SUNARC — Low flat winter sun arc freezing at solstice plateau, then slowly turning upward.
const SunArcSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { seed } = shotMeta(id, sp);
  const vert = H > W;
  const baseY = ground - 48;
  const x0 = vert ? W * 0.08 : W * 0.12;
  const x1 = vert ? W * 0.92 : W * 0.88;
  const span = x1 - x0;
  // Plateau motion: moves smoothly in, freezes near peak (p 0.35..0.68), then turns slightly higher
  const freezeP = p < 0.35 ? easeOut(p / 0.35) * 0.48 : p < 0.68 ? 0.48 + (p - 0.35) * 0.09 : 0.51 + easeInOut((p - 0.68) / 0.32) * 0.35;
  const liftTurn = p > 0.68 ? easeOut((p - 0.68) / 0.32) * 38 : 0;
  const sx = lerp(x0 + 60, x1 - 60, freezeP);
  const sy = baseY - Math.sin(freezeP * Math.PI) * (vert ? 220 : 250) - liftTurn;

  if (layer === 'far') {
    return (
      <g>
        <SkyGrad id={`${id}sky`} top="#07091D" mid="#152148" bot="#334572" W={W} H={H} horizonY={ground} />
        <Stars seed={seed} x0={-800} y0={-900} w={W + 1600} h={ground * 0.7 + 900} t={t} n={105} o={0.78} />
        {/* Faint celestial altitude grid lines */}
        {[0.25, 0.4, 0.55].map((f, i) => (
          <line key={i} x1={-400} y1={ground - f * 520} x2={W + 400} y2={ground - f * 520} stroke={C.frost} strokeWidth={1.8} strokeDasharray="8 12" opacity={0.18} />
        ))}
        <Glow x={sx} y={sy} r={320} kind="warm" o={0.62} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges kind="snow" W={W} H={H} t={t} accent={C.frost} />;
  }

  const peakX = (x0 + x1) / 2;
  const peakY = baseY - (vert ? 220 : 250);
  const pulse = 1 + 0.14 * Math.sin(t / 7);
  return (
    <g>
      <path d={`M -500 ${ground} Q ${W * 0.3} ${ground - 90} ${W * 0.62} ${ground - 36} T ${W + 500} ${ground} Z`} fill="#192544" stroke={INK} strokeWidth={3.5} />
      <GroundPlane y={ground} fill="#1E2C4F" rim={C.cream} />

      {/* Current low flat winter solstice arc */}
      <path d={`M ${x0} ${baseY} Q ${peakX} ${peakY - 190} ${x1} ${baseY}`} fill="none" stroke={C.gold} strokeWidth={5} opacity={0.88} />
      {/* Next week's gently higher turning arc (dashed cyan-gold) */}
      <path d={`M ${x0} ${baseY} Q ${peakX} ${peakY - 255} ${x1} ${baseY}`} fill="none" stroke={C.cyan} strokeWidth={3.5} strokeDasharray="10 9" opacity={0.65} />

      {/* Solstice stillness marker at the zenith */}
      <g transform={`translate(${peakX} ${peakY - 82})`}>
        <circle r={48 * pulse} fill="none" stroke={C.frost} strokeWidth={3} opacity={0.45} />
        <line x1={-70} y1={0} x2={70} y2={0} stroke={C.frost} strokeWidth={3} strokeDasharray="6 6" />
        <PanelCard x={0} y={-56} w={250} h={52} accent={C.frost}>
          <text y={8} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={20} fill={PALETTE.sky} letterSpacing={2.5}>
            SUN STANDS STILL
          </text>
        </PanelCard>
      </g>

      {/* Sun gliding, pausing, then gently lifting */}
      <Glow x={sx} y={sy} r={180} kind="warm" o={0.72} />
      <Rays x={sx} y={sy} t={t} len={380} n={12} o={0.22} color={C.gold} />
      <circle cx={sx} cy={sy} r={42} fill={C.gold} stroke={INK} strokeWidth={SW} />
      <circle cx={span * 0} cy={0} r={0} opacity={0} />

      <LightVeil id={`${id}veil`} lights={[[sx, sy, 480], [peakX, peakY - 80, 380]]} o={0.34} />
      <FrostMotes t={t} seed={seed + 4} W={W} H={H} n={34} o={0.7} />
    </g>
  );
};

// 15. CITIES — Stylized dark UK landmass hints + four glowing city cards (London, Cardiff, Edinburgh, Belfast).
const CitiesSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { num, seed } = shotMeta(id, sp);
  const vert = H > W;
  // S40: Cardiff, S41: Edinburgh & Belfast, S42: All UK
  const activeMask = num === 40 ? [false, true, false, false] : num === 41 ? [false, false, true, true] : [true, true, true, true];
  const mapX = vert ? W * 0.28 : W * 0.24;
  const mapY = vert ? H * 0.54 : H * 0.53;
  const cities = [
    { name: 'LONDON', time: '08:06', mx: 52, my: 98, col: PALETTE.gold, accent: C.gold },
    { name: 'CARDIFF', time: '08:18', mx: -14, my: 92, col: PALETTE.sky, accent: C.sky },
    { name: 'EDINBURGH', time: '08:44', mx: 16, my: -68, col: PALETTE.cyan, accent: C.cyan },
    { name: 'BELFAST', time: '08:46', mx: -66, my: -26, col: PALETTE.orange, accent: C.orange },
  ];

  if (layer === 'far') {
    return (
      <g>
        <SkyGrad id={`${id}sky`} top="#070615" mid="#101533" bot="#1B254E" W={W} H={H} horizonY={ground} />
        <Stars seed={seed} x0={-800} y0={-900} w={W + 1600} h={ground + 900} t={t} n={95} o={0.75} />
        {/* Faint latitude lines across UK */}
        {[-120, -40, 40, 120].map((dy, i) => (
          <line key={i} x1={-400} y1={mapY + dy} x2={W + 400} y2={mapY + dy} stroke={C.sky} strokeWidth={1.8} strokeDasharray="8 14" opacity={0.2} />
        ))}
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges kind="bezel" W={W} H={H} t={t} accent={C.sky} />;
  }

  const cardBaseX = vert ? W * 0.72 : W * 0.75;
  const cardBaseY = vert ? H * 0.53 : H * 0.51;
  return (
    <g>
      <GroundPlane y={ground} fill="#121830" rim={C.sky} />

      {/* Stylized geometric UK + Northern Ireland landmass silhouette */}
      <g transform={`translate(${mapX} ${mapY}) scale(${vert ? 0.9 : 1.25})`}>
        <Glow x={0} y={0} r={240} kind="cool" o={0.32} />
        {/* Great Britain */}
        <path
          d="M -18 -145 L 22 -148 L 42 -96 L 34 -46 L 68 18 L 88 94 L 58 134 L -26 142 L -56 124 L -22 86 L -40 42 L -14 -8 L -38 -62 L -26 -110 Z"
          fill="#1B284D"
          stroke={C.sky}
          strokeWidth={3.5}
          strokeLinejoin="round"
        />
        {/* Northern Ireland */}
        <path d="M -98 -44 L -52 -52 L -46 -12 L -78 -2 L -102 -20 Z" fill="#1B284D" stroke={C.sky} strokeWidth={3.2} strokeLinejoin="round" />
        {/* Glowing city beacons */}
        {cities.map((ct, i) => {
          const on = activeMask[i];
          const pulse = on ? 1 + 0.25 * Math.sin(t / 7 + i) : 1;
          return (
            <g key={ct.name} transform={`translate(${ct.mx} ${ct.my})`}>
              {on ? <circle r={18 * pulse} fill={ct.accent} opacity={0.28} /> : null}
              <circle r={on ? 8 : 5.5} fill={ct.accent} stroke={INK} strokeWidth={2.5} />
            </g>
          );
        })}
      </g>

      {/* Four sleek city time cards */}
      {cities.map((ct, i) => {
        const on = activeMask[i];
        const cy = cardBaseY + (i - 1.5) * (vert ? 96 : 112);
        const pop = backOut(clamp((p - i * 0.08) * 3));
        return (
          <g key={ct.name} transform={`translate(${cardBaseX} ${cy}) scale(${0.85 + 0.15 * pop})`} opacity={on ? 1 : 0.45}>
            {on ? <Glow x={0} y={0} r={160} kind="warm" o={0.26} /> : null}
            <rect x={vert ? -175 : -235} y={-40} width={vert ? 350 : 470} height={80} rx={15} fill={C.card} stroke={on ? ct.accent : C.slate} strokeWidth={on ? 4 : 2.8} />
            <circle cx={vert ? -145 : -198} cy={0} r={10} fill={ct.accent} />
            <text x={vert ? -120 : -170} y={10} textAnchor="start" fontFamily={FONTS.title} fontWeight={800} fontSize={vert ? 26 : 32} fill={PALETTE.cream} letterSpacing={2}>
              {ct.name}
            </text>
            <text x={vert ? 148 : 206} y={11} textAnchor="end" fontFamily={FONTS.ui} fontWeight={700} fontSize={vert ? 30 : 36} fill={ct.col}>
              {ct.time}
            </text>
          </g>
        );
      })}

      <LightVeil id={`${id}veil`} lights={[[mapX, mapY, 420], [cardBaseX, cardBaseY, 540]]} o={0.36} />
      <FrostMotes t={t} seed={seed + 4} W={W} H={H} n={24} o={0.55} />
    </g>
  );
};

// 16. EVENING — Orange winter dusk; sunset over rooftops creeping later, clock 15:51 to 16:01.
const EveningSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { seed, variant } = shotMeta(id, sp);
  const vert = H > W;
  const roofY = ground - 22;
  // Sunset creeps rightward / later across the dusk horizon
  const sunX = lerp(W * 0.28, W * 0.48, easeInOut(p)) + (variant - 2) * 26;
  const sunY = roofY - 58 - variant * 6;
  const totalMin = Math.round(lerp(51, 61, easeOut(clamp(p * 1.15))));
  const hh = totalMin >= 60 ? '16' : '15';
  const mm = String(totalMin % 60).padStart(2, '0');
  const timeStr = `${hh}:${mm}`;

  if (layer === 'far') {
    return (
      <g>
        <SkyGrad id={`${id}sky`} top="#160F32" mid="#6D2F4E" bot="#F28C48" W={W} H={H} horizonY={roofY} />
        <Stars seed={seed} x0={-800} y0={-900} w={W + 1600} h={roofY * 0.45 + 900} t={t} n={50} o={0.45} />
        <Glow x={sunX} y={sunY} r={460} kind="warm" o={0.78} />
        <Rays x={sunX} y={sunY} t={t} len={1450} n={16} o={0.18} color={C.gold} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges kind="rooftop" W={W} H={H} t={t} accent={C.amber} />;
  }

  const clockX = vert ? W * 0.74 : W * 0.8;
  const clockY = vert ? H * 0.5 : H * 0.47;
  return (
    <g>
      {/* Glowing sunset disc creeping later along the roof horizon */}
      <circle cx={sunX} cy={sunY} r={74} fill={C.gold} stroke={INK} strokeWidth={4} />
      {/* Dotted trail showing earlier sunset spots left behind */}
      {[0.18, 0.26, 0.34].map((f, i) => (
        <circle key={i} cx={W * f} cy={sunY + 14} r={14} fill="none" stroke={C.amber} strokeWidth={2.5} strokeDasharray="5 5" opacity={0.55} />
      ))}
      <WinterRooftops y={roofY + 8} W={W} seed={seed + 3} fill="#18122B" rim={C.amber} lit={true} t={t} hScale={0.85} />
      <GroundPlane y={ground} fill="#211634" rim={C.amber} />

      {/* Dusk clock creeping 15:51 -> 16:01 */}
      <ClockDial
        x={clockX}
        y={clockY}
        r={vert ? 116 : 138}
        hourDeg={118 + (totalMin / 60) * 30}
        minDeg={(totalMin % 60) * 6}
        secDeg={t * 6}
        rimColor={C.amber}
        glow={0.52}
        digital={timeStr}
      />
      <PanelCard x={clockX} y={clockY - (vert ? 172 : 196)} w={236} h={52} accent={C.orange}>
        <text y={8} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={20} fill={PALETTE.orange} letterSpacing={2.5}>
          SUNSET +10 MIN
        </text>
      </PanelCard>

      <LightVeil id={`${id}veil`} lights={[[sunX, sunY, 540], [clockX, clockY, 440]]} o={0.3} />
      <Dust t={t} seed={seed + 8} x0={0} y0={160} w={W} h={ground - 120} n={36} o={0.58} />
    </g>
  );
};

// 17. NOONDRIFT — Solar noon marker sliding 11:59 to 12:03 on a precision clock ruler in 30s steps.
const NoonDriftSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { seed } = shotMeta(id, sp);
  const vert = H > W;
  const cy = vert ? H * 0.5 : H * 0.46;
  const railW = vert ? W * 0.8 : W * 0.76;
  // 11:59 -> 12:03 (4 minutes = 8 steps of 30s)
  const slideFrac = easeInOut(p);
  const markerX = lerp(-railW * 0.38, railW * 0.42, slideFrac);
  const secTotal = Math.round(lerp(59 * 60, 63 * 60, slideFrac));
  const hh = secTotal >= 3600 ? '12' : '11';
  const mm = String(Math.floor((secTotal % 3600) / 60)).padStart(2, '0');
  const ss = String(secTotal % 60).padStart(2, '0');

  if (layer === 'far') {
    return (
      <g>
        <SkyGrad id={`${id}sky`} top="#070615" mid="#111535" bot="#1D2652" W={W} H={H} horizonY={ground} />
        <Stars seed={seed} x0={-800} y0={-900} w={W + 1600} h={ground + 900} t={t} n={105} o={0.8} />
        <Rays x={W / 2 + markerX} y={cy - 60} t={t} len={1200} n={10} o={0.1} color={C.gold} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges kind="bezel" W={W} H={H} t={t} accent={C.gold} />;
  }

  return (
    <g>
      <GroundPlane y={ground} fill="#141933" rim={C.gold} />
      <PanelCard x={W / 2} y={cy} w={railW + 86} h={275} accent={C.gold}>
        <text y={-92} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={PALETTE.sky} letterSpacing={3}>
          SOLAR NOON DRIFT (+30s EVERY DAY)
        </text>
        {/* Main ruler line */}
        <line x1={-railW / 2} y1={10} x2={railW / 2} y2={10} stroke={C.frost} strokeWidth={4} />
        {/* 9 half-minute notches from 11:59 to 12:03 */}
        {['11:59', '', '12:00', '', '12:01', '', '12:02', '', '12:03'].map((lbl, i) => {
          const nx = lerp(-railW * 0.42, railW * 0.42, i / 8);
          const isNoon = lbl === '12:00';
          return (
            <g key={i} transform={`translate(${nx} 10)`}>
              <line x1={0} y1={lbl ? -24 : -13} x2={0} y2={lbl ? 24 : 13} stroke={isNoon ? C.cyan : C.frost} strokeWidth={isNoon ? 4.5 : 2.5} />
              {lbl ? (
                <text y={54} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={isNoon ? 700 : 400} fontSize={20} fill={isNoon ? PALETTE.cyan : PALETTE.cream}>
                  {lbl}
                </text>
              ) : null}
            </g>
          );
        })}
        {/* Glowing +30s step trail */}
        <line x1={-railW * 0.38} y1={10} x2={markerX} y2={10} stroke={C.gold} strokeWidth={8} strokeLinecap="round" />
        {/* Moving Solar Noon beacon */}
        <g transform={`translate(${markerX} 10)`}>
          <Glow x={0} y={-44} r={120} kind="warm" o={0.6} />
          <line x1={0} y1={-44} x2={0} y2={18} stroke={C.gold} strokeWidth={4.5} />
          <circle cx={0} cy={-44} r={24} fill={C.gold} stroke={INK} strokeWidth={3.5} />
          <rect x={-72} y={76} width={144} height={40} rx={10} fill={C.cardAlt} stroke={C.gold} strokeWidth={3} />
          <text y={103} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={22} fill={PALETTE.gold}>
            {hh}:{mm}:{ss}
          </text>
        </g>
      </PanelCard>

      <LightVeil id={`${id}veil`} lights={[[W / 2 + markerX, cy - 20, 520]]} o={0.34} />
      <Dust t={t} seed={seed + 5} x0={0} y0={150} w={W} h={ground - 120} n={30} o={0.48} />
    </g>
  );
};

// 18. SOLARNOON — Pale winter sky, Sun highest directly over glowing meridian line, clock below.
const SolarNoonSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { seed } = shotMeta(id, sp);
  const vert = H > W;
  const merX = vert ? W * 0.58 : W * 0.68;
  const sunY = vert ? H * 0.39 : H * 0.35;
  const sunOffset = lerp(-64, 18, easeInOut(p));

  if (layer === 'far') {
    return (
      <g>
        <SkyGrad id={`${id}sky`} top="#162040" mid="#2E4570" bot="#6C84AB" W={W} H={H} horizonY={ground} />
        <Glow x={merX + sunOffset} y={sunY} r={380} kind="warm" o={0.68} />
        <Rays x={merX + sunOffset} y={sunY} t={t} len={1350} n={14} o={0.18} color={C.gold} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges kind="snow" W={W} H={H} t={t} accent={C.frost} />;
  }

  return (
    <g>
      {/* Distant winter hills */}
      <path d={`M -500 ${ground} Q ${W * 0.25} ${ground - 82} ${W * 0.55} ${ground - 36} T ${W + 500} ${ground} Z`} fill="#203152" stroke={INK} strokeWidth={3.5} />
      <GroundPlane y={ground} fill="#1E2F4F" rim={C.cream} />

      {/* Vertical glowing MERIDIAN line */}
      <line x1={merX} y1={-200} x2={merX} y2={ground} stroke={C.cyan} strokeWidth={4} strokeDasharray="14 10" opacity={0.85} />
      <PanelCard x={merX} y={sunY - 102} w={230} h={48} accent={C.cyan}>
        <text y={8} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={20} fill={PALETTE.cyan} letterSpacing={3}>
          MERIDIAN · DUE S
        </text>
      </PanelCard>

      {/* Low winter arc passing through zenith on the meridian */}
      <path d={`M ${merX - 380} ${ground - 30} Q ${merX} ${sunY - 110} ${merX + 380} ${ground - 30}`} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="10 8" opacity={0.7} />
      <circle cx={merX + sunOffset} cy={sunY + (sunOffset * sunOffset) / 900} r={54} fill={C.gold} stroke={INK} strokeWidth={4} />

      {/* Clock anchored below on the meridian line */}
      <ClockDial
        x={merX}
        y={vert ? ground - 260 : ground - 210}
        r={vert ? 100 : 114}
        hourDeg={0 + p * 3}
        minDeg={18 + p * 12}
        secDeg={t * 6}
        rimColor={C.cyan}
        glow={0.35}
        digital="12:03"
      />

      <LightVeil id={`${id}veil`} lights={[[merX, sunY, 520], [merX, ground - 210, 380]]} o={0.28} />
      <FrostMotes t={t} seed={seed + 3} W={W} H={H} n={26} o={0.62} />
    </g>
  );
};

// 19. COMPARE — 30 second slide bar vs 0.5 second growth bar, starkly unequal.
const CompareSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { seed } = shotMeta(id, sp);
  const vert = H > W;
  const cy = vert ? H * 0.5 : H * 0.47;
  const maxBar = vert ? W * 0.68 : W * 0.62;
  const fill30 = maxBar * easeOut(clamp(p * 1.25));
  const fillHalf = Math.max(12, maxBar * (0.5 / 30) * easeOut(clamp(p * 1.3)));

  if (layer === 'far') {
    return (
      <g>
        <SkyGrad id={`${id}sky`} top="#060514" mid="#0F122D" bot="#1C2047" W={W} H={H} horizonY={ground} />
        <Stars seed={seed} x0={-800} y0={-900} w={W + 1600} h={ground + 900} t={t} n={95} o={0.78} />
        {/* Faint comparison grid */}
        {Array.from({ length: 10 }).map((_, i) => (
          <line key={i} x1={W * 0.1 + i * (W * 0.088)} y1={-200} x2={W * 0.1 + i * (W * 0.088)} y2={ground} stroke={C.sky} strokeWidth={1.5} opacity={0.12} />
        ))}
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges kind="bezel" W={W} H={H} t={t} accent={C.orange} />;
  }

  return (
    <g>
      <GroundPlane y={ground} fill="#141731" rim={C.orange} />
      <PanelCard x={W / 2} y={cy} w={maxBar + 160} h={310} accent={C.orange}>
        {/* Top bar: 30s SLIDE */}
        <g transform="translate(0 -66)">
          <text x={-maxBar / 2} y={-24} textAnchor="start" fontFamily={FONTS.ui} fontWeight={700} fontSize={24} fill={PALETTE.orange} letterSpacing={2.5}>
            SOLAR SLIDE LATER
          </text>
          <text x={maxBar / 2} y={-22} textAnchor="end" fontFamily={FONTS.title} fontWeight={800} fontSize={36} fill={PALETTE.orange}>
            30.0 SEC
          </text>
          <rect x={-maxBar / 2} y={-6} width={maxBar} height={52} rx={12} fill="#0A0A1B" stroke={INK} strokeWidth={3.5} />
          <Glow x={-maxBar / 2 + fill30} y={20} r={110} kind="warm" o={0.5} />
          <rect x={-maxBar / 2 + 4} y={-2} width={Math.max(16, fill30 - 8)} height={44} rx={9} fill={C.orange} stroke={INK} strokeWidth={3} />
        </g>

        {/* Bottom bar: 0.5s GROWTH */}
        <g transform="translate(0 58)">
          <text x={-maxBar / 2} y={-24} textAnchor="start" fontFamily={FONTS.ui} fontWeight={700} fontSize={24} fill={PALETTE.cyan} letterSpacing={2.5}>
            MORNING DAYLIGHT GAIN
          </text>
          <text x={maxBar / 2} y={-22} textAnchor="end" fontFamily={FONTS.title} fontWeight={800} fontSize={36} fill={PALETTE.cyan}>
            0.5 SEC
          </text>
          <rect x={-maxBar / 2} y={-6} width={maxBar} height={52} rx={12} fill="#0A0A1B" stroke={INK} strokeWidth={3.5} />
          <rect x={-maxBar / 2 + 4} y={-2} width={fillHalf} height={44} rx={6} fill={C.cyan} stroke={INK} strokeWidth={2.5} />
          {/* Ratio badge sitting cleanly in the empty void of the 0.5s bar */}
          <rect x={maxBar * 0.08} y={3} width={220} height={34} rx={8} fill={C.cardAlt} stroke={C.red} strokeWidth={2.5} />
          <text x={maxBar * 0.08 + 110} y={27} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={19} fill={PALETTE.red} letterSpacing={2}>
            SLIDE IS 60× BIGGER
          </text>
        </g>
      </PanelCard>

      <LightVeil id={`${id}veil`} lights={[[W / 2, cy, 580]]} o={0.34} />
      <Dust t={t} seed={seed + 4} x0={0} y0={150} w={W} h={ground - 120} n={28} o={0.45} />
    </g>
  );
};

// 20. EQUATION — Equation of Time graph swinging +16 min fast (Nov) down through 0 (Dec 25) to -14 min slow (Feb).
const EquationSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { seed } = shotMeta(id, sp);
  const vert = H > W;
  const cy = vert ? H * 0.5 : H * 0.47;
  const gw = vert ? W * 0.8 : W * 0.76;
  const gh = vert ? 230 : 250;

  // Approximate Equation of Time curve in minutes across 12 months (u in 0..1 from Jan..Dec)
  const eot = (u: number) => {
    const b = 2 * Math.PI * (u - 0.22);
    return 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
  };
  const pts: [number, number][] = Array.from({ length: 73 }).map((_, i) => {
    const u = i / 72;
    const x = lerp(-gw / 2, gw / 2, u);
    const y = -(eot(u) / 18) * (gh * 0.46);
    return [x, y];
  });
  const curveD = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  // Animated sun-bead sweeping across Nov -> Dec -> Feb steep plunge
  const uDot = lerp(0.76, 0.99, easeInOut(p));
  const dotX = lerp(-gw / 2, gw / 2, uDot);
  const dotY = -(eot(uDot) / 18) * (gh * 0.46);

  if (layer === 'far') {
    return (
      <g>
        <SkyGrad id={`${id}sky`} top="#060615" mid="#0F1330" bot="#1B234D" W={W} H={H} horizonY={ground} />
        <Stars seed={seed} x0={-800} y0={-900} w={W + 1600} h={ground + 900} t={t} n={110} o={0.82} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges kind="bezel" W={W} H={H} t={t} accent={C.cyan} />;
  }

  return (
    <g>
      <GroundPlane y={ground} fill="#131731" rim={C.cyan} />
      <PanelCard x={W / 2} y={cy} w={gw + 100} h={gh + 120} accent={C.gold}>
        <text y={-gh / 2 - 22} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={22} fill={PALETTE.gold} letterSpacing={3}>
          EQUATION OF TIME · SUNDIAL VS CLOCK
        </text>
        {/* Zero-gap baseline */}
        <line x1={-gw / 2} y1={0} x2={gw / 2} y2={0} stroke={C.frost} strokeWidth={2.5} strokeDasharray="8 8" opacity={0.65} />
        <text x={-gw / 2 + 12} y={-gh * 0.38} textAnchor="start" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.gold}>
          +16 MIN FAST
        </text>
        <text x={-gw / 2 + 12} y={gh * 0.42} textAnchor="start" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.cyan}>
          -14 MIN SLOW
        </text>

        {/* December steep-drop highlight band */}
        <rect x={gw * 0.34} y={-gh * 0.46} width={gw * 0.16} height={gh * 0.92} rx={8} fill={C.red} opacity={0.16} stroke={C.red} strokeWidth={2} strokeDasharray="6 6" />
        <text x={gw * 0.42} y={gh * 0.43} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={17} fill={PALETTE.red}>
          DEC DROP
        </text>

        {/* Main Equation of Time wave */}
        <path d={curveD} fill="none" stroke={C.gold} strokeWidth={5.5} strokeLinecap="round" strokeLinejoin="round" />

        {/* Month markers along bottom */}
        {['JAN', 'MAR', 'MAY', 'JUL', 'SEP', 'NOV', 'DEC'].map((m, i) => (
          <text key={m} x={lerp(-gw / 2 + 24, gw / 2 - 18, i / 6)} y={gh / 2 + 34} textAnchor="middle" fontFamily={FONTS.ui} fontSize={17} fill={m === 'DEC' ? PALETTE.orange : PALETTE.sky}>
            {m}
          </text>
        ))}

        {/* Animated Sun-dot plunging down the December cliff */}
        <Glow x={dotX} y={dotY} r={84} kind="warm" o={0.75} />
        <circle cx={dotX} cy={dotY} r={15} fill={C.gold} stroke={INK} strokeWidth={3.5} />
      </PanelCard>

      <LightVeil id={`${id}veil`} lights={[[W / 2 + dotX, cy + dotY, 540]]} o={0.34} />
      <Dust t={t} seed={seed + 7} x0={0} y0={150} w={W} h={ground - 120} n={30} o={0.48} />
    </g>
  );
};

export const SETS_B: Registry['sets'] = {
  promise: PromiseSet,
  windowdark: WindowDarkSet,
  seconds: SecondsSet,
  sunarc: SunArcSet,
  cities: CitiesSet,
  evening: EveningSet,
  noondrift: NoonDriftSet,
  solarnoon: SolarNoonSet,
  compare: CompareSet,
  equation: EquationSet,
};
