// Episode moon14 sets B (8 sets): distance, coldmoon, solstice, watchguide, orbit, perigee, apogee, twoclocks.
import React from 'react';
import type { SetProps } from './render';
import { PALETTE, FONTS } from '../../brand';
import { Glow, LightVeil, Dust } from '../../engine/light';
import { Rays, Sun } from '../../engine/kit';
import { clamp, easeInOut, easeOut, backOut } from '../../engine/anim';
import {
  INK,
  shotHash, countUp, fmtInt, SkyWash, FloorPlane, MoonOrb, EarthOrb, SnowMotes, RooftopRow, EdgeSilhouettes, WorldCard,
} from './shared';

/** 10. distance: Deep space Earth-to-Moon telemetry ruler, animated ping, counting 356,738 vs 406,000 km. */
const DistanceSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const vert = H > W;
  const h = shotHash(id);
  const isFar = id.startsWith('S40');
  if (layer === 'far') {
    return <SkyWash id={id} W={W} H={H} top="#05040E" mid="#080A1C" bottom="#0F1430" t={t} seed={201 + h} starCount={135} starOpacity={0.92} />;
  }
  if (layer === 'near') return <EdgeSilhouettes W={W} H={H} ground={ground} t={t} kind="stars" />;
  const cy = vert ? H * 0.5 : H * 0.48;
  const ex = vert ? W * 0.2 : W * 0.2;
  const mx = vert ? W * 0.8 : W * (isFar ? 0.84 : 0.78);
  const targetKm = isFar ? 406000 : 356738;
  const km = countUp(p, isFar ? 356738 : 384400, targetKm, 0.6);
  const pingX = ex + 105 + ((t * 6) % Math.max(120, mx - ex - 180));
  return (
    <g>
      {/* Subtle space grid plane */}
      <g stroke="#22305C" strokeWidth={1.5} opacity={0.35}>
        {[0.25, 0.4, 0.55, 0.7].map((f, i) => (
          <line key={i} x1={-W * 0.2} y1={H * f} x2={W * 1.2} y2={H * f} />
        ))}
      </g>
      {/* Measuring ruler line between Earth and Moon */}
      <line x1={ex + 96} y1={cy} x2={mx - 68} y2={cy} stroke={isFar ? PALETTE.sky : PALETTE.gold} strokeWidth={4} strokeDasharray="14 10" strokeDashoffset={-t * 1.2} />
      {/* Ruler tick marks */}
      {Array.from({ length: 11 }).map((_, i) => {
        const tx = ex + 115 + (i / 10) * (mx - ex - 200);
        return <line key={i} x1={tx} y1={cy - (i % 5 === 0 ? 18 : 9)} x2={tx} y2={cy + (i % 5 === 0 ? 18 : 9)} stroke="#B8CEF4" strokeWidth={2.5} opacity={0.65} />;
      })}
      {/* Travelling telemetry pulse */}
      <Glow x={pingX} y={cy} r={34} kind={isFar ? 'cool' : 'warm'} o={0.75} />
      <circle cx={pingX} cy={cy} r={6} fill={isFar ? PALETTE.cyan : PALETTE.gold} />
      {/* Earth & Moon */}
      <EarthOrb x={ex} y={cy} r={vert ? 78 : 96} t={t} id={`${id}e`} />
      <MoonOrb x={mx} y={cy} r={vert ? (isFar ? 46 : 58) : (isFar ? 54 : 68)} t={t} id={`${id}m`} glowScale={2.2} />
      {/* Counting telemetry card */}
      <WorldCard
        x={(ex + mx) / 2}
        y={cy - (vert ? 130 : 120)}
        w={vert ? 320 : 350}
        h={106}
        title={isFar ? 'APOGEE DISTANCE' : 'PERIGEE DISTANCE'}
        value={`${fmtInt(km)} KM`}
        accent={isFar ? PALETTE.sky : PALETTE.gold}
        scale={backOut(clamp(p / 0.25))}
      />
      <FloorPlane W={W} H={H} ground={ground} fill="#10152B" subFill="#0A0D1C" rim="#6E8AC4" />
      <LightVeil id={`${id}v`} lights={[[ex, cy, 360], [mx, cy, 360], [W * 0.5, ground - 90, 460]]} o={0.28} />
      <Dust t={t} seed={401 + h} x0={0} y0={120} w={W} h={ground - 120} n={34} o={0.4} />
    </g>
  );
};

/** 11. coldmoon: Frosty indigo sky, pale icy Cold Moon with ice halo, bare winter trees, breath mist, freezing thermometer. */
const ColdMoonSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const vert = H > W;
  const h = shotHash(id);
  const mx = vert ? W * 0.64 : W * 0.68;
  const my = vert ? H * 0.43 : H * 0.39;
  if (layer === 'far') {
    return (
      <g>
        <SkyWash id={id} W={W} H={H} top="#071124" mid="#112445" bottom="#24446E" t={t} seed={212 + h} starCount={105} starOpacity={0.85} moonWash={{ x: mx, y: my, r: 500, o: 0.52 }} />
        <Rays x={mx} y={my} t={t} len={1500} n={14} o={0.14} color="#D4F0FF" />
      </g>
    );
  }
  if (layer === 'near') return <EdgeSilhouettes W={W} H={H} ground={ground} t={t} kind="pines" />;
  const thermX = vert ? W * 0.84 : W * 0.85;
  const merc = 0.62 - 0.34 * easeOut(clamp(p / 0.7)) + 0.02 * Math.sin(t / 12);
  return (
    <g>
      {/* Distant snow drifts */}
      <path d={`M ${-W * 0.3} ${ground} Q ${W * 0.15} ${ground - 115} ${W * 0.52} ${ground - 65} T ${W * 1.4} ${ground - 95} L ${W * 1.4} ${ground} Z`} fill="#1B3257" stroke={INK} strokeWidth={3.5} />
      {/* Ice-crystal 22-degree lunar halo */}
      <circle cx={mx} cy={my} r={vert ? 215 : 255} fill="none" stroke="#B6E6FF" strokeWidth={4} opacity={0.3 + 0.08 * Math.sin(t / 16)} />
      <MoonOrb x={mx} y={my} r={vert ? 132 : 158} t={t} id={id} glowScale={2.6} glowOpacity={0.62} />
      {/* Bare frosted winter trees */}
      {[W * 0.16, W * 0.54, W * 0.76].map((tx, i) => (
        <g key={i} transform={`translate(${tx} ${ground})`} stroke={INK} strokeLinecap="round">
          <path d="M 0 0 L 0 -175 M 0 -110 L -48 -165 M 0 -130 L 44 -182 M 0 -75 L 36 -118 M -24 -138 L -55 -148" fill="none" stroke="#1E3054" strokeWidth={11} />
          <path d="M 0 0 L 0 -175 M 0 -110 L -48 -165 M 0 -130 L 44 -182 M 0 -75 L 36 -118" fill="none" stroke="#D2ECFF" strokeWidth={2.5} opacity={0.55} />
        </g>
      ))}
      {/* Rising frosty mist wisps */}
      {[0, 1, 2, 3].map((i) => {
        const cyc = ((t * 1.1 + i * 28) % 90) / 90;
        const wx = W * (0.28 + i * 0.14) + Math.sin(cyc * 5 + i) * 22;
        const wy = ground - 40 - cyc * 140;
        return <ellipse key={i} cx={wx} cy={wy} rx={34 + cyc * 24} ry={14 + cyc * 8} fill="#D8F0FF" opacity={0.22 * Math.sin(cyc * Math.PI)} />;
      })}
      {/* Frost thermometer post */}
      <g transform={`translate(${thermX} ${ground - 135})`}>
        <rect x={-22} y={-110} width={44} height={195} rx={22} fill="#182745" stroke={INK} strokeWidth={4} />
        <rect x={-8} y={-88} width={16} height={140} rx={8} fill="#0D1629" stroke={INK} strokeWidth={3} />
        <rect x={-6} y={50 - merc * 130} width={12} height={merc * 130} rx={6} fill={PALETTE.cyan} />
        <circle cx={0} cy={62} r={22} fill={PALETTE.cyan} stroke={INK} strokeWidth={4} />
        <Glow x={0} y={62} r={52} kind="cool" o={0.55} />
        <text y={-124} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.cyan}>-4°C</text>
      </g>
      <FloorPlane W={W} H={H} ground={ground} fill="#253E66" subFill="#1A2C4D" rim="#E6F5FF" snow />
      <LightVeil id={`${id}v`} lights={[[mx, my, 480], [W * 0.42, ground - 110, 440], [thermX, ground - 120, 220]]} o={0.28} />
      <SnowMotes t={t} seed={412 + h} x0={-W * 0.1} y0={0} w={W * 1.2} h={H} n={55} o={0.75} color="#DFF4FF" />
    </g>
  );
};

/** 12. solstice: Winter dusk, tiny low sun tracing a short flat arc along horizon, longest night dome, Dec 21 badge. */
const SolsticeSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const vert = H > W;
  const h = shotHash(id);
  const sunAng = Math.PI * (0.18 + 0.64 * easeInOut(clamp(p / 0.85)));
  const arcRx = vert ? W * 0.34 : W * 0.28;
  const arcRy = vert ? 115 : 125;
  const sunX = W * 0.58 - Math.cos(sunAng) * arcRx;
  const sunY = ground - 40 - Math.sin(sunAng) * arcRy;
  if (layer === 'far') {
    return (
      <g>
        <SkyWash id={id} W={W} H={H} top="#08081C" mid="#1A1A42" bottom="#59354F" t={t} seed={223 + h} starCount={85} starOpacity={0.72} />
      </g>
    );
  }
  if (layer === 'near') return <EdgeSilhouettes W={W} H={H} ground={ground} t={t} kind="pines" />;
  return (
    <g>
      {/* Distant dark winter ridges */}
      <path d={`M ${-W * 0.3} ${ground} L ${W * 0.14} ${ground - 90} L ${W * 0.55} ${ground - 52} L ${W * 0.92} ${ground - 110} L ${W * 1.3} ${ground} Z`} fill="#191938" stroke={INK} strokeWidth={3.5} />
      {/* Tall dark night-arc dome vs tiny low Sun arc */}
      <path d={`M ${W * 0.58 - arcRx * 1.35} ${ground - 40} A ${arcRx * 1.35} ${arcRy * 3.1} 0 0 1 ${W * 0.58 + arcRx * 1.35} ${ground - 40}`} fill="none" stroke="#6E8AD6" strokeWidth={3} strokeDasharray="10 10" opacity={0.42} />
      <path d={`M ${W * 0.58 - arcRx} ${ground - 40} A ${arcRx} ${arcRy} 0 0 1 ${W * 0.58 + arcRx} ${ground - 40}`} fill="none" stroke={PALETTE.orange} strokeWidth={4} strokeDasharray="8 8" opacity={0.85} />
      {/* Tiny low solstice sun */}
      <Sun x={sunX} y={sunY} r={28} t={t} />
      <circle cx={sunX} cy={sunY} r={28} fill="none" stroke={INK} strokeWidth={3.5} />
      {/* Dec 21 marker card */}
      <WorldCard x={vert ? W * 0.24 : W * 0.2} y={vert ? H * 0.48 : H * 0.42} w={210} h={108} title="SOLSTICE" value="DEC 21" accent={PALETTE.orange} scale={backOut(clamp(p / 0.24))} />
      <FloorPlane W={W} H={H} ground={ground} fill="#1E2040" subFill="#13152E" rim="#F2B88C" snow />
      <LightVeil id={`${id}v`} lights={[[sunX, sunY, 380], [W * 0.45, ground - 100, 440]]} o={0.32} />
      <SnowMotes t={t} seed={423 + h} x0={0} y0={120} w={W} h={ground} n={38} o={0.55} />
    </g>
  );
};

/** 13. watchguide: Warm-to-indigo dusk eastern horizon, rooftops/trees, big Moon rising east, glowing E compass & lantern. */
const WatchGuideSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const vert = H > W;
  const h = shotHash(id);
  const mx = vert ? W * 0.68 : W * 0.72;
  const riseY = ground - 105 - 95 * easeOut(clamp(p / 0.85));
  if (layer === 'far') {
    return (
      <g>
        <SkyWash id={id} W={W} H={H} top="#0B1029" mid="#212752" bottom="#6E445A" t={t} seed={234 + h} starCount={65} starOpacity={0.6} moonWash={{ x: mx, y: riseY, r: 440, o: 0.48 }} />
        <Rays x={mx} y={riseY} t={t} len={1400} n={12} o={0.14} color="#FFE0AE" />
      </g>
    );
  }
  if (layer === 'near') return <EdgeSilhouettes W={W} H={H} ground={ground} t={t} kind="pines" />;
  const lanX = vert ? W * 0.2 : W * 0.18;
  return (
    <g>
      <MoonOrb x={mx} y={riseY} r={vert ? 148 : 175} t={t} id={id} warm glowScale={2.6} glowOpacity={0.62} />
      {/* Silhouetted eastern rooftops & trees */}
      <RooftopRow W={W} ground={ground} seed={83 + (h % 5)} t={t} fill="#181B36" roofFill="#25294C" snow warmWindows scale={vert ? 0.72 : 0.85} />
      {/* Glowing East compass badge */}
      <g transform={`translate(${mx} ${ground - 36})`}>
        <circle cx={0} cy={0} r={28} fill="#12172E" stroke={PALETTE.gold} strokeWidth={3.5} />
        <text y={10} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={30} fill={PALETTE.gold}>E</text>
      </g>
      {/* Cosy warm ground lantern + thermos flask on bench/ground near left */}
      <g transform={`translate(${lanX} ${ground})`}>
        <Glow x={0} y={-28} r={140} kind="warm" o={0.55 + 0.08 * Math.sin(t / 9)} />
        <rect x={-16} y={-50} width={32} height={44} rx={8} fill="#FFE29E" stroke={INK} strokeWidth={4} />
        <rect x={-20} y={-56} width={40} height={10} rx={4} fill="#364261" stroke={INK} strokeWidth={3.5} />
        <rect x={-20} y={-10} width={40} height={12} rx={4} fill="#364261" stroke={INK} strokeWidth={3.5} />
        {/* Insulated flask beside lantern */}
        <rect x={30} y={-48} width={22} height={48} rx={6} fill="#2FB7A6" stroke={INK} strokeWidth={3.5} />
        <rect x={32} y={-58} width={18} height={12} rx={3} fill={PALETTE.gold} stroke={INK} strokeWidth={3} />
      </g>
      <FloorPlane W={W} H={H} ground={ground} fill="#1D2240" subFill="#13162B" rim="#F0C6A0" snow />
      <LightVeil id={`${id}v`} lights={[[mx, riseY, 460], [lanX, ground - 40, 320], [W * 0.48, ground - 100, 420]]} o={0.3} />
      <SnowMotes t={t} seed={434 + h} x0={0} y0={120} w={W} h={ground} n={34} o={0.5} />
    </g>
  );
};

/** 14. orbit: Deep space elliptical Moon orbit around off-center Earth, perigee & apogee clearly marked. */
const OrbitSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const vert = H > W;
  const h = shotHash(id);
  if (layer === 'far') {
    return <SkyWash id={id} W={W} H={H} top="#05040E" mid="#090C20" bottom="#121838" t={t} seed={245 + h} starCount={140} starOpacity={0.92} />;
  }
  if (layer === 'near') return <EdgeSilhouettes W={W} H={H} ground={ground} t={t} kind="orbit" />;
  const cx = W * 0.54;
  const cy = vert ? H * 0.5 : H * 0.48;
  const rx = vert ? W * 0.38 : W * 0.34;
  const ry = vert ? H * 0.14 : H * 0.22;
  const ex = cx - rx * 0.34; // Earth off-center at one focus!
  const ang = -Math.PI * 0.15 + p * Math.PI * 1.45 + (h % 5) * 0.3;
  const mx = cx + Math.cos(ang) * rx;
  const my = cy + Math.sin(ang) * ry;
  return (
    <g>
      {/* Reference dashed circular orbit to contrast the stretched ellipse */}
      <circle cx={ex} cy={cy} r={ry * 1.15} fill="none" stroke="#4D6299" strokeWidth={2} strokeDasharray="6 10" opacity={0.35} />
      {/* Elliptical Moon orbit */}
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={PALETTE.sky} strokeWidth={4.5} opacity={0.85} />
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={PALETTE.gold} strokeWidth={2.5} strokeDasharray="16 14" strokeDashoffset={-t * 1.4} opacity={0.65} />
      {/* Focus axis line */}
      <line x1={cx - rx} y1={cy} x2={cx + rx} y2={cy} stroke="#7D98D4" strokeWidth={2} strokeDasharray="6 8" opacity={0.45} />
      {/* Perigee & Apogee markers */}
      <g transform={`translate(${cx - rx} ${cy})`}>
        <circle cx={0} cy={0} r={10} fill={PALETTE.gold} stroke={INK} strokeWidth={3} />
        <text y={-22} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.gold} letterSpacing={2}>PERIGEE</text>
      </g>
      <g transform={`translate(${cx + rx} ${cy})`}>
        <circle cx={0} cy={0} r={10} fill={PALETTE.sky} stroke={INK} strokeWidth={3} />
        <text y={-22} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.sky} letterSpacing={2}>APOGEE</text>
      </g>
      {/* Earth & Orbiting Moon */}
      <EarthOrb x={ex} y={cy} r={vert ? 64 : 78} t={t} id={`${id}e`} />
      <MoonOrb x={mx} y={my} r={vert ? 36 : 44} t={t} id={`${id}m`} glowScale={2.2} />
      <FloorPlane W={W} H={H} ground={ground} fill="#0F142B" subFill="#090C1C" rim="#7C98D6" />
      <LightVeil id={`${id}v`} lights={[[ex, cy, 380], [mx, my, 280], [W * 0.45, ground - 100, 440]]} o={0.28} />
      <Dust t={t} seed={445 + h} x0={0} y0={120} w={W} h={ground - 120} n={36} o={0.42} />
    </g>
  );
};

/** 15. perigee: Close-up on the near end of the ellipse, luminous full Moon sweeping closest, low distance counter. */
const PerigeeSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const vert = H > W;
  const h = shotHash(id);
  const cx = W * 0.85;
  const cy = vert ? H * 0.5 : H * 0.47;
  const rx = vert ? W * 0.62 : W * 0.54;
  const ry = vert ? H * 0.22 : H * 0.34;
  const sweep = -0.35 + 0.7 * easeInOut(p);
  const mx = cx - Math.cos(sweep) * rx;
  const my = cy + Math.sin(sweep) * ry;
  if (layer === 'far') {
    return (
      <g>
        <SkyWash id={id} W={W} H={H} top="#05040E" mid="#0B112B" bottom="#18224A" t={t} seed={256 + h} starCount={130} starOpacity={0.9} moonWash={{ x: mx, y: my, r: 460, o: 0.55 }} />
        <Rays x={mx} y={my} t={t} len={1500} n={14} o={0.16} color="#FFF0C8" />
      </g>
    );
  }
  if (layer === 'near') return <EdgeSilhouettes W={W} H={H} ground={ground} t={t} kind="stars" />;
  const km = countUp(p, 372000, 356738, 0.65);
  return (
    <g>
      {/* Sweeping elliptical arc coming closest at left */}
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={PALETTE.gold} strokeWidth={5} strokeDasharray="16 12" strokeDashoffset={-t * 1.6} opacity={0.8} />
      {/* Earth nearby at right-center */}
      <EarthOrb x={vert ? W * 0.78 : W * 0.74} y={cy} r={vert ? 88 : 108} t={t} id={`${id}e`} />
      {/* Radiant Perigee Moon */}
      <MoonOrb x={mx} y={my} r={vert ? 105 : 128} t={t} id={`${id}m`} glowScale={2.9} glowOpacity={0.72} />
      <WorldCard x={vert ? W * 0.5 : W * 0.52} y={vert ? H * 0.34 : H * 0.29} w={300} h={98} title="PERIGEE" value={`${fmtInt(km)} KM`} accent={PALETTE.gold} scale={backOut(clamp(p / 0.25))} />
      <FloorPlane W={W} H={H} ground={ground} fill="#111833" subFill="#0A0E21" rim={PALETTE.gold} />
      <LightVeil id={`${id}v`} lights={[[mx, my, 460], [W * 0.74, cy, 380], [W * 0.45, ground - 100, 440]]} o={0.28} />
      <Dust t={t} seed={456 + h} x0={0} y0={120} w={W} h={ground - 120} n={40} o={0.48} />
    </g>
  );
};

/** 16. apogee: Far end of stretched ellipse, visibly smaller cool-dim Moon, distance counter climbing to 406,000 km. */
const ApogeeSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const vert = H > W;
  const h = shotHash(id);
  const cx = W * 0.18;
  const cy = vert ? H * 0.5 : H * 0.47;
  const rx = vert ? W * 0.62 : W * 0.58;
  const ry = vert ? H * 0.2 : H * 0.32;
  const sweep = -0.25 + 0.5 * easeInOut(p);
  const mx = cx + Math.cos(sweep) * rx;
  const my = cy + Math.sin(sweep) * ry;
  if (layer === 'far') {
    return <SkyWash id={id} W={W} H={H} top="#050510" mid="#0A0E24" bottom="#141C3C" t={t} seed={267 + h} starCount={135} starOpacity={0.9} moonWash={{ x: mx, y: my, r: 260, o: 0.32 }} />;
  }
  if (layer === 'near') return <EdgeSilhouettes W={W} H={H} ground={ground} t={t} kind="stars" />;
  const km = countUp(p, 384400, 406000, 0.65);
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={PALETTE.sky} strokeWidth={4} strokeDasharray="12 12" strokeDashoffset={t * 1.1} opacity={0.75} />
      {/* Distant smaller Earth at left */}
      <EarthOrb x={vert ? W * 0.2 : W * 0.22} y={cy} r={vert ? 54 : 66} t={t} id={`${id}e`} />
      {/* Noticeably smaller distant Apogee Moon */}
      <MoonOrb x={mx} y={my} r={vert ? 54 : 64} t={t} id={`${id}m`} glowScale={1.9} glowOpacity={0.42} />
      <WorldCard x={vert ? W * 0.5 : W * 0.52} y={vert ? H * 0.34 : H * 0.29} w={300} h={98} title="APOGEE" value={`${fmtInt(km)} KM`} accent={PALETTE.sky} scale={backOut(clamp(p / 0.25))} />
      <FloorPlane W={W} H={H} ground={ground} fill="#10152B" subFill="#090D1C" rim={PALETTE.sky} />
      <LightVeil id={`${id}v`} lights={[[mx, my, 320], [W * 0.22, cy, 320], [W * 0.48, ground - 100, 440]]} o={0.32} />
      <Dust t={t} seed={467 + h} x0={0} y0={120} w={W} h={ground - 120} n={34} o={0.4} />
    </g>
  );
};

/** 17. twoclocks: Observatory stage with two big mechanical clocks & interlocking gears (27.5 d vs 29.5 d) drifting into sync. */
const TwoClocksSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const vert = H > W;
  const h = shotHash(id);
  const synced = id.startsWith('S36');
  if (layer === 'far') {
    return (
      <g>
        <SkyWash id={id} W={W} H={H} top="#070614" mid="#10132A" bottom="#1B2042" t={t} seed={278 + h} starCount={70} starOpacity={0.55} />
        <Rays x={W * 0.5} y={H * 0.46} t={t} len={1400} n={12} o={0.09} color="#FFE0A0" />
      </g>
    );
  }
  if (layer === 'near') return <EdgeSilhouettes W={W} H={H} ground={ground} t={t} kind="stars" />;
  const cy = vert ? H * 0.48 : H * 0.46;
  const x1 = vert ? W * 0.27 : W * 0.28;
  const x2 = vert ? W * 0.73 : W * 0.72;
  const cr = vert ? 115 : 138;
  // Hands rotate at 29.5/27.5 ratio, or converge to 12 o'clock on S36!
  const a1 = synced ? -75 * (1 - easeOut(clamp(p / 0.7))) : t * 2.95 + (h % 9) * 20;
  const a2 = synced ? 55 * (1 - easeOut(clamp(p / 0.7))) : t * 2.75 + (h % 7) * 35;
  const gearSpoke = (gx: number, gy: number, gr: number, rot: number, col: string) => (
    <g transform={`translate(${gx} ${gy}) rotate(${rot})`} opacity={0.45}>
      <circle cx={0} cy={0} r={gr} fill="none" stroke={col} strokeWidth={12} strokeDasharray="18 14" />
      <circle cx={0} cy={0} r={gr - 14} fill="none" stroke={INK} strokeWidth={3.5} />
    </g>
  );
  const drawClock = (x: number, ang: number, label: string, sub: string, col: string) => (
    <g transform={`translate(${x} ${cy})`}>
      <Glow x={0} y={0} r={cr * 1.9} kind={col === PALETTE.gold ? 'warm' : 'cool'} o={0.34} />
      <circle cx={0} cy={0} r={cr + 12} fill="#C6953B" stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={0} r={cr} fill="#F5EEE1" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={i} x1={0} y1={-cr + 12} x2={0} y2={-cr + (i % 3 === 0 ? 28 : 20)} stroke={INK} strokeWidth={i % 3 === 0 ? 4.5 : 2.5} transform={`rotate(${i * 30})`} />
      ))}
      {/* Top 12 o'clock alignment jewel */}
      <circle cx={0} cy={-cr + 6} r={7} fill={col} stroke={INK} strokeWidth={2.5} />
      {/* Rotating hand */}
      <line x1={0} y1={14} x2={0} y2={-cr + 30} stroke={INK} strokeWidth={8} strokeLinecap="round" transform={`rotate(${ang})`} />
      <line x1={0} y1={14} x2={0} y2={-cr + 32} stroke={col} strokeWidth={4.5} strokeLinecap="round" transform={`rotate(${ang})`} />
      <circle cx={0} cy={0} r={11} fill={PALETTE.gold} stroke={INK} strokeWidth={3.5} />
      <WorldCard x={0} y={cr + 62} w={215} h={76} title={sub} value={label} accent={col} scale={0.86} />
    </g>
  );
  return (
    <g>
      {gearSpoke(W * 0.5, cy, vert ? 92 : 112, t * 0.9, '#5B70A8')}
      {gearSpoke(x1, cy, cr + 34, -t * 0.7, '#C6953B')}
      {gearSpoke(x2, cy, cr + 34, t * 0.65, '#6C9FD8')}
      {drawClock(x1, a1, '27.5 d', 'CLOSEST ORBIT', PALETTE.gold)}
      {drawClock(x2, a2, '29.5 d', 'FULL MOON', PALETTE.sky)}
      {synced ? (
        <g opacity={easeOut(clamp((p - 0.55) / 0.25))}>
          <Glow x={W * 0.5} y={cy} r={220} kind="warm" o={0.55} />
          <WorldCard x={W * 0.5} y={cy - (vert ? 190 : 155)} w={220} h={68} title="ALIGNED!" accent={PALETTE.gold} />
        </g>
      ) : null}
      <FloorPlane W={W} H={H} ground={ground} fill="#171C36" subFill="#0F1326" rim="#E0C38A" />
      <LightVeil id={`${id}v`} lights={[[x1, cy, 380], [x2, cy, 380], [W * 0.5, ground - 100, 460]]} o={0.32} />
      <Dust t={t} seed={478 + h} x0={0} y0={140} w={W} h={ground - 140} n={34} o={0.44} />
    </g>
  );
};

export const SETS_B: Record<string, React.FC<SetProps>> = {
  distance: DistanceSet,
  coldmoon: ColdMoonSet,
  solstice: SolsticeSet,
  watchguide: WatchGuideSet,
  orbit: OrbitSet,
  perigee: PerigeeSet,
  apogee: ApogeeSet,
  twoclocks: TwoClocksSet,
};
