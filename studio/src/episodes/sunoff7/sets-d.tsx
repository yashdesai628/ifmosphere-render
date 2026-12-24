// Chapters 7-11 sets (8 sets): surviveq, shelter, frozenpipes, dayseven, sunreturn, damage, verdict, europamoon.
import React from 'react';
import { PALETTE, FONTS, BrandChip } from '../../brand';
import { Glow, Cone } from '../../engine/light';
import { clamp, lerp, easeOut, settle } from '../../engine/anim';
import type { SetProps } from './render';
import {
  LINE_DARK, FROST_CREAM, FROST_ICE, FROST_CYAN, TORCH_AMBER, TORCH_GOLD,
  parseShot, DarkSky, WorldGround, TownHorizon, StreetLamp,
  SnowDriftParticles, RooftopsNear, SnowDriftsNear, GroundEdgeNear,
  IceCornersNear, SunDiscArt, WorldSign, AtmospherePass,
} from './sets-common';

// ---------------------------------------------------------------- 28. surviveq
export const SurviveqSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const { segId, vert, heroX, heroSide, sc } = parseShot(id, sp, W, H);
  const survived = segId === 'S96' || segId === 'S132';
  const wrongGuess = segId === 'S74';

  if (layer === 'far') {
    return <DarkSky id={id} top="#080614" mid="#101833" horizon="#1D2B4C" ground={ground} t={t} seed={293} starsN={130} />;
  }
  if (layer === 'near') {
    return <SnowDriftsNear W={W} H={H} ground={ground} />;
  }

  const dx = vert ? (heroSide === 1 ? 0.74 * W : 0.24 * W) : heroX;
  const cardX = vert ? 0.48 * W : dx;
  const cardY = vert ? 0.4 * H : ground - 355 * sc;

  return (
    <g>
      <TownHorizon ground={ground} seed={297} fill="#141C33" frostRim={FROST_ICE} />
      {/* Shelter storm door grounded */}
      <g transform={`translate(${dx} ${ground}) scale(${sc})`}>
        <rect x={-130} y={-285} width={260} height={285} rx={12} fill="#1E2742" stroke={LINE_DARK} strokeWidth={4} />
        <rect x={-62} y={-225} width={124} height={225} rx={8} fill="#362A2C" stroke={LINE_DARK} strokeWidth={4} />
        <rect x={-38} y={-195} width={76} height={56} rx={6} fill={TORCH_GOLD} stroke={LINE_DARK} strokeWidth={3.5} />
        <Glow x={0} y={-168} r={190} kind="warm" o={0.6} />
        <Cone d="M -38 -165 L 38 -165 L 140 20 L -140 20 Z" o={0.18} />
      </g>
      {/* Floating emblem card */}
      <g transform={`translate(${cardX} ${cardY + Math.sin(t / 11) * 7}) scale(${sc})`}>
        <rect x={-72} y={-62} width={144} height={124} rx={18} fill="#121426" stroke={survived ? PALETTE.green : PALETTE.gold} strokeWidth={4.5} />
        <text y={28} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={74} fill={survived ? PALETTE.green : PALETTE.gold}>
          {survived ? 'OK' : wrongGuess ? 'NO' : '?'}
        </text>
      </g>
      <WorldGround ground={ground} fill="#21314C" rim={FROST_CREAM} frost={0.8} seed={301} />
      <AtmospherePass id={id} lights={[[dx, ground - 190 * sc, 420 * sc], [cardX, cardY, 260 * sc]]} t={t} W={W} H={H} veilO={0.3} />
    </g>
  );
};

// ---------------------------------------------------------------- 29. shelter
export const ShelterSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const { segId, vert, heroX, heroSide, sc } = parseShot(id, sp, W, H);
  const foodShelf = segId === 'S90';
  const coastMilder = segId === 'S63';

  if (layer === 'far') {
    return (
      <g>
        <DarkSky id={id} top="#080614" mid="#0F1830" horizon="#1D2D4D" ground={ground} t={t} seed={307} starsN={120} />
        <SnowDriftParticles t={t} W={W} H={H} seed={311} n={30} wind={0.7} o={0.6} />
      </g>
    );
  }
  if (layer === 'near') {
    return <SnowDriftsNear W={W} H={H} ground={ground} />;
  }

  const hx = vert ? (heroSide === 1 ? 0.75 * W : 0.23 * W) : heroX;

  return (
    <g>
      <TownHorizon ground={ground} seed={313} fill="#141C33" frostRim={FROST_ICE} />
      {/* Warm lifeboat house in frost */}
      <g transform={`translate(${hx} ${ground}) scale(${sc})`}>
        {/* Chimney smoke puffs */}
        {[0, 1, 2].map((i) => {
          const rise = ((t * 1.4 + i * 48) % 140);
          return <circle key={i} cx={74 + Math.sin(t / 12 + i) * 10} cy={-305 - rise} r={14 + rise * 0.14} fill={FROST_ICE} opacity={clamp(1 - rise / 140) * 0.45} />;
        })}
        <rect x={58} y={-300} width={34} height={70} fill="#2B2E45" stroke={LINE_DARK} strokeWidth={4} />
        <rect x={-145} y={-215} width={290} height={215} fill="#232B45" stroke={LINE_DARK} strokeWidth={4} />
        <polygon points="-175,-215 0,-325 175,-215" fill="#1B2238" stroke={LINE_DARK} strokeWidth={4} />
        <polyline points="-175,-215 0,-325 175,-215" fill="none" stroke={FROST_CREAM} strokeWidth={8} strokeLinecap="round" />
        {/* Warm glowing windows */}
        <Glow x={0} y={-120} r={240} kind="warm" o={0.75} />
        {[-76, 76].map((wx, i) => (
          <g key={i} transform={`translate(${wx} -135)`}>
            <rect x={-36} y={-36} width={72} height={72} rx={8} fill={TORCH_GOLD} stroke={LINE_DARK} strokeWidth={4} />
            {foodShelf ? (
              <g>
                <line x1={-32} y1={-4} x2={32} y2={-4} stroke={LINE_DARK} strokeWidth={3.5} />
                <rect x={-24} y={-26} width={16} height={20} fill="#D94C4C" stroke={LINE_DARK} strokeWidth={2} />
                <rect x={4} y={-26} width={18} height={20} fill="#2FB7A6" stroke={LINE_DARK} strokeWidth={2} />
              </g>
            ) : (
              <g stroke={LINE_DARK} strokeWidth={3.5}>
                <line x1={0} y1={-36} x2={0} y2={36} />
                <line x1={-36} y1={0} x2={36} y2={0} />
              </g>
            )}
          </g>
        ))}
        <rect x={-24} y={-110} width={48} height={110} rx={6} fill="#5C3D2E" stroke={LINE_DARK} strokeWidth={4} />
        <Cone d="M -112 -99 L 112 -99 L 210 25 L -210 25 Z" o={0.18} />
        <BrandChip x={0} y={-348} t={t + 10} text={coastMilder ? 'COAST MILDER' : foodShelf ? '7 DAYS FOOD OK' : 'HEATED LIFEBOAT'} color={PALETTE.gold} />
      </g>
      <WorldGround ground={ground} fill="#22324D" rim={FROST_CREAM} frost={coastMilder ? 0.45 : 0.9} seed={317} />
      <AtmospherePass id={id} lights={[[hx, ground - 155 * sc, 440 * sc]]} t={t} W={W} H={H} veilO={0.28} />
    </g>
  );
};

// ---------------------------------------------------------------- 30. frozenpipes
export const FrozenpipesSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const { segId, vert, heroX, sc } = parseShot(id, sp, W, H);
  const flood = segId === 'S128';

  if (layer === 'far') {
    return <DarkSky id={id} top="#070614" mid="#0E172E" horizon="#1B2E4E" ground={ground} t={t} seed={331} starsN={115} />;
  }
  if (layer === 'near') {
    return <IceCornersNear W={W} H={H} ground={ground} topIcicles={!flood} />;
  }

  const px = vert ? 0.48 * W : heroX;
  const py = vert ? 0.44 * H : ground - 185 * sc;

  return (
    <g>
      <g transform={`translate(${px} ${py}) scale(${sc})`}>
        <Glow x={0} y={0} r={210} kind="cool" o={0.55} />
        {/* Heavy pipe & red shutoff wheel */}
        <rect x={-185} y={-28} width={155} height={56} rx={10} fill="#3A4B6E" stroke={LINE_DARK} strokeWidth={4} />
        <rect x={30} y={-28} width={155} height={56} rx={10} fill="#3A4B6E" stroke={LINE_DARK} strokeWidth={4} />
        <circle cx={-105} cy={-58} r={26} fill="none" stroke="#D94C4C" strokeWidth={8} />
        {/* Burst gap: ice spikes or rushing flood */}
        {flood ? (
          <g>
            {[0, 1, 2, 3].map((i) => {
              const drop = ((t * 3 + i * 28) % 120);
              return <circle key={i} cx={-12 + i * 10} cy={15 + drop} r={10} fill={FROST_CYAN} opacity={0.8} />;
            })}
            <path d="M -30 0 Q 0 -30 30 0 L 58 180 L -58 180 Z" fill="#2A75A8" opacity={0.85} stroke={LINE_DARK} strokeWidth={4} />
          </g>
        ) : (
          <g>
            <polygon points="-32,-26 32,-26 18,95 0,55 -18,110" fill={FROST_ICE} stroke={LINE_DARK} strokeWidth={4} />
            <polygon points="-24,-24 24,-24 8,-85 -12,-65" fill={FROST_CREAM} stroke={LINE_DARK} strokeWidth={4} />
          </g>
        )}
        <BrandChip x={0} y={-115} t={t + 10} text={flood ? 'THAW FLOODING' : 'FROZEN & BURST'} color={PALETTE.cyan} />
      </g>
      <WorldGround ground={ground} fill={flood ? '#1B3A5C' : '#213350'} rim={FROST_ICE} frost={flood ? 0.35 : 0.9} seed={337} />
      <AtmospherePass id={id} lights={[[px, py, 400 * sc]]} t={t} W={W} H={H} veilO={0.32} />
    </g>
  );
};

// ---------------------------------------------------------------- 31. dayseven
export const DaysevenSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const { segId, vert, heroX, sc } = parseShot(id, sp, W, H);
  const noDawn = segId === 'S98';

  if (layer === 'far') {
    return <DarkSky id={id} top="#04030A" mid="#080B1A" horizon="#111930" ground={ground} t={t} seed={347} starsN={150} />;
  }
  if (layer === 'near') {
    return <SnowDriftsNear W={W} H={H} ground={ground} />;
  }

  const cx = vert ? 0.48 * W : heroX;
  const cy = vert ? 0.43 * H : 0.46 * H;
  const lampX = vert ? 0.16 * W : (heroX > W * 0.5 ? 0.16 * W : 0.84 * W);

  return (
    <g>
      <TownHorizon ground={ground} seed={349} fill="#101529" frostRim={FROST_CREAM} />
      <StreetLamp x={lampX} ground={ground} h={330 * sc} t={t} on />
      {/* Frosted Day 7 monument */}
      <g transform={`translate(${cx} ${cy}) scale(${sc})`}>
        <Glow x={0} y={0} r={220} kind="cool" o={0.5} />
        <rect x={-105} y={-125} width={210} height={240} rx={18} fill="#172440" stroke={LINE_DARK} strokeWidth={4} />
        <path d="M -105 -75 L 105 -75 L 105 -108 Q 105 -125 88 -125 L -88 -125 Q -105 -125 -105 -108 Z" fill="#2A4670" stroke={LINE_DARK} strokeWidth={4} />
        <text y={-88} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={22} fill={FROST_CREAM} letterSpacing={2}>
          {noDawn ? '08:00 AM' : 'DAY SEVEN'}
        </text>
        <text y={48} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={106} fill={PALETTE.cyan}>
          7
        </text>
        <polygon points="-92,115 -56,115 -74,162" fill={FROST_ICE} stroke={LINE_DARK} strokeWidth={3.5} />
        <polygon points="48,115 92,115 70,152" fill={FROST_ICE} stroke={LINE_DARK} strokeWidth={3.5} />
        {noDawn ? <BrandChip x={0} y={185} t={t + 10} text="NO DAWN" color={PALETTE.sky} /> : null}
      </g>
      <WorldGround ground={ground} fill="#1F2E4A" rim={FROST_CREAM} frost={0.95} seed={353} />
      <AtmospherePass id={id} lights={[[cx, cy, 420 * sc], [lampX + 59, ground - 260 * sc, 320 * sc]]} t={t} W={W} H={H} veilO={0.34} />
    </g>
  );
};

// ---------------------------------------------------------------- 32. sunreturn
export const SunreturnSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { segId, vert, heroX, sc } = parseShot(id, sp, W, H);
  const fullSlam = segId === 'S113';
  const delayWave = segId === 'S138';
  const reignite = fullSlam ? 1 : easeOut(clamp(p * 1.4));

  if (layer === 'far') {
    return (
      <DarkSky
        id={id}
        top={reignite > 0.5 ? '#1B2D5E' : '#080614'}
        mid={reignite > 0.5 ? '#344F8C' : '#121933'}
        horizon={reignite > 0.5 ? '#9E6E52' : '#252B4A'}
        ground={ground}
        t={t}
        seed={359}
        starsN={Math.round(130 * (1 - reignite * 0.75))}
      />
    );
  }
  if (layer === 'near') {
    return <RooftopsNear W={W} H={H} ground={ground} rimColor={TORCH_GOLD} />;
  }

  const sx = vert ? 0.48 * W : heroX;
  const sy = vert ? 0.43 * H : 0.44 * H;
  const sr = Math.min(W, H) * 0.18;

  return (
    <g>
      <TownHorizon ground={ground} seed={367} fill="#1E2846" frostRim={TORCH_GOLD} />
      <SunDiscArt x={sx} y={sy} r={sr} t={t} black={!fullSlam} reignite={reignite} />
      {/* Expanding ignition shockwave ring */}
      {!fullSlam ? (
        <circle
          cx={sx}
          cy={sy}
          r={sr + easeOut(p) * 260 * sc}
          fill="none"
          stroke={TORCH_GOLD}
          strokeWidth={6}
          opacity={clamp(1 - p) * 0.8}
        />
      ) : null}
      {delayWave ? (
        <WorldSign x={sx} y={sy + sr + 62 * sc} t={t} title="8 MIN 20 SEC" sub="RETURN DELAY" color={PALETTE.gold} />
      ) : null}
      <WorldGround ground={ground} fill="#2A334D" rim={TORCH_GOLD} frost={0.45 * (1 - reignite * 0.5)} seed={373} />
      <AtmospherePass id={id} lights={[[sx, sy, sr * 3.2]]} t={t} W={W} H={H} veilO={0.2} />
    </g>
  );
};

// ---------------------------------------------------------------- 33. damage
export const DamageSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const { segId, vert, heroX, sc } = parseShot(id, sp, W, H);
  const brokenFence = segId !== 'S123';

  if (layer === 'far') {
    return (
      <DarkSky
        id={id}
        top="#1A1D2E"
        mid="#2B324A"
        horizon="#444E6B"
        ground={ground}
        t={t}
        seed={379}
        starsN={24}
        starO={0.25}
      />
    );
  }
  if (layer === 'near') {
    return <GroundEdgeNear W={W} H={H} ground={ground} tint="#15141F" rim="#697594" />;
  }

  const fx = vert ? 0.48 * W : heroX;

  return (
    <g>
      {/* Overcast hillside */}
      <path d={`M -400 ${ground} Q ${W * 0.3} ${ground - 90} ${W * 0.65} ${ground - 35} Q ${W * 0.85} ${ground - 100} ${W + 400} ${ground} Z`} fill="#242A3E" stroke={LINE_DARK} strokeWidth={4} />
      {/* Ruined field, broken tilted wooden fence & frost slush */}
      <g transform={`translate(${fx} ${ground}) scale(${sc})`}>
        {brokenFence ? (
          <g>
            <rect x={-140} y={-115} width={22} height={115} rx={4} transform="rotate(-14 -130 0)" fill="#594034" stroke={LINE_DARK} strokeWidth={4} />
            <rect x={115} y={-110} width={22} height={110} rx={4} transform="rotate(18 125 0)" fill="#594034" stroke={LINE_DARK} strokeWidth={4} />
            <rect x={-145} y={-68} width={155} height={16} rx={4} transform="rotate(16 -140 -68)" fill="#6D4E3F" stroke={LINE_DARK} strokeWidth={3.5} />
            <rect x={-10} y={-42} width={145} height={16} rx={4} transform="rotate(-12 125 -42)" fill="#6D4E3F" stroke={LINE_DARK} strokeWidth={3.5} />
          </g>
        ) : null}
        {/* Wilted stalks */}
        {[-75, -20, 35, 90].map((wx, i) => (
          <path key={i} d={`M ${wx} 0 Q ${wx + 12} -45 ${wx + 42} -34`} fill="none" stroke="#6E634D" strokeWidth={8} strokeLinecap="round" />
        ))}
        {/* Melting slush puddle */}
        <ellipse cx={0} cy={22} rx={125} ry={16} fill="#3B5B7E" stroke={LINE_DARK} strokeWidth={3} opacity={0.75} />
      </g>
      <WorldGround ground={ground} fill="#282638" rim="#7C8BA8" frost={0.4} seed={383} />
      <AtmospherePass id={id} lights={[[W * 0.5, ground - 220 * sc, 740 * sc]]} t={t} W={W} H={H} veilO={0.25} />
    </g>
  );
};

// ---------------------------------------------------------------- 34. verdict
export const VerdictSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const { segId, vert, heroX, sc } = parseShot(id, sp, W, H);
  const askUser = segId === 'S140';
  const tilt = settle(t - 8, 9, 0.8, 18);

  if (layer === 'far') {
    return <DarkSky id={id} top="#080614" mid="#111026" horizon="#1D1B3B" ground={ground} t={t} seed={389} starsN={95} />;
  }
  if (layer === 'near') {
    return <GroundEdgeNear W={W} H={H} ground={ground} tint="#0D0B18" rim={PALETTE.gold} />;
  }

  const sx = vert ? 0.48 * W : heroX;
  const sy = vert ? 0.44 * H : ground - 210 * sc;

  return (
    <g>
      {/* Studio backdrop arches */}
      <rect x={W * 0.08} y={ground - 460 * sc} width={W * 0.84} height={460 * sc} rx={48} fill="#121124" stroke="#29264A" strokeWidth={4} opacity={0.55} />
      <g transform={`translate(${sx} ${sy}) scale(${sc})`}>
        <Glow x={0} y={-40} r={240} kind="warm" o={0.55} />
        {/* Verdict Scales */}
        <rect x={-12} y={-125} width={24} height={265} rx={6} fill={PALETTE.gold} stroke={LINE_DARK} strokeWidth={4} />
        <rect x={-72} y={132} width={144} height={24} rx={8} fill="#2A2644" stroke={LINE_DARK} strokeWidth={4} />
        <g transform={`translate(0 -115) rotate(${tilt})`}>
          <line x1={-135} y1={0} x2={135} y2={0} stroke={PALETTE.gold} strokeWidth={10} strokeLinecap="round" />
          {/* Left pan: Ice/Frost */}
          <g transform="translate(-135 86)">
            <line x1={0} y1={-86} x2={-28} y2={0} stroke={FROST_ICE} strokeWidth={3} />
            <line x1={0} y1={-86} x2={28} y2={0} stroke={FROST_ICE} strokeWidth={3} />
            <path d="M -42 0 L 42 0 Q 30 24 0 24 Q -30 24 -42 0 Z" fill="#2A3454" stroke={LINE_DARK} strokeWidth={3.5} />
            <polygon points="-18,-2 0,-34 18,-2" fill={FROST_CYAN} stroke={LINE_DARK} strokeWidth={3} />
          </g>
          {/* Right pan: Survival Earth */}
          <g transform="translate(135 86)">
            <line x1={0} y1={-86} x2={-28} y2={0} stroke={FROST_ICE} strokeWidth={3} />
            <line x1={0} y1={-86} x2={28} y2={0} stroke={FROST_ICE} strokeWidth={3} />
            <path d="M -42 0 L 42 0 Q 30 24 0 24 Q -30 24 -42 0 Z" fill="#2A3454" stroke={LINE_DARK} strokeWidth={3.5} />
            <circle cx={0} cy={-18} r={18} fill="#2FB7A6" stroke={LINE_DARK} strokeWidth={3} />
          </g>
        </g>
        <BrandChip x={0} y={-185} t={t + 10} text={askUser ? 'WOULD YOU LAST?' : '7 DAYS: SURVIVABLE'} color={askUser ? PALETTE.orange : PALETTE.green} />
      </g>
      <WorldGround ground={ground} fill="#18162C" rim={PALETTE.gold} frost={0.15} seed={397} />
      <AtmospherePass id={id} lights={[[sx, sy - 40 * sc, 460 * sc]]} t={t} W={W} H={H} veilO={0.28} />
    </g>
  );
};

// ---------------------------------------------------------------- 35. europamoon
export const EuropamoonSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { segId, vert, heroX, sc } = parseShot(id, sp, W, H);
  const closer = segId === 'S142';

  if (layer === 'far') {
    return (
      <g>
        <DarkSky id={id} top="#05040E" mid="#0B0F26" horizon="#151F3E" ground={ground} t={t} seed={401} starsN={160} />
        {/* Tiny distant amber Jupiter star */}
        <circle cx={W * 0.18} cy={ground * 0.25} r={5 * sc} fill={TORCH_GOLD} opacity={0.85} />
      </g>
    );
  }
  if (layer === 'near') {
    return <RooftopsNear W={W} H={H} ground={ground} rimColor={FROST_ICE} />;
  }

  const ex = vert ? 0.48 * W : heroX;
  const ey = vert ? 0.39 * H : 0.45 * H;
  const r = Math.min(W, H) * (closer ? 0.22 : 0.19) * lerp(0.95, 1.03, easeOut(p));
  const lampX = vert ? 0.16 * W : (heroX > W * 0.5 ? 0.16 * W : 0.84 * W);

  return (
    <g>
      <TownHorizon ground={ground} seed={409} fill="#141930" litWindows t={t} />
      <StreetLamp x={lampX} ground={ground} h={320 * sc} t={t} on />
      {/* Colossal icy Europa Moon with signature ochre tectonic cracks */}
      <g transform={`translate(${ex} ${ey})`}>
        <defs>
          <clipPath id={`${id}euclip`}>
            <circle cx={0} cy={0} r={r} />
          </clipPath>
        </defs>
        <Glow x={0} y={0} r={r * 2.1} kind="cool" o={0.65} />
        <circle cx={0} cy={0} r={r} fill="#E6E4EE" stroke={LINE_DARK} strokeWidth={4} />
        <g clipPath={`url(#${id}euclip)`}>
          {/* Reddish-ochre lineae tectonic cracks */}
          <path d={`M ${-r} ${-r * 0.3} Q 0 ${r * 0.15} ${r} ${-r * 0.4}`} fill="none" stroke="#B55B43" strokeWidth={5} opacity={0.85} />
          <path d={`M ${-r * 0.8} ${r * 0.45} Q ${r * 0.1} ${-r * 0.2} ${r * 0.9} ${r * 0.2}`} fill="none" stroke="#944333" strokeWidth={4.5} opacity={0.8} />
          <path d={`M ${-r * 0.35} ${-r} Q ${r * 0.25} 0 ${-r * 0.15} ${r}`} fill="none" stroke="#C47052" strokeWidth={4} opacity={0.75} />
          <path d={`M ${r * 0.15} ${-r} Q ${-r * 0.3} ${r * 0.2} ${r * 0.5} ${r}`} fill="none" stroke="#A34F3B" strokeWidth={3.5} opacity={0.7} />
          {/* Night shadow terminator */}
          <path d={`M ${r * 0.25} ${-r} A ${r} ${r} 0 0 1 ${r * 0.25} ${r} A ${r * 0.65} ${r} 0 0 0 ${r * 0.25} ${-r} Z`} fill="#0D1226" opacity={0.34} />
        </g>
        <circle cx={0} cy={0} r={r} fill="none" stroke={FROST_CYAN} strokeWidth={4} opacity={0.5} />
        <circle cx={0} cy={0} r={r} fill="none" stroke={LINE_DARK} strokeWidth={4} />
        <BrandChip x={0} y={r + 44 * sc} t={t + 10} text="EUROPA (OCEAN MOON)" color={PALETTE.sky} />
      </g>
      <WorldGround ground={ground} fill="#1A2238" rim={FROST_ICE} frost={0.3} seed={419} />
      <AtmospherePass id={id} lights={[[ex, ey, r * 2.4], [lampX + 59, ground - 260 * sc, 300 * sc]]} t={t} W={W} H={H} veilO={0.3} />
    </g>
  );
};
