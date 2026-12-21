// Episode moon14 sets A (9 sets): moonhero, bigmoon, trick, meteorcallback, normalmoon, illusion, tides, calendarset, christmaseve.
import React from 'react';
import type { SetProps } from './render';
import { PALETTE, FONTS } from '../../brand';
import { Glow, LightVeil, Dust, Cone } from '../../engine/light';
import { Rays } from '../../engine/kit';
import { clamp, easeInOut, easeOut, backOut } from '../../engine/anim';
import {
  INK, SNOW_BASE, SEA_LIGHT, SEA_FOAM,
  shotHash, countUp, SkyWash, FloorPlane, MoonOrb, SnowMotes, RooftopRow, EdgeSilhouettes, OceanWaves, WorldCard,
} from './shared';

/** 1. moonhero: Enormous full Moon looming over snowy rooftops, warm windows, Pip tiny at left. Frame 0 reads 14% bigger. */
const MoonGiantScene: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const vert = H > W;
  const h = shotHash(id);
  const shiftX = id.startsWith('S1') ? 0 : ((h % 5) - 2) * 0.015 * W;
  const mx = (vert ? W * 0.62 : W * 0.67) + shiftX;
  const my = vert ? H * 0.49 : H * 0.45;
  const r = (vert ? 210 : 250) * (typeof sp.scale === 'number' ? sp.scale : 1);
  if (layer === 'far') {
    return (
      <g>
        <SkyWash id={id} W={W} H={H} top="#060411" mid="#0E1530" bottom="#1C2B54" t={t} seed={101 + h} starCount={85} starOpacity={0.78} moonWash={{ x: mx, y: my, r: r * 3.6, o: 0.44 }} />
        <Rays x={mx} y={my} t={t} len={1700} n={14} o={0.12} color="#DCE8FF" />
      </g>
    );
  }
  if (layer === 'near') return <EdgeSilhouettes W={W} H={H} ground={ground} t={t} kind="pines" />;
  const ringPulse = 1 + 0.012 * Math.sin(t / 14);
  return (
    <g>
      {/* Plane 1: Far snowy mountain ridge */}
      <path
        d={`M ${-W * 0.4} ${ground} L ${-W * 0.15} ${ground - 175} L ${W * 0.18} ${ground - 95} L ${W * 0.48} ${ground - 195} L ${W * 0.82} ${ground - 125} L ${W * 1.35} ${ground - 180} L ${W * 1.5} ${ground} Z`}
        fill="#131B38"
        stroke={INK}
        strokeWidth={3.5}
      />
      {/* Enormous Full Moon Hero behind rooftops */}
      <MoonOrb x={mx} y={my} r={r} t={t} id={id} glowScale={2.9} glowOpacity={0.68} />
      {/* Subtle geometric 14% scale halo arc (never covering Pip or top slot) */}
      <circle
        cx={mx}
        cy={my}
        r={r * 1.14 * ringPulse}
        fill="none"
        stroke={PALETTE.gold}
        strokeWidth={3}
        strokeDasharray="14 12"
        strokeDashoffset={-t * 0.45}
        opacity={0.45 * easeOut(clamp(p / 0.35))}
      />
      {/* Plane 2: Snowy village rooftops silhouetted in silver moonlight */}
      <RooftopRow W={W} ground={ground} seed={21 + (h % 7)} t={t} fill="#18203D" roofFill="#26335C" snow warmWindows scale={vert ? 0.85 : 1} yOffset={6} />
      {/* Plane 3: Snowy foreground ground terrace */}
      <FloorPlane W={W} H={H} ground={ground} fill="#1C2645" subFill="#121830" rim="#DCE8FF" snow />
      <LightVeil id={`${id}v`} lights={[[mx, my, r * 2.7], [W * 0.32, ground - 110, 420]]} o={0.34} />
      <SnowMotes t={t} seed={301 + h} x0={-W * 0.1} y0={0} w={W * 1.2} h={H} n={44} o={0.65} />
    </g>
  );
};

/** 2. bigmoon: Washed silver-blue moonlit sky, massive detailed Moon craters, bright light rays, silver-lit rooftops. */
const BigMoonSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const vert = H > W;
  const h = shotHash(id);
  const mx = vert ? W * 0.56 : W * 0.68;
  const my = vert ? H * 0.47 : H * 0.44;
  const r = vert ? 225 : 275;
  if (layer === 'far') {
    return (
      <g>
        <SkyWash id={id} W={W} H={H} top="#0E1A38" mid="#1D3260" bottom="#38548C" t={t} seed={112 + h} starCount={45} starOpacity={0.42} moonWash={{ x: mx, y: my, r: r * 4.2, o: 0.62 }} />
        <Rays x={mx} y={my} t={t * 1.3} len={1900} n={18} o={0.2} color="#E6F0FF" />
      </g>
    );
  }
  if (layer === 'near') return <EdgeSilhouettes W={W} H={H} ground={ground} t={t} kind="roofs" />;
  const beamSweep = Math.sin(t / 24) * 35;
  return (
    <g>
      <path
        d={`M ${-W * 0.4} ${ground} Q ${W * 0.25} ${ground - 130} ${W * 0.6} ${ground - 85} T ${W * 1.4} ${ground - 115} L ${W * 1.4} ${ground} Z`}
        fill="#243866"
        stroke={INK}
        strokeWidth={3.5}
      />
      <MoonOrb x={mx} y={my} r={r} t={t} id={id} glowScale={3.1} glowOpacity={0.78} detail={1.15} />
      {/* Silver moonlight shaft washing down across rooftops */}
      <Cone d={`M ${mx - r * 0.7} ${my + r * 0.4} L ${mx + r * 0.7} ${my + r * 0.4} L ${mx + 560 + beamSweep} ${ground + 80} L ${mx - 620 + beamSweep} ${ground + 80} Z`} o={0.22} />
      <RooftopRow W={W} ground={ground} seed={42 + (h % 5)} t={t} fill="#25345E" roofFill="#394E82" snow warmWindows={false} scale={vert ? 0.8 : 0.95} />
      <FloorPlane W={W} H={H} ground={ground} fill="#283A66" subFill="#1B284B" rim="#F0F6FF" snow />
      <LightVeil id={`${id}v`} lights={[[mx, my, r * 3.1], [W * 0.36, ground - 100, 440]]} o={0.26} />
      <Dust t={t} seed={312 + h} x0={0} y0={120} w={W} h={ground - 80} n={50} o={0.55} />
      {/* Bright percentage pulse arc */}
      <circle cx={mx} cy={my} r={r * (1.06 + 0.08 * easeOut(clamp(p / 0.5)))} fill="none" stroke="#FFFFFF" strokeWidth={2.5} opacity={0.35} />
    </g>
  );
};

/** 3. trick: Dark studio stage with two glowing Moon comparison cards (Biggest vs Smallest), sliding magnifier, 14% counter. */
const TrickSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const vert = H > W;
  const h = shotHash(id);
  if (layer === 'far') {
    return (
      <g>
        <SkyWash id={id} W={W} H={H} top="#070512" mid="#0D1024" bottom="#181F3D" t={t} seed={123 + h} starCount={65} starOpacity={0.55} />
        <Rays x={W * 0.5} y={H * 0.42} t={t} len={1400} n={12} o={0.08} color="#9BB4E8" />
      </g>
    );
  }
  if (layer === 'near') return <EdgeSilhouettes W={W} H={H} ground={ground} t={t} kind="stars" />;
  const cardY = vert ? H * 0.5 : H * 0.48;
  const leftX = vert ? W * 0.28 : W * 0.27;
  const rightX = vert ? W * 0.72 : W * 0.73;
  const cardW = vert ? 310 : 350;
  const cardH = vert ? 310 : 340;
  const pct = countUp(p, 0, 14, 0.55);
  const magX = leftX + (rightX - leftX) * (0.5 + 0.42 * Math.sin(t / 28));
  const magY = cardY - 20 + Math.cos(t / 22) * 18;
  const popL = backOut(clamp(p / 0.22));
  const popR = backOut(clamp((p - 0.1) / 0.22));
  return (
    <g>
      {/* Back studio grid wall */}
      <rect x={-W * 0.2} y={-H * 0.2} width={W * 1.4} height={ground + H * 0.2} fill="#0F132A" opacity={0.55} />
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={i} x1={i * (W / 11)} y1={0} x2={i * (W / 11)} y2={ground} stroke="#28355E" strokeWidth={1.5} opacity={0.35} />
      ))}
      {/* Left Card: Biggest Full Moon */}
      <g transform={`translate(${leftX} ${cardY}) scale(${popL})`}>
        <rect x={-cardW / 2} y={-cardH / 2} width={cardW} height={cardH} rx={22} fill="#141A36" stroke={INK} strokeWidth={4} />
        <rect x={-cardW / 2 + 6} y={-cardH / 2 + 6} width={cardW - 12} height={cardH - 12} rx={16} fill="none" stroke={PALETTE.gold} strokeWidth={2.5} opacity={0.8} />
        <MoonOrb x={0} y={-14} r={vert ? 84 : 96} t={t} id={`${id}b`} glowScale={1.9} glowOpacity={0.5} />
        <text y={cardH / 2 - 26} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={PALETTE.gold} letterSpacing={2}>BIGGEST</text>
      </g>
      {/* Right Card: Smallest Full Moon */}
      <g transform={`translate(${rightX} ${cardY}) scale(${popR})`}>
        <rect x={-cardW / 2} y={-cardH / 2} width={cardW} height={cardH} rx={22} fill="#141A36" stroke={INK} strokeWidth={4} />
        <rect x={-cardW / 2 + 6} y={-cardH / 2 + 6} width={cardW - 12} height={cardH - 12} rx={16} fill="none" stroke={PALETTE.sky} strokeWidth={2.5} opacity={0.75} />
        <MoonOrb x={0} y={-14} r={vert ? 72 : 82} t={t} id={`${id}s`} glowScale={1.6} glowOpacity={0.35} />
        <text y={cardH / 2 - 26} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={PALETTE.sky} letterSpacing={2}>SMALLEST</text>
      </g>
      {/* Connecting dashed comparison line & counting 14% pill */}
      <line x1={leftX + cardW / 2 + 12} y1={cardY} x2={rightX - cardW / 2 - 12} y2={cardY} stroke={PALETTE.gold} strokeWidth={3} strokeDasharray="10 10" strokeDashoffset={-t * 0.7} />
      <WorldCard x={W * 0.5} y={vert ? cardY - 210 : cardY - 125} w={210} h={96} title="GAP" value={`+${Math.round(pct)}%`} accent={PALETTE.gold} scale={backOut(clamp((p - 0.15) / 0.25))} />
      {/* Magnifier scanning across the comparison */}
      <g transform={`translate(${magX} ${magY}) rotate(${-22 + Math.sin(t / 20) * 6})`}>
        <line x1={48} y1={48} x2={116} y2={116} stroke="#C7923E" strokeWidth={18} strokeLinecap="round" />
        <line x1={48} y1={48} x2={116} y2={116} stroke={INK} strokeWidth={24} strokeLinecap="round" opacity={0.35} />
        <circle cx={0} cy={0} r={66} fill="#9EE6FF" opacity={0.14} stroke={PALETTE.gold} strokeWidth={9} />
        <circle cx={0} cy={0} r={70} fill="none" stroke={INK} strokeWidth={4} />
        <path d="M -36 -28 A 46 46 0 0 1 18 -42" fill="none" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
      </g>
      <FloorPlane W={W} H={H} ground={ground} fill="#161B33" subFill="#0F1224" rim="#9FB6E8" />
      <LightVeil id={`${id}v`} lights={[[leftX, cardY, 420], [rightX, cardY, 420], [W * 0.5, ground - 100, 440]]} o={0.32} />
      <Dust t={t} seed={323 + h} x0={0} y0={160} w={W} h={ground - 160} n={34} o={0.45} />
    </g>
  );
};

/** 4. meteorcallback: Bright near-full Moon washing out faint meteor streaks & Little Dipper over pine skyline. */
const MeteorCallbackSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const vert = H > W;
  const h = shotHash(id);
  const mx = vert ? W * 0.74 : W * 0.78;
  const my = vert ? H * 0.42 : H * 0.38;
  if (layer === 'far') {
    return (
      <g>
        <SkyWash id={id} W={W} H={H} top="#080D22" mid="#132245" bottom="#243866" t={t} seed={134 + h} starCount={95} starOpacity={0.62} moonWash={{ x: mx, y: my, r: 640, o: 0.55 }} />
        <Rays x={mx} y={my} t={t} len={1500} n={14} o={0.14} color="#DCE8FF" />
      </g>
    );
  }
  if (layer === 'near') return <EdgeSilhouettes W={W} H={H} ground={ground} t={t} kind="pines" />;
  // Little Dipper stars at upper-left
  const dipper: [number, number][] = [
    [W * 0.14, H * 0.34], [W * 0.21, H * 0.36], [W * 0.26, H * 0.4],
    [W * 0.31, H * 0.44], [W * 0.38, H * 0.42], [W * 0.4, H * 0.49], [W * 0.32, H * 0.5],
  ];
  return (
    <g>
      {/* Distant dark pine ridge */}
      <path
        d={`M ${-W * 0.3} ${ground} L ${-W * 0.1} ${ground - 120} L ${W * 0.18} ${ground - 85} L ${W * 0.45} ${ground - 140} L ${W * 0.78} ${ground - 95} L ${W * 1.25} ${ground - 135} L ${W * 1.4} ${ground} Z`}
        fill="#101830"
        stroke={INK}
        strokeWidth={3.5}
      />
      {/* Little Dipper constellation */}
      <g opacity={0.65}>
        <polyline points={dipper.map(([x, y]) => `${x},${y}`).join(' ')} fill="none" stroke="#8FB4F0" strokeWidth={2} strokeDasharray="5 6" />
        <line x1={dipper[3][0]} y1={dipper[3][1]} x2={dipper[6][0]} y2={dipper[6][1]} stroke="#8FB4F0" strokeWidth={2} strokeDasharray="5 6" />
        {dipper.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i === 0 ? 5.5 : 3.8} fill="#EAF2FF" opacity={0.75 + 0.25 * Math.sin(t / 10 + i)} />
        ))}
      </g>
      {/* Animated meteor streaks fading as they approach Moon glare */}
      {[0, 1, 2, 3].map((i) => {
        const cyc = ((t * (1.8 + i * 0.3) + i * 37) % 90) / 90;
        const sx = W * (0.12 + i * 0.14) + cyc * W * 0.34;
        const sy = H * (0.28 + (i % 2) * 0.09) + cyc * H * 0.16;
        const distToMoon = Math.hypot(sx - mx, sy - my);
        const glareFade = clamp((distToMoon - 160) / 360);
        const op = Math.sin(cyc * Math.PI) * glareFade * 0.85;
        return (
          <g key={i} opacity={op}>
            <line x1={sx - 95} y1={sy - 42} x2={sx} y2={sy} stroke="#E4F2FF" strokeWidth={3.5} strokeLinecap="round" />
            <circle cx={sx} cy={sy} r={4.5} fill="#FFFFFF" />
          </g>
        );
      })}
      <MoonOrb x={mx} y={my} r={vert ? 135 : 160} t={t} id={id} glowScale={3.2} glowOpacity={0.72} />
      <FloorPlane W={W} H={H} ground={ground} fill="#141E3B" subFill="#0D1429" rim="#B8CEF4" snow />
      <LightVeil id={`${id}v`} lights={[[mx, my, 520], [W * 0.45, ground - 110, 460]]} o={0.3} />
      <SnowMotes t={t} seed={334 + h} x0={0} y0={120} w={W} h={ground} n={32} o={0.45} />
    </g>
  );
};

/** 5. normalmoon: Plain open night sky with an ordinary, isolated average-sized Moon and zero reference landmarks. */
const NormalMoonSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const vert = H > W;
  const h = shotHash(id);
  const mx = W * (0.58 + ((h % 3) - 1) * 0.06);
  const my = vert ? H * 0.42 : H * 0.39;
  if (layer === 'far') {
    return (
      <SkyWash id={id} W={W} H={H} top="#060512" mid="#0C1126" bottom="#172040" t={t} seed={145 + h} starCount={115} starOpacity={0.82} moonWash={{ x: mx, y: my, r: 300, o: 0.28 }} />
    );
  }
  if (layer === 'near') return <EdgeSilhouettes W={W} H={H} ground={ground} t={t} kind="stars" />;
  const cloudX = ((t * 0.45 + h * 17) % (W * 1.4)) - W * 0.2;
  return (
    <g>
      {/* Very low, featureless distant flat horizon — emphasizing "no reference points" */}
      <path d={`M ${-W * 0.4} ${ground} Q ${W * 0.5} ${ground - 28} ${W * 1.4} ${ground} Z`} fill="#121830" stroke={INK} strokeWidth={3} />
      {/* Subtle drifting high night cloud */}
      <g opacity={0.18} transform={`translate(${cloudX} ${my + 85})`}>
        <ellipse cx={0} cy={0} rx={165} ry={22} fill="#8FA8D8" />
        <ellipse cx={90} cy={-8} rx={110} ry={18} fill="#8FA8D8" />
      </g>
      {/* Ordinary isolated Moon */}
      <MoonOrb x={mx} y={my} r={vert ? 72 : 84} t={t} id={id} glowScale={2.1} glowOpacity={0.42} />
      {/* Subtle floating dotted question-ruler ticks showing emptiness */}
      <g opacity={0.28 + 0.1 * Math.sin(t / 15)} stroke="#9BB4E8" strokeWidth={2} strokeDasharray="6 10">
        <line x1={mx - 150} y1={my} x2={mx - 105} y2={my} />
        <line x1={mx + 105} y1={my} x2={mx + 150} y2={my} />
      </g>
      <FloorPlane W={W} H={H} ground={ground} fill="#18203B" subFill="#10162B" rim="#9EB4DC" />
      <LightVeil id={`${id}v`} lights={[[mx, my, 360], [W * 0.42, ground - 110, 480]]} o={0.34} />
      <Dust t={t} seed={345 + h} x0={0} y0={120} w={W} h={ground - 100} n={32} o={0.42} />
    </g>
  );
};

/** 6. illusion: Dusk horizon with giant perceived low Moon vs identical-diameter overhead Moon + geometric sightlines. */
const IllusionSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const vert = H > W;
  const h = shotHash(id);
  const lowX = vert ? W * 0.72 : W * 0.74;
  const lowY = ground - (vert ? 165 : 195);
  const hiX = vert ? W * 0.34 : W * 0.32;
  const hiY = vert ? H * 0.42 : H * 0.34;
  if (layer === 'far') {
    return (
      <g>
        <SkyWash id={id} W={W} H={H} top="#0A0B20" mid="#1D2248" bottom="#4A355C" t={t} seed={156 + h} starCount={75} starOpacity={0.68} moonWash={{ x: lowX, y: lowY, r: 420, o: 0.45 }} />
        <Rays x={lowX} y={lowY} t={t} len={1300} n={12} o={0.12} color="#FFE0AE" />
      </g>
    );
  }
  if (layer === 'near') return <EdgeSilhouettes W={W} H={H} ground={ground} t={t} kind="roofs" />;
  // True physical radius is identical for both moons; perceived outer ghost ring swells on the horizon one!
  const trueR = vert ? 62 : 70;
  const ghostR = trueR * (1.2 + 0.55 * easeInOut(0.5 + 0.5 * Math.sin(t / 24)));
  const arcProg = easeOut(clamp(p / 0.55));
  return (
    <g>
      {/* Flattened "perceived sky dome" arc vs circular true dome */}
      <path
        d={`M ${W * 0.08} ${ground} Q ${W * 0.5} ${hiY - 120} ${W * 0.92} ${ground}`}
        fill="none"
        stroke={PALETTE.sky}
        strokeWidth={3}
        strokeDasharray="10 10"
        opacity={0.42 * arcProg}
      />
      {/* Overhead true-size Moon */}
      <MoonOrb x={hiX} y={hiY} r={trueR} t={t} id={`${id}hi`} glowScale={2.0} glowOpacity={0.45} />
      <text x={hiX} y={hiY - trueR - 20} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.sky} letterSpacing={2}>OVERHEAD</text>
      {/* Low horizon Moon: same true disc + pulsing perceived "giant" ghost ring */}
      <circle cx={lowX} cy={lowY} r={ghostR} fill="#FFE2B0" opacity={0.16} stroke={PALETTE.gold} strokeWidth={3.5} strokeDasharray="12 8" />
      <MoonOrb x={lowX} y={lowY} r={trueR} t={t} id={`${id}lo`} warm glowScale={2.5} glowOpacity={0.58} />
      <text x={lowX} y={lowY - ghostR - 18} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.gold} letterSpacing={2}>HORIZON</text>
      {/* Geometric equality caliper line linking the two Moons */}
      <line x1={hiX + trueR + 14} y1={hiY} x2={lowX - trueR - 14} y2={lowY} stroke={PALETTE.gold} strokeWidth={2.5} strokeDasharray="8 8" strokeDashoffset={-t * 0.8} opacity={0.65} />
      <WorldCard x={(hiX + lowX) / 2} y={(hiY + lowY) / 2} w={196} h={64} title="SAME SIZE" accent={PALETTE.gold} scale={backOut(clamp((p - 0.15) / 0.25))} />
      {/* Silhouetted rooftops giving false scale near horizon */}
      <RooftopRow W={W} ground={ground} seed={58 + (h % 5)} t={t} fill="#171933" roofFill="#252447" snow={false} warmWindows scale={vert ? 0.65 : 0.78} />
      <FloorPlane W={W} H={H} ground={ground} fill="#1B1D38" subFill="#121329" rim="#E2B89B" />
      <LightVeil id={`${id}v`} lights={[[lowX, lowY, 440], [hiX, hiY, 340], [W * 0.45, ground - 100, 420]]} o={0.3} />
      <Dust t={t} seed={356 + h} x0={0} y0={150} w={W} h={ground - 150} n={36} o={0.45} />
    </g>
  );
};

/** 7. tides: Night coast, teal ocean swelling toward Moon, harbour pier, rising tide gauge ruler, wet rock edges. */
const TidesSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const vert = H > W;
  const h = shotHash(id);
  const mx = vert ? W * 0.68 : W * 0.72;
  const my = vert ? H * 0.4 : H * 0.34;
  if (layer === 'far') {
    return (
      <g>
        <SkyWash id={id} W={W} H={H} top="#060B18" mid="#0D2038" bottom="#183A52" t={t} seed={167 + h} starCount={90} starOpacity={0.78} moonWash={{ x: mx, y: my, r: 460, o: 0.48 }} />
        <Rays x={mx} y={my} t={t} len={1500} n={12} o={0.13} color="#BCE8F0" />
      </g>
    );
  }
  if (layer === 'near') return <EdgeSilhouettes W={W} H={H} ground={ground} t={t} kind="rocks" />;
  const rise = 42 * easeInOut(clamp(p / 0.85)) + 7 * Math.sin(t / 12);
  const waterY = ground - 28;
  const gaugeX = vert ? W * 0.8 : W * 0.82;
  return (
    <g>
      {/* Distant headland silhouette */}
      <path d={`M ${-W * 0.3} ${waterY} L ${W * 0.12} ${waterY - 90} L ${W * 0.42} ${waterY - 50} L ${W * 0.65} ${waterY} Z`} fill="#0E2438" stroke={INK} strokeWidth={3.5} />
      <MoonOrb x={mx} y={my} r={vert ? 118 : 138} t={t} id={id} glowScale={2.5} glowOpacity={0.58} />
      {/* Subtle gravitational pull arcs from Moon to ocean bulge */}
      <g fill="none" stroke={PALETTE.cyan} strokeWidth={2.5} strokeDasharray="10 10" strokeDashoffset={t * 1.1} opacity={0.48}>
        <path d={`M ${mx - 60} ${waterY - rise - 20} Q ${mx - 20} ${(my + waterY) / 2} ${mx - 20} ${my + 145}`} />
        <path d={`M ${mx + 60} ${waterY - rise - 20} Q ${mx + 20} ${(my + waterY) / 2} ${mx + 20} ${my + 145}`} />
      </g>
      {/* Animated swelling teal ocean */}
      <OceanWaves W={W} H={H} waterY={waterY} t={t} moonX={mx} surge={rise} />
      {/* Harbour stone pier where Pip stands */}
      <rect x={-W * 0.4} y={ground} width={W * 1.12} height={H} fill="#253147" stroke={INK} strokeWidth={4} />
      <line x1={-W * 0.4} y1={ground} x2={W * 0.72} y2={ground} stroke="#C7E4EC" strokeWidth={4} opacity={0.75} />
      {/* Bollard on pier */}
      <g transform={`translate(${W * 0.65} ${ground})`}>
        <rect x={-16} y={-44} width={32} height={44} rx={6} fill="#394963" stroke={INK} strokeWidth={4} />
        <rect x={-22} y={-50} width={44} height={12} rx={5} fill="#506485" stroke={INK} strokeWidth={3.5} />
      </g>
      {/* Tall harbour tide gauge post on the right */}
      <g transform={`translate(${gaugeX} ${ground - 40})`}>
        <rect x={-24} y={-190} width={48} height={240} rx={8} fill="#F2EBD9" stroke={INK} strokeWidth={4} />
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={i} x1={-20} y1={-165 + i * 26} x2={i % 2 === 0 ? 12 : -2} y2={-165 + i * 26} stroke={i < 2 ? PALETTE.red : INK} strokeWidth={3.5} />
        ))}
        <rect x={-32} y={-12 - rise} width={64} height={68 + rise} fill={SEA_LIGHT} opacity={0.82} stroke={INK} strokeWidth={3} />
        <line x1={-34} y1={-12 - rise} x2={34} y2={-12 - rise} stroke={SEA_FOAM} strokeWidth={4} />
      </g>
      <LightVeil id={`${id}v`} lights={[[mx, my, 480], [W * 0.42, ground - 100, 480], [gaugeX, ground - 120, 260]]} o={0.32} />
      <Dust t={t} seed={367 + h} x0={0} y0={160} w={W} h={ground - 120} n={34} o={0.42} />
    </g>
  );
};

/** 8. calendarset: Dark stage with December calendar cards highlighting Dec 21, 23, 24 (01:28), and Christmas 25. */
const CalendarSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const vert = H > W;
  const h = shotHash(id);
  if (layer === 'far') {
    return (
      <g>
        <SkyWash id={id} W={W} H={H} top="#070614" mid="#10142C" bottom="#1B2245" t={t} seed={178 + h} starCount={60} starOpacity={0.5} />
        <Rays x={W * 0.5} y={H * 0.44} t={t} len={1300} n={10} o={0.08} color="#FFE0A6" />
      </g>
    );
  }
  if (layer === 'near') return <EdgeSilhouettes W={W} H={H} ground={ground} t={t} kind="stars" />;
  const days = [
    { d: '21', tag: 'SOLSTICE', col: PALETTE.sky },
    { d: '23', tag: 'BEST VIEW', col: PALETTE.cyan },
    { d: '24', tag: 'FULL MOON', col: PALETTE.gold },
    { d: '25', tag: 'CHRISTMAS', col: PALETTE.orange },
  ];
  const rowY = vert ? H * 0.5 : H * 0.48;
  const startX = vert ? W * 0.18 : W * 0.22;
  const stepX = vert ? W * 0.215 : W * 0.185;
  return (
    <g>
      {/* Back dark cork/slate display board */}
      <rect x={W * 0.08} y={rowY - 190} width={W * 0.84} height={380} rx={28} fill="#11162E" stroke={INK} strokeWidth={4} opacity={0.9} />
      <text x={W * 0.5} y={rowY - 135} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={34} fill={PALETTE.cream} letterSpacing={5}>DECEMBER</text>
      {days.map((item, i) => {
        const cx = startX + i * stepX;
        const isHero = item.d === '24';
        const pop = backOut(clamp((p - i * 0.09) / 0.24));
        const bob = Math.sin(t / 16 + i * 1.3) * 4;
        const cw = vert ? 185 : 220;
        const ch = vert ? 210 : 235;
        return (
          <g key={item.d} transform={`translate(${cx} ${rowY + 24 + bob}) scale(${pop * (isHero ? 1.08 : 0.96)})`}>
            {isHero ? <Glow x={0} y={0} r={190} kind="warm" o={0.42} /> : null}
            <rect x={-cw / 2} y={-ch / 2} width={cw} height={ch} rx={18} fill="#F5EEE1" stroke={INK} strokeWidth={4} />
            <path d={`M ${-cw / 2} ${-ch / 2 + 50} L ${cw / 2} ${-ch / 2 + 50} L ${cw / 2} ${-ch / 2 + 18} Q ${cw / 2} ${-ch / 2} ${cw / 2 - 18} ${-ch / 2} L ${-cw / 2 + 18} ${-ch / 2} Q ${-cw / 2} ${-ch / 2} ${-cw / 2} ${-ch / 2 + 18} Z`} fill={isHero ? '#C93B3B' : '#293761'} stroke={INK} strokeWidth={4} />
            <text y={-ch / 2 + 34} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.cream} letterSpacing={2}>DEC</text>
            <text y={26} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={74} fill={PALETTE.pill}>{item.d}</text>
            <text y={ch / 2 - 22} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={isHero ? PALETTE.orange : PALETTE.pill} letterSpacing={1.5}>{item.tag}</text>
            {isHero ? (
              <circle cx={0} cy={2} r={54} fill="none" stroke={PALETTE.gold} strokeWidth={5} strokeDasharray="10 6" strokeDashoffset={-t * 0.6} />
            ) : null}
          </g>
        );
      })}
      <FloorPlane W={W} H={H} ground={ground} fill="#181F3A" subFill="#101529" rim="#C8D6F0" />
      <LightVeil id={`${id}v`} lights={[[startX + 2 * stepX, rowY + 24, 420], [W * 0.5, ground - 100, 480]]} o={0.32} />
      <Dust t={t} seed={378 + h} x0={0} y0={160} w={W} h={ground - 160} n={32} o={0.45} />
    </g>
  );
};

/** 9. christmaseve: Cosy snowy houses with warm golden windows, twinkling Christmas tree lights, snow, huge Moon above. */
const ChristmasEveSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const vert = H > W;
  const h = shotHash(id);
  const mx = vert ? W * 0.66 : W * 0.72;
  const my = vert ? H * 0.43 : H * 0.37;
  if (layer === 'far') {
    return (
      <g>
        <SkyWash id={id} W={W} H={H} top="#07071A" mid="#10193A" bottom="#20315E" t={t} seed={189 + h} starCount={100} starOpacity={0.82} moonWash={{ x: mx, y: my, r: 480, o: 0.48 }} />
        <Rays x={mx} y={my} t={t} len={1500} n={14} o={0.13} color="#E0ECFF" />
      </g>
    );
  }
  if (layer === 'near') return <EdgeSilhouettes W={W} H={H} ground={ground} t={t} kind="roofs" />;
  const treeX = vert ? W * 0.76 : W * 0.8;
  const lightCols = [PALETTE.gold, PALETTE.red, PALETTE.cyan, PALETTE.orange, PALETTE.green];
  return (
    <g>
      <path d={`M ${-W * 0.3} ${ground} Q ${W * 0.25} ${ground - 140} ${W * 0.6} ${ground - 90} T ${W * 1.4} ${ground - 120} L ${W * 1.4} ${ground} Z`} fill="#141F42" stroke={INK} strokeWidth={3.5} />
      <MoonOrb x={mx} y={my} r={vert ? 165 : 195} t={t} id={id} glowScale={2.7} glowOpacity={0.65} />
      <RooftopRow W={W} ground={ground} seed={71 + (h % 5)} t={t} fill="#1E2542" roofFill="#2F3B63" snow warmWindows scale={vert ? 0.82 : 0.96} />
      {/* Sparkling village Christmas tree on right side */}
      <g transform={`translate(${treeX} ${ground})`}>
        <rect x={-16} y={-44} width={32} height={48} fill="#4D3326" stroke={INK} strokeWidth={4} />
        <polygon points="-98,-36 0,-185 98,-36" fill="#184C42" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <polygon points="-78,-115 0,-255 78,-115" fill="#1E5D50" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <polygon points="-56,-190 0,-315 56,-190" fill="#25705F" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        {/* Star topper */}
        <Glow x={0} y={-322} r={85} kind="warm" o={0.65} />
        <polygon points="0,-344 7,-326 26,-326 11,-315 17,-298 0,-309 -17,-298 -11,-315 -26,-326 -7,-326" fill={PALETTE.gold} stroke={INK} strokeWidth={3} />
        {/* Twinkling fairy lights */}
        {[
          [-45, -75], [10, -68], [52, -82], [-34, -140], [22, -148],
          [-26, -205], [18, -212], [-10, -262], [12, -252], [0, -108],
        ].map(([lx, ly], i) => {
          const tw = 0.5 + 0.5 * Math.sin(t / 7 + i * 1.9);
          const col = lightCols[i % lightCols.length];
          return (
            <g key={i}>
              <Glow x={lx} y={ly} r={22} kind="warm" o={0.35 * tw} />
              <circle cx={lx} cy={ly} r={5.5} fill={col} stroke={INK} strokeWidth={2} opacity={0.65 + 0.35 * tw} />
            </g>
          );
        })}
      </g>
      <FloorPlane W={W} H={H} ground={ground} fill="#212E52" subFill="#16203B" rim={SNOW_BASE} snow />
      <LightVeil id={`${id}v`} lights={[[mx, my, 490], [treeX, ground - 180, 380], [W * 0.36, ground - 100, 420]]} o={0.3} />
      <SnowMotes t={t} seed={389 + h} x0={-W * 0.1} y0={0} w={W * 1.2} h={H} n={56} o={0.75} />
    </g>
  );
};

export const SETS_A: Record<string, React.FC<SetProps>> = {
  moonhero: MoonGiantScene,
  bigmoon: BigMoonSet,
  trick: TrickSet,
  meteorcallback: MeteorCallbackSet,
  normalmoon: NormalMoonSet,
  illusion: IllusionSet,
  tides: TidesSet,
  calendarset: CalendarSet,
  christmaseve: ChristmasEveSet,
};
