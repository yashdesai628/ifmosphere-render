import React from 'react';
import { clamp, lerp, easeOut, rnd } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { DuskSky, Stars, Rays } from '../../engine/kit';
import { GroundPlane, PALETTE, FONTS } from '../../brand';
import type { SetProps } from './render';
import {
  INK,
  DEEP_NAVY,
  hashId,
  isShot,
  spBool,
  spNum,
  skyBox,
  heroLayout,
  DeepSkyFar,
  MoonOrb,
  MeteorStreaks,
  LittleDipperGraph,
  SnowHills,
  PineEdges,
  CozyHouse,
  CounterCard,
  VeilAndDust,
} from './sets-kit';

/** 17. solstice: Winter dusk, tiny low sun arc, longest night ratio bar, Dec 21 badge. */
export const SolsticeSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const seed = hashId(id);
  const { vert, hxR, hyR } = heroLayout(W, H, ground);
  const box = skyBox(W, H);
  const sunX = vert ? 0.28 * W : 0.22 * W;
  const sunY = ground - (vert ? 88 : 74);
  const nightFill = lerp(0.15, 1, easeOut(clamp(p / 0.7)));

  if (layer === 'far') {
    return (
      <g>
        <DuskSky id={`${id}dusk`} x0={box.x0} y0={box.y0} w={box.w} h={box.h} horizonY={ground} />
        <Stars seed={seed} x0={-0.35 * W} y0={-0.35 * H} w={1.7 * W} h={ground * 0.75} t={t} n={56} o={0.42} />
        <Rays x={sunX} y={sunY} t={t} len={Math.max(W, H) * 1.1} color="#FFD294" o={0.14} />
      </g>
    );
  }

  if (layer === 'mid') {
    return (
      <g>
        {/* Tiny low sun barely clearing horizon along a short winter arc */}
        <path
          d={`M ${sunX - 130} ${ground + 10} Q ${sunX} ${sunY - 68} ${sunX + 130} ${ground + 10}`}
          fill="none"
          stroke="#FFD294"
          strokeWidth={2.5}
          strokeDasharray="8 8"
          opacity={0.62}
        />
        <Glow x={sunX} y={sunY} r={110} kind="warm" o={0.65} />
        <circle cx={sunX} cy={sunY} r={22} fill="#FFE09E" stroke={INK} strokeWidth={3.5} />

        <SnowHills W={W} ground={ground} backFill="#1C1A3B" midFill="#24224A" groundFill="#2A2854" rimColor="#FFB15A" />

        {/* DEC 21 Solstice Day vs Night Bar Card */}
        <g transform={`translate(${hxR} ${vert ? hyR + 24 : hyR}) scale(${vert ? 0.88 : 0.96})`}>
          <Glow x={0} y={0} r={130} kind="cool" o={0.32} />
          <rect x={-148} y={-76} width={296} height={152} rx={20} fill="#141833" stroke={INK} strokeWidth={4} />
          <rect x={-144} y={-72} width={288} height={144} rx={16} fill="none" stroke={PALETTE.gold} strokeWidth={2.5} />
          <text x={0} y={-40} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={24} fill={PALETTE.gold} letterSpacing={2.5}>
            DEC 21 · SOLSTICE
          </text>
          {/* Short Day vs Long Night split bar */}
          <rect x={-122} y={-12} width={244} height={32} rx={8} fill="#0A0D1E" stroke={INK} strokeWidth={2.5} />
          <rect x={-120} y={-10} width={72} height={28} rx={6} fill={PALETTE.orange} />
          <rect x={-44} y={-10} width={164 * nightFill} height={28} rx={6} fill="#36549E" />
          <text x={-84} y={48} textAnchor="middle" fontFamily={FONTS.ui} fontSize={17} fill={PALETTE.orange}>
            8H DAY
          </text>
          <text x={42} y={48} textAnchor="middle" fontFamily={FONTS.ui} fontSize={17} fill={PALETTE.sky}>
            16H LONGEST NIGHT
          </text>
        </g>

        <VeilAndDust id={id} lights={[[sunX, sunY, 440], [hxR, hyR, 440]]} veil={0.32} t={t} W={W} H={H} seed={seed + 11} dustCount={36} dustOpacity={0.55} />
      </g>
    );
  }

  return <PineEdges W={W} H={H} ground={ground} t={t} fill="#0C0A1C" rim="#FFB478" />;
};

/** 18. christmaseve: Cozy snowy houses with warm glowing windows & holiday lights; ignored meteors above. */
export const ChristmasEveSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const seed = hashId(id);
  const { vert, hxR, hyR } = heroLayout(W, H, ground);
  const leftHouseX = vert ? 0.14 * W : 0.14 * W;
  const rightHouseX = vert ? 0.86 * W : 0.84 * W;

  if (layer === 'far') {
    return (
      <DeepSkyFar
        id={id}
        t={t}
        W={W}
        H={H}
        ground={ground}
        seed={seed}
        topColor="#08091C"
        midColor="#111A3B"
        horizonColor="#22305E"
        starCount={95}
        starOpacity={0.78}
        rays={{ x: hxR + 60, y: hyR - 40, color: '#DCE8FF', o: 0.13 }}
      />
    );
  }

  if (layer === 'mid') {
    return (
      <g>
        <SnowHills W={W} ground={ground} backFill="#141C38" midFill="#1C274C" groundFill="#25335E" rimColor="#E8F0FF" />

        {/* Near-full Moon watching quietly */}
        <MoonOrb uid={`${id}xm`} x={vert ? 0.7 * W : 0.77 * W} y={vert ? 0.36 * H : 0.3 * H} r={vert ? 85 : 98} t={t} phase={0.92} glow={0.72} />

        {/* Unnoticed golden meteors streaking high above the busy houses */}
        <MeteorStreaks
          uid={`${id}xms`}
          rx={vert ? 0.32 * W : 0.38 * W}
          ry={vert ? 0.34 * H : 0.24 * H}
          t={t}
          seed={seed + 7}
          count={6}
          minDist={50}
          maxDist={vert ? 400 : 480}
          angleMin={15}
          angleMax={155}
          bright={0.78}
          tailLen={115}
        />

        {/* Cozy glowing winter houses flanking Pip */}
        <CozyHouse x={leftHouseX} y={ground + 4} scale={vert ? 0.72 : 0.92} t={t} seed={seed + 3} />
        <CozyHouse x={rightHouseX} y={ground + 4} scale={vert ? 0.7 : 0.88} t={t} seed={seed + 9} />

        <VeilAndDust
          id={id}
          lights={[[leftHouseX, ground - 70, 320], [rightHouseX, ground - 70, 320], [0.72 * W, 0.32 * H, 420]]}
          veil={0.32}
          t={t}
          W={W}
          H={H}
          seed={seed + 17}
          dustCount={38}
          dustOpacity={0.58}
        />
      </g>
    );
  }

  return <PineEdges W={W} H={H} ground={ground} t={t} fill="#090814" rim="#E0EAFF" />;
};

/** 19. watchguide: House/pine physically blocking bright Moon on right, dark north sky left, cozy blanket & thermos. */
export const WatchGuideSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const seed = hashId(id);
  const { vert, hxL, hyL } = heroLayout(W, H, ground);
  const noPhone = spBool(sp, 'noPhone', isShot(id, 'S103'));
  const adapt20 = spBool(sp, 'adapt20', isShot(id, 'S102'));
  const blockX = vert ? 0.76 * W : 0.8 * W;
  const moonX = blockX + (vert ? 54 : 68);
  const moonY = vert ? 0.43 * H : 0.4 * H;
  const dipperX = vert ? 0.33 * W : 0.34 * W;
  const dipperY = vert ? 0.36 * H : 0.33 * H;

  if (layer === 'far') {
    return (
      <DeepSkyFar
        id={id}
        t={t}
        W={W}
        H={H}
        ground={ground}
        seed={seed}
        topColor={DEEP_NAVY}
        midColor="#0E1532"
        horizonColor="#1E2B54"
        starCount={120}
        starOpacity={0.86}
        rays={{ x: moonX, y: moonY, color: '#DCE8FF', o: 0.14 }}
      />
    );
  }

  if (layer === 'mid') {
    const adaptPct = lerp(0.15, 1, easeOut(clamp(p / 0.75)));
    return (
      <g>
        <SnowHills W={W} ground={ground} backFill="#111830" midFill="#172242" groundFill="#1E2B50" rimColor="#B8CEFA" />

        {/* Moon peeking behind blocker house/tree so glare is physically masked */}
        <MoonOrb uid={`${id}wgm`} x={moonX} y={moonY} r={vert ? 115 : 132} t={t} phase={0.92} glow={0.88} />

        {/* Dark blocking gable & tall pine silhouette in front of the Moon */}
        <g transform={`translate(${blockX} ${ground + 4})`}>
          <rect x={-95} y={vert ? -330 : -360} width={180} height={365} fill="#0F1326" stroke={INK} strokeWidth={4} />
          <polygon points={`-118,${vert ? -330 : -360} -5,${vert ? -460 : -500} 108,${vert ? -330 : -360}`} fill="#0C0F20" stroke={INK} strokeWidth={4} />
          <line x1={-5} y1={vert ? -460 : -500} x2={108} y2={vert ? -330 : -360} stroke="#DCE8FF" strokeWidth={4} opacity={0.7} />
          <text x={-5} y={vert ? -280 : -310} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.sky} letterSpacing={2}>
            BLOCK GLARE
          </text>
        </g>

        {/* Protected dark sky patch north with crisp Little Dipper & meteors */}
        <LittleDipperGraph cx={dipperX} cy={dipperY} scale={vert ? 0.78 : 0.9} t={t} highlightKochab />
        <MeteorStreaks
          uid={`${id}wgs`}
          rx={dipperX + 95}
          ry={dipperY - 15}
          t={t}
          seed={seed + 5}
          count={6}
          minDist={55}
          maxDist={380}
          angleMin={45}
          angleMax={165}
          bright={0.88}
          tailLen={115}
        />

        {/* Cozy stargazing thermos & wool blanket beside Pip */}
        <g transform={`translate(${vert ? 0.14 * W : 0.16 * W} ${ground})`}>
          {/* Rolled red/plum blanket */}
          <ellipse cx={-26} cy={-16} rx={36} ry={18} fill="#9C4256" stroke={INK} strokeWidth={3.5} />
          <ellipse cx={-54} cy={-16} rx={10} ry={16} fill="#C7697D" stroke={INK} strokeWidth={3} />
          {/* Teal thermos flask with rising steam */}
          <rect x={22} y={-52} width={22} height={50} rx={5} fill="#2FB7A6" stroke={INK} strokeWidth={3.5} />
          <rect x={24} y={-64} width={18} height={14} rx={3} fill="#E7EEFC" stroke={INK} strokeWidth={3} />
          {[0, 1].map((i) => {
            const u = (((t * 0.03 + i * 0.5) % 1) + 1) % 1;
            return <circle key={i} cx={33 + Math.sin(t / 10 + i) * 6} cy={-74 - u * 34} r={5 + u * 4} fill="#DCE8FF" opacity={0.42 * (1 - u)} />;
          })}
        </g>

        {/* Beat-specific indicator card (20 MIN dark adapt or NO PHONE) */}
        {adapt20 ? (
          <g transform={`translate(${hxL} ${vert ? hyL + 75 : hyL + 10})`}>
            <rect x={-105} y={-44} width={210} height={88} rx={16} fill="#12162E" stroke={PALETTE.cyan} strokeWidth={3} />
            <text x={0} y={-10} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.cyan} letterSpacing={2}>
              EYES ADAPT
            </text>
            <rect x={-80} y={8} width={160} height={16} rx={6} fill="#1F284A" />
            <rect x={-80} y={8} width={160 * adaptPct} height={16} rx={6} fill={PALETTE.cyan} />
          </g>
        ) : null}
        {noPhone ? (
          <g transform={`translate(${hxL} ${vert ? hyL + 75 : hyL + 10})`}>
            <rect x={-26} y={-42} width={52} height={84} rx={9} fill="#222B4D" stroke={INK} strokeWidth={3.5} />
            <rect x={-20} y={-32} width={40} height={60} rx={4} fill="#88D8FF" opacity={0.6 + 0.3 * Math.sin(t / 8)} />
            <circle cx={0} cy={0} r={48} fill="none" stroke={PALETTE.red} strokeWidth={7} />
            <line x1={-34} y1={-34} x2={34} y2={34} stroke={PALETTE.red} strokeWidth={7} strokeLinecap="round" />
            <text x={0} y={74} textAnchor="middle" fontFamily={FONTS.ui} fontSize={19} fill={PALETTE.red} letterSpacing={2}>
              NO PHONE
            </text>
          </g>
        ) : null}

        <VeilAndDust id={id} lights={[[dipperX, dipperY, 460], [moonX, moonY, 360]]} veil={0.36} t={t} W={W} H={H} seed={seed + 23} dustCount={32} dustOpacity={0.5} />
      </g>
    );
  }

  return <PineEdges W={W} H={H} ground={ground} t={t} fill="#070611" rim="#7C9EE0" />;
};

/** 20. bigpic: Dramatic split sky — Moon glare left vs dark meteor sky right, Little Bear above. */
export const BigPicSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const seed = hashId(id);
  const { vert, hxL, hyL, hxR, hyR } = heroLayout(W, H, ground);
  const splitX = 0.5 * W;
  const box = skyBox(W, H);
  const pulse = 0.65 + 0.35 * Math.sin(t / 12);

  if (layer === 'far') {
    return (
      <g>
        {/* Left: glaring moonlit sky; Right: deep dark navy Ursid sky */}
        <rect x={box.x0} y={box.y0} width={splitX - box.x0} height={box.h} fill="#253660" />
        <rect x={splitX} y={box.y0} width={box.x0 + box.w - splitX} height={box.h} fill={DEEP_NAVY} />
        <Stars seed={seed} x0={splitX + 20} y0={-0.35 * H} w={0.85 * W} h={ground + 0.4 * H} t={t} n={85} o={0.9} />
        <Stars seed={seed + 5} x0={-0.35 * W} y0={-0.35 * H} w={0.8 * W} h={ground + 0.4 * H} t={t} n={24} o={0.28} />
      </g>
    );
  }

  if (layer === 'mid') {
    return (
      <g>
        {/* Split ground plane */}
        <rect x={-1200} y={ground} width={splitX + 1200} height={2400} fill="#2B3C68" />
        <rect x={splitX} y={ground} width={3200} height={2400} fill="#141C36" />
        <line x1={-1200} y1={ground} x2={3200} y2={ground} stroke="#D5E2FF" strokeWidth={3.5} opacity={0.65} />

        {/* Glowing gold vertical split divider */}
        <line x1={splitX} y1={-400} x2={splitX} y2={ground + 40} stroke={PALETTE.gold} strokeWidth={3.5} strokeDasharray="12 10" opacity={0.65 * pulse} />

        {/* Left side: Bright Moon glare + sleep contrast */}
        <MoonOrb uid={`${id}bpm`} x={hxL + (vert ? 16 : 30)} y={vert ? hyL + 10 : hyL} r={vert ? 102 : 122} t={t} phase={0.95} glow={0.95} />
        <text x={hxL + (vert ? 16 : 30)} y={(vert ? hyL + 10 : hyL) + (vert ? 138 : 162)} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={PALETTE.sky} letterSpacing={2.5}>
          MOON GLARE
        </text>

        {/* Right side: Dark sky with Little Bear + crisp gold meteor streaks */}
        <LittleDipperGraph cx={hxR + (vert ? 10 : -10)} cy={vert ? hyR - 20 : hyR - 25} scale={vert ? 0.68 : 0.78} t={t} highlightKochab />
        <MeteorStreaks
          uid={`${id}bps`}
          rx={hxR + 40}
          ry={vert ? hyR - 30 : hyR - 35}
          t={t}
          seed={seed + 11}
          count={8}
          minDist={45}
          maxDist={360}
          angleMin={35}
          angleMax={155}
          bright={0.95}
          tailLen={115}
        />
        <text x={hxR} y={(vert ? hyR : hyR) + (vert ? 128 : 138)} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={PALETTE.gold} letterSpacing={2.5}>
          CHASE THE 10
        </text>

        <VeilAndDust id={id} lights={[[hxL, hyL, 480], [hxR, hyR, 480]]} veil={0.28} t={t} W={W} H={H} seed={seed + 29} dustCount={34} dustOpacity={0.5} />
      </g>
    );
  }

  return <PineEdges W={W} H={H} ground={ground} t={t} fill="#080714" rim="#9FB9F2" />;
};

/** 21. counting: Big animated counter cards (5-10, 10 vs 120 vs 169, 6-min clock slices, 9 yrs vs 1 storm). */
export const CountingSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const seed = hashId(id);
  const { vert, hxR, hyR } = heroLayout(W, H, ground);
  const cx = vert ? 0.5 * W : hxR - 30;
  const cy = vert ? 0.42 * H : hyR + 10;

  const isRange = isShot(id, 'S3', 'S5');
  const isClockPeak = isShot(id, 'S17');
  const isCompare = isShot(id, 'S30');
  const isNinety = isShot(id, 'S68');
  const isUnderOne = isShot(id, 'S88');
  const isSixMin = isShot(id, 'S112');
  const isNineVsOne = isShot(id, 'S129');
  const nVal = spNum(sp, 'n', isNinety ? 90 : isUnderOne ? 1 : 10);

  if (layer === 'far') {
    return (
      <DeepSkyFar
        id={id}
        t={t}
        W={W}
        H={H}
        ground={ground}
        seed={seed}
        topColor="#080716"
        midColor="#0E142E"
        horizonColor="#182247"
        starCount={85}
        starOpacity={0.75}
      />
    );
  }

  if (layer === 'mid') {
    const prog = easeOut(clamp(p / 0.7));
    return (
      <g>
        <SnowHills W={W} ground={ground} backFill="#111730" midFill="#172040" groundFill="#1E284D" rimColor="#E2CA88" />

        {isCompare ? (
          <g transform={`translate(${cx} ${cy}) scale(${vert ? 0.92 : 1})`}>
            <Glow x={0} y={0} r={165} kind="warm" o={0.35} />
            <rect x={-175} y={-110} width={350} height={220} rx={20} fill="#12162E" stroke={INK} strokeWidth={4} />
            {/* 10 vs 120 bar comparison */}
            <rect x={-95} y={70 - 22 * prog} width={68} height={22 * prog} rx={6} fill={PALETTE.gold} stroke={INK} strokeWidth={3} />
            <text x={-61} y={38} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={28} fill={PALETTE.gold}>
              10
            </text>
            <text x={-61} y={96} textAnchor="middle" fontFamily={FONTS.ui} fontSize={17} fill={PALETTE.cream}>
              URSIDS
            </text>

            <rect x={27} y={70 - 140 * prog} width={68} height={140 * prog} rx={6} fill={PALETTE.orange} stroke={INK} strokeWidth={3} />
            <text x={61} y={-78} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={28} fill={PALETTE.orange}>
              120
            </text>
            <text x={61} y={96} textAnchor="middle" fontFamily={FONTS.ui} fontSize={17} fill={PALETTE.cream}>
              GEMINIDS
            </text>
          </g>
        ) : isNineVsOne ? (
          <g transform={`translate(${cx} ${cy}) scale(${vert ? 0.9 : 1})`}>
            <Glow x={0} y={0} r={165} kind="warm" o={0.35} />
            <rect x={-185} y={-105} width={370} height={210} rx={20} fill="#12162E" stroke={INK} strokeWidth={4} />
            <text x={0} y={-72} textAnchor="middle" fontFamily={FONTS.ui} fontSize={19} fill={PALETTE.cream} letterSpacing={2}>
              9 QUIET YEARS · 1 STORM
            </text>
            {Array.from({ length: 10 }).map((_, i) => {
              const isStorm = i === 9;
              const h = (isStorm ? 128 : 14) * prog;
              return (
                <rect
                  key={i}
                  x={-152 + i * 31}
                  y={72 - h}
                  width={22}
                  height={h}
                  rx={4}
                  fill={isStorm ? PALETTE.orange : PALETTE.gold}
                  stroke={INK}
                  strokeWidth={2}
                />
              );
            })}
          </g>
        ) : isSixMin || isClockPeak ? (
          <g transform={`translate(${cx} ${cy}) scale(${vert ? 0.95 : 1.05})`}>
            <Glow x={0} y={0} r={145} kind="warm" o={0.4} />
            <circle cx={0} cy={0} r={92} fill="#141936" stroke={INK} strokeWidth={4} />
            <circle cx={0} cy={0} r={82} fill="none" stroke={PALETTE.gold} strokeWidth={3} />
            {/* 10 radial ticks representing 1 every 6 minutes */}
            {Array.from({ length: 10 }).map((_, i) => {
              const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
              const lit = isSixMin ? (i / 10) <= prog : i % 3 === 0;
              return (
                <circle
                  key={i}
                  cx={Math.cos(a) * 64}
                  cy={Math.sin(a) * 64}
                  r={lit ? 7 : 4}
                  fill={lit ? PALETTE.gold : '#364470'}
                />
              );
            })}
            <line x1={0} y1={0} x2={0} y2={-42} transform={`rotate(${isClockPeak ? 300 : t * 1.4})`} stroke={PALETTE.cream} strokeWidth={5} strokeLinecap="round" />
            <line x1={0} y1={0} x2={0} y2={-62} transform={`rotate(${isClockPeak ? 0 : t * 4.5})`} stroke={PALETTE.gold} strokeWidth={3.5} strokeLinecap="round" />
            <text x={0} y={124} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.gold} letterSpacing={2}>
              {isClockPeak ? 'PEAK · TUE 22:00' : '1 EVERY 6 MIN'}
            </text>
          </g>
        ) : (
          <g>
            <CounterCard
              x={cx}
              y={cy}
              t={t}
              p={p}
              from={isRange ? 5 : 0}
              to={nVal}
              prefix={isUnderOne ? '< ' : ''}
              label={isRange ? 'PERFECT SKY / HR' : 'METEORS / HR'}
              accent={PALETTE.gold}
              textColor={PALETTE.gold}
              scale={vert ? 0.94 : 1}
            />
            {/* Tally dots row beneath counter */}
            <g transform={`translate(${cx - 108} ${cy + 92})`}>
              {Array.from({ length: 10 }).map((_, i) => (
                <circle
                  key={i}
                  cx={i * 24}
                  cy={0}
                  r={6}
                  fill={i < Math.round(lerp(1, isUnderOne ? 1 : 10, prog)) ? PALETTE.gold : '#242E52'}
                  stroke={INK}
                  strokeWidth={2}
                />
              ))}
            </g>
          </g>
        )}

        <VeilAndDust id={id} lights={[[cx, cy, 480]]} veil={0.34} t={t} W={W} H={H} seed={seed + 19} dustCount={30} dustOpacity={0.5} />
      </g>
    );
  }

  return <PineEdges W={W} H={H} ground={ground} t={t} fill="#070611" rim="#9FB6E8" />;
};

/** 22. dawnbest: Pre-dawn gradient, high zenith radiant, alarm clock for pre-dawn hours, east first light. */
export const DawnBestSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const seed = hashId(id);
  const { vert, hxR, hyR } = heroLayout(W, H, ground);
  const ring = spBool(sp, 'alarm', isShot(id, 'S132'));
  const vib = ring ? Math.sin(t * 2.2) * 5 : 0;
  const radX = vert ? 0.34 * W : 0.34 * W;
  const radY = vert ? 0.35 * H : 0.27 * H;

  if (layer === 'far') {
    const box = skyBox(W, H);
    return (
      <g>
        <defs>
          <linearGradient id={`${id}dawn`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#080A1E" />
            <stop offset="58%" stopColor="#1B2954" />
            <stop offset="100%" stopColor="#B86B5E" />
          </linearGradient>
        </defs>
        <rect x={box.x0} y={box.y0} width={box.w} height={box.h} fill={`url(#${id}dawn)`} />
        <Stars seed={seed} x0={-0.35 * W} y0={-0.35 * H} w={1.3 * W} h={ground * 0.85} t={t} n={78} o={0.72} />
        <Rays x={0.92 * W} y={ground} t={t} len={Math.max(W, H) * 1.15} color="#FFC28A" o={0.14} />
      </g>
    );
  }

  if (layer === 'mid') {
    return (
      <g>
        <SnowHills W={W} ground={ground} backFill="#181F3D" midFill="#222C52" groundFill="#2A345E" rimColor="#FFC28A" />

        {/* Radiant & Little Dipper perched highest near zenith */}
        <LittleDipperGraph cx={radX} cy={radY} scale={vert ? 0.78 : 0.88} t={t} highlightKochab />
        <MeteorStreaks
          uid={`${id}dw`}
          rx={radX + 85}
          ry={radY - 12}
          t={t}
          seed={seed + 7}
          count={8}
          minDist={50}
          maxDist={420}
          angleMin={35}
          angleMax={145}
          bright={0.9}
          tailLen={135}
        />

        {/* Pre-dawn alarm clock at (hxR, hyR) */}
        <g transform={`translate(${hxR + vib} ${vert ? hyR + 25 : hyR}) rotate(${vib * 0.8}) scale(${vert ? 0.9 : 1})`}>
          <Glow x={0} y={0} r={115} kind="warm" o={0.4} />
          {/* Twin bells */}
          <path d="M -52 -48 A 22 22 0 0 1 -16 -64 Z" fill={PALETTE.orange} stroke={INK} strokeWidth={3.5} />
          <path d="M 52 -48 A 22 22 0 0 0 16 -64 Z" fill={PALETTE.orange} stroke={INK} strokeWidth={3.5} />
          <circle cx={0} cy={0} r={64} fill={PALETTE.gold} stroke={INK} strokeWidth={4} />
          <circle cx={0} cy={0} r={52} fill="#161C38" stroke={INK} strokeWidth={3} />
          <line x1={0} y1={0} x2={0} y2={-26} transform="rotate(135)" stroke={PALETTE.cream} strokeWidth={5} strokeLinecap="round" />
          <line x1={0} y1={0} x2={0} y2={-38} transform={`rotate(${180 + t * 0.8})`} stroke={PALETTE.gold} strokeWidth={3.5} strokeLinecap="round" />
          <text x={0} y={92} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.gold} letterSpacing={2}>
            04:30 · BEFORE DAWN
          </text>
        </g>

        <VeilAndDust id={id} lights={[[radX, radY, 460], [hxR, hyR, 420], [0.9 * W, ground, 460]]} veil={0.3} t={t} W={W} H={H} seed={seed + 19} dustCount={34} dustOpacity={0.55} />
      </g>
    );
  }

  return <PineEdges W={W} H={H} ground={ground} t={t} fill="#090816" rim="#FFB87A" />;
};

/** 23. calendarset: December 17-26 window calendar card (or centuries timeline on S83). */
export const CalendarSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const seed = hashId(id);
  const { vert, hxR, hyR } = heroLayout(W, H, ground);
  const isCenturies = spBool(sp, 'centuries', isShot(id, 'S83'));
  const focusDay = spNum(sp, 'day', isShot(id, 'S14') ? 17 : isShot(id, 'S15') ? 26 : 22);
  const cx = vert ? 0.5 * W : hxR - 20;
  const cy = vert ? 0.42 * H : hyR + 10;
  const pulse = 0.72 + 0.28 * Math.sin(t / 8);

  if (layer === 'far') {
    return (
      <DeepSkyFar
        id={id}
        t={t}
        W={W}
        H={H}
        ground={ground}
        seed={seed}
        topColor="#070715"
        midColor="#0E1430"
        horizonColor="#19234A"
        starCount={95}
        starOpacity={0.82}
      />
    );
  }

  if (layer === 'mid') {
    const days = [15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28];
    return (
      <g>
        <SnowHills W={W} ground={ground} backFill="#111834" midFill="#172246" groundFill="#1E2A52" rimColor="#F2D89B" />

        {isCenturies ? (
          <g transform={`translate(${cx} ${cy}) scale(${vert ? 0.88 : 0.96})`}>
            <Glow x={0} y={0} r={160} kind="warm" o={0.34} />
            <rect x={-195} y={-88} width={390} height={176} rx={20} fill="#141834" stroke={INK} strokeWidth={4} />
            <text x={0} y={-48} textAnchor="middle" fontFamily={FONTS.ui} fontSize={19} fill={PALETTE.sky} letterSpacing={2.2}>
              CENTURIES OLD DUST
            </text>
            <line x1={-150} y1={14} x2={150} y2={14} stroke="#5F86D8" strokeWidth={4} />
            {['9C', '10C', '11C', '12C', '13C', '14C'].map((lbl, i) => {
              const x = -140 + i * 56;
              const lit = easeOut(clamp(p / 0.7)) >= i / 6;
              return (
                <g key={lbl} transform={`translate(${x} 14)`}>
                  <circle r={lit ? 10 : 7} fill={lit ? PALETTE.gold : '#2B365E'} stroke={INK} strokeWidth={2.5} />
                  <text y={36} textAnchor="middle" fontFamily={FONTS.ui} fontSize={17} fill={lit ? PALETTE.gold : PALETTE.cream}>
                    {lbl}
                  </text>
                </g>
              );
            })}
          </g>
        ) : (
          <g transform={`translate(${cx} ${cy}) scale(${vert ? 0.92 : 0.98})`}>
            <Glow x={0} y={0} r={165} kind="warm" o={0.3} />
            <rect x={-196} y={-104} width={392} height={208} rx={20} fill="#151B38" stroke={INK} strokeWidth={4} />
            <path d="M -196 -84 Q -196 -104 -176 -104 L 176 -104 Q 196 -104 196 -84 L 196 -52 L -196 -52 Z" fill="#FF7657" stroke={INK} strokeWidth={4} />
            <text x={0} y={-70} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={26} fill={PALETTE.cream} letterSpacing={3}>
              DECEMBER · URSID WINDOW
            </text>
            {days.map((d, idx) => {
              const col = idx % 7;
              const row = Math.floor(idx / 7);
              const x = -156 + col * 52;
              const y = -20 + row * 56;
              const inWindow = d >= 17 && d <= 26;
              const isFocus = d === focusDay;
              const isXmas = d === 25;
              return (
                <g key={d} transform={`translate(${x} ${y})`}>
                  <rect
                    x={-22}
                    y={-22}
                    width={44}
                    height={44}
                    rx={10}
                    fill={isFocus ? '#2D224D' : inWindow ? '#26345E' : '#10152B'}
                    stroke={isFocus ? PALETTE.gold : inWindow ? PALETTE.gold : '#2B365E'}
                    strokeWidth={isFocus ? 4 : 2}
                    opacity={isFocus ? pulse : 1}
                  />
                  <text
                    y={7}
                    textAnchor="middle"
                    fontFamily={FONTS.ui}
                    fontWeight={700}
                    fontSize={20}
                    fill={isFocus ? PALETTE.gold : isXmas ? PALETTE.green : inWindow ? PALETTE.sky : PALETTE.cream}
                  >
                    {d}
                  </text>
                </g>
              );
            })}
          </g>
        )}

        <VeilAndDust id={id} lights={[[cx, cy, 500]]} veil={0.34} t={t} W={W} H={H} seed={seed + 23} dustCount={30} dustOpacity={0.48} />
      </g>
    );
  }

  return <PineEdges W={W} H={H} ground={ground} t={t} fill="#070611" rim="#A7BEEF" />;
};
