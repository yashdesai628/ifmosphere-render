import React from 'react';
import { easeInOut, easeOut, lerp } from '../../engine/anim';
import { Glow, LightVeil, Cone, Dust } from '../../engine/light';
import { PALETTE, FONTS } from '../../brand';
import type { SetProps } from './render';
import {
  INK,
  parseShotNum,
  spStr,
  stageLayout,
  FullSky,
  WideStars,
  HorizonBand,
  RidgeLine,
  RooftopRow,
  SunOrb,
  DialClock,
  CalendarCard,
  EarthGlobe,
  AuroraRibbon,
  DaylightBar,
  EdgeSilhouettes,
  StageGround,
  DarkGroundDust,
  smoothArcPt,
  arcPathD,
  pulse,
} from './sets-shared';

/* 9. DISTANCE: Elliptical orbit head-fake (closest in early January yet winter). */
export const DistanceSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const sn = parseShotNum(id);
  const lay = stageLayout(W, H, ground);
  const cx = lay.vert ? W * 0.48 : W * 0.72;
  const cy = lay.vert ? 835 : 430;
  const rx = lay.vert ? 290 : 340;
  const ry = lay.vert ? 125 : 145;
  const sunX = cx + 105; // off-center focus -> right side is Perihelion (closest)
  const earthAng = lerp(-0.35, 0.2, easeInOut(p));
  const ex = cx + Math.cos(earthAng) * rx;
  const ey = cy + Math.sin(earthAng) * ry;

  if (layer === 'far') {
    return (
      <g>
        <FullSky id={id} W={W} H={H} top="#060614" mid="#0B0E24" bot="#151A38" horizonY={ground} />
        <WideStars seed={901} W={W} horizonY={ground} t={t} n={110} o={0.86} />
      </g>
    );
  }
  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} fill="#050610" kind="stone" t={t} />;
  }

  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke="#5368A6" strokeWidth={3.5} strokeDasharray="10 10" />
      {/* Distance caliper line between Sun and Perihelion Earth */}
      <line x1={sunX} y1={cy} x2={ex} y2={ey} stroke={PALETTE.cyan} strokeWidth={3.5} />
      <SunOrb x={sunX} y={cy} r={38} t={t} glowO={0.75} rayO={0.14} />

      {/* Earth at Perihelion (closest!) yet North Pole tilted away in winter */}
      <EarthGlobe id={id} cx={ex} cy={ey} r={42} tiltDeg={23.5} sunFrom="left" t={t} showAngle={false} />

      {/* Distance & date labels */}
      <g transform={`translate(${cx - rx + 25} ${cy + 58})`}>
        <rect x={-76} y={-20} width={152} height={40} rx={10} fill={PALETTE.pill} stroke="#4C619E" strokeWidth={2.5} />
        <text y={7} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.cream}>
          JUL 152.1M km
        </text>
      </g>
      <g transform={`translate(${cx + rx - 30} ${cy - 86})`}>
        <rect x={-82} y={-22} width={164} height={42} rx={10} fill={PALETTE.pill} stroke={PALETTE.cyan} strokeWidth={3} />
        <text y={6} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={18} fill={PALETTE.cyan}>
          JAN 147.1M km
        </text>
      </g>

      {sn === 40 || sn === 41 ? (
        <CalendarCard cx={lay.leftX + 20} cy={lay.vert ? 830 : 390} w={106} h={114} month="JAN" day="03" sub="CLOSEST" t={t} accent={PALETTE.cyan} />
      ) : null}

      {sn === 37 || sn === 38 ? (
        <g transform={`translate(${lay.leftX + 24} ${lay.vert ? 830 : 390})`}>
          <rect x={-88} y={-36} width={176} height={72} rx={14} fill={PALETTE.pill} stroke={PALETTE.red} strokeWidth={3.5} />
          <text y={-4} textAnchor="middle" fontFamily={FONTS.ui} fontSize={16} fill={PALETTE.cream}>
            FAR = COLD?
          </text>
          <text y={22} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={20} fill={PALETTE.red}>
            HEAD FAKE
          </text>
        </g>
      ) : null}

      <StageGround y={ground} fill="#0B0E22" rim="#7C98E0" W={W} />
      <LightVeil id={`${id}veil`} lights={[[sunX, cy, 380], [W * 0.45, ground - 160, 460]]} o={0.36} />
      <DarkGroundDust t={t} seed={909} W={W} ground={ground} o={0.44} />
    </g>
  );
};

/* 10. NORTH: Further north (Edinburgh / Shetland), aurora hint, shrinking daylight bars. */
export const NorthSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const sn = parseShotNum(id);
  const lay = stageLayout(W, H, ground);
  const isLerwick = sn === 64;
  const isEdin = sn === 63;
  const barX = lay.vert ? 120 : W * 0.56;
  const barY = lay.vert ? 680 : 285;
  const barW = lay.vert ? 720 : 620;
  const lhX = lay.vert ? W * 0.80 : W * 0.16;

  if (layer === 'far') {
    return (
      <g>
        <FullSky id={id} W={W} H={H} top="#070D21" mid="#111E42" bot="#20325E" horizonY={ground} />
        <WideStars seed={1001} W={W} horizonY={ground} t={t} n={100} o={0.88} />
        <AuroraRibbon id={id} W={W} baseY={lay.vert ? 610 : 270} t={t} o={0.42} />
      </g>
    );
  }
  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} fill="#091022" kind="pine" t={t} />;
  }

  return (
    <g>
      <RidgeLine W={W} baseY={ground - 65} amp={74} seed={1012} fill="#141F3D" rim="#C6D9F5" rimO={0.45} />
      <RooftopRow W={W} ground={ground} seed={1018} fill="#1A274A" snowCap lit={0.7} maxH={105} />

      {/* Coastal lighthouse on Shetland beat (S64) or Edinburgh spire (S63) */}
      {isLerwick ? (
        <g transform={`translate(${lhX} ${ground})`}>
          <polygon points="-24,0 -14,-220 14,-220 24,0" fill="#DCE6F5" stroke={INK} strokeWidth={4} />
          <rect x={-18} y={-248} width={36} height={28} fill="#F2B33D" stroke={INK} strokeWidth={3.5} />
          <polygon points="-24,-248 24,-248 0,-278" fill="#232D4A" stroke={INK} strokeWidth={3.5} />
          <g transform={`translate(0 -234) rotate(${Math.sin(t / 24) * 18 - 10})`}>
            <Cone d="M 0 -10 L 380 -85 L 380 85 L 0 10 Z" o={0.28} />
          </g>
          <Glow x={0} y={-234} r={160} kind="warm" o={0.7} />
        </g>
      ) : null}

      {/* Shrinking Daylight Latitude Bars */}
      <g transform={`translate(${barX} ${barY})`}>
        <DaylightBar x={0} y={32} w={barW} h={22} dayHours={7.82} startHour={8.05} t={t + 12} label="LONDON 51°N" valueText="7h 49m" color={PALETTE.sky} />
        <DaylightBar
          x={0}
          y={114}
          w={barW}
          h={22}
          dayHours={6.97}
          startHour={8.6}
          t={isEdin ? t : t + 10}
          label="EDINBURGH 56°N"
          valueText="6h 58m"
          color={isEdin ? PALETTE.gold : PALETTE.cyan}
        />
        <DaylightBar
          x={0}
          y={196}
          w={barW}
          h={22}
          dayHours={isLerwick ? lerp(6.97, 5.82, easeOut(p)) : 5.82}
          startHour={9.1}
          t={isLerwick ? t : t + 8}
          label="LERWICK 60°N"
          valueText="5h 49m"
          color={PALETTE.orange}
        />
      </g>

      <StageGround y={ground} fill="#182442" rim="#E6F0FF" W={W} />
      <LightVeil id={`${id}veil`} lights={[[barX + barW * 0.5, barY + 110, 460], [W * 0.45, ground - 160, 460]]} o={0.34} />
      <DarkGroundDust t={t} seed={1020} W={W} ground={ground} o={0.5} />
    </g>
  );
};

/* 11. POLARNIGHT: Tromso harbour, snow, lamps, aurora, Sun below horizon with blue midday glow. */
export const PolarNightSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const sn = parseShotNum(id);
  const lay = stageLayout(W, H, ground);
  const fjordY = ground - 72;
  const middayGlow = sn === 69 || sn === 70 ? 0.68 : 0.42;

  if (layer === 'far') {
    return (
      <g>
        <FullSky id={id} W={W} H={H} top="#04081A" mid="#0D1E4A" bot="#1E468C" horizonY={fjordY} />
        <WideStars seed={1101} W={W} horizonY={fjordY} t={t} n={110} o={0.85} />
        <AuroraRibbon id={id} W={W} baseY={lay.vert ? 630 : 250} t={t} o={0.78} />
        <HorizonBand id={id} W={W} y={fjordY} h={210} color="#3B7DF0" o={middayGlow} />
      </g>
    );
  }
  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} fill="#081024" kind="ice" t={t} />;
  }

  return (
    <g>
      {/* Sharp Arctic fjord peaks */}
      <RidgeLine W={W} baseY={fjordY + 10} amp={135} seed={1111} fill="#102044" rim="#B3D4FF" rimO={0.55} />

      {/* Sub-horizon Sun trapped below Arctic horizon */}
      <g transform={`translate(${lay.vert ? W * 0.72 : W * 0.79} ${fjordY + 42})`} opacity={0.52}>
        <Glow x={0} y={-40} r={240} kind="cool" o={0.7} />
        <circle cx={0} cy={0} r={34} fill="none" stroke={PALETTE.sky} strokeWidth={3.5} strokeDasharray="7 7" />
      </g>

      {/* Fjord water strip */}
      <rect x={-1200} y={fjordY} width={W + 2400} height={ground - fjordY + 4} fill="#0D1C3D" stroke={INK} strokeWidth={3.5} />

      {/* Tromso wooden harbour boathouses on flanks */}
      {[
        [lay.vert ? W * 0.14 : W * 0.11, '#A63A3A', -70],
        [lay.vert ? W * 0.24 : W * 0.19, '#C78636', -58],
        [lay.vert ? W * 0.76 : W * 0.80, '#2B5B78', -74],
        [lay.vert ? W * 0.85 : W * 0.88, '#A63A3A', -62],
      ].map(([hx, col, h], i) => (
        <g key={i} transform={`translate(${hx as number} ${ground})`}>
          <polygon points={`-40,0 -40,${h as number} 0,${(h as number) - 34} 40,${h as number} 40,0`} fill={col as string} stroke={INK} strokeWidth={3.8} />
          <polyline points={`-44,${h as number} 0,${(h as number) - 34} 44,${h as number}`} fill="none" stroke="#EAF2FF" strokeWidth={5} strokeLinecap="round" />
          <rect x={-12} y={(h as number) + 18} width={24} height={24} rx={3} fill="#FFD680" stroke={INK} strokeWidth={2.5} />
        </g>
      ))}

      {/* Midday twilight indicator / Arctic circle tag */}
      <g transform={`translate(${lay.heroX} ${lay.vert ? 790 : 350})`}>
        <rect x={-135} y={-44} width={270} height={88} rx={14} fill={PALETTE.pill} opacity={0.9} stroke={PALETTE.sky} strokeWidth={3.5} />
        <text y={-8} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.cream}>
          {sn === 68 ? 'NOV 27 — JAN 15' : sn === 128 ? 'EXTREME POLE' : 'ARCTIC CIRCLE 66.5°N'}
        </text>
        <text y={26} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={26} fill={PALETTE.sky}>
          {sn === 69 || sn === 70 ? '12:00 BLUE TWILIGHT' : '0m SUNLIGHT'}
        </text>
      </g>

      <StageGround y={ground} fill="#16274A" rim="#EDF4FF" W={W} />
      <LightVeil id={`${id}veil`} lights={[[lay.heroX, lay.vert ? 790 : 350, 340], [W * 0.45, ground - 160, 480]]} o={0.36} />
      <Dust t={t} seed={1122} x0={60} y0={200} w={W - 120} h={ground - 180} n={45} o={0.55} />
    </g>
  );
};

/* 12. SOUTHSUMMER: Bright sky, southern hemisphere beach, high sun arc, opposite season. */
export const SouthSummerSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const sn = parseShotNum(id);
  const lay = stageLayout(W, H, ground);
  const seaY = ground - 78;
  const arcBase = lay.vert ? 1000 : ground - 120;
  const sunPt = smoothArcPt(lay.arcCx, arcBase, lay.arcRx, lay.vert ? 260 : 340, lerp(0.32, 0.68, easeInOut(p)));

  if (layer === 'far') {
    return (
      <g>
        <FullSky id={id} W={W} H={H} top="#146EC9" mid="#46B2EB" bot="#BCEEFF" horizonY={seaY} />
        <SunOrb x={sunPt.x} y={sunPt.y} r={50} t={t} glowO={0.82} rayO={0.22} color="#FFE066" />
        <HorizonBand id={id} W={W} y={seaY} h={160} color="#FFF4C2" o={0.35} />
      </g>
    );
  }
  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} fill="#185C42" kind="leaf" t={t} />;
  }

  return (
    <g>
      <RidgeLine W={W} baseY={seaY} amp={68} seed={1204} fill="#2B8A6E" rim="#B5F5C2" rimO={0.5} />

      {/* Sparkling turquoise ocean with animated wave crests */}
      <rect x={-1200} y={seaY} width={W + 2400} height={ground - seaY + 4} fill="#1883A3" stroke={INK} strokeWidth={3.5} />
      {Array.from({ length: 12 }).map((_, i) => {
        const wx = ((i * 180 + t * 1.1) % (W + 200)) - 100;
        const wy = seaY + 18 + (i % 3) * 18;
        return <line key={i} x1={wx} y1={wy} x2={wx + 44} y2={wy} stroke="#E2FAFF" strokeWidth={3.5} strokeLinecap="round" opacity={0.7} />;
      })}

      {/* High summer sun arc */}
      <path d={arcPathD(lay.arcCx, arcBase, lay.arcRx, lay.vert ? 260 : 340)} fill="none" stroke="#FFF2A8" strokeWidth={4} strokeDasharray="10 8" opacity={0.8} />

      {/* Flipped globe badge showing South Pole tilted TOWARD the Sun */}
      <g transform={`translate(${lay.vert ? W * 0.77 : W * 0.83} ${lay.vert ? 790 : 390})`}>
        <EarthGlobe id={`${id}sg`} cx={0} cy={0} r={54} tiltDeg={23.5} sunFrom="right" t={t} showAngle={false} />
        <rect x={-96} y={66} width={192} height={32} rx={8} fill={PALETTE.pill} stroke={PALETTE.gold} strokeWidth={2.5} />
        <text y={88} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={17} fill={PALETTE.gold}>
          {sn === 43 || sn === 44 ? 'OPPOSITE SEASON' : 'SOUTH SUMMER'}
        </text>
      </g>

      {/* Beach umbrella on flank */}
      <g transform={`translate(${lay.vert ? W * 0.16 : W * 0.14} ${ground})`}>
        <line x1={0} y1={0} x2={12} y2={-155} stroke="#D9C29C" strokeWidth={7} strokeLinecap="round" />
        <path d="M -52 -135 Q 12 -192 76 -135 Z" fill="#FF734C" stroke={INK} strokeWidth={3.8} />
        <path d="M -16 -135 Q 12 -184 40 -135 Z" fill={PALETTE.cream} stroke={INK} strokeWidth={3} />
      </g>

      <StageGround y={ground} fill="#D4A662" rim="#FFF2CC" W={W} />
      <LightVeil id={`${id}veil`} lights={[[W * 0.5, ground - 260, 760]]} o={0.12} />
      <DarkGroundDust t={t} seed={1212} W={W} ground={ground} o={0.32} />
    </g>
  );
};

/* 13. ANTARCTICA: Icebergs, abstract geometric penguin silhouettes, 24h continuous circling Sun. */
export const AntarcticaSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const sn = parseShotNum(id);
  const lay = stageLayout(W, H, ground);
  const seaY = ground - 70;
  const loopCx = lay.arcCx;
  const loopCy = lay.vert ? 830 : 380;
  const loopRx = lay.vert ? 260 : 340;
  const loopRy = lay.vert ? 88 : 96;
  const sunAng = lerp(-Math.PI * 0.9, Math.PI * 1.1, p) + (t * 0.015);
  const sunX = loopCx + Math.cos(sunAng) * loopRx;
  const sunY = loopCy + Math.sin(sunAng) * loopRy;

  if (layer === 'far') {
    return (
      <g>
        <FullSky id={id} W={W} H={H} top="#2462A8" mid="#64ABD8" bot="#C9ECFF" horizonY={seaY} />
        <HorizonBand id={id} W={W} y={seaY} h={160} color="#F2FAFF" o={0.45} />
      </g>
    );
  }
  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} fill="#7CA8D6" kind="ice" t={t} />;
  }

  return (
    <g>
      {/* Sculpted geometric tabular icebergs */}
      <g>
        <polygon points={`${W * 0.04},${seaY + 8} ${W * 0.12},${seaY - 120} ${W * 0.24},${seaY - 110} ${W * 0.30},${seaY + 8}`} fill="#D7ECFC" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <polygon points={`${W * 0.12},${seaY - 120} ${W * 0.18},${seaY + 8} ${W * 0.30},${seaY + 8} ${W * 0.24},${seaY - 110}`} fill="#90BEE8" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
        <polygon points={`${W * 0.68},${seaY + 8} ${W * 0.74},${seaY - 145} ${W * 0.87},${seaY - 130} ${W * 0.94},${seaY + 8}`} fill="#D7ECFC" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <polygon points={`${W * 0.74},${seaY - 145} ${W * 0.81},${seaY + 8} ${W * 0.94},${seaY + 8} ${W * 0.87},${seaY - 130}`} fill="#90BEE8" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      </g>

      {/* Dark polar sea */}
      <rect x={-1200} y={seaY} width={W + 2400} height={ground - seaY + 4} fill="#143D6E" stroke={INK} strokeWidth={3.5} />

      {/* Abstract geometric penguin silhouettes on right ice shelf (zero faces/eyes!) */}
      {[0, 44].map((dx, i) => (
        <g key={i} transform={`translate(${(lay.vert ? W * 0.76 : W * 0.82) + dx} ${ground})`}>
          <ellipse cx={0} cy={-28} rx={13} ry={28} fill="#161D33" stroke={INK} strokeWidth={3} />
          <ellipse cx={3} cy={-24} rx={7} ry={18} fill="#EEF5FF" />
        </g>
      ))}

      {/* 24-hour unbroken looping midnight sun orbit */}
      <ellipse cx={loopCx} cy={loopCy} rx={loopRx} ry={loopRy} fill="none" stroke="#FFE89E" strokeWidth={4} strokeDasharray="10 8" />
      <SunOrb x={sunX} y={sunY} r={34} t={t} glowO={0.78} rayO={0.16} />

      {sn === 79 ? (
        <DialClock cx={lay.leftX + 16} cy={lay.vert ? 790 : 380} r={54} hour={15} minute={53} t={t} label="LONDON DARK" dark accent={PALETTE.gold} />
      ) : null}

      <StageGround y={ground} fill="#B8D6F0" rim="#FFFFFF" W={W} />
      <LightVeil id={`${id}veil`} lights={[[W * 0.5, ground - 260, 740]]} o={0.15} />
      <DarkGroundDust t={t} seed={1313} W={W} ground={ground} o={0.35} />
    </g>
  );
};

/* 14. SOLARN0N: Solar noon drift +30s/day, analemma figure-eight, sliding daylight bar. */
export const SolarNoonSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const sn = parseShotNum(id);
  const lay = stageLayout(W, H, ground);
  const acx = lay.vert ? W * 0.48 : W * 0.78;
  const acy = lay.vert ? 830 : 440;
  // Build Analemma figure-eight path points
  const pts: string[] = [];
  for (let i = 0; i <= 40; i++) {
    const u = (i / 40) * Math.PI * 2;
    const x = acx + Math.sin(2 * u) * (lay.vert ? 72 : 84);
    const y = acy - Math.cos(u) * (lay.vert ? 130 : 155);
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  const driftU = lerp(Math.PI * 0.85, Math.PI * 1.18, easeInOut(p));
  const dotX = acx + Math.sin(2 * driftU) * (lay.vert ? 72 : 84);
  const dotY = acy - Math.cos(driftU) * (lay.vert ? 130 : 155);

  if (layer === 'far') {
    return (
      <g>
        <FullSky id={id} W={W} H={H} top="#070716" mid="#0E1128" bot="#171E3E" horizonY={ground} />
        <WideStars seed={1401} W={W} horizonY={ground} t={t} n={95} o={0.82} />
      </g>
    );
  }
  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} fill="#060712" kind="stone" t={t} />;
  }

  return (
    <g>
      <RidgeLine W={W} baseY={ground - 18} amp={40} seed={1409} fill="#121630" rim="#5A6EA8" rimO={0.35} />

      {/* 12:00 Clock Meridian Line */}
      <line x1={acx} y1={acy - 195} x2={acx} y2={ground} stroke={PALETTE.cyan} strokeWidth={3} strokeDasharray="8 8" opacity={0.7} />
      <text x={acx} y={acy - 208} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={18} fill={PALETTE.cyan}>
        12:00 CLOCK NOON
      </text>

      {/* Analemma Figure-Eight */}
      <path d={`${pts.join(' ')} Z`} fill="none" stroke="#F2B33D" strokeWidth={5} opacity={0.88} />
      <SunOrb x={dotX} y={dotY} r={18} t={t} glowO={0.75} rayO={0.12} />

      {/* +30s/day callout or sliding daylight bar */}
      <g transform={`translate(${lay.vert ? W * 0.22 : W * 0.16} ${lay.vert ? 830 : 390})`}>
        <rect x={-96} y={-50} width={192} height={100} rx={14} fill={PALETTE.pill} stroke={PALETTE.gold} strokeWidth={3.5} />
        <text y={-10} textAnchor="middle" fontFamily={FONTS.ui} fontSize={16} fill={PALETTE.cream}>
          {sn === 59 ? 'WHOLE WINDOW' : 'SOLAR NOON'}
        </text>
        <text y={26} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={26} fill={PALETTE.gold}>
          {sn === 59 ? 'SLIDES LATER →' : '+30s / DAY'}
        </text>
      </g>

      <StageGround y={ground} fill="#101326" rim="#C8B173" W={W} />
      <LightVeil id={`${id}veil`} lights={[[dotX, dotY, 340], [W * 0.45, ground - 160, 480]]} o={0.38} />
      <DarkGroundDust t={t} seed={1414} W={W} ground={ground} o={0.42} />
    </g>
  );
};

/* 15. STANDSTILL: Solstitium stone marker, sun path stopping & reversing with turning arrow. */
export const StandstillSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const sn = parseShotNum(id);
  const lay = stageLayout(W, H, ground);
  const isTurn = sn === 88 || sn === 96 || sn === 136 || sn === 12;
  const horizonY = lay.vert ? 1020 : ground - 80;
  const baseCx = lay.arcCx;
  const stopX = baseCx + (lay.vert ? 260 : 340);
  const slideX = isTurn ? stopX - easeInOut(p) * 95 : lerp(stopX - 75, stopX, easeOut(p));

  if (layer === 'far') {
    return (
      <g>
        <FullSky id={id} W={W} H={H} top="#0F142E" mid="#262E57" bot="#735364" horizonY={horizonY} />
        <WideStars seed={1501} W={W} horizonY={horizonY} t={t} n={55} o={0.62} />
        <HorizonBand id={id} W={W} y={horizonY} h={160} color="#E69B6C" o={0.34} />
      </g>
    );
  }
  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} fill="#101120" kind="stone" t={t} />;
  }

  return (
    <g>
      <RidgeLine W={W} baseY={horizonY + 18} amp={50} seed={1508} fill="#1A1D36" rim="#E3B48A" rimO={0.45} />

      {/* Stacked descending sun arcs pausing at lowest limit */}
      {[1, 2, 3, 4].map((k) => (
        <path
          key={k}
          d={arcPathD(baseCx, horizonY, (lay.vert ? 220 : 280) + k * 24, (lay.vert ? 85 : 100) + k * 34)}
          fill="none"
          stroke={k === 1 ? PALETTE.gold : '#6A7AA8'}
          strokeWidth={k === 1 ? 4.5 : 2.5}
          strokeDasharray={k === 1 ? undefined : '8 10'}
          opacity={k === 1 ? 0.95 : 0.42}
        />
      ))}

      {/* Solstitium carved monolith limit marker */}
      <g transform={`translate(${stopX + 36} ${horizonY + 12})`}>
        <polygon points="-24,0 -18,-135 18,-135 24,0" fill="#2A2842" stroke={INK} strokeWidth={4} />
        <line x1={0} y1={-135} x2={0} y2={-165} stroke={PALETTE.gold} strokeWidth={3} strokeDasharray="5 5" />
        <text y={-176} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.gold}>
          SOLSTITIUM
        </text>
      </g>

      {/* Sun pausing / turning back */}
      <SunOrb x={slideX} y={horizonY - 26} r={30} t={t} glowO={0.8} rayO={0.16} />

      {/* Curved U-turn arrow when turning */}
      {isTurn ? (
        <g transform={`translate(${stopX - 45} ${horizonY - 115})`}>
          <path d="M 35 30 C 65 30 65 -26 10 -26 L -38 -26" fill="none" stroke={PALETTE.gold} strokeWidth={6} strokeLinecap="round" />
          <polygon points="-46,-26 -24,-40 -24,-12" fill={PALETTE.gold} stroke={INK} strokeWidth={2.5} />
        </g>
      ) : null}

      <StageGround y={ground} fill="#181A2E" rim="#F5C79B" W={W} />
      <LightVeil id={`${id}veil`} lights={[[slideX, horizonY - 26, 420], [W * 0.45, ground - 160, 480]]} o={0.32} />
      <DarkGroundDust t={t} seed={1515} W={W} ground={ground} o={0.44} />
    </g>
  );
};

/* 16. RETURNLIGHT: Brightening sky, growing sun arcs, +6 min & +1 hour progress bars. */
export const ReturnLightSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const sn = parseShotNum(id);
  const lay = stageLayout(W, H, ground);
  const isJanEnd = spStr(sp, 'phase') === 'jan' || sn === 94 || sn === 120 || sn === 138 || sn === 143 || sn === 144 || sn === 15;
  const isDec31 = sn === 91 || sn === 92;
  const horizonY = lay.vert ? 1015 : ground - 85;
  const sunClimb = isJanEnd ? 185 : isDec31 ? 105 : 72 + easeOut(p) * 32;
  const sunPt = smoothArcPt(lay.arcCx, horizonY, lay.vert ? 290 : 380, sunClimb, 0.56);

  if (layer === 'far') {
    return (
      <g>
        <FullSky
          id={id}
          W={W}
          H={H}
          top={isJanEnd ? '#152A54' : '#0E1736'}
          mid={isJanEnd ? '#2C538A' : '#1E315E'}
          bot={isJanEnd ? '#E5A86E' : '#856578'}
          horizonY={horizonY}
        />
        <WideStars seed={1601} W={W} horizonY={horizonY} t={t} n={isJanEnd ? 28 : 65} o={isJanEnd ? 0.35 : 0.68} />
        <HorizonBand id={id} W={W} y={horizonY} h={180} color={isJanEnd ? '#FFD28A' : '#D98E62'} o={0.42} />
      </g>
    );
  }
  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} fill="#11192E" kind="leaf" t={t} />;
  }

  return (
    <g>
      <RidgeLine W={W} baseY={horizonY + 18} amp={56} seed={1609} fill="#18243E" rim="#F2C894" rimO={0.48} />

      {/* Growing day-by-day nested sun arcs */}
      {[68, 105, 145, 185].map((ry, i) => {
        const active = (i === 0) || (i <= 1 && (isDec31 || isJanEnd)) || (i <= 3 && isJanEnd);
        return (
          <path
            key={i}
            d={arcPathD(lay.arcCx, horizonY, (lay.vert ? 230 : 280) + i * 32, ry)}
            fill="none"
            stroke={active ? PALETTE.gold : '#4B6194'}
            strokeWidth={active ? 4 : 2.5}
            strokeDasharray={active ? undefined : '8 10'}
            opacity={active ? 0.92 : 0.35}
          />
        );
      })}
      <SunOrb x={sunPt.x} y={sunPt.y} r={34} t={t} glowO={0.82} rayO={0.18} />

      {/* Calendar & gain bar */}
      <CalendarCard
        cx={lay.leftX + 12}
        cy={lay.vert ? 790 : 370}
        w={108}
        h={118}
        month={isJanEnd ? 'JAN' : 'DEC'}
        day={isJanEnd ? '31' : isDec31 ? '31' : '22'}
        sub={isJanEnd ? '+1 HOUR' : isDec31 ? '+6 MIN' : '+SECONDS'}
        t={t}
        accent={PALETTE.gold}
      />

      {/* Asymmetric evening gain bar */}
      <g transform={`translate(${lay.vert ? W * 0.32 : W * 0.54} ${lay.vert ? 745 : 290})`}>
        <DaylightBar
          x={0}
          y={32}
          w={lay.vert ? 540 : 620}
          dayHours={isJanEnd ? 9.1 : isDec31 ? 7.92 : 7.83}
          startHour={isJanEnd ? 7.7 : 8.07}
          t={t}
          label={isJanEnd ? 'END OF JANUARY' : isDec31 ? 'NEW YEAR EVE (EVENINGS FIRST)' : 'FIRST REFUND'}
          valueText={isJanEnd ? '+1h 05m' : isDec31 ? '+6 min' : '+few sec'}
          color={PALETTE.gold}
        />
      </g>

      <StageGround y={ground} fill={isJanEnd ? '#23364B' : '#182338'} rim="#FFDCA8" W={W} />
      <LightVeil id={`${id}veil`} lights={[[sunPt.x, sunPt.y, 480], [W * 0.45, ground - 160, 480]]} o={isJanEnd ? 0.22 : 0.3} />
      <DarkGroundDust t={t} seed={1616} W={W} ground={ground} o={0.48} />
    </g>
  );
};
