// Chapters 0-2 sets (9 sets): sunoffhero, eightmin, noonblack, weekcal, normalday, starsnoon, moonblack, citylights, solarstop.
import React from 'react';
import { PALETTE, FONTS, BrandChip } from '../../brand';
import { Glow, Dust, Cone } from '../../engine/light';
import { Rays } from '../../engine/kit';
import { clamp, lerp, easeInOut, easeOut } from '../../engine/anim';
import type { SetProps } from './render';
import {
  LINE_DARK, FROST_CREAM, FROST_ICE, FROST_CYAN, TORCH_AMBER, TORCH_GOLD,
  parseShot, DarkSky, MilkyWay, WorldGround, TownHorizon, StreetLamp,
  SnowDriftParticles, RooftopsNear, GroundEdgeNear, SunDiscArt, GroundTorch,
  WorldSign, AtmospherePass,
} from './sets-common';

// ---------------------------------------------------------------- 1. sunoffhero
export const SunoffheroSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { segId, vert, pipX, heroX, heroSide, sc } = parseShot(id, sp, W, H);
  const sunOn = Boolean(sp.lit ?? (segId === 'S144'));
  const isFrame0Beat = segId === 'S1' || (vert && segId === 'S14');
  const isCoronaBeat = segId === 'S24';
  const isCorePulse = segId === 'S106';

  if (layer === 'far') {
    return (
      <g>
        <DarkSky
          id={id}
          top={sunOn ? '#172347' : PALETTE.space}
          mid={sunOn ? '#253969' : '#0B0E22'}
          horizon={sunOn ? '#4D517D' : '#182442'}
          ground={ground}
          t={t}
          seed={11}
          starsN={sunOn ? 45 : 150}
          starO={sunOn ? 0.35 : 0.92}
        />
        {!sunOn ? <MilkyWay W={W} ground={ground} t={t} seed={29} o={0.28} /> : null}
      </g>
    );
  }
  if (layer === 'near') {
    return (
      <g>
        <RooftopsNear W={W} H={H} ground={ground} rimColor={sunOn ? TORCH_GOLD : FROST_ICE} />
        <SnowDriftParticles t={t} W={W} H={H} seed={19} n={26} wind={0.45} o={0.55} />
      </g>
    );
  }

  const sunR = Math.min(W, H) * (vert ? 0.21 : 0.2);
  const sunY = vert ? 0.41 * H : 0.45 * H;
  const torchX = pipX + (heroSide === 1 ? 155 * sc : -155 * sc);
  const signX = vert ? (heroSide === 1 ? 0.74 * W : 0.24 * W) : heroX - 190 * sc;
  const signY = vert ? ground - 105 * sc : ground - 85 * sc;

  return (
    <g>
      <TownHorizon ground={ground} seed={13} fill={sunOn ? '#1F2946' : '#12182D'} frostRim={sunOn ? TORCH_GOLD : FROST_ICE} litWindows t={t} />
      {isCoronaBeat ? (
        <path
          d={`M ${heroX} ${sunY} Q ${W * 0.5} ${ground + 120} ${pipX} ${ground}`}
          fill="none"
          stroke={PALETTE.gold}
          strokeWidth={3.5}
          strokeDasharray="12 12"
          opacity={0.45}
        />
      ) : null}
      <SunDiscArt
        x={heroX}
        y={sunY}
        r={sunR}
        t={t}
        black={!sunOn}
        coronaPulse={isCoronaBeat ? 1 : isCorePulse ? 0.85 : 0.35}
      />
      <WorldGround ground={ground} fill={sunOn ? '#2B3550' : '#21314B'} rim={sunOn ? TORCH_GOLD : FROST_CREAM} frost={sunOn ? 0.35 : 0.95} seed={17} />
      {/* Frost crystal clusters along ground edges */}
      {[0.12, 0.22, 0.84, 0.92].map((xf, i) => (
        <g key={i} transform={`translate(${xf * W} ${ground})`}>
          <polygon points="-24,0 -10,-32 2,-6 14,-24 26,0" fill={FROST_ICE} stroke={LINE_DARK} strokeWidth={3.5} opacity={sunOn ? 0.3 : 0.85} />
        </g>
      ))}
      <GroundTorch x={torchX} ground={ground} t={t} scale={sc * 1.05} />
      {isFrame0Beat ? (
        <WorldSign x={signX} y={signY} t={t} title="SUN OFF: 7 DAYS" sub="NOON 12:00" color={PALETTE.gold} frameZero />
      ) : null}
      {sunOn ? <WorldSign x={signX} y={signY} t={t} title="SUN ON" sub="FOR NOW" color={PALETTE.orange} /> : null}
      <AtmospherePass
        id={id}
        lights={[
          [heroX, sunY, sunR * 2.2],
          [torchX, ground - 190 * sc, 360 * sc],
        ]}
        t={t}
        W={W}
        H={H}
        veilO={sunOn ? 0.16 : 0.34}
      />
    </g>
  );
};

// ---------------------------------------------------------------- 2. eightmin
export const EightminSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { segId, vert, heroX, sc } = parseShot(id, sp, W, H);
  const isWaitBeat = segId === 'S110' || segId === 'S111';
  const isBodyClock = segId === 'S47';
  const isDelay = segId === 'S13';

  if (layer === 'far') {
    return (
      <g>
        <DarkSky id={id} top="#080614" mid="#0F1630" horizon="#1D294D" ground={ground} t={t} seed={31} starsN={120} />
        <Rays x={isWaitBeat ? W * 0.88 : W * 0.12} y={-80} t={t} len={1800} n={10} o={isWaitBeat ? 0.08 : 0.16} color={isWaitBeat ? FROST_CYAN : TORCH_GOLD} />
      </g>
    );
  }
  if (layer === 'near') {
    return <GroundEdgeNear W={W} H={H} ground={ground} tint="#0E1222" rim={isWaitBeat ? FROST_CYAN : PALETTE.gold} />;
  }

  const clockX = vert ? 0.48 * W : heroX;
  const clockY = vert ? 0.41 * H : 0.46 * H;
  const r = Math.min(W, H) * 0.175;
  const totalSec = isWaitBeat ? Math.round(lerp(0, 500, easeInOut(p))) : Math.round(lerp(500, 0, easeInOut(p)));
  const mins = Math.floor(totalSec / 60);
  const secs = String(totalSec % 60).padStart(2, '0');
  const handAng = isBodyClock ? t * 4.5 : (totalSec / 500) * 360;
  const beamEnd = isWaitBeat ? lerp(0.88 * W, clockX, easeOut(p)) : lerp(clockX, 0.12 * W, easeInOut(p));

  return (
    <g>
      {/* Travelling daylight beam across upper sky */}
      <path
        d={`M ${isWaitBeat ? W * 0.92 : W * 0.08} ${H * 0.16} L ${beamEnd} ${clockY}`}
        stroke={isWaitBeat ? FROST_CYAN : TORCH_GOLD}
        strokeWidth={14 * sc}
        strokeLinecap="round"
        opacity={0.32}
      />
      {Array.from({ length: 7 }).map((_, i) => {
        const k = ((i / 7 + (t * 0.012)) % 1);
        const px = lerp(isWaitBeat ? W * 0.92 : W * 0.08, clockX, k);
        const py = lerp(H * 0.16, clockY, k);
        return <circle key={i} cx={px} cy={py} r={7 * sc} fill={TORCH_GOLD} opacity={0.85} />;
      })}
      {/* Giant clock face */}
      <g transform={`translate(${clockX} ${clockY})`}>
        <Glow x={0} y={0} r={r * 1.9} kind={isWaitBeat ? 'cool' : 'warm'} o={0.55} />
        <circle cx={0} cy={0} r={r + 14} fill="#252A44" stroke={LINE_DARK} strokeWidth={4} />
        <circle cx={0} cy={0} r={r} fill="#111428" stroke={isWaitBeat ? FROST_CYAN : PALETTE.gold} strokeWidth={5} />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return (
            <line
              key={i}
              x1={Math.cos(a) * (r * 0.78)}
              y1={Math.sin(a) * (r * 0.78)}
              x2={Math.cos(a) * (r * 0.9)}
              y2={Math.sin(a) * (r * 0.9)}
              stroke={FROST_ICE}
              strokeWidth={4}
              strokeLinecap="round"
            />
          );
        })}
        {isBodyClock ? (
          <path d={`M ${-r * 0.65} 0 A ${r * 0.65} ${r * 0.65} 0 1 1 ${r * 0.65} 0`} fill="none" stroke={PALETTE.orange} strokeWidth={6} strokeDasharray="10 8" />
        ) : null}
        <g transform={`rotate(${handAng})`}>
          <line x1={0} y1={16} x2={0} y2={-r * 0.72} stroke={PALETTE.orange} strokeWidth={7} strokeLinecap="round" />
        </g>
        <circle cx={0} cy={0} r={12} fill={PALETTE.gold} stroke={LINE_DARK} strokeWidth={3.5} />
        <rect x={-96} y={r * 0.34} width={192} height={54} rx={12} fill="#090A14" stroke={isWaitBeat ? FROST_CYAN : PALETTE.gold} strokeWidth={3} />
        <text y={r * 0.34 + 38} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={36} fill={isWaitBeat ? PALETTE.cyan : PALETTE.gold}>
          {isBodyClock ? 'SYNC LOST' : `0${mins}:${secs}`}
        </text>
      </g>
      {isDelay ? <WorldSign x={clockX} y={clockY + r + 52} t={t} title="LIGHT DELAY" sub="299,792 KM/S" color={PALETTE.sky} /> : null}
      <WorldGround ground={ground} fill="#192036" rim={isWaitBeat ? FROST_CYAN : PALETTE.gold} frost={0.25} seed={35} />
      <AtmospherePass id={id} lights={[[clockX, clockY, r * 2.5]]} t={t} W={W} H={H} veilO={0.32} />
    </g>
  );
};

// ---------------------------------------------------------------- 3. noonblack
export const NoonblackSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { segId, vert, heroX, sc } = parseShot(id, sp, W, H);
  const isLastPhoton = segId === 'S20';
  const isNoSunset = segId === 'S21';
  const fadeDay = isLastPhoton ? clamp(1 - easeOut(clamp(p * 2.4))) : 0;

  if (layer === 'far') {
    return (
      <g>
        <DarkSky id={id} top="#060510" mid="#0A0D20" horizon="#131932" ground={ground} t={t} seed={43} starsN={145} starO={0.95 * (1 - fadeDay * 0.7)} />
        {fadeDay > 0.02 ? <rect x={-1400} y={-1500} width={4800} height={4600} fill="#3B79D9" opacity={fadeDay * 0.65} /> : null}
      </g>
    );
  }
  if (layer === 'near') {
    return <RooftopsNear W={W} H={H} ground={ground} rimColor="#4D5F8A" />;
  }

  const lampX1 = vert ? 0.16 * W : 0.16 * W;
  const lampX2 = vert ? 0.82 * W : 0.84 * W;
  const clockX = vert ? 0.48 * W : heroX;
  const clockY = vert ? 0.42 * H : ground - 310 * sc;

  return (
    <g>
      <TownHorizon ground={ground} seed={47} fill="#14192E" litWindows t={t} />
      {isLastPhoton && fadeDay > 0.02 ? (
        <Cone d={`M ${W * 0.4} -200 L ${W * 0.6} -200 L ${W * 0.85} ${ground} L ${W * 0.15} ${ground} Z`} o={fadeDay * 0.4} />
      ) : null}
      <StreetLamp x={lampX1} ground={ground} h={340 * sc} t={t} on={fadeDay < 0.4} />
      <StreetLamp x={lampX2} ground={ground} h={340 * sc} t={t} on={fadeDay < 0.4} />
      {/* Outdoor town clock tower showing NOON 12:00 */}
      <g transform={`translate(${clockX} ${clockY})`}>
        <rect x={-48} y={40} width={96} height={ground - clockY} fill="#1E233B" stroke={LINE_DARK} strokeWidth={4} />
        <circle cx={0} cy={0} r={86 * sc} fill="#121426" stroke={PALETTE.gold} strokeWidth={5} />
        <line x1={0} y1={0} x2={0} y2={-54 * sc} stroke={PALETTE.cream} strokeWidth={6} strokeLinecap="round" />
        <line x1={0} y1={0} x2={0} y2={-40 * sc} stroke={PALETTE.orange} strokeWidth={5} strokeLinecap="round" />
        <WorldSign x={0} y={110 * sc} t={t} title="12:00 NOON" sub={isNoSunset ? 'NO SUNSET' : 'ZERO LIGHT'} color={PALETTE.gold} />
      </g>
      <WorldGround ground={ground} fill="#1A2033" rim="#7C94BE" frost={0.15} seed={49} />
      {/* Crosswalk dashes */}
      {[0.24, 0.38, 0.52, 0.66, 0.78].map((xf, i) => (
        <rect key={i} x={xf * W - 36} y={ground + 26} width={72} height={14} rx={4} fill={FROST_CREAM} opacity={0.22} />
      ))}
      <AtmospherePass
        id={id}
        lights={[
          [lampX1 + 59, ground - 260 * sc, 340 * sc],
          [lampX2 + 59, ground - 260 * sc, 340 * sc],
          [clockX, clockY, 260 * sc],
        ]}
        t={t}
        W={W}
        H={H}
        veilO={0.35}
      />
    </g>
  );
};

// ---------------------------------------------------------------- 4. weekcal
export const WeekcalSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { segId, vert, heroX, sc } = parseShot(id, sp, W, H);
  const isEndTimer = segId === 'S107' || segId === 'S108';
  const isSummary = segId === 'S134';
  const curDay = isEndTimer ? 7 : Math.min(7, 1 + Math.floor(easeInOut(clamp(p / 0.85)) * 6.99));
  const flipPhase = isEndTimer ? 0 : (p * 6) % 1;
  const pageScaleY = isEndTimer ? 1 : Math.max(0.18, Math.abs(Math.cos(flipPhase * Math.PI)));

  if (layer === 'far') {
    return <DarkSky id={id} top="#080614" mid="#10132A" horizon="#1B2242" ground={ground} t={t} seed={53} starsN={105} />;
  }
  if (layer === 'near') {
    return <GroundEdgeNear W={W} H={H} ground={ground} tint="#0D1020" rim={FROST_ICE} />;
  }

  const calX = vert ? 0.48 * W : heroX;
  const calY = vert ? 0.39 * H : 0.48 * H;

  return (
    <g>
      {/* 7-day timeline bar */}
      <g transform={`translate(${vert ? 0.48 * W : W * 0.5} ${vert ? 0.515 * H : 0.27 * H})`}>
        {Array.from({ length: 7 }).map((_, i) => {
          const d = i + 1;
          const dx = (i - 3) * (vert ? 92 : 120);
          const active = d <= curDay;
          const col = d >= 6 ? PALETTE.cyan : active ? PALETTE.gold : '#3A4366';
          return (
            <g key={d} transform={`translate(${dx} 0)`}>
              <rect x={-32} y={-24} width={64} height={48} rx={10} fill="#14182E" stroke={col} strokeWidth={3.5} opacity={active ? 1 : 0.45} />
              <text y={8} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={22} fill={col}>
                D{d}
              </text>
            </g>
          );
        })}
      </g>
      {/* Main flip calendar or fanned recap */}
      {isSummary ? (
        <g transform={`translate(${calX} ${calY}) scale(${sc})`}>
          {[1, 2, 3, 4, 5, 6, 7].map((d, i) => (
            <g key={d} transform={`translate(${(i - 3) * 32} ${Math.abs(i - 3) * 10}) rotate(${(i - 3) * 6})`}>
              <rect x={-70} y={-90} width={140} height={180} rx={14} fill={d === 7 ? '#192944' : '#161A2F'} stroke={LINE_DARK} strokeWidth={4} />
              <text y={22} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={44} fill={d === 7 ? PALETTE.cyan : PALETTE.gold}>
                {d}
              </text>
            </g>
          ))}
        </g>
      ) : (
        <g transform={`translate(${calX} ${calY}) scale(${sc * 1.15})`}>
          <Glow x={0} y={0} r={220} kind={curDay >= 6 ? 'cool' : 'warm'} o={0.5} />
          <rect x={-105} y={-120} width={210} height={240} rx={18} fill="#14182C" stroke={LINE_DARK} strokeWidth={4} />
          <g transform={`scale(1 ${pageScaleY})`}>
            <rect x={-96} y={-108} width={192} height={216} rx={14} fill={curDay >= 5 ? '#1B2A44' : '#202642'} stroke={LINE_DARK} strokeWidth={4} />
            <path d="M -96 -62 L 96 -62 L 96 -94 Q 96 -108 82 -108 L -82 -108 Q -96 -108 -96 -94 Z" fill="#D44C4C" stroke={LINE_DARK} strokeWidth={4} />
            <text y={-74} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={22} fill={PALETTE.cream} letterSpacing={2}>
              DARKNESS
            </text>
            <text y={46} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={92} fill={curDay >= 6 ? PALETTE.cyan : PALETTE.gold}>
              {curDay}
            </text>
          </g>
          {[-56, 56].map((rx, i) => (
            <rect key={i} x={rx - 8} y={-136} width={16} height={34} rx={8} fill={FROST_ICE} stroke={LINE_DARK} strokeWidth={3.5} />
          ))}
          {isEndTimer ? (
            <circle
              cx={0}
              cy={0}
              r={136}
              fill="none"
              stroke={PALETTE.gold}
              strokeWidth={7}
              strokeDasharray={`${Math.max(4, (1 - p) * 854)} 854`}
              transform="rotate(-90)"
            />
          ) : null}
        </g>
      )}
      <WorldGround ground={ground} fill="#1A2136" rim={curDay >= 6 ? FROST_CYAN : PALETTE.gold} frost={curDay / 7} seed={57} />
      <AtmospherePass id={id} lights={[[calX, calY, 420 * sc]]} t={t} W={W} H={H} veilO={0.3} />
    </g>
  );
};

// ---------------------------------------------------------------- 5. normalday
export const NormaldaySet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { segId, vert, heroX, sc } = parseShot(id, sp, W, H);
  const frozenGround = Boolean(sp.frost ?? (segId === 'S114'));
  const slam = segId === 'S114' ? easeOut(clamp(p * 3.2)) : 1;

  if (layer === 'far') {
    return (
      <g>
        {frozenGround && slam < 0.99 ? <DarkSky id={`${id}dk`} ground={ground} t={t} seed={61} starsN={80} /> : null}
        <g opacity={slam}>
          <defs>
            <linearGradient id={`${id}bluesky`} x1="0" y1="-1200" x2="0" y2={ground} gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1D56B8" />
              <stop offset="60%" stopColor="#4A96E8" />
              <stop offset="100%" stopColor="#9ED4FA" />
            </linearGradient>
          </defs>
          <rect x={-1400} y={-1500} width={4800} height={4600} fill={`url(#${id}bluesky)`} />
          {/* Drifting vector clouds */}
          {[0.18, 0.55, 0.85].map((xf, i) => {
            const cx = ((xf * W + t * (0.4 + i * 0.15)) % (W + 400)) - 200;
            const cy = ground * (0.28 + (i % 2) * 0.14);
            return (
              <g key={i} transform={`translate(${cx} ${cy}) scale(${sc})`} opacity={0.9}>
                <rect x={-85} y={-24} width={170} height={48} rx={24} fill="#F4F8FF" stroke={LINE_DARK} strokeWidth={3.5} />
                <circle cx={-30} cy={-24} r={30} fill="#F4F8FF" />
                <circle cx={22} cy={-30} r={36} fill="#F4F8FF" />
              </g>
            );
          })}
        </g>
      </g>
    );
  }
  if (layer === 'near') {
    return <RooftopsNear W={W} H={H} ground={ground} rimColor={frozenGround ? FROST_CREAM : TORCH_GOLD} />;
  }

  const sunX = vert ? 0.72 * W : heroX;
  const sunY = vert ? 0.39 * H : 0.34 * H;
  const treeX = vert ? 0.18 * W : (heroX > W * 0.5 ? 0.16 * W : 0.82 * W);

  return (
    <g>
      <TownHorizon ground={ground} seed={63} fill={frozenGround ? '#3B4F70' : '#2C4D72'} frostRim={frozenGround ? FROST_CREAM : '#A5D6FF'} />
      <SunDiscArt x={sunX} y={sunY} r={Math.min(W, H) * 0.12} t={t} black={false} />
      {/* Leafy tree swaying gently */}
      <g transform={`translate(${treeX} ${ground}) scale(${sc})`}>
        <rect x={-16} y={-210} width={32} height={210} fill="#5C3D2E" stroke={LINE_DARK} strokeWidth={4} />
        <g transform={`rotate(${1.5 * Math.sin(t / 14)})`}>
          <circle cx={0} cy={-250} r={92} fill={frozenGround ? '#4E7D94' : '#358E6B'} stroke={LINE_DARK} strokeWidth={4} />
          <circle cx={-56} cy={-210} r={64} fill={frozenGround ? '#6293AB' : '#40A67C'} stroke={LINE_DARK} strokeWidth={4} />
          <circle cx={58} cy={-214} r={62} fill={frozenGround ? '#6293AB' : '#40A67C'} stroke={LINE_DARK} strokeWidth={4} />
        </g>
      </g>
      {/* Pure silhouette vector birds (no faces) */}
      {!frozenGround
        ? [0, 1, 2].map((i) => {
            const bx = ((0.22 * W + i * 190 + t * 2.2) % (W + 300)) - 150;
            const by = ground * (0.36 + i * 0.08) + Math.sin(t / 7 + i) * 14;
            const flap = Math.sin(t / 3.5 + i * 1.3) * 14;
            return (
              <path
                key={i}
                d={`M ${bx - 22} ${by + flap} Q ${bx - 10} ${by - 12} ${bx} ${by} Q ${bx + 10} ${by - 12} ${bx + 22} ${by + flap}`}
                fill="none"
                stroke={LINE_DARK}
                strokeWidth={5}
                strokeLinecap="round"
              />
            );
          })
        : null}
      <WorldGround ground={ground} fill={frozenGround ? '#3B516E' : '#3A7459'} rim={frozenGround ? FROST_CREAM : '#DDF4B8'} frost={frozenGround ? 0.9 : 0} seed={65} />
      <Dust t={t} seed={69} x0={0} y0={0} w={W} h={ground} n={26} o={0.35} />
    </g>
  );
};

// ---------------------------------------------------------------- 6. starsnoon
export const StarsnoonSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { segId, vert, heroX, sc } = parseShot(id, sp, W, H);
  const showPlanets = segId === 'S32' || segId === 'S33';
  const showMilky = segId === 'S27' || segId === 'S26' || segId === 'S135';

  if (layer === 'far') {
    return (
      <g>
        <DarkSky id={id} top="#05040D" mid="#0A0E22" horizon="#131D3A" ground={ground} t={t} seed={71} starsN={180} starO={0.96} />
        <MilkyWay W={W} ground={ground} t={t} seed={73} o={showMilky ? 0.42 : 0.25} />
      </g>
    );
  }
  if (layer === 'near') {
    return <RooftopsNear W={W} H={H} ground={ground} rimColor="#5E73A8" />;
  }

  const lampX = vert ? 0.8 * W : (heroX > W * 0.5 ? 0.84 * W : 0.16 * W);
  const clockX = vert ? 0.22 * W : (heroX > W * 0.5 ? 0.18 * W : 0.82 * W);

  return (
    <g>
      <TownHorizon ground={ground} seed={77} fill="#12172C" litWindows t={t} />
      {/* Constellation lines over noon sky */}
      <g stroke={FROST_CYAN} strokeWidth={2} opacity={0.28}>
        <polyline points={`${W * 0.22},${ground * 0.34} ${W * 0.31},${ground * 0.26} ${W * 0.42},${ground * 0.31} ${W * 0.48},${ground * 0.22}`} fill="none" />
        <polyline points={`${W * 0.62},${ground * 0.29} ${W * 0.72},${ground * 0.23} ${W * 0.81},${ground * 0.33}`} fill="none" />
      </g>
      {showPlanets ? (
        <g>
          {[
            { name: 'VENUS', x: 0.3 * W, y: vert ? 0.38 * H : 0.34 * H, col: '#FFE0A3', cut: 0.2 },
            { name: 'MARS', x: 0.5 * W, y: vert ? 0.44 * H : 0.29 * H, col: '#FF7D5C', cut: 0.45 },
            { name: 'JUPITER', x: 0.7 * W, y: vert ? 0.38 * H : 0.36 * H, col: '#F2B33D', cut: 0.7 },
          ].map((pl, i) => {
            const off = p > pl.cut;
            return (
              <g key={i} transform={`translate(${pl.x} ${pl.y})`}>
                {!off ? <Glow x={0} y={0} r={52} kind="warm" o={0.7} /> : null}
                <circle cx={0} cy={0} r={22 * sc} fill={off ? '#0A0B14' : pl.col} stroke={off ? '#465278' : LINE_DARK} strokeWidth={3.5} strokeDasharray={off ? '6 5' : undefined} />
                <BrandChip x={0} y={48 * sc} t={t + 10} text={off ? `${pl.name} OFF` : pl.name} color={off ? PALETTE.sky : PALETTE.gold} />
              </g>
            );
          })}
        </g>
      ) : null}
      <StreetLamp x={lampX} ground={ground} h={330 * sc} t={t} on />
      <WorldSign x={clockX} y={ground - 130 * sc} t={t} title="12:15 PM" sub="STARS OUT" color={PALETTE.sky} />
      <WorldGround ground={ground} fill="#182034" rim="#7C94BE" frost={0.2} seed={79} />
      <AtmospherePass id={id} lights={[[lampX + 59, ground - 260 * sc, 360 * sc]]} t={t} W={W} H={H} veilO={0.32} />
    </g>
  );
};

// ---------------------------------------------------------------- 7. moonblack
export const MoonblackSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { segId, vert, heroX, sc } = parseShot(id, sp, W, H);
  const relight = segId === 'S115';
  const dimOut = segId === 'S28' ? clamp(1 - easeOut(clamp(p * 1.8))) : relight ? easeInOut(p) : 0;
  const showDiagram = segId === 'S30' || segId === 'S31';

  if (layer === 'far') {
    return <DarkSky id={id} top="#05040E" mid="#0B0F24" horizon="#16203F" ground={ground} t={t} seed={83} starsN={155} />;
  }
  if (layer === 'near') {
    return <RooftopsNear W={W} H={H} ground={ground} rimColor={relight ? FROST_CREAM : '#4B5B82'} />;
  }

  const mx = vert ? 0.48 * W : heroX;
  const my = vert ? 0.42 * H : 0.44 * H;
  const mr = Math.min(W, H) * 0.16;

  return (
    <g>
      <TownHorizon ground={ground} seed={87} fill="#14192F" litWindows t={t} />
      <g transform={`translate(${mx} ${my})`}>
        {dimOut > 0.05 ? <Glow x={0} y={0} r={mr * 2.4} kind="cool" o={dimOut * 0.7} /> : null}
        <circle cx={0} cy={0} r={mr} fill="#0A0A16" stroke={dimOut > 0.2 ? FROST_CREAM : '#4E5D85'} strokeWidth={4} strokeDasharray={dimOut > 0.2 ? undefined : '10 8'} />
        {/* Faint moon craters visible only in dim/lit state */}
        <g opacity={0.14 + dimOut * 0.86}>
          <circle cx={0} cy={0} r={mr - 2} fill="#DCE4F4" />
          <circle cx={-mr * 0.35} cy={-mr * 0.2} r={mr * 0.22} fill="#B8C4DD" />
          <circle cx={mr * 0.28} cy={mr * 0.24} r={mr * 0.28} fill="#B8C4DD" />
          <circle cx={mr * 0.15} cy={-mr * 0.42} r={mr * 0.13} fill="#B8C4DD" />
        </g>
      </g>
      {showDiagram ? (
        <g>
          <line x1={mx - mr * 1.9} y1={my - mr * 0.6} x2={mx - mr * 1.05} y2={my - mr * 0.15} stroke={PALETTE.red} strokeWidth={4} strokeDasharray="8 8" opacity={0.7} />
          <WorldSign x={mx} y={my + mr + 55 * sc} t={t} title="NO SUNLIGHT" sub="NO REFLECTION" color={PALETTE.sky} />
        </g>
      ) : null}
      <WorldGround ground={ground} fill="#171E33" rim={relight ? FROST_CREAM : '#6A7EA8'} frost={0.25} seed={89} />
      <AtmospherePass id={id} lights={[[mx, my, mr * 2.2]]} t={t} W={W} H={H} veilO={0.34} />
    </g>
  );
};

// ---------------------------------------------------------------- 8. citylights
export const CitylightsSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { segId, vert, heroX, sc } = parseShot(id, sp, W, H);
  const strain = segId === 'S93';
  const plants = segId === 'S95';

  if (layer === 'far') {
    return <DarkSky id={id} top="#070614" mid="#0D1228" horizon="#222346" ground={ground} t={t} seed={97} starsN={115} />;
  }
  if (layer === 'near') {
    return <RooftopsNear W={W} H={H} ground={ground} rimColor={TORCH_GOLD} />;
  }

  const lampX1 = vert ? 0.18 * W : 0.18 * W;
  const lampX2 = vert ? 0.82 * W : 0.82 * W;
  const towerX = vert ? 0.48 * W : heroX;

  return (
    <g>
      <TownHorizon ground={ground} seed={101} fill="#161A31" litWindows t={strain ? t * 2.4 : t} />
      {/* Midground hero lit apartment block / power tower */}
      <g transform={`translate(${towerX} ${ground}) scale(${sc})`}>
        <rect x={-110} y={-410} width={220} height={410} rx={8} fill="#1E233D" stroke={LINE_DARK} strokeWidth={4} />
        {Array.from({ length: 12 }).map((_, i) => {
          const col = i % 3;
          const row = Math.floor(i / 3);
          const flk = strain ? (Math.sin(t * 0.9 + i * 2.1) > -0.35 ? 0.85 : 0.2) : 0.92;
          return (
            <rect
              key={i}
              x={-80 + col * 58}
              y={-370 + row * 78}
              width={40}
              height={48}
              rx={4}
              fill={TORCH_GOLD}
              opacity={flk}
              stroke={LINE_DARK}
              strokeWidth={3}
            />
          );
        })}
        {/* Blinking rooftop beacon */}
        <line x1={0} y1={-410} x2={0} y2={-465} stroke={LINE_DARK} strokeWidth={5} />
        <circle cx={0} cy={-470} r={9} fill={PALETTE.red} opacity={0.45 + 0.55 * Math.sin(t / 7)} />
      </g>
      <StreetLamp x={lampX1} ground={ground} h={320 * sc} t={t} on coneO={0.28} />
      <StreetLamp x={lampX2} ground={ground} h={320 * sc} t={t} on coneO={0.28} />
      {strain ? (
        <WorldSign x={towerX} y={vert ? 0.35 * H : ground - 495 * sc} t={t} title="GRID STRAIN" sub="HEATING PEAK" color={PALETTE.orange} />
      ) : null}
      {plants ? (
        <WorldSign x={towerX} y={vert ? 0.35 * H : ground - 495 * sc} t={t} title="NUCLEAR · GAS" sub="GEOTHERMAL ON" color={PALETTE.green} />
      ) : null}
      <WorldGround ground={ground} fill="#1B2136" rim={TORCH_GOLD} frost={strain || plants ? 0.5 : 0.15} seed={103} />
      <AtmospherePass
        id={id}
        lights={[
          [towerX, ground - 240 * sc, 360 * sc],
          [lampX1 + 59, ground - 240 * sc, 320 * sc],
          [lampX2 + 59, ground - 240 * sc, 320 * sc],
        ]}
        t={t}
        W={W}
        H={H}
        veilO={0.28}
      />
    </g>
  );
};

// ---------------------------------------------------------------- 9. solarstop
export const SolarstopSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { segId, vert, heroX, sc } = parseShot(id, sp, W, H);
  const frosted = segId === 'S94';
  const drop = segId === 'S36' ? clamp(1 - easeOut(clamp(p * 2.2))) : 0;

  if (layer === 'far') {
    return <DarkSky id={id} top="#080614" mid="#0E142B" horizon="#18223D" ground={ground} t={t} seed={107} starsN={125} />;
  }
  if (layer === 'near') {
    return <GroundEdgeNear W={W} H={H} ground={ground} tint="#0D1120" rim={frosted ? FROST_ICE : PALETTE.red} />;
  }

  const px = vert ? 0.48 * W : heroX;
  const py = vert ? 0.44 * H : ground - 165 * sc;
  const needleAng = lerp(-68, 52, drop);

  return (
    <g>
      {/* Distant dark solar farm silhouettes */}
      {[0.12, 0.28, 0.68, 0.86].map((xf, i) => (
        <polygon
          key={i}
          points={`${xf * W - 65},${ground} ${xf * W - 45},${ground - 55} ${xf * W + 55},${ground - 45} ${xf * W + 35},${ground}`}
          fill="#141C33"
          stroke={LINE_DARK}
          strokeWidth={3.5}
        />
      ))}
      {/* Main solar panel + zero meter */}
      <g transform={`translate(${px} ${py}) scale(${sc})`}>
        <rect x={-14} y={-20} width={28} height={190} fill="#2A314A" stroke={LINE_DARK} strokeWidth={4} />
        <g transform="rotate(-14)">
          <rect x={-165} y={-85} width={330} height={140} rx={10} fill="#14223D" stroke={LINE_DARK} strokeWidth={4} />
          {[-100, -33, 33, 100].map((gx, i) => (
            <line key={i} x1={gx} y1={-85} x2={gx} y2={55} stroke="#2B426E" strokeWidth={3} />
          ))}
          {[-38, 8].map((gy, i) => (
            <line key={i} x1={-165} y1={gy} x2={165} y2={gy} stroke="#2B426E" strokeWidth={3} />
          ))}
          {frosted ? <polygon points="-165,-85 -40,-85 -165,25" fill={FROST_ICE} opacity={0.55} /> : null}
        </g>
        {/* Zero power gauge */}
        <g transform="translate(0 -165)">
          <circle cx={0} cy={0} r={66} fill="#121324" stroke={PALETTE.red} strokeWidth={4.5} />
          <path d="M -46 14 A 48 48 0 0 1 46 14" fill="none" stroke="#2D3654" strokeWidth={10} strokeLinecap="round" />
          <g transform={`rotate(${needleAng})`}>
            <line x1={0} y1={6} x2={0} y2={-42} stroke={PALETTE.red} strokeWidth={5} strokeLinecap="round" />
          </g>
          <circle cx={0} cy={0} r={9} fill={PALETTE.cream} />
          <BrandChip x={0} y={76} t={t + 10} text="0.0 kW" color={PALETTE.red} />
        </g>
      </g>
      <WorldGround ground={ground} fill="#1B2338" rim={frosted ? FROST_ICE : '#5D6E94'} frost={frosted ? 0.75 : 0.25} seed={109} />
      <AtmospherePass id={id} lights={[[px, py - 140 * sc, 360 * sc]]} t={t} W={W} H={H} veilO={0.34} />
    </g>
  );
};
