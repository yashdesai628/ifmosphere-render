import React from 'react';
import { easeInOut, easeOut, lerp } from '../../engine/anim';
import { Glow, LightVeil, Cone } from '../../engine/light';
import { Moon, Shaft } from '../../engine/kit';
import { PALETTE, FONTS } from '../../brand';
import type { SetProps } from './render';
import {
  INK,
  SKY_NAVY,
  parseShotNum,
  spStr,
  spNum,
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
  DaylightBar,
  EdgeSilhouettes,
  StageGround,
  DarkGroundDust,
  smoothArcPt,
  arcPathD,
  pulse,
} from './sets-shared';

/* 1. SHORTDAY: Tiny low sun, vast dark navy void, 9 hours lost. */
export const ShortdaySet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const sn = parseShotNum(id);
  const lay = stageLayout(W, H, ground);
  const mode = spStr(sp, 'mode', sn === 2 ? 'compare' : sn === 18 || sn === 19 ? 'half' : sn === 24 || sn === 118 ? 'trough' : sn === 137 ? 'night' : 'hero');
  const horizonY = lay.vert ? 1020 : ground - 85;
  const sunCx = lay.vert ? W * 0.72 : W * 0.79;
  const arcRx = lay.vert ? 210 : 230;
  const arcRy = lay.vert ? 68 : 74;
  const sunU = spNum(sp, 'sunPos', lerp(0.32, 0.68, easeInOut(p)));
  const sunPt = smoothArcPt(sunCx, horizonY, arcRx, arcRy, sunU);

  if (layer === 'far') {
    return (
      <g>
        <FullSky id={id} W={W} H={H} top={SKY_NAVY} mid="#0B0E22" bot="#151D3B" horizonY={horizonY} />
        <WideStars seed={101} W={W} horizonY={horizonY} t={t} n={75} o={0.78} />
        <HorizonBand id={id} W={W} y={horizonY} h={160} color="#283566" o={0.28} />
        {/* Faint ghost of the lost summer arc towering empty in the dark */}
        <path
          d={arcPathD(sunCx, horizonY, arcRx * 1.45, lay.vert ? 260 : 380)}
          fill="none"
          stroke="#2C3E73"
          strokeWidth={2.5}
          strokeDasharray="10 12"
          opacity={0.45}
        />
      </g>
    );
  }
  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} fill="#060712" kind="stone" t={t} />;
  }

  return (
    <g>
      <RidgeLine W={W} baseY={horizonY + 28} amp={52} seed={11} fill="#10152B" rim="#3B4F85" rimO={0.35} />
      <RidgeLine W={W} baseY={ground - 12} amp={28} seed={19} fill="#141B36" rim="#4C619E" rimO={0.35} />

      {/* Low short winter sun arc + tiny sun orb */}
      <path d={arcPathD(sunCx, horizonY, arcRx, arcRy)} fill="none" stroke={PALETTE.gold} strokeWidth={3} strokeDasharray="7 8" opacity={0.65} />
      <SunOrb x={sunPt.x} y={sunPt.y} r={24} t={t} glowO={0.75} rayO={0.14} />

      {/* Beat-specific visual readout clear of Pip & text slots */}
      {mode === 'hero' ? (
        <g transform={`translate(${sunCx} ${horizonY - (lay.vert ? 210 : 285)})`}>
          {/* 24h dark clock ring showing huge 16h night vs tiny 8h gold arc */}
          <circle r={74} fill="#0D1022" stroke={INK} strokeWidth={4} opacity={0.92} />
          <circle r={56} fill="none" stroke="#1E2747" strokeWidth={14} />
          <path d="M -48 -28 A 56 56 0 0 1 48 -28" fill="none" stroke={PALETTE.gold} strokeWidth={14} strokeLinecap="round" />
          <text y={6} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={26} fill={PALETTE.gold}>
            -9h
          </text>
          <text y={32} textAnchor="middle" fontFamily={FONTS.ui} fontSize={15} fill={PALETTE.cream}>
            DAYLIGHT
          </text>
        </g>
      ) : null}

      {mode === 'compare' || mode === 'half' ? (
        <g transform={`translate(${lay.vert ? W * 0.12 : W * 0.62} ${lay.vert ? 720 : 320})`}>
          <DaylightBar x={0} y={36} w={lay.vert ? 360 : 420} dayHours={16.63} startHour={4.7} t={t + 12} label="JUNE LONGEST" valueText="16h 38m" color={PALETTE.sky} />
          <DaylightBar x={0} y={136} w={lay.vert ? 360 : 420} dayHours={7.82} startHour={8.05} t={t} label="DEC SHORTEST" valueText="7h 49m" color={PALETTE.gold} />
        </g>
      ) : null}

      {mode === 'trough' ? (
        <g transform={`translate(${lay.vert ? W * 0.14 : W * 0.64} ${lay.vert ? 740 : 360})`}>
          <rect x={-16} y={-28} width={350} height={156} rx={16} fill={PALETTE.pill} opacity={0.9} stroke={INK} strokeWidth={4} />
          <path d="M 20 18 Q 160 112 300 96" fill="none" stroke={PALETTE.sky} strokeWidth={4} opacity={0.5} />
          <path d="M 20 18 Q 160 112 240 102" fill="none" stroke={PALETTE.gold} strokeWidth={5} strokeLinecap="round" />
          <circle cx={240} cy={102} r={8 + pulse(t, 24, 0, 3)} fill={PALETTE.orange} stroke={INK} strokeWidth={3} />
          <text x={240} y={84} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={18} fill={PALETTE.gold}>
            DEC 21 MIN
          </text>
        </g>
      ) : null}

      {mode === 'night' ? (
        <g transform={`translate(${lay.leftX} ${lay.vert ? 760 : 370})`}>
          <DialClock cx={0} cy={0} r={54} hour={16} minute={0} t={t} label="16h DARK" dark accent={PALETTE.cyan} />
        </g>
      ) : null}

      <StageGround y={ground} fill="#0D1122" rim="#9EB4E0" W={W} />
      <LightVeil id={`${id}veil`} lights={[[sunPt.x, sunPt.y, 440], [W * 0.45, ground - 160, 480]]} o={0.44} />
      <DarkGroundDust t={t} seed={21} W={W} ground={ground} o={0.4} />
    </g>
  );
};

/* 2. LONDON: Winter rooftops, Thames reflections, Big Ben dial, street lamps at dusk/dark. */
export const LondonSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const sn = parseShotNum(id);
  const lay = stageLayout(W, H, ground);
  const isTeaDark = spStr(sp, 'phase') === 'night' || sn === 7 || sn === 54 || sn === 55 || sn === 93;
  const isSunrise = sn === 5 || sn === 54 || sn === 55 || sn === 93;
  const isSunset = sn === 6 || sn === 51 || sn === 52 || sn === 4;
  const clockH = spNum(sp, 'hour', sn === 5 ? 8 : sn === 55 ? 8 : sn === 7 ? 16 : 15);
  const clockM = spNum(sp, 'minute', sn === 5 ? 3 : sn === 55 ? 6 : sn === 51 || sn === 52 ? 51 : sn === 7 ? 30 : 53);
  const dateStr = sn === 51 || sn === 52 ? '12 DEC' : sn === 54 || sn === 55 ? '30 DEC' : '21 DEC';
  const thamesY = ground - 78;
  const towerX = lay.vert ? W * 0.78 : W * 0.82;
  const sunX = isSunrise ? W * 0.16 : W * 0.74;
  const sunY = isTeaDark ? ground + 40 : (lay.vert ? 920 : ground - 130) + (isSunset ? p * 34 : -p * 28);

  if (layer === 'far') {
    return (
      <g>
        <FullSky
          id={id}
          W={W}
          H={H}
          top={isTeaDark ? '#070917' : '#121D3A'}
          mid={isTeaDark ? '#111A36' : '#283A61'}
          bot={isTeaDark ? '#1C284B' : isSunrise ? '#6F7D9E' : '#966558'}
          horizonY={thamesY}
        />
        <WideStars seed={202} W={W} horizonY={thamesY} t={t} n={isTeaDark ? 95 : 38} o={isTeaDark ? 0.85 : 0.45} />
        {!isTeaDark ? (
          <SunOrb x={sunX} y={sunY} r={34} t={t} glowO={0.62} rayO={0.12} color={isSunrise ? '#FFE2A8' : '#FFAD5E'} outline={false} />
        ) : null}
        <HorizonBand id={id} W={W} y={thamesY} h={140} color={isTeaDark ? '#2B3D70' : '#E08B5A'} o={0.32} />
      </g>
    );
  }
  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} fill="#080A14" kind="city" t={t} />;
  }

  return (
    <g>
      {/* Distant London cityscape: St Paul's dome + terraces */}
      <RooftopRow W={W} ground={thamesY + 12} seed={305} fill="#171E38" lit={isTeaDark ? 0.82 : 0.48} maxH={105} />
      <g transform={`translate(${W * 0.22} ${thamesY + 10})`}>
        <path d="M -68 0 L -68 -74 A 68 64 0 0 1 68 -74 L 68 0 Z" fill="#18203B" stroke={INK} strokeWidth={3.5} />
        <rect x={-12} y={-162} width={24} height={28} fill="#18203B" stroke={INK} strokeWidth={3} />
        <line x1={0} y1={-162} x2={0} y2={-194} stroke={INK} strokeWidth={4} />
      </g>

      {/* River Thames water strip with animated gold/amber reflections */}
      <rect x={-1200} y={thamesY} width={W + 2400} height={ground - thamesY + 6} fill="#121E3A" stroke={INK} strokeWidth={3.5} />
      {Array.from({ length: 14 }).map((_, i) => {
        const rx = ((i * 155 + (t * 0.6) % 155) % (W + 200)) - 100;
        const ry = thamesY + 14 + (i % 4) * 14;
        return (
          <line
            key={i}
            x1={rx}
            y1={ry}
            x2={rx + 36 + Math.sin(t / 15 + i) * 14}
            y2={ry}
            stroke={isTeaDark ? '#F2B33D' : '#FFD38A'}
            strokeWidth={3}
            strokeLinecap="round"
            opacity={0.42}
          />
        );
      })}

      {/* Elizabeth Tower (Big Ben) on right flank */}
      <g transform={`translate(${towerX} ${ground})`}>
        <rect x={-38} y={-340} width={76} height={340} fill="#232B47" stroke={INK} strokeWidth={4} />
        <polygon points="-46,-340 46,-340 0,-435" fill="#1B2138" stroke={INK} strokeWidth={4} />
        <line x1={0} y1={-435} x2={0} y2={-468} stroke={INK} strokeWidth={4} />
        <DialClock cx={0} cy={-282} r={28} hour={clockH} minute={clockM} t={t} dark={false} accent={PALETTE.gold} />
      </g>

      {/* Hero Clock + Date tag on upper stage */}
      <DialClock
        cx={lay.vert ? W * 0.28 : W * 0.16}
        cy={lay.vert ? 790 : 370}
        r={lay.vert ? 64 : 68}
        hour={clockH}
        minute={clockM}
        t={t}
        label={`${dateStr} · ${String(clockH).padStart(2, '0')}:${String(clockM).padStart(2, '0')}`}
        dark={isTeaDark}
        accent={isSunrise ? PALETTE.cyan : PALETTE.gold}
      />

      {/* Embankment street lamps casting light cones */}
      {[lay.vert ? W * 0.12 : W * 0.14, lay.vert ? W * 0.68 : W * 0.71].map((lx, i) => (
        <g key={i} transform={`translate(${lx} ${ground})`}>
          <line x1={0} y1={0} x2={0} y2={-220} stroke={INK} strokeWidth={8} />
          <line x1={0} y1={0} x2={0} y2={-220} stroke="#364266" strokeWidth={3} />
          <polygon points="-14,-220 14,-220 18,-244 -18,-244" fill="#FFE39E" stroke={INK} strokeWidth={3} />
          <Cone d="M -18 -220 L 18 -220 L 110 8 L -110 8 Z" o={isTeaDark ? 0.32 : 0.18} />
          <Glow x={0} y={-232} r={140} kind="warm" o={isTeaDark ? 0.75 : 0.45} />
        </g>
      ))}

      {/* Tea-time beat S7: warm steaming teacup on embankment stone */}
      {sn === 7 ? (
        <g transform={`translate(${lay.vert ? W * 0.78 : W * 0.22} ${ground - 26})`}>
          <ellipse cx={0} cy={18} rx={36} ry={9} fill="#D9D3C7" stroke={INK} strokeWidth={3} />
          <path d="M -24 -12 L 24 -12 L 18 14 L -18 14 Z" fill={PALETTE.cream} stroke={INK} strokeWidth={3.5} />
          <path d="M 22 -6 C 34 -6 34 8 20 8" fill="none" stroke={INK} strokeWidth={3.5} />
          <path d={`M -6 ${-20 - (t % 20)} Q 4 ${-34 - (t % 20)} -4 ${-48 - (t % 20)}`} fill="none" stroke="#DCE6F5" strokeWidth={3} opacity={0.6} />
        </g>
      ) : null}

      <StageGround y={ground} fill="#181F36" rim="#A8BCE6" W={W} />
      <LightVeil
        id={`${id}veil`}
        lights={[
          [towerX, ground - 282, 260],
          [W * 0.46, ground - 160, 460],
          [lay.vert ? W * 0.28 : W * 0.16, lay.vert ? 790 : 370, 280],
        ]}
        o={isTeaDark ? 0.45 : 0.26}
      />
      <DarkGroundDust t={t} seed={203} W={W} ground={ground} o={0.42} />
    </g>
  );
};

/* 3. CLOCKPARADOX: Two clocks (sunset vs sunrise), Dec 12/21/30 cards, sliding daylight window. */
export const ClockParadoxSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const sn = parseShotNum(id);
  const lay = stageLayout(W, H, ground);
  const focus = spStr(sp, 'focus', sn === 9 || sn === 22 || sn === 53 ? 'sunset' : sn === 10 || sn === 23 ? 'sunrise' : 'both');
  const slideShift = sn === 56 || sn === 60 ? lerp(0, 68, easeInOut(p)) : sn === 10 ? 52 : sn === 9 ? 16 : 34;

  const trackW = lay.vert ? 760 : 940;
  const trackX = lay.vert ? 120 : W * 0.44;
  const trackY = lay.vert ? 680 : 285;
  const leftClockX = lay.vert ? W * 0.24 : W * 0.17;
  const rightClockX = lay.vert ? W * 0.72 : W * 0.83;
  const clockY = lay.vert ? 895 : 470;

  if (layer === 'far') {
    return (
      <g>
        <FullSky id={id} W={W} H={H} top="#070614" mid="#0E1026" bot="#171C3B" horizonY={ground} />
        <WideStars seed={301} W={W} horizonY={ground} t={t} n={85} o={0.72} />
        {/* Giant faint background clockwork ring turning slowly */}
        <g transform={`translate(${lay.vert ? W * 0.48 : W * 0.52} ${lay.vert ? 860 : 480}) rotate(${t * 0.14})`} opacity={0.14}>
          <circle r={320} fill="none" stroke="#85A2E8" strokeWidth={8} strokeDasharray="24 18" />
          <circle r={240} fill="none" stroke={PALETTE.gold} strokeWidth={4} strokeDasharray="12 22" />
        </g>
      </g>
    );
  }
  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} fill="#060712" kind="stone" t={t} />;
  }

  return (
    <g>
      <RidgeLine W={W} baseY={ground - 18} amp={44} seed={31} fill="#12162E" rim="#485B96" rimO={0.35} />

      {/* Sliding daylight window track */}
      <g transform={`translate(${trackX} ${trackY})`}>
        <rect x={0} y={0} width={trackW} height={74} rx={16} fill={PALETTE.pill} stroke={INK} strokeWidth={4} />
        <text x={24} y={44} fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.cream}>
          07:00
        </text>
        <text x={trackW - 24} y={44} textAnchor="end" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.cream}>
          17:00
        </text>
        {/* Sliding gold daylight bar shifting right */}
        <rect
          x={140 + slideShift}
          y={14}
          width={trackW - 340 - slideShift * 0.35}
          height={46}
          rx={10}
          fill={PALETTE.gold}
          stroke={INK}
          strokeWidth={3}
        />
        <text x={140 + slideShift + (trackW - 340 - slideShift * 0.35) / 2} y={44} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={20} fill={PALETTE.pill}>
          DAYLIGHT WINDOW →
        </text>
      </g>

      {/* Three Dec calendar milestone cards along upper zone */}
      {!lay.vert ? (
        <g>
          <CalendarCard cx={W * 0.44 + 130} cy={trackY + 165} w={98} h={108} month="DEC" day="12" sub="15:51" t={t} accent="#D95D48" />
          <CalendarCard cx={W * 0.44 + 340} cy={trackY + 165} w={98} h={108} month="DEC" day="21" sub="SOLSTICE" t={t + 4} accent={PALETTE.gold} />
          <CalendarCard cx={W * 0.44 + 550} cy={trackY + 165} w={98} h={108} month="DEC" day="30" sub="08:06" t={t + 8} accent="#3778C2" />
        </g>
      ) : null}

      {/* Twin Hero Clocks: Sunrise (left) vs Sunset (right) */}
      <g opacity={focus === 'sunset' ? 0.52 : 1}>
        <DialClock
          cx={leftClockX}
          cy={clockY}
          r={lay.vert ? 72 : 84}
          hour={8}
          minute={sn === 10 || sn === 23 ? 6 : 3}
          t={t}
          label={sn === 10 || sn === 23 ? 'SUNRISE 08:06' : 'SUNRISE 08:03'}
          dark
          accent={PALETTE.cyan}
        />
      </g>
      <g opacity={focus === 'sunrise' ? 0.52 : 1}>
        <DialClock
          cx={rightClockX}
          cy={clockY}
          r={lay.vert ? 72 : 84}
          hour={15}
          minute={sn === 9 || sn === 22 || sn === 53 ? 51 : 53}
          t={t}
          label={sn === 9 || sn === 22 ? 'SUNSET 15:51' : 'SUNSET 15:53'}
          dark={false}
          accent={PALETTE.orange}
        />
      </g>

      <StageGround y={ground} fill="#101326" rim="#8EA6DF" W={W} />
      <LightVeil
        id={`${id}veil`}
        lights={[
          [leftClockX, clockY, 320],
          [rightClockX, clockY, 320],
          [W * 0.46, ground - 160, 480],
        ]}
        o={0.4}
      />
      <DarkGroundDust t={t} seed={305} W={W} ground={ground} o={0.42} />
    </g>
  );
};

/* 4. SOLSTICENIGHT: Earth tilted max away at 20:50, Sun long set below horizon, moon glow. */
export const SolsticeNightSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const sn = parseShotNum(id);
  const lay = stageLayout(W, H, ground);
  const horizonY = ground - 55;
  const globeX = lay.heroX;
  const globeY = lay.vert ? 820 : 410;

  if (layer === 'far') {
    return (
      <g>
        <FullSky id={id} W={W} H={H} top="#050510" mid="#0B0F26" bot="#151B3B" horizonY={horizonY} />
        <WideStars seed={401} W={W} horizonY={horizonY} t={t} n={120} o={0.9} />
        <Moon x={lay.vert ? W * 0.78 : W * 0.16} y={lay.vert ? 720 : 310} r={44} bloom={1.1} />
      </g>
    );
  }
  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} fill="#050610" kind="pine" t={t} />;
  }

  return (
    <g>
      <RidgeLine W={W} baseY={horizonY + 18} amp={48} seed={42} fill="#0F142C" rim="#6A80BF" rimO={0.4} />

      {/* Subterranean ghosted Sun far below the horizon (long set) */}
      <g transform={`translate(${lay.vert ? W * 0.25 : W * 0.22} ${ground + 45})`} opacity={0.42}>
        <circle cx={0} cy={0} r={34} fill="none" stroke={PALETTE.orange} strokeWidth={3.5} strokeDasharray="8 7" />
        <Glow x={0} y={-20} r={140} kind="red" o={0.35} />
      </g>
      <text
        x={lay.vert ? W * 0.25 : W * 0.22}
        y={ground + 26}
        textAnchor="middle"
        fontFamily={FONTS.ui}
        fontSize={18}
        fill={PALETTE.orange}
      >
        SUN 5h BELOW
      </text>

      {/* Tilted Earth at maximum lean + 20:50 Solstice Clock */}
      <EarthGlobe id={id} cx={globeX} cy={globeY} r={lay.vert ? 84 : 96} tiltDeg={23.5} sunFrom="right" t={t} />
      <DialClock
        cx={lay.vert ? W * 0.22 : W * 0.2}
        cy={lay.vert ? 920 : 570}
        r={58}
        hour={20}
        minute={50}
        t={t}
        label={sn === 12 || sn === 134 ? 'SET 5h AGO' : 'SOLSTICE 20:50'}
        dark
        accent={PALETTE.gold}
      />

      <StageGround y={ground} fill="#0B0F20" rim="#B2C4ED" W={W} />
      <LightVeil
        id={`${id}veil`}
        lights={[
          [globeX, globeY, 360],
          [W * 0.45, ground - 160, 480],
        ]}
        o={0.42}
      />
      <DarkGroundDust t={t} seed={404} W={W} ground={ground} o={0.45} />
    </g>
  );
};

/* 5. SUMMERDAY: Bright blue sky, high sun, long 16h38m arc, green park, outdoor dinner table. */
export const SummerdaySet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const sn = parseShotNum(id);
  const lay = stageLayout(W, H, ground);
  const isDinner = spStr(sp, 'mode') === 'dinner' || sn === 16;
  const isSteep = sn === 30 || sn === 46;
  const sunU = lerp(0.28, 0.72, easeInOut(p));
  const arcBase = lay.vert ? 1010 : ground - 130;
  const sunPt = smoothArcPt(lay.arcCx, arcBase, lay.arcRx, lay.vert ? 260 : 340, isSteep ? 0.5 : sunU);

  if (layer === 'far') {
    return (
      <g>
        <FullSky id={id} W={W} H={H} top="#1B64C2" mid="#4CA6E8" bot="#B3E6FC" horizonY={ground} />
        <SunOrb x={sunPt.x} y={sunPt.y} r={48} t={t} glowO={0.78} rayO={0.2} color="#FFE066" />
        <HorizonBand id={id} W={W} y={ground - 60} h={180} color="#FFF0B8" o={0.32} />
      </g>
    );
  }
  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} fill="#164A37" kind="leaf" t={t} />;
  }

  return (
    <g>
      {/* Rolling green hills */}
      <RidgeLine W={W} baseY={ground - 25} amp={88} seed={52} fill="#257054" rim="#95EBAC" rimO={0.5} />
      <RidgeLine W={W} baseY={ground} amp={44} seed={59} fill="#2D8463" rim="#B9F5B0" rimO={0.55} />

      {/* Soaring high 16h 38m Summer Sun Arc */}
      <path d={arcPathD(lay.arcCx, arcBase, lay.arcRx, lay.vert ? 260 : 340)} fill="none" stroke="#FFF1A8" strokeWidth={4} strokeDasharray="10 8" opacity={0.8} />
      {sn === 15 ? (
        <g>
          <DialClock cx={lay.arcCx - lay.arcRx + 30} cy={arcBase - 20} r={42} hour={4} minute={43} t={t} label="04:43" accent={PALETTE.gold} />
          <DialClock cx={lay.arcCx + lay.arcRx - 30} cy={arcBase - 20} r={42} hour={21} minute={21} t={t} label="21:21" accent={PALETTE.orange} />
        </g>
      ) : null}

      {/* Steep concentrated summer sunbeams for S30 / S46 */}
      {isSteep ? (
        <g>
          <Shaft d={`M ${sunPt.x - 45} ${sunPt.y + 30} L ${sunPt.x + 45} ${sunPt.y + 30} L ${sunPt.x + 150} ${ground} L ${sunPt.x - 150} ${ground} Z`} o={0.42} />
          <Cone d={`M ${sunPt.x - 30} ${sunPt.y + 20} L ${sunPt.x + 30} ${sunPt.y + 20} L ${sunPt.x + 90} ${ground} L ${sunPt.x - 90} ${ground} Z`} o={0.28} />
        </g>
      ) : null}

      {/* Park trees & summer dinner table on the flank */}
      {[lay.vert ? W * 0.14 : W * 0.12, lay.vert ? W * 0.84 : W * 0.88].map((tx, i) => (
        <g key={i} transform={`translate(${tx} ${ground})`}>
          <rect x={-10} y={-110} width={20} height={110} fill="#5C3D2E" stroke={INK} strokeWidth={3.5} />
          <circle cx={0} cy={-145} r={58} fill="#2B8E64" stroke={INK} strokeWidth={3.8} />
          <circle cx={-16} cy={-165} r={34} fill="#3DAE7D" />
        </g>
      ))}

      {isDinner || sn === 14 ? (
        <g transform={`translate(${lay.vert ? W * 0.78 : W * 0.78} ${ground})`}>
          <rect x={-64} y={-68} width={128} height={14} rx={5} fill="#8C583A" stroke={INK} strokeWidth={3.5} />
          <line x1={-46} y1={-54} x2={-52} y2={0} stroke={INK} strokeWidth={7} />
          <line x1={46} y1={-54} x2={52} y2={0} stroke={INK} strokeWidth={7} />
          {/* Plates and warm pitcher in full daylight */}
          <ellipse cx={-28} cy={-70} rx={18} ry={5} fill={PALETTE.cream} stroke={INK} strokeWidth={2.5} />
          <ellipse cx={28} cy={-70} rx={18} ry={5} fill={PALETTE.cream} stroke={INK} strokeWidth={2.5} />
          <rect x={-6} y={-94} width={14} height={26} rx={4} fill={PALETTE.gold} stroke={INK} strokeWidth={2.5} />
        </g>
      ) : null}

      <StageGround y={ground} fill="#246E4E" rim="#C6F7A8" W={W} />
      <LightVeil id={`${id}veil`} lights={[[W * 0.5, ground - 260, 720]]} o={0.14} />
      <DarkGroundDust t={t} seed={505} W={W} ground={ground} o={0.35} />
    </g>
  );
};

/* 6. TILT: 23.5-deg tilted Earth globe, parallel solar rays from right, angle gauge. */
export const TiltSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const sn = parseShotNum(id);
  const lay = stageLayout(W, H, ground);
  const tiltDeg = spNum(sp, 'tilt', sn === 25 ? lerp(0, 23.5, easeOut(p)) : 23.5);
  const sunFrom = sn === 30 ? 'left' : 'right';
  const gx = lay.heroX;
  const gy = lay.vert ? 830 : 445;
  const r = lay.vert ? 116 : 128;

  if (layer === 'far') {
    return (
      <g>
        <FullSky id={id} W={W} H={H} top="#060512" mid="#0B0E24" bot="#141838" horizonY={ground} />
        <WideStars seed={601} W={W} horizonY={ground} t={t} n={110} o={0.85} />
        <Glow x={W * 0.96} y={gy} r={340} kind="warm" o={0.42} />
      </g>
    );
  }
  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} fill="#050610" kind="stone" t={t} />;
  }

  return (
    <g>
      {/* Parallel incoming golden solar rays from right */}
      {[-120, -60, 0, 60, 120].map((dy, i) => {
        const y = gy + dy;
        const pulseX = ((t * 3 + i * 28) % 120) - 60;
        return (
          <g key={i} opacity={0.7}>
            <line x1={W + 100} y1={y} x2={gx + r + 30} y2={y} stroke="#FFD36E" strokeWidth={3.5} strokeDasharray="24 16" />
            <circle cx={gx + r + 70 + pulseX} cy={y} r={4} fill="#FFF2B2" />
          </g>
        );
      })}

      {/* Tilted Earth */}
      <EarthGlobe id={id} cx={gx} cy={gy} r={r} tiltDeg={tiltDeg} sunFrom={sunFrom} t={t} showAngle />

      {/* 23.5 deg angle readout chip */}
      <g transform={`translate(${gx} ${gy - r - 64})`}>
        <rect x={-78} y={-20} width={156} height={38} rx={10} fill={PALETTE.pill} stroke={PALETTE.gold} strokeWidth={3} />
        <text y={7} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={22} fill={PALETTE.gold}>
          {tiltDeg.toFixed(1)}° TILT
        </text>
      </g>

      {/* Slant spread vs concentrated highlight for S36 / S42 / S48 */}
      {sn === 36 || sn === 42 || sn === 48 ? (
        <g transform={`translate(${gx - r - 110} ${gy - 40})`}>
          <rect x={-80} y={-22} width={160} height={44} rx={10} fill={PALETTE.pill} stroke={PALETTE.sky} strokeWidth={3} />
          <text y={7} textAnchor="middle" fontFamily={FONTS.ui} fontSize={19} fill={PALETTE.sky}>
            WINTER AWAY
          </text>
        </g>
      ) : null}

      {/* Compromise dial for S130 / S131 */}
      {sn === 130 || sn === 131 ? (
        <g transform={`translate(${lay.leftX + 30} ${lay.vert ? 830 : 420})`}>
          <rect x={-70} y={-50} width={140} height={100} rx={14} fill={PALETTE.pill} stroke={PALETTE.cyan} strokeWidth={3.5} />
          <text y={-10} textAnchor="middle" fontFamily={FONTS.ui} fontSize={16} fill={PALETTE.cream}>
            GOLDILOCKS
          </text>
          <text y={26} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={28} fill={PALETTE.gold}>
            23.5°
          </text>
        </g>
      ) : null}

      <StageGround y={ground} fill="#0B0E20" rim="#6A85C9" W={W} />
      <LightVeil id={`${id}veil`} lights={[[gx, gy, 380], [W * 0.45, ground - 160, 480]]} o={0.36} />
      <DarkGroundDust t={t} seed={606} W={W} ground={ground} o={0.45} />
    </g>
  );
};

/* 7. ORBIT: 4 seasonal Earth positions around central Sun, all axes locked parallel. */
export const OrbitSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const sn = parseShotNum(id);
  const lay = stageLayout(W, H, ground);
  const cx = lay.vert ? W * 0.48 : W * 0.72;
  const cy = lay.vert ? 840 : 440;
  const rx = lay.vert ? 270 : 320;
  const ry = lay.vert ? 130 : 155;
  const stations: [number, string, 'left' | 'right'][] = [
    [Math.PI, 'JUN', 'right'],
    [-Math.PI / 2, 'SEP', 'right'],
    [0, 'DEC', 'left'],
    [Math.PI / 2, 'MAR', 'left'],
  ];
  const travelAng = lerp(Math.PI, 0, easeInOut(p));

  if (layer === 'far') {
    return (
      <g>
        <FullSky id={id} W={W} H={H} top="#050510" mid="#090C20" bot="#121736" horizonY={ground} />
        <WideStars seed={701} W={W} horizonY={ground} t={t} n={115} o={0.88} />
      </g>
    );
  }
  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} fill="#050610" kind="stone" t={t} />;
  }

  return (
    <g>
      {/* Elliptical orbit path */}
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke="#5368A6" strokeWidth={3.5} strokeDasharray="12 10" />
      <SunOrb x={cx} y={cy} r={42} t={t} glowO={0.75} rayO={0.14} />

      {/* 4 Earths with identical +23.5 deg parallel axis tilt */}
      {stations.map(([ang, lbl, side], i) => {
        const ex = cx + Math.cos(ang) * rx;
        const ey = cy + Math.sin(ang) * ry;
        return (
          <g key={i}>
            <EarthGlobe id={`${id}st${i}`} cx={ex} cy={ey} r={34} tiltDeg={23.5} sunFrom={side} t={t + i * 7} showAngle={false} showEquator={false} />
            <text x={ex} y={ey + 62} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={18} fill={lbl === 'DEC' ? PALETTE.gold : PALETTE.cream}>
              {lbl}
            </text>
          </g>
        );
      })}

      {/* S29 animated active marker gliding along the ellipse */}
      {sn === 29 ? (
        <circle
          cx={cx + Math.cos(travelAng) * rx}
          cy={cy + Math.sin(travelAng) * ry}
          r={10 + pulse(t, 16, 0, 4)}
          fill="none"
          stroke={PALETTE.gold}
          strokeWidth={4}
        />
      ) : null}

      <StageGround y={ground} fill="#0B0D1E" rim="#6A87D1" W={W} />
      <LightVeil id={`${id}veil`} lights={[[cx, cy, 420], [W * 0.44, ground - 160, 460]]} o={0.36} />
      <DarkGroundDust t={t} seed={707} W={W} ground={ground} o={0.45} />
    </g>
  );
};

/* 8. LOWARC: Low SE-to-SW sun arc skimming rooftops, slanted spread rays, long shadows. */
export const LowArcSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const sn = parseShotNum(id);
  const lay = stageLayout(W, H, ground);
  const roofY = lay.vert ? 1030 : ground - 85;
  const sunU = sn === 34 ? lerp(0.15, 0.85, easeInOut(p)) : sn === 111 ? 0.5 : lerp(0.32, 0.68, easeInOut(p));
  const arcRx = lay.vert ? 320 : 420;
  const arcRy = lay.vert ? 105 : 120;
  const sunPt = smoothArcPt(lay.arcCx, roofY, arcRx, arcRy, sunU);

  if (layer === 'far') {
    return (
      <g>
        <FullSky id={id} W={W} H={H} top="#182542" mid="#344B73" bot="#7D91AD" horizonY={roofY} />
        <WideStars seed={801} W={W} horizonY={roofY} t={t} n={32} o={0.4} />
        <HorizonBand id={id} W={W} y={roofY} h={160} color="#E6BA7A" o={0.28} />
      </g>
    );
  }
  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} fill="#0F1426" kind="city" t={t} />;
  }

  return (
    <g>
      <RooftopRow W={W} ground={roofY + 25} seed={812} fill="#1B243D" snowCap lit={0.45} maxH={64} />

      {/* Ghosted high summer arc for contrast */}
      <path d={arcPathD(lay.arcCx, roofY, arcRx, lay.vert ? 260 : 350)} fill="none" stroke="#9DB9E8" strokeWidth={2.5} strokeDasharray="8 10" opacity={0.38} />
      {/* Low winter arc SE -> SW */}
      <path d={arcPathD(lay.arcCx, roofY, arcRx, arcRy)} fill="none" stroke={PALETTE.gold} strokeWidth={4} />
      <SunOrb x={sunPt.x} y={sunPt.y} r={32} t={t} glowO={0.72} rayO={0.14} />

      {/* Slanted spread beam cone */}
      <Cone d={`M ${sunPt.x - 16} ${sunPt.y + 18} L ${sunPt.x + 16} ${sunPt.y + 18} L ${sunPt.x - 420} ${ground} L ${sunPt.x - 90} ${ground} Z`} o={0.26} />

      {/* Compass markers SE and SW */}
      <text x={lay.arcCx - arcRx} y={roofY + 34} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={22} fill={PALETTE.gold}>
        SE
      </text>
      <text x={lay.arcCx + arcRx} y={roofY + 34} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={22} fill={PALETTE.orange}>
        SW
      </text>

      {/* Spread-thin comparison widget for S35 / S45 / S47 */}
      {sn === 35 || sn === 45 || sn === 47 ? (
        <g transform={`translate(${lay.vert ? W * 0.25 : W * 0.16} ${lay.vert ? 750 : 370})`}>
          <rect x={-95} y={-55} width={190} height={110} rx={14} fill={PALETTE.pill} stroke={PALETTE.gold} strokeWidth={3.5} />
          <polygon points="-15,-34 15,-34 64,20 -64,20" fill="#FFE07A" opacity={0.35} />
          <text y={38} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.cream}>
            SPREAD THIN
          </text>
        </g>
      ) : null}

      <StageGround y={ground} fill="#192238" rim="#D0DEF5" W={W} />
      <LightVeil id={`${id}veil`} lights={[[sunPt.x, sunPt.y, 420], [W * 0.48, ground - 160, 480]]} o={0.26} />
      <DarkGroundDust t={t} seed={808} W={W} ground={ground} o={0.4} />
    </g>
  );
};
