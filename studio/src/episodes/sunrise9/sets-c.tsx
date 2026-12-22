import React from 'react';
import type { Registry, SetProps } from './render';
import {
  C, INK, SW, shotMeta, layoutOf, SkyGrad, FrostMotes, WinterRooftops, NearEdges, ClockDial, EarthGlobe, PanelCard,
  clamp, lerp, easeInOut, easeOut, Glow, Dust, LightVeil, Stars, Rays, GroundPlane, PALETTE, FONTS,
} from './helpers';

// 21. SUNDIAL — Winter garden dusk; stone sundial with creeping gnomon shadow, modern clock beside showing the gap.
const SundialSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { num, seed } = shotMeta(id, sp);
  const vert = H > W;
  const dialX = vert ? W * 0.68 : W * 0.72;
  const dialY = ground;
  const clockX = vert ? W * 0.25 : W * 0.87;
  const clockY = vert ? H * 0.45 : H * 0.46;
  const agree = num === 79; // S79: "Around Christmas Day, the two agree. Briefly."
  const shadowAng = lerp(-42, agree ? 0 : 32, easeInOut(p));
  const rad = (shadowAng * Math.PI) / 180;

  if (layer === 'far') {
    return (
      <g>
        <SkyGrad id={`${id}sky`} top="#0A0B20" mid="#1D2247" bot="#544462" W={W} H={H} horizonY={ground} />
        <Stars seed={seed} x0={-800} y0={-900} w={W + 1600} h={ground * 0.65 + 900} t={t} n={85} o={0.68} />
        <Glow x={W * 0.22} y={ground - 190} r={340} kind="warm" o={0.54} />
        <Rays x={W * 0.22} y={ground - 190} t={t} len={1200} n={12} o={0.13} color={C.gold} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges kind="snow" W={W} H={H} t={t} accent={C.frost} />;
  }

  return (
    <g>
      {/* Distant winter garden hedge & low stone wall */}
      <path d={`M -500 ${ground} Q ${W * 0.18} ${ground - 95} ${W * 0.42} ${ground - 70} Q ${W * 0.72} ${ground - 100} ${W + 500} ${ground - 60} L ${W + 500} ${ground + 30} L -500 ${ground + 30} Z`} fill="#172038" stroke={INK} strokeWidth={3.5} />
      <GroundPlane y={ground} fill="#1A2642" rim={C.frost} />

      {/* Sculpted stone sundial pedestal */}
      <g transform={`translate(${dialX} ${dialY})`}>
        <ellipse cx={0} cy={8} rx={120} ry={18} fill="#05050F" opacity={0.55} />
        <polygon points="-92,4 92,4 74,-34 -74,-34" fill={C.stoneDark} stroke={INK} strokeWidth={4} />
        <rect x={-42} y={-225} width={84} height={192} rx={6} fill={C.stone} stroke={INK} strokeWidth={4} />
        {/* Fluted stone details */}
        <line x1={-16} y1={-212} x2={-16} y2={-48} stroke={C.stoneDark} strokeWidth={4} />
        <line x1={16} y1={-212} x2={16} y2={-48} stroke={C.stoneDark} strokeWidth={4} />
        <rect x={-112} y={-258} width={224} height={36} rx={10} fill={C.stoneDark} stroke={INK} strokeWidth={4} />
        {/* Horizontal dial plate */}
        <ellipse cx={0} cy={-258} rx={138} ry={44} fill={C.creamShade} stroke={INK} strokeWidth={4} />
        <ellipse cx={0} cy={-258} rx={116} ry={34} fill="none" stroke={C.gold} strokeWidth={3} />
        {/* Creeping dark shadow wedge cast by gnomon */}
        <path
          d={`M 0 -258 L ${Math.cos(rad) * 112} ${-258 + Math.sin(rad) * 33} L ${Math.cos(rad + 0.34) * 108} ${-258 + Math.sin(rad + 0.34) * 32} Z`}
          fill="#0E1024"
          opacity={0.75}
        />
        {/* Brass gnomon */}
        <polygon points="-10,-258 72,-258 -10,-362" fill={C.gold} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <Glow x={0} y={-295} r={140} kind="warm" o={0.35} />
        <PanelCard x={0} y={-405} w={215} h={46} accent={agree ? C.green : C.gold}>
          <text y={8} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={19} fill={agree ? PALETTE.green : PALETTE.gold} letterSpacing={2.5}>
            {agree ? 'DEC 25: IN SYNC' : 'SUNDIAL TIME'}
          </text>
        </PanelCard>
      </g>

      {/* Modern clock beside the sundial */}
      <ClockDial
        x={clockX}
        y={clockY}
        r={vert ? 92 : 102}
        hourDeg={0}
        minDeg={agree ? 0 : 18 + p * 8}
        secDeg={t * 6}
        rimColor={agree ? C.green : C.sky}
        glow={0.35}
        digital={agree ? '12:00' : '12:03'}
      />

      <LightVeil id={`${id}veil`} lights={[[dialX, dialY - 260, 480], [clockX, clockY, 340]]} o={0.35} />
      <FrostMotes t={t} seed={seed + 6} W={W} H={H} n={28} o={0.62} />
    </g>
  );
};

// 22. CLOCKSET — Huge even-ticking astronomical clock face, steady mechanical gears and uniform hands.
const ClockSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { seed, variant } = shotMeta(id, sp);
  const L = layoutOf(W, H, ground);
  const vert = L.vert;
  const cx = vert ? W * 0.56 : W * 0.76;
  const cy = vert ? H * 0.5 : H * 0.48;
  const R = vert ? 170 : 206;
  const pendAng = Math.sin(t / 12) * 14;

  if (layer === 'far') {
    return (
      <g>
        <SkyGrad id={`${id}sky`} top="#060513" mid="#0E102A" bot="#1B1F48" W={W} H={H} horizonY={ground} />
        <Stars seed={seed} x0={-800} y0={-900} w={W + 1600} h={ground + 900} t={t} n={90} o={0.72} />
        {/* Giant slow background clockwork gears */}
        <g transform={`translate(${W * 0.25} ${H * 0.42}) rotate(${t * 0.35})`} opacity={0.14}>
          <circle r={260} fill="none" stroke={C.gold} strokeWidth={24} strokeDasharray="30 22" />
          <circle r={190} fill="none" stroke={C.sky} strokeWidth={6} />
        </g>
        <g transform={`translate(${W * 0.8} ${H * 0.32}) rotate(${-t * 0.5})`} opacity={0.14}>
          <circle r={210} fill="none" stroke={C.sky} strokeWidth={20} strokeDasharray="24 18" />
        </g>
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges kind="bezel" W={W} H={H} t={t} accent={C.gold} />;
  }

  return (
    <g>
      <GroundPlane y={ground} fill="#14162F" rim={C.gold} />
      {/* Steady metronomic pendulum behind giant clock */}
      <g transform={`translate(${cx} ${cy}) rotate(${pendAng})`}>
        <line x1={0} y1={0} x2={0} y2={R + 140} stroke={C.gold} strokeWidth={8} />
        <circle cx={0} cy={R + 140} r={30} fill={C.gold} stroke={INK} strokeWidth={4} />
      </g>

      {/* Huge steady-ticking astronomical clock face */}
      <ClockDial
        x={cx}
        y={cy}
        r={R}
        hourDeg={variant * 60 + p * 30}
        minDeg={p * 360}
        secDeg={t * 6}
        rimColor={C.gold}
        glow={0.5}
        digital="24h 00m 00s"
      />

      <LightVeil id={`${id}veil`} lights={[[cx, cy, 560]]} o={0.36} />
      <Dust t={t} seed={seed + 4} x0={0} y0={150} w={W} h={ground - 120} n={32} o={0.48} />
    </g>
  );
};

// 23. TWOCAUSES — Space; tilted Earth + elliptical orbit speed arrows BOTH pushing the exact same direction.
const TwoCausesSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { seed } = shotMeta(id, sp);
  const vert = H > W;
  const cx = vert ? W * 0.54 : W * 0.65;
  const topY = vert ? H * 0.43 : H * 0.36;
  const botY = vert ? H * 0.6 : H * 0.6;
  const push = easeOut(clamp(p * 1.3)) * 38;

  if (layer === 'far') {
    return (
      <g>
        <SkyGrad id={`${id}sky`} top="#05040E" mid="#09081D" bot="#121433" W={W} H={H} horizonY={ground} />
        <Stars seed={seed} x0={-800} y0={-900} w={W + 1600} h={ground + 900} t={t} n={140} o={0.92} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges kind="space" W={W} H={H} t={t} accent={C.gold} />;
  }

  return (
    <g>
      <GroundPlane y={ground} fill="#101228" rim={C.sky} />

      {/* Cause 1 row: Tilted Earth pushing rightward */}
      <g transform={`translate(${cx} ${topY})`}>
        <EarthGlobe x={vert ? -170 : -230} y={0} r={vert ? 64 : 74} tilt={23.4} rot={t * 1.4} />
        <g transform={`translate(${push} 0)`}>
          <Glow x={80} y={0} r={140} kind="warm" o={0.45} />
          <path d={`M ${vert ? -70 : -110} -18 L ${vert ? 110 : 170} -18 L ${vert ? 110 : 170} -40 L ${vert ? 185 : 255} 0 L ${vert ? 110 : 170} 40 L ${vert ? 110 : 170} 18 L ${vert ? -70 : -110} 18 Z`} fill={C.cyan} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <text x={vert ? 30 : 40} y={8} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={22} fill={PALETTE.cream}>
            1. TILT 23.4° →
          </text>
        </g>
      </g>

      {/* Cause 2 row: Fast elliptical orbit pushing the EXACT SAME rightward direction */}
      <g transform={`translate(${cx} ${botY})`}>
        {/* Mini ellipse icon */}
        <g transform={`translate(${vert ? -170 : -230} 0)`}>
          <ellipse cx={0} cy={0} rx={82} ry={48} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="10 7" />
          <circle cx={-34} cy={0} r={22} fill={C.gold} stroke={INK} strokeWidth={3.5} />
          <circle cx={-78 * Math.cos(t * 0.05)} cy={46 * Math.sin(t * 0.05)} r={11} fill={C.sky} stroke={INK} strokeWidth={2.5} />
        </g>
        <g transform={`translate(${push} 0)`}>
          <Glow x={80} y={0} r={140} kind="warm" o={0.5} />
          <path d={`M ${vert ? -70 : -110} -18 L ${vert ? 110 : 170} -18 L ${vert ? 110 : 170} -40 L ${vert ? 185 : 255} 0 L ${vert ? 110 : 170} 40 L ${vert ? 110 : 170} 18 L ${vert ? -70 : -110} 18 Z`} fill={C.orange} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <text x={vert ? 30 : 40} y={8} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={22} fill={PALETTE.cream}>
            2. FAST ORBIT →
          </text>
        </g>
      </g>

      <LightVeil id={`${id}veil`} lights={[[cx, (topY + botY) / 2, 620]]} o={0.3} />
      <Dust t={t} seed={seed + 5} x0={0} y0={120} w={W} h={ground - 120} n={28} o={0.42} />
    </g>
  );
};

// 24. TILT — Space; Earth axis tilted 23.4°, vertical reference line + angle arc, parallel golden Sun rays.
const TiltSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { num, seed } = shotMeta(id, sp);
  const vert = H > W;
  const ex = vert ? W * 0.52 : W * 0.66;
  const ey = vert ? H * 0.51 : H * 0.49;
  const er = vert ? 140 : 168;
  // S125 asks "What if Earth had no tilt at all?" -> gently animate 23.4° -> 0° on S125!
  const tiltDeg = num === 125 ? lerp(23.4, 0, easeInOut(p)) : 23.4;

  if (layer === 'far') {
    return (
      <g>
        <SkyGrad id={`${id}sky`} top="#05040E" mid="#08081B" bot="#121433" W={W} H={H} horizonY={ground} />
        <Stars seed={seed} x0={-800} y0={-900} w={W + 1600} h={ground + 900} t={t} n={150} o={0.95} />
        <Glow x={W + 80} y={ey} r={540} kind="warm" o={0.75} />
        <Rays x={W + 80} y={ey} t={t} len={1600} n={14} o={0.14} color={C.gold} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges kind="space" W={W} H={H} t={t} accent={C.cyan} />;
  }

  return (
    <g>
      <GroundPlane y={ground} fill="#0F1126" rim={C.cyan} />
      {/* Parallel incoming golden solar rays from the right */}
      {[-1.1, -0.55, 0, 0.55, 1.1].map((k, i) => {
        const ry = ey + k * er * 0.85;
        const dashOff = -(t * 2.5);
        return (
          <g key={i}>
            <line x1={W + 120} y1={ry} x2={ex + er * 1.15} y2={ry} stroke={C.gold} strokeWidth={4} strokeDasharray="24 14" strokeDashoffset={dashOff} opacity={0.75} />
            <polygon points={`${ex + er * 1.1},${ry} ${ex + er * 1.24},${ry - 9} ${ex + er * 1.24},${ry + 9}`} fill={C.gold} />
          </g>
        );
      })}

      {/* Vertical 0° reference line */}
      <line x1={ex} y1={ey - er * 1.55} x2={ex} y2={ey + er * 1.55} stroke={C.frost} strokeWidth={2.5} strokeDasharray="6 8" opacity={0.5} />
      {/* Angle arc showing 23.4° */}
      {tiltDeg > 2 ? (
        <path
          d={`M ${ex} ${ey - er * 1.25} A ${er * 1.25} ${er * 1.25} 0 0 1 ${ex + Math.sin((tiltDeg * Math.PI) / 180) * er * 1.25} ${ey - Math.cos((tiltDeg * Math.PI) / 180) * er * 1.25}`}
          fill="none"
          stroke={C.gold}
          strokeWidth={5}
        />
      ) : null}

      <EarthGlobe x={ex} y={ey} r={er} tilt={tiltDeg} rot={t * 1.6} axis={true} sunDir={1} />

      <PanelCard x={ex + er * 0.72} y={ey - er * 1.38} w={175} h={56} accent={C.cyan}>
        <text y={10} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={28} fill={PALETTE.gold}>
          {tiltDeg.toFixed(1)}°
        </text>
      </PanelCard>

      <LightVeil id={`${id}veil`} lights={[[ex, ey, 560]]} o={0.28} />
      <Dust t={t} seed={seed + 3} x0={0} y0={120} w={W} h={ground - 120} n={26} o={0.4} />
    </g>
  );
};

// 25. SEASONS — Space; Earth in four positions around Sun, December leaning away (frost), June leaning toward (gold).
const SeasonsSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { num, seed } = shotMeta(id, sp);
  const vert = H > W;
  const cx = vert ? W * 0.52 : W * 0.62;
  const cy = vert ? H * 0.51 : H * 0.49;
  const rx = vert ? 320 : 410;
  const ry = vert ? 165 : 195;
  const focusJune = num === 130 || num === 137;

  if (layer === 'far') {
    return (
      <g>
        <SkyGrad id={`${id}sky`} top="#05040E" mid="#09081D" bot="#121433" W={W} H={H} horizonY={ground} />
        <Stars seed={seed} x0={-800} y0={-900} w={W + 1600} h={ground + 900} t={t} n={145} o={0.92} />
        <Glow x={cx} y={cy} r={340} kind="warm" o={0.62} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges kind="space" W={W} H={H} t={t} accent={C.gold} />;
  }

  const stops = [
    { lbl: 'DEC', sub: 'LEAN AWAY', x: cx - rx, y: cy, sunDir: 1 as const, hl: !focusJune, col: PALETTE.cyan, acc: C.cyan },
    { lbl: 'MAR', sub: 'EQUINOX', x: cx, y: cy - ry, sunDir: 1 as const, hl: false, col: PALETTE.sky, acc: C.sky },
    { lbl: 'JUN', sub: 'LEAN TOWARD', x: cx + rx, y: cy, sunDir: -1 as const, hl: focusJune, col: PALETTE.gold, acc: C.gold },
    { lbl: 'SEP', sub: 'EQUINOX', x: cx, y: cy + ry, sunDir: -1 as const, hl: false, col: PALETTE.sky, acc: C.sky },
  ];
  const orbAng = lerp(Math.PI, Math.PI * 2.15, easeInOut(p));
  return (
    <g>
      <GroundPlane y={ground} fill="#0F1126" rim={C.gold} />
      {/* Orbit ring */}
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={C.frost} strokeWidth={3.5} strokeDasharray="12 10" opacity={0.55} />
      {/* Orbiting glow pulse */}
      <circle cx={cx + Math.cos(orbAng) * rx} cy={cy + Math.sin(orbAng) * ry} r={9} fill={C.gold} />
      {/* Central Sun */}
      <Glow x={cx} y={cy} r={210} kind="warm" o={0.78} />
      <Rays x={cx} y={cy} t={t} len={320} n={12} o={0.22} color={C.gold} />
      <circle cx={cx} cy={cy} r={56} fill={C.gold} stroke={INK} strokeWidth={4} />

      {/* Four tilted Earth globes */}
      {stops.map((st, i) => (
        <g key={st.lbl}>
          {st.hl ? <circle cx={st.x} cy={st.y} r={66 + Math.sin(t / 8) * 5} fill="none" stroke={st.acc} strokeWidth={3.5} opacity={0.75} /> : null}
          <EarthGlobe x={st.x} y={st.y} r={st.hl ? 46 : 36} tilt={23.4} rot={t * 1.8 + i * 40} sunDir={st.sunDir} />
          <text x={st.x} y={st.y + (st.hl ? 76 : 62)} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={st.hl ? 22 : 18} fill={st.col}>
            {st.lbl}
          </text>
        </g>
      ))}

      <LightVeil id={`${id}veil`} lights={[[cx, cy, 620]]} o={0.26} />
    </g>
  );
};

// 26. EARTHTURN — Space; Earth rotating an extra curved step to face the Sun again as it advances in orbit.
const EarthTurnSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { seed } = shotMeta(id, sp);
  const vert = H > W;
  const cx = vert ? W * 0.52 : W * 0.68;
  const cy = vert ? H * 0.51 : H * 0.49;
  const er = vert ? 128 : 148;
  // Spin 360° plus extra ~1° (exaggerated to 28° visually so viewer clearly reads "extra turn!")
  const spinDeg = lerp(0, 388, easeInOut(p));
  const rad = ((spinDeg - 90) * Math.PI) / 180;
  const extraSweep = clamp((spinDeg - 340) / 48, 0, 1);

  if (layer === 'far') {
    return (
      <g>
        <SkyGrad id={`${id}sky`} top="#05040E" mid="#09081D" bot="#121433" W={W} H={H} horizonY={ground} />
        <Stars seed={seed} x0={-800} y0={-900} w={W + 1600} h={ground + 900} t={t} n={145} o={0.92} />
        <Glow x={W + 40} y={cy - 60} r={480} kind="warm" o={0.68} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges kind="space" W={W} H={H} t={t} accent={C.amber} />;
  }

  return (
    <g>
      <GroundPlane y={ground} fill="#0F1126" rim={C.amber} />
      {/* Orbital path curve beneath Earth */}
      <path d={`M ${cx - 420} ${cy + 140} Q ${cx} ${cy + 50} ${cx + 420} ${cy - 80}`} fill="none" stroke={C.sky} strokeWidth={3.5} strokeDasharray="12 10" opacity={0.5} />

      <EarthGlobe x={cx} y={cy} r={er} tilt={0} rot={spinDeg * 0.5} axis={false} sunDir={1} />

      {/* Rotating meridian reference needle pointing outward from Earth */}
      <line x1={cx} y1={cy} x2={cx + Math.cos(rad) * (er + 54)} y2={cy + Math.sin(rad) * (er + 54)} stroke={C.gold} strokeWidth={5} strokeLinecap="round" />
      <circle cx={cx + Math.cos(rad) * (er + 54)} cy={cy + Math.sin(rad) * (er + 54)} r={10} fill={C.gold} stroke={INK} strokeWidth={3} />

      {/* 360° reference ring */}
      <circle cx={cx} cy={cy} r={er + 32} fill="none" stroke={C.cyan} strokeWidth={4} strokeDasharray="10 8" opacity={0.65} />

      {/* Highlighted EXTRA TURN wedge & curved orange arrow */}
      <g opacity={0.35 + 0.65 * extraSweep}>
        <path
          d={`M ${cx} ${cy - er - 32} A ${er + 32} ${er + 32} 0 0 1 ${cx + Math.sin(0.55) * (er + 32)} ${cy - Math.cos(0.55) * (er + 32)}`}
          fill="none"
          stroke={C.orange}
          strokeWidth={11}
          strokeLinecap="round"
        />
        <polygon
          points={`${cx + Math.sin(0.64) * (er + 32)},${cy - Math.cos(0.64) * (er + 32)} ${cx + Math.sin(0.45) * (er + 48)},${cy - Math.cos(0.45) * (er + 48)} ${cx + Math.sin(0.45) * (er + 16)},${cy - Math.cos(0.45) * (er + 16)}`}
          fill={C.orange}
          stroke={INK}
          strokeWidth={3}
        />
      </g>

      <PanelCard x={cx} y={cy + er + 76} w={310} h={52} accent={C.orange}>
        <text y={8} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={21} fill={PALETTE.orange} letterSpacing={2.5}>
          360° + EXTRA TURN →
        </text>
      </PanelCard>

      <LightVeil id={`${id}veil`} lights={[[cx, cy, 520]]} o={0.28} />
    </g>
  );
};

// 27. PERIHELION — Space; Earth closest to huge Sun in ellipse, frosty snow/cold marker on Earth (Jan 3).
const PerihelionSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { seed } = shotMeta(id, sp);
  const vert = H > W;
  const sunX = vert ? W * 0.72 : W * 0.82;
  const sunY = vert ? H * 0.5 : H * 0.48;
  const sunR = vert ? 140 : 175;
  const ang = lerp(-0.65, 0.45, easeInOut(p));
  const ex = sunX - 280 - Math.cos(ang) * 95;
  const ey = sunY + Math.sin(ang) * 190;

  if (layer === 'far') {
    return (
      <g>
        <SkyGrad id={`${id}sky`} top="#05040E" mid="#0A091E" bot="#151435" W={W} H={H} horizonY={ground} />
        <Stars seed={seed} x0={-800} y0={-900} w={W + 1600} h={ground + 900} t={t} n={150} o={0.95} />
        <Glow x={sunX} y={sunY} r={620} kind="warm" o={0.82} />
        <Rays x={sunX} y={sunY} t={t} len={1600} n={16} o={0.2} color={C.gold} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges kind="space" W={W} H={H} t={t} accent={C.frost} />;
  }

  return (
    <g>
      <GroundPlane y={ground} fill="#0F1126" rim={C.gold} />
      {/* Sweeping elliptical orbit curve passing closest to Sun */}
      <ellipse cx={sunX - 10} cy={sunY} rx={vert ? 380 : 480} ry={vert ? 240 : 270} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="14 10" opacity={0.62} />

      {/* Huge blazing Sun at near focus */}
      <circle cx={sunX} cy={sunY} r={sunR + 18} fill={C.amber} opacity={0.32} />
      <circle cx={sunX} cy={sunY} r={sunR} fill={C.gold} stroke={INK} strokeWidth={4.5} />

      {/* Distance measurement bracket between Earth and Sun */}
      <line x1={ex + 74} y1={ey} x2={sunX - sunR - 14} y2={sunY} stroke={C.cyan} strokeWidth={3.5} strokeDasharray="8 6" />

      {/* Earth at Perihelion with frosty snowflake icon & Jan 3 badge */}
      <EarthGlobe x={ex} y={ey} r={vert ? 56 : 66} tilt={23.4} rot={t * 2} sunDir={1} snowCap={true} />
      {/* Crisp geometric 6-spoke frost crystal above Earth */}
      <g transform={`translate(${ex - 54} ${ey - 78}) rotate(${t * 0.8})`}>
        {[0, 60, 120].map((a) => (
          <line key={a} transform={`rotate(${a})`} x1={-22} y1={0} x2={22} y2={0} stroke={C.frost} strokeWidth={4} strokeLinecap="round" />
        ))}
        <circle r={6} fill={C.cyan} stroke={INK} strokeWidth={2.5} />
      </g>

      <PanelCard x={ex - 20} y={ey + 112} w={270} h={64} accent={C.cyan}>
        <text y={-4} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={20} fill={PALETTE.cyan} letterSpacing={2.5}>
          PERIHELION · JAN 3
        </text>
        <text y={22} textAnchor="middle" fontFamily={FONTS.ui} fontSize={17} fill={PALETTE.gold} letterSpacing={2}>
          CLOSEST · YET COLDEST
        </text>
      </PanelCard>

      <LightVeil id={`${id}veil`} lights={[[sunX, sunY, 580], [ex, ey, 360]]} o={0.28} />
      <FrostMotes t={t} seed={seed + 4} W={W} H={H} n={22} o={0.5} />
    </g>
  );
};

// 28. ORBIT — Space; exaggerated elliptical Earth orbit, perihelion (fast) & aphelion (slow) marked with speed arrows.
const OrbitSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { seed } = shotMeta(id, sp);
  const vert = H > W;
  const cx = vert ? W * 0.52 : W * 0.62;
  const cy = vert ? H * 0.51 : H * 0.49;
  const rx = vert ? 340 : 450;
  const ry = vert ? 165 : 190;
  const sunX = cx - rx * 0.46; // off-center focus!
  // Faster angular motion near perihelion (left side)
  const theta = lerp(Math.PI * 0.65, Math.PI * 1.45, easeInOut(p));
  const ex = cx + Math.cos(theta) * rx;
  const ey = cy + Math.sin(theta) * ry;

  if (layer === 'far') {
    return (
      <g>
        <SkyGrad id={`${id}sky`} top="#05040E" mid="#09081D" bot="#121433" W={W} H={H} horizonY={ground} />
        <Stars seed={seed} x0={-800} y0={-900} w={W + 1600} h={ground + 900} t={t} n={145} o={0.92} />
        <Glow x={sunX} y={cy} r={320} kind="warm" o={0.65} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges kind="space" W={W} H={H} t={t} accent={C.gold} />;
  }

  return (
    <g>
      <GroundPlane y={ground} fill="#0F1126" rim={C.sky} />
      {/* Circular ghost comparison ring */}
      <circle cx={cx} cy={cy} r={ry * 1.15} fill="none" stroke={C.slate} strokeWidth={2.5} strokeDasharray="6 10" opacity={0.4} />
      {/* Bold elliptical orbit */}
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={C.gold} strokeWidth={5} opacity={0.85} />

      {/* Off-center Sun */}
      <Glow x={sunX} y={cy} r={190} kind="warm" o={0.75} />
      <Rays x={sunX} y={cy} t={t} len={280} n={12} o={0.22} color={C.gold} />
      <circle cx={sunX} cy={cy} r={48} fill={C.gold} stroke={INK} strokeWidth={4} />

      {/* Perihelion (left, fast) marker + triple orange speed chevrons */}
      <g transform={`translate(${cx - rx} ${cy})`}>
        <circle r={12} fill={C.orange} stroke={INK} strokeWidth={3} />
        <text y={-34} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={20} fill={PALETTE.orange}>
          PERIHELION
        </text>
        <text y={42} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.gold}>
          FAST · JAN
        </text>
      </g>

      {/* Aphelion (right, slow) marker */}
      <g transform={`translate(${cx + rx} ${cy})`}>
        <circle r={12} fill={C.sky} stroke={INK} strokeWidth={3} />
        <text y={-34} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={20} fill={PALETTE.sky}>
          APHELION
        </text>
        <text y={42} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.cyan}>
          SLOW · JUL
        </text>
      </g>

      {/* Animated orbiting Earth */}
      <EarthGlobe x={ex} y={ey} r={34} tilt={23.4} rot={t * 2.5} sunDir={1} />

      <LightVeil id={`${id}veil`} lights={[[cx, cy, 620]]} o={0.26} />
    </g>
  );
};

// 29. SPEED — Dark telemetry stage; twin glowing speedometers comparing 30.3 km/s (Jan) vs 29.3 km/s (Jul).
const SpeedSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { num, seed } = shotMeta(id, sp);
  const vert = H > W;
  const cy = vert ? H * 0.5 : H * 0.48;
  const gap = vert ? 220 : 285;
  const cx = vert ? W * 0.52 : W * 0.65;
  const focusJul = num === 103;
  const e = easeOut(clamp(p * 1.25));
  const vJan = lerp(24, 30.3, e);
  const vJul = lerp(24, 29.3, e);

  if (layer === 'far') {
    return (
      <g>
        <SkyGrad id={`${id}sky`} top="#060514" mid="#0F112C" bot="#1B1F48" W={W} H={H} horizonY={ground} />
        <Stars seed={seed} x0={-800} y0={-900} w={W + 1600} h={ground + 900} t={t} n={100} o={0.8} />
        {/* Streaking horizontal velocity lines */}
        {Array.from({ length: 12 }).map((_, i) => {
          const sx = ((i * 220 + t * (9 + (i % 4) * 3)) % (W + 400)) - 200;
          const sy = 180 + i * 54;
          return <line key={i} x1={sx} y1={sy} x2={sx + 110} y2={sy} stroke={i % 2 ? C.gold : C.cyan} strokeWidth={2.5} opacity={0.2} />;
        })}
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges kind="bezel" W={W} H={H} t={t} accent={C.gold} />;
  }

  const Gauge: React.FC<{ x: number; y: number; val: number; title: string; col: string; textCol: string; hi: boolean }> = ({
    x, y, val, title, col, textCol, hi,
  }) => {
    const r = vert ? 132 : 158;
    // Map 28..31 km/s onto -125..+55 deg
    const needleDeg = lerp(-125, 58, clamp((val - 27.5) / 3.5, 0, 1)) + Math.sin(t / 10) * 1.5;
    return (
      <g transform={`translate(${x} ${y})`} opacity={hi ? 1 : 0.72}>
        {hi ? <Glow x={0} y={-20} r={r * 1.7} kind="warm" o={0.42} /> : null}
        <PanelCard x={0} y={0} w={r * 2 + 56} h={r * 1.65 + 70} accent={col}>
          <text y={-r * 0.72} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={22} fill={textCol} letterSpacing={3}>
            {title}
          </text>
          {/* Semicircle gauge arc */}
          <path d={`M ${-r * 0.8} ${r * 0.2} A ${r * 0.8} ${r * 0.8} 0 1 1 ${r * 0.8} ${r * 0.2}`} fill="none" stroke="#222546" strokeWidth={18} strokeLinecap="round" />
          <path d={`M ${-r * 0.8} ${r * 0.2} A ${r * 0.8} ${r * 0.8} 0 1 1 ${r * 0.8} ${r * 0.2}`} fill="none" stroke={col} strokeWidth={10} strokeLinecap="round" strokeDasharray="16 8" opacity={0.85} />
          {/* Needle */}
          <g transform={`translate(0 ${r * 0.2}) rotate(${needleDeg})`}>
            <line x1={0} y1={12} x2={0} y2={-r * 0.74} stroke={col} strokeWidth={7} strokeLinecap="round" />
          </g>
          <circle cx={0} cy={r * 0.2} r={12} fill={C.cream} stroke={INK} strokeWidth={3.5} />
          <text y={r * 0.62} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={vert ? 40 : 48} fill={textCol}>
            {val.toFixed(1)} km/s
          </text>
        </PanelCard>
      </g>
    );
  };

  return (
    <g>
      <GroundPlane y={ground} fill="#13162E" rim={C.gold} />
      <Gauge x={cx - gap} y={cy} val={vJan} title="JANUARY · FAST" col={C.orange} textCol={PALETTE.gold} hi={!focusJul} />
      <Gauge x={cx + gap} y={cy} val={vJul} title="JULY · SLOW" col={C.cyan} textCol={PALETTE.cyan} hi={focusJul} />

      <LightVeil id={`${id}veil`} lights={[[cx - gap, cy, 420], [cx + gap, cy, 420]]} o={0.34} />
      <Dust t={t} seed={seed + 6} x0={0} y0={150} w={W} h={ground - 120} n={28} o={0.45} />
    </g>
  );
};

// 30. ANALEMMA — Dawn sky over rooftops; glowing figure-eight Sun path, December bottom loop blazing bright gold.
const AnalemmaSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { seed, variant } = shotMeta(id, sp);
  const vert = H > W;
  const ax = vert ? W * 0.56 : W * 0.72;
  const ay = vert ? H * 0.49 : H * 0.45;
  const scaleX = vert ? 130 : 155;
  const scaleY = vert ? 210 : 230;

  // Classic asymmetric figure-8 analemma parametric curve (wider bottom winter loop, narrower top summer loop)
  const anaPt = (u: number): [number, number] => {
    const th = u * Math.PI * 2;
    const decY = Math.cos(th); // +1 at bottom (Dec), -1 at top (Jun)
    // EOT sideways shift is stronger in the bottom (Nov-Feb) loop
    const eotX = 0.78 * Math.sin(2 * th) + 0.24 * Math.sin(th) * (1 + 0.35 * decY);
    return [ax + eotX * scaleX, ay + decY * scaleY];
  };

  const fullPts = Array.from({ length: 97 }).map((_, i) => anaPt(i / 96));
  const fullD = fullPts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  // Bottom December segment (u in -0.14..0.14 wrapped around u=0)
  const decPts = Array.from({ length: 29 }).map((_, i) => anaPt(((i / 28) * 0.26 - 0.13 + 1) % 1));
  const decD = decPts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  // Animated Sun bead gliding across the figure-8, focusing on December bottom loop on late variants
  const uAnim = variant % 2 === 0 ? ((lerp(-0.12, 0.12, easeInOut(p)) + 1) % 1) : lerp(0, 1, easeInOut(p));
  const [bx, by] = anaPt(uAnim);

  if (layer === 'far') {
    return (
      <g>
        <SkyGrad id={`${id}sky`} top="#090A20" mid="#1D214C" bot="#7A4C58" W={W} H={H} horizonY={ground} />
        <Stars seed={seed} x0={-800} y0={-900} w={W + 1600} h={ground * 0.65 + 900} t={t} n={100} o={0.72} />
        <Glow x={bx} y={by} r={340} kind="warm" o={0.68} />
        <Rays x={bx} y={by} t={t} len={1200} n={12} o={0.14} color={C.gold} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges kind="rooftop" W={W} H={H} t={t} accent={C.gold} />;
  }

  return (
    <g>
      <WinterRooftops y={ground - 4} W={W} seed={seed + 3} fill="#12142B" rim={C.amber} lit={true} t={t} hScale={0.75} />
      <GroundPlane y={ground} fill="#151933" rim={C.gold} />

      {/* Subtle vertical clock-time meridian through the analemma */}
      <line x1={ax} y1={ay - scaleY - 50} x2={ax} y2={ay + scaleY + 46} stroke={C.frost} strokeWidth={2.5} strokeDasharray="8 8" opacity={0.45} />

      {/* Full glowing figure-8 analemma curve */}
      <path d={fullD} fill="none" stroke={C.sky} strokeWidth={4.5} strokeDasharray="10 8" opacity={0.7} />

      {/* Highlighted blazing December bottom loop */}
      <path d={decD} fill="none" stroke={C.orange} strokeWidth={11} strokeLinecap="round" opacity={0.95} />
      <path d={decD} fill="none" stroke={C.gold} strokeWidth={5} strokeLinecap="round" />

      {/* 12 monthly exposure sun-beads along the analemma */}
      {Array.from({ length: 12 }).map((_, i) => {
        const [mx, my] = anaPt(i / 12);
        const isDec = i === 0 || i === 11 || i === 1;
        return <circle key={i} cx={mx} cy={my} r={isDec ? 9 : 6.5} fill={isDec ? C.gold : C.cream} stroke={INK} strokeWidth={2.5} opacity={isDec ? 1 : 0.78} />;
      })}

      {/* Animated hero Sun bead racing along the loop */}
      <Glow x={bx} y={by} r={115} kind="warm" o={0.8} />
      <circle cx={bx} cy={by} r={22} fill={C.gold} stroke={INK} strokeWidth={3.8} />

      {/* JUN top / DEC bottom labels */}
      <text x={ax} y={ay - scaleY - 18} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={20} fill={PALETTE.sky} letterSpacing={2.5}>
        JUN · HIGH
      </text>
      <PanelCard x={ax} y={ay + scaleY + 46} w={250} h={46} accent={C.orange}>
        <text y={8} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={19} fill={PALETTE.gold} letterSpacing={2.5}>
          DEC · FASTEST SLIDE
        </text>
      </PanelCard>

      <LightVeil id={`${id}veil`} lights={[[ax, ay, 560], [bx, by, 380]]} o={0.34} />
      <FrostMotes t={t} seed={seed + 7} W={W} H={H} n={28} o={0.58} />
      <Dust t={t} seed={seed + 8} x0={0} y0={150} w={W} h={ground - 120} n={26} o={0.45} />
    </g>
  );
};

export const SETS_C: Registry['sets'] = {
  sundial: SundialSet,
  clockset: ClockSet,
  twocauses: TwoCausesSet,
  tilt: TiltSet,
  seasons: SeasonsSet,
  earthturn: EarthTurnSet,
  perihelion: PerihelionSet,
  orbit: OrbitSet,
  speed: SpeedSet,
  analemma: AnalemmaSet,
};
