import React from 'react';
import { easeInOut, easeOut, lerp } from '../../engine/anim';
import { Glow, LightVeil, Dust } from '../../engine/light';
import { Moon, Shaft } from '../../engine/kit';
import { PALETTE, FONTS } from '../../brand';
import type { SetProps } from './render';
import {
  INK,
  parseShotNum,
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
  EdgeSilhouettes,
  StageGround,
  DarkGroundDust,
  arcPathD,
  pulse,
} from './sets-shared';

/* 17. STONEHENGE: Winter dusk sky, trilithon standing stones, low Sun setting into center of monument. */
export const StonehengeSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const sn = parseShotNum(id);
  const lay = stageLayout(W, H, ground);
  const stoneBaseY = lay.vert ? 1020 : ground;
  const monCx = lay.vert ? W * 0.48 : W * 0.79;
  const sunDrop = sn === 98 || sn === 99 ? lerp(0, 26, easeInOut(p)) : lerp(-12, 12, easeInOut(p));
  const sunY = stoneBaseY - 125 + sunDrop;

  if (layer === 'far') {
    return (
      <g>
        <FullSky id={id} W={W} H={H} top="#12102B" mid="#3E2A4B" bot="#C96B47" horizonY={stoneBaseY - 20} />
        <WideStars seed={1701} W={W} horizonY={stoneBaseY - 20} t={t} n={50} o={0.55} />
        <HorizonBand id={id} W={W} y={stoneBaseY - 25} h={170} color="#F29457" o={0.38} />
      </g>
    );
  }
  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} fill="#121020" kind="stone" t={t} />;
  }

  return (
    <g>
      <RidgeLine W={W} baseY={stoneBaseY - 14} amp={44} seed={1705} fill="#1B1932" rim="#EB9B6E" rimO={0.45} />

      {/* Low Solstice Sun centered squarely inside the Great Trilithon portal */}
      <SunOrb x={monCx} y={sunY} r={42} t={t} glowO={0.85} rayO={0.2} color="#FFBE59" />
      <Shaft d={`M ${monCx - 34} ${sunY + 12} L ${monCx + 34} ${sunY + 12} L ${monCx - 160} ${ground} L ${monCx + 95} ${ground} Z`} o={0.48} />

      {/* Standing Stones & Trilithon Lintels */}
      <g transform={`translate(${monCx} ${stoneBaseY})`}>
        {/* Outer flanking sarsen stones */}
        <polygon points="-240,0 -230,-165 -182,-165 -174,0" fill="#232038" stroke={INK} strokeWidth={4} />
        <polygon points="174,0 182,-165 230,-165 240,0" fill="#232038" stroke={INK} strokeWidth={4} />
        {/* Inner Great Trilithon framing the Sun */}
        <polygon points="-108,0 -98,-238 -44,-238 -36,0" fill="#28243E" stroke={INK} strokeWidth={4} />
        <polygon points="36,0 44,-238 98,-238 108,0" fill="#28243E" stroke={INK} strokeWidth={4} />
        <rect x={-118} y={-278} width={236} height={42} rx={6} fill="#312C4A" stroke={INK} strokeWidth={4} />
        {/* Rim highlight along top lintel */}
        <line x1={-112} y1={-276} x2={112} y2={-276} stroke="#F5AC78" strokeWidth={3} opacity={0.65} />
      </g>

      {/* Distant Heel Stone on left flank in landscape */}
      {!lay.vert ? (
        <polygon
          points={`${W * 0.12},${ground} ${W * 0.13},${ground - 130} ${W * 0.165},${ground - 125} ${W * 0.175},${ground}`}
          fill="#221F36"
          stroke={INK}
          strokeWidth={4}
        />
      ) : null}

      {sn === 104 || sn === 108 ? (
        <CalendarCard cx={lay.leftX + 16} cy={lay.vert ? 780 : 380} w={106} h={114} month="DEC" day="21" sub="STONE CLOCK" t={t} accent={PALETTE.gold} />
      ) : null}

      <StageGround y={ground} fill="#1B232B" rim="#F2A472" W={W} />
      <LightVeil id={`${id}veil`} lights={[[monCx, sunY, 440], [W * 0.45, ground - 160, 480]]} o={0.34} />
      <DarkGroundDust t={t} seed={1717} W={W} ground={ground} o={0.48} />
    </g>
  );
};

/* 18. NEWGRANGE: Grass mound tomb, roof-box above doorway, beam of sunrise reaching inner chamber. */
export const NewgrangeSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const sn = parseShotNum(id);
  const lay = stageLayout(W, H, ground);
  const moundBaseY = lay.vert ? 1020 : ground;
  const moundCx = lay.vert ? W * 0.48 : W * 0.77;
  const beamProgress = sn === 103 ? 1 : sn === 102 ? easeInOut(p) : sn === 101 ? 0.55 : 0.35;
  const sunX = lay.vert ? W * 0.15 : W * 0.54;
  const sunY = moundBaseY - 96;

  if (layer === 'far') {
    return (
      <g>
        <FullSky id={id} W={W} H={H} top="#0E1733" mid="#283D69" bot="#D98D5A" horizonY={moundBaseY} />
        <WideStars seed={1801} W={W} horizonY={moundBaseY} t={t} n={45} o={0.55} />
        <SunOrb x={sunX} y={sunY} r={34} t={t} glowO={0.78} rayO={0.16} color="#FFD27A" />
      </g>
    );
  }
  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} fill="#121B22" kind="stone" t={t} />;
  }

  return (
    <g>
      <RidgeLine W={W} baseY={moundBaseY - 12} amp={52} seed={1805} fill="#1A2930" rim="#EBBA88" rimO={0.45} />

      {/* Newgrange Mound & Quartz Facade + Cutaway Chamber */}
      <g transform={`translate(${moundCx} ${moundBaseY})`}>
        {/* Grassy tumulus dome */}
        <path d="M -270 0 Q -235 -185 0 -195 Q 235 -185 270 0 Z" fill="#23473C" stroke={INK} strokeWidth={4} />
        {/* White quartz retaining curb wall */}
        <path d="M -262 0 L -246 -72 L 246 -72 L 262 0 Z" fill="#D5D0C5" stroke={INK} strokeWidth={4} />
        {/* Spiral kerbstone motif (abstract stone spirals only) */}
        <ellipse cx={-125} cy={-26} rx={34} ry={22} fill="#878B94" stroke={INK} strokeWidth={3.5} />
        <circle cx={-125} cy={-26} r={10} fill="none" stroke={INK} strokeWidth={2.5} />
        <circle cx={-125} cy={-26} r={4} fill="none" stroke={INK} strokeWidth={2} />

        {/* Entrance doorway & Lightbox (roof-box) above door */}
        <rect x={-42} y={-82} width={52} height={82} fill="#11131F" stroke={INK} strokeWidth={4} />
        {/* Roof-box aperture */}
        <rect x={-36} y={-106} width={40} height={18} fill="#FFE299" stroke={INK} strokeWidth={3.5} />
        <Glow x={-16} y={-97} r={75} kind="warm" o={0.7} />

        {/* Cutaway Inner Passage & Corbelled Chamber */}
        <path d="M 10 -106 L 175 -106 L 175 -142 L 228 -142 L 228 -28 L 10 -28 Z" fill="#0B0D18" stroke={INK} strokeWidth={4} />
        {/* Golden beam piercing roof-box into inner chamber */}
        <polygon
          points={`-34,-103 -34,-91 ${lerp(18, 218, beamProgress)},-54 ${lerp(18, 218, beamProgress)},-128`}
          fill="#FFE082"
          opacity={0.72}
        />
        {beamProgress > 0.7 ? <Glow x={198} y={-92} r={95} kind="warm" o={0.8} /> : null}
      </g>

      <StageGround y={ground} fill="#1C2B2C" rim="#EFC08D" W={W} />
      <LightVeil id={`${id}veil`} lights={[[moundCx + 80, moundBaseY - 95, 360], [sunX, sunY, 320], [W * 0.44, ground - 160, 460]]} o={0.38} />
      <Dust t={t} seed={1818} x0={moundCx - 80} y0={moundBaseY - 190} w={340} h={180} n={34} o={0.65} />
    </g>
  );
};

/* 19. YOURDAY: Dark morning bedroom, commuter train, low lunch sun, night again, thermal lag. */
export const YourDaySet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const sn = parseShotNum(id);
  const lay = stageLayout(W, H, ground);
  const isThermal = sn === 115 || sn === 116 || sn === 117;
  const isCalendars = sn === 113 || sn === 114;
  const trainX = ((t * 5.2) % (W + 480)) - 240;
  const viaductY = lay.vert ? 1000 : ground - 110;

  if (layer === 'far') {
    return (
      <g>
        <FullSky id={id} W={W} H={H} top="#070917" mid="#101730" bot="#1B2547" horizonY={ground} />
        <WideStars seed={1901} W={W} horizonY={ground} t={t} n={85} o={0.78} />
        <Moon x={lay.vert ? W * 0.8 : W * 0.88} y={lay.vert ? 690 : 280} r={34} bloom={0.8} />
      </g>
    );
  }
  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} fill="#080A14" kind="city" t={t} />;
  }

  return (
    <g>
      <RooftopRow W={W} ground={viaductY} seed={1909} fill="#141C36" lit={0.76} maxH={115} />

      {/* Commuter viaduct & glowing train gliding smoothly across dark morning/evening */}
      <rect x={-1200} y={viaductY} width={W + 2400} height={24} fill="#1D2645" stroke={INK} strokeWidth={3.5} />
      <g transform={`translate(${trainX} ${viaductY - 34})`}>
        <rect x={0} y={0} width={220} height={34} rx={8} fill="#2A375E" stroke={INK} strokeWidth={3.5} />
        {[18, 56, 94, 132, 170].map((wx, i) => (
          <rect key={i} x={wx} y={8} width={24} height={14} rx={3} fill="#FFE08C" />
        ))}
        <circle cx={214} cy={22} r={5} fill="#FFF4C2" />
        <Glow x={222} y={22} r={65} kind="warm" o={0.5} />
      </g>

      {/* Shot-specific visuals */}
      {isCalendars ? (
        <g transform={`translate(${lay.vert ? W * 0.48 : W * 0.78} ${lay.vert ? 790 : 390})`}>
          <CalendarCard cx={-75} cy={0} w={106} h={114} month="DEC" day="01" sub="METEO" t={t} accent={PALETTE.sky} />
          <CalendarCard cx={75} cy={0} w={106} h={114} month="DEC" day="21" sub="ASTRO" t={t + 4} accent={PALETTE.gold} />
        </g>
      ) : isThermal ? (
        <g transform={`translate(${lay.vert ? W * 0.48 : W * 0.76} ${lay.vert ? 790 : 390})`}>
          <rect x={-155} y={-76} width={310} height={152} rx={16} fill={PALETTE.pill} stroke={PALETTE.cyan} strokeWidth={3.5} />
          <path d="M -125 -15 Q -35 55 45 25 T 125 -10" fill="none" stroke={PALETTE.gold} strokeWidth={4} />
          <path d="M -85 -15 Q 5 58 85 28 T 135 5" fill="none" stroke={PALETTE.sky} strokeWidth={4} />
          <text y={-44} textAnchor="middle" fontFamily={FONTS.ui} fontSize={17} fill={PALETTE.cream}>
            THERMAL LAG: COLDEST COMES LATER
          </text>
          <text y={56} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={18} fill={PALETTE.sky}>
            LIGHT MIN DEC 21 → COLD JAN/FEB
          </text>
        </g>
      ) : (
        <g>
          <DialClock
            cx={lay.leftX + 16}
            cy={lay.vert ? 790 : 380}
            r={56}
            hour={sn === 112 || sn === 132 ? 16 : 7}
            minute={sn === 112 || sn === 132 ? 15 : 30}
            t={t}
            label={sn === 112 || sn === 132 ? 'HOME IN DARK' : 'WAKE IN DARK'}
            dark
            accent={PALETTE.gold}
          />
          <DialClock
            cx={lay.vert ? W * 0.78 : W * 0.84}
            cy={lay.vert ? 790 : 380}
            r={56}
            hour={12}
            minute={30}
            t={t}
            label="LUNCH LOW SUN"
            dark={false}
            accent={PALETTE.orange}
          />
        </g>
      )}

      <StageGround y={ground} fill="#141A2E" rim="#9FB3DB" W={W} />
      <LightVeil id={`${id}veil`} lights={[[W * 0.48, ground - 160, 480], [lay.vert ? W * 0.48 : W * 0.78, lay.vert ? 790 : 380, 340]]} o={0.38} />
      <DarkGroundDust t={t} seed={1919} W={W} ground={ground} o={0.4} />
    </g>
  );
};

/* 20. NOTILT: Upright 0-deg Earth, equal 12h/12h day/night split, flat annual daylight chart. */
export const NoTiltSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const sn = parseShotNum(id);
  const lay = stageLayout(W, H, ground);
  const tiltDeg = sn === 121 ? lerp(23.5, 0, easeOut(p)) : 0;
  const gx = lay.heroX;
  const gy = lay.vert ? 830 : 440;
  const r = lay.vert ? 105 : 118;

  if (layer === 'far') {
    return (
      <g>
        <FullSky id={id} W={W} H={H} top="#070716" mid="#0C1026" bot="#141A3B" horizonY={ground} />
        <WideStars seed={2001} W={W} horizonY={ground} t={t} n={105} o={0.85} />
      </g>
    );
  }
  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} fill="#060712" kind="stone" t={t} />;
  }

  return (
    <g>
      {/* Flat annual 12h daylight chart */}
      <g transform={`translate(${lay.vert ? W * 0.14 : W * 0.10} ${lay.vert ? 700 : 310})`}>
        <rect x={0} y={0} width={270} height={126} rx={14} fill={PALETTE.pill} stroke={PALETTE.cyan} strokeWidth={3.5} />
        <text x={135} y={32} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.cream}>
          ALL YEAR ROUND
        </text>
        <line x1={26} y1={72} x2={244} y2={72} stroke={PALETTE.cyan} strokeWidth={6} strokeLinecap="round" />
        <text x={135} y={108} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={24} fill={PALETTE.cyan}>
          12h / 12h FLAT
        </text>
      </g>

      {/* Horizontal solar rays + Upright 0 deg Earth */}
      {[-80, 0, 80].map((dy, i) => (
        <line key={i} x1={W + 80} y1={gy + dy} x2={gx + r + 26} y2={gy + dy} stroke="#FFE08C" strokeWidth={3.5} strokeDasharray="18 14" opacity={0.65} />
      ))}
      <EarthGlobe id={id} cx={gx} cy={gy} r={r} tiltDeg={tiltDeg} sunFrom="right" t={t} showAngle />
      <text x={gx} y={gy - r - 56} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={22} fill={PALETTE.cyan}>
        {tiltDeg.toFixed(1)}° UPRIGHT
      </text>

      <StageGround y={ground} fill="#0D1124" rim="#84BBE8" W={W} />
      <LightVeil id={`${id}veil`} lights={[[gx, gy, 360], [W * 0.45, ground - 160, 480]]} o={0.34} />
      <DarkGroundDust t={t} seed={2020} W={W} ground={ground} o={0.42} />
    </g>
  );
};

/* 21. BIGTILT: Earth tilted far over (~58 deg), extreme seasonal poles, savage waves. */
export const BigTiltSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const sn = parseShotNum(id);
  const lay = stageLayout(W, H, ground);
  const tiltDeg = sn === 126 ? lerp(23.5, 58, easeInOut(p)) : 58;
  const gx = lay.heroX;
  const gy = lay.vert ? 830 : 440;
  const r = lay.vert ? 105 : 118;

  if (layer === 'far') {
    return (
      <g>
        <FullSky id={id} W={W} H={H} top="#090616" mid="#160E2B" bot="#28163A" horizonY={ground} />
        <WideStars seed={2101} W={W} horizonY={ground} t={t} n={105} o={0.85} />
        <Glow x={W * 0.96} y={gy} r={380} kind="red" o={0.45} />
      </g>
    );
  }
  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} fill="#080612" kind="stone" t={t} />;
  }

  return (
    <g>
      {/* Extreme 0h <-> 24h seasonal wave chart */}
      <g transform={`translate(${lay.vert ? W * 0.14 : W * 0.10} ${lay.vert ? 700 : 310})`}>
        <rect x={0} y={0} width={270} height={134} rx={14} fill={PALETTE.pill} stroke={PALETTE.orange} strokeWidth={3.5} />
        <text x={135} y={30} textAnchor="middle" fontFamily={FONTS.ui} fontSize={17} fill={PALETTE.cream}>
          SAVAGE SEASONS
        </text>
        <path d="M 24 102 L 75 102 L 135 42 L 195 102 L 246 102" fill="none" stroke={PALETTE.orange} strokeWidth={5} strokeLinejoin="round" />
        <text x={135} y={122} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={20} fill={PALETTE.orange}>
          0h DARK ↔ 24h SUN
        </text>
      </g>

      <EarthGlobe id={id} cx={gx} cy={gy} r={r} tiltDeg={tiltDeg} sunFrom="right" t={t} accent={PALETTE.orange} showAngle />
      <text x={gx} y={gy - r - 56} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={22} fill={PALETTE.orange}>
        {tiltDeg.toFixed(0)}° EXTREME LEAN
      </text>

      <StageGround y={ground} fill="#120E24" rim="#EB8C6E" W={W} />
      <LightVeil id={`${id}veil`} lights={[[gx, gy, 360], [W * 0.45, ground - 160, 480]]} o={0.36} />
      <DarkGroundDust t={t} seed={2121} W={W} ground={ground} o={0.44} />
    </g>
  );
};

/* 22. METEORS: Ursid meteors radiant from Little Bear vs bright near-full Moon. */
export const MeteorsSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const sn = parseShotNum(id);
  const lay = stageLayout(W, H, ground);
  const moonX = lay.vert ? W * 0.78 : W * 0.84;
  const moonY = lay.vert ? 720 : 300;
  const radX = lay.vert ? W * 0.28 : W * 0.32;
  const radY = lay.vert ? 740 : 310;
  const glare = sn === 142 ? 1.55 : 1.05;

  // Little Bear (Ursa Minor) points relative to radiant
  const bearPts: [number, number][] = [
    [0, 0],
    [42, 22],
    [82, 46],
    [122, 62],
    [164, 48],
    [176, 86],
    [136, 98],
  ];

  if (layer === 'far') {
    return (
      <g>
        <FullSky id={id} W={W} H={H} top="#050614" mid="#0B112B" bot="#16214A" horizonY={ground} />
        <WideStars seed={2201} W={W} horizonY={ground} t={t} n={130} o={0.9} />
        <Moon x={moonX} y={moonY} r={54} bloom={glare} />
        <Glow x={moonX} y={moonY} r={220 * glare} kind="cool" o={0.48} />
      </g>
    );
  }
  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} fill="#050712" kind="pine" t={t} />;
  }

  return (
    <g>
      <RidgeLine W={W} baseY={ground - 18} amp={56} seed={2208} fill="#0C1229" rim="#B2C7F2" rimO={0.42} />

      {/* Little Bear (Ursa Minor) constellation */}
      <g transform={`translate(${radX} ${radY})`}>
        <polyline
          points={bearPts.map((pt) => `${pt[0]},${pt[1]}`).join(' ') + ` ${bearPts[3][0]},${bearPts[3][1]}`}
          fill="none"
          stroke="#7DAEFF"
          strokeWidth={2.5}
          opacity={0.7}
        />
        {bearPts.map(([bx, by], i) => (
          <circle key={i} cx={bx} cy={by} r={i === 0 ? 6 : 4} fill="#EAF2FF" />
        ))}
      </g>

      {/* Ursid Meteor Streaks radiating from Little Bear */}
      {[0, 1, 2, 3, 4].map((i) => {
        const cyc = ((t * 1.4 + i * 19) % 52) / 52;
        const ang = (0.35 + i * 0.42) + (i % 2 === 0 ? 0.1 : -0.2);
        const dist0 = 40 + cyc * 260;
        const dist1 = dist0 + 85;
        const x1 = radX + Math.cos(ang) * dist0;
        const y1 = radY + Math.sin(ang) * dist0;
        const x2 = radX + Math.cos(ang) * dist1;
        const y2 = radY + Math.sin(ang) * dist1;
        const op = Math.sin(cyc * Math.PI) * (sn === 142 && i > 2 ? 0.35 : 0.92);
        return (
          <g key={i} opacity={op}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={PALETTE.gold} strokeWidth={4} strokeLinecap="round" />
            <circle cx={x2} cy={y2} r={4.5} fill="#FFF8D6" />
          </g>
        );
      })}

      {sn === 142 ? (
        <g transform={`translate(${moonX} ${moonY + 95})`}>
          <rect x={-76} y={-20} width={152} height={38} rx={10} fill={PALETTE.pill} stroke={PALETTE.sky} strokeWidth={3} />
          <text y={6} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={20} fill={PALETTE.sky}>
            ~10 / HOUR
          </text>
        </g>
      ) : null}

      <StageGround y={ground} fill="#0A1022" rim="#C6D8FA" W={W} />
      <LightVeil id={`${id}veil`} lights={[[moonX, moonY, 420], [radX + 80, radY + 50, 340], [W * 0.45, ground - 160, 480]]} o={0.38} />
      <DarkGroundDust t={t} seed={2222} W={W} ground={ground} o={0.45} />
    </g>
  );
};

/* 23. BIGPIC: Dual hemisphere split — North winter short arc left vs South summer long arc right, one tilted Earth. */
export const BigPicSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const sn = parseShotNum(id);
  const lay = stageLayout(W, H, ground);
  const gx = lay.vert ? W * 0.43 : W * 0.54;
  const gy = lay.vert ? 830 : 395;
  const leftCardX = lay.vert ? W * 0.18 : W * 0.14;
  const rightCardX = lay.vert ? W * 0.68 : W * 0.84;
  const cardScale = lay.vert ? 0.82 : 1;
  const cardY = lay.vert ? 830 : 410;
  const isChoice = sn === 139 || sn === 140 || sn === 13;
  const pulseL = isChoice ? pulse(t, 40, 0.78, 1) : 1;
  const pulseR = isChoice ? pulse(t + 20, 40, 0.78, 1) : 1;

  if (layer === 'far') {
    return (
      <g>
        <FullSky id={id} W={W} H={H} top="#080614" mid="#0E142E" bot="#17244A" horizonY={ground} />
        <WideStars seed={2301} W={W} horizonY={ground} t={t} n={95} o={0.82} />
        <Glow x={rightCardX} y={cardY} r={320} kind="warm" o={0.35} />
        <Glow x={leftCardX} y={cardY} r={300} kind="cool" o={0.35} />
      </g>
    );
  }
  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} fill="#060712" kind="stone" t={t} />;
  }

  return (
    <g>
      <RidgeLine W={W} baseY={ground - 18} amp={44} seed={2308} fill="#10152B" rim="#7C98DE" rimO={0.38} />

      {/* Central single 23.5 deg tilted Earth */}
      <EarthGlobe id={id} cx={gx} cy={gy} r={lay.vert ? 76 : 92} tiltDeg={23.5} sunFrom="right" t={t} showAngle />

      {/* Left Wing: Northern Winter */}
      <g transform={`translate(${leftCardX} ${cardY}) scale(${cardScale})`} opacity={pulseL}>
        <rect x={-110} y={-85} width={220} height={170} rx={16} fill={PALETTE.pill} stroke={PALETTE.sky} strokeWidth={3.8} />
        <text y={-50} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={18} fill={PALETTE.sky}>
          NORTH WINTER
        </text>
        <path d={arcPathD(0, 26, 78, 32)} fill="none" stroke={PALETTE.gold} strokeWidth={3.5} />
        <circle cx={0} cy={-6} r={11} fill={PALETTE.gold} stroke={INK} strokeWidth={2.5} />
        <text y={64} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={26} fill={PALETTE.cream}>
          7h 49m
        </text>
      </g>

      {/* Right Wing: Southern Summer */}
      <g transform={`translate(${rightCardX} ${cardY}) scale(${cardScale})`} opacity={pulseR}>
        <rect x={-110} y={-85} width={220} height={170} rx={16} fill={PALETTE.pill} stroke={PALETTE.gold} strokeWidth={3.8} />
        <text y={-50} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={18} fill={PALETTE.gold}>
          SOUTH SUMMER
        </text>
        <path d={arcPathD(0, 34, 82, 74)} fill="none" stroke={PALETTE.gold} strokeWidth={4} />
        <circle cx={0} cy={-40} r={14} fill="#FFE066" stroke={INK} strokeWidth={2.5} />
        <text y={64} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={26} fill={PALETTE.gold}>
          16h+ DAY
        </text>
      </g>

      <StageGround y={ground} fill="#0D1124" rim="#9EB8EC" W={W} />
      <LightVeil id={`${id}veil`} lights={[[gx, gy, 340], [leftCardX, cardY, 260], [rightCardX, cardY, 260], [W * 0.45, ground - 160, 480]]} o={0.34} />
      <DarkGroundDust t={t} seed={2323} W={W} ground={ground} o={0.44} />
    </g>
  );
};
