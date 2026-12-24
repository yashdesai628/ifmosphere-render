// Chapters 3-4 sets (9 sets): lightpath, photosyn, plantreserve, crops, bigtree, animalsdark, heatescape, thermodrop, frostfields.
import React from 'react';
import { PALETTE, FONTS, BrandChip } from '../../brand';
import { Glow } from '../../engine/light';
import { clamp, lerp, easeInOut, easeOut } from '../../engine/anim';
import type { SetProps } from './render';
import {
  LINE_DARK, FROST_CREAM, FROST_ICE, FROST_CYAN, TORCH_AMBER, TORCH_GOLD,
  parseShot, DarkSky, WorldGround, SnowDriftParticles, GroundEdgeNear,
  IceCornersNear, OrbitRingNear, WorldSign, AtmospherePass,
} from './sets-common';

// ---------------------------------------------------------------- 10. lightpath
export const LightpathSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { segId, vert, sc } = parseShot(id, sp, W, H);
  const isReturning = segId === 'S112' || (vert && segId === 'S12');
  const isTailGap = segId === 'S19';
  const isGravityOrbit = segId === 'S23';

  if (layer === 'far') {
    return <DarkSky id={id} top="#060512" mid="#0B0F26" horizon="#141C3A" ground={ground} t={t} seed={113} starsN={160} />;
  }
  if (layer === 'near') {
    return <OrbitRingNear W={W} H={H} />;
  }

  const sunX = vert ? 0.22 * W : 0.16 * W;
  const sunY = vert ? 0.34 * H : 0.36 * H;
  const earthX = vert ? 0.78 * W : 0.84 * W;
  const earthY = vert ? 0.4 * H : 0.42 * H;
  const beamStart = isTailGap ? lerp(0.15, 0.78, easeInOut(p)) : 0;
  const beamEnd = isReturning ? lerp(0.12, 0.96, easeOut(p)) : 1;

  return (
    <g>
      {/* Orbital arc */}
      <ellipse
        cx={sunX}
        cy={sunY}
        rx={Math.hypot(earthX - sunX, earthY - sunY)}
        ry={Math.hypot(earthX - sunX, earthY - sunY) * 0.42}
        fill="none"
        stroke={isGravityOrbit ? PALETTE.sky : '#34466E'}
        strokeWidth={isGravityOrbit ? 4 : 2.5}
        strokeDasharray="10 10"
        opacity={isGravityOrbit ? 0.7 : 0.4}
      />
      {/* Photon beam */}
      <line
        x1={lerp(sunX, earthX, beamStart)}
        y1={lerp(sunY, earthY, beamStart)}
        x2={lerp(sunX, earthX, beamEnd)}
        y2={lerp(sunY, earthY, beamEnd)}
        stroke={TORCH_GOLD}
        strokeWidth={12 * sc}
        opacity={0.28}
        strokeLinecap="round"
      />
      {Array.from({ length: 12 }).map((_, i) => {
        const k = (i / 12 + t * 0.015) % 1;
        if (k < beamStart || k > beamEnd) return null;
        return (
          <circle
            key={i}
            cx={lerp(sunX, earthX, k)}
            cy={lerp(sunY, earthY, k)}
            r={7 * sc}
            fill={TORCH_GOLD}
            stroke={LINE_DARK}
            strokeWidth={2}
          />
        );
      })}
      {/* Sun disc (black if tail gap / gravity) */}
      <g transform={`translate(${sunX} ${sunY})`}>
        <Glow x={0} y={0} r={140 * sc} kind="warm" o={isTailGap || isGravityOrbit ? 0.35 : 0.85} />
        <circle cx={0} cy={0} r={68 * sc} fill={isTailGap || isGravityOrbit ? '#090710' : PALETTE.gold} stroke={PALETTE.gold} strokeWidth={5} />
      </g>
      {/* Earth disc */}
      <g transform={`translate(${earthX} ${earthY})`}>
        <Glow x={0} y={0} r={120 * sc} kind="cool" o={0.6} />
        <circle cx={0} cy={0} r={54 * sc} fill="#1B558E" stroke={LINE_DARK} strokeWidth={4} />
        <path d={`M ${-22 * sc} ${-20 * sc} Q ${8 * sc} ${-30 * sc} ${20 * sc} ${6 * sc} Q ${-6 * sc} ${28 * sc} ${-26 * sc} ${8 * sc} Z`} fill="#2FB7A6" />
        <circle cx={0} cy={0} r={54 * sc} fill="none" stroke={FROST_CYAN} strokeWidth={3} opacity={0.65} />
      </g>
      <WorldSign x={0.5 * W} y={vert ? 0.51 * H : 0.61 * H} t={t} title={isGravityOrbit ? 'GRAVITY STAYS' : '8 MIN 20 SEC'} sub="150 MILLION KM" color={isGravityOrbit ? PALETTE.sky : PALETTE.gold} />
      <WorldGround ground={ground} fill="#12172B" rim="#485B8C" frost={0.1} seed={115} />
      <AtmospherePass id={id} lights={[[sunX, sunY, 240 * sc], [earthX, earthY, 220 * sc]]} t={t} W={W} H={H} veilO={0.28} />
    </g>
  );
};

// ---------------------------------------------------------------- 11. photosyn
export const PhotosynSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { segId, vert, heroX, sc } = parseShot(id, sp, W, H);
  const restart = segId === 'S116';
  const active = restart ? easeOut(clamp(p * 1.8)) : clamp(1 - easeInOut(clamp(p * 1.6)));

  if (layer === 'far') {
    return <DarkSky id={id} top="#080614" mid="#0D1724" horizon="#15262E" ground={ground} t={t} seed={121} starsN={90} />;
  }
  if (layer === 'near') {
    return <GroundEdgeNear W={W} H={H} ground={ground} tint="#0E151B" rim="#3B7069" />;
  }

  const lx = vert ? 0.48 * W : heroX;
  const ly = vert ? 0.44 * H : ground - 210 * sc;

  return (
    <g>
      {/* Background dark botanical silhouettes */}
      {[0.14, 0.25, 0.78, 0.88].map((xf, i) => (
        <path key={i} d={`M ${xf * W} ${ground} Q ${xf * W + 24} ${ground - 180} ${xf * W - 15} ${ground - 310}`} fill="none" stroke="#182D2B" strokeWidth={12} strokeLinecap="round" />
      ))}
      <g transform={`translate(${lx} ${ly}) scale(${sc * 1.1})`}>
        <Glow x={0} y={-20} r={220} kind={restart ? 'warm' : 'cool'} o={0.25 + active * 0.45} />
        {/* Stem & leaf blade */}
        <path d="M 0 185 Q -12 80 0 -10" fill="none" stroke="#287058" strokeWidth={14} strokeLinecap="round" />
        <g transform={`rotate(${Math.sin(t / 14) * 2.5})`}>
          <path d="M 0 20 C -115 -15 -125 -165 0 -220 C 125 -165 115 -15 0 20 Z" fill={active > 0.35 ? '#2FB7A6' : '#3E5E68'} stroke={LINE_DARK} strokeWidth={4} />
          <path d="M 0 10 L 0 -190 M 0 -45 L -52 -82 M 0 -95 L 55 -132 M 0 -135 L -44 -168" fill="none" stroke={active > 0.35 ? '#B4F7CE' : '#7CA0AD'} strokeWidth={4} strokeLinecap="round" />
        </g>
        {/* Incoming photon arrows */}
        {[-60, 0, 60].map((ox, i) => {
          const shift = ((t * 2 + i * 24) % 90);
          return (
            <g key={i} transform={`translate(${ox - 110 + shift * active * 0.4} ${-240 + shift * active * 0.4})`} opacity={0.15 + active * 0.85}>
              <line x1={0} y1={0} x2={46} y2={46} stroke={TORCH_GOLD} strokeWidth={6} strokeLinecap="round" />
              <polygon points="46,46 32,44 44,32" fill={TORCH_GOLD} />
            </g>
          );
        })}
        <BrandChip x={0} y={-245} t={t + 10} text={restart ? 'PHOTOSYNTHESIS ON' : 'PHOTOSYNTHESIS 0%'} color={restart ? PALETTE.green : PALETTE.cyan} />
      </g>
      <WorldGround ground={ground} fill="#182628" rim="#489389" frost={restart ? 0.25 : 0.4} seed={123} />
      <AtmospherePass id={id} lights={[[lx, ly - 60 * sc, 380 * sc]]} t={t} W={W} H={H} veilO={0.3} />
    </g>
  );
};

// ---------------------------------------------------------------- 12. plantreserve
export const PlantreserveSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { segId, vert, heroX, heroSide, sc } = parseShot(id, sp, W, H);
  const phoneMode = segId === 'S41';
  const charge = lerp(0.84, 0.56, easeInOut(p));
  const bars = Math.max(1, Math.round(charge * 5));

  if (layer === 'far') {
    return <DarkSky id={id} top="#080614" mid="#10152D" horizon="#1B2542" ground={ground} t={t} seed={127} starsN={85} />;
  }
  if (layer === 'near') {
    return <GroundEdgeNear W={W} H={H} ground={ground} tint="#0F1324" rim="#52628E" />;
  }

  const px = vert ? (heroSide === 1 ? 0.68 * W : 0.28 * W) : heroX;
  const py = ground;

  return (
    <g>
      <g transform={`translate(${px} ${py}) scale(${sc})`}>
        {/* Terracotta pot & leafy stem */}
        <polygon points="-58,-90 58,-90 42,0 -42,0" fill="#B85D43" stroke={LINE_DARK} strokeWidth={4} />
        <rect x={-66} y={-106} width={132} height={24} rx={6} fill="#CC6B4E" stroke={LINE_DARK} strokeWidth={4} />
        <path d="M 0 -106 L 0 -220" stroke="#2D8C6D" strokeWidth={12} strokeLinecap="round" />
        <path d="M 0 -150 C -75 -165 -85 -225 -10 -205 Z" fill="#2FB7A6" stroke={LINE_DARK} strokeWidth={4} />
        <path d="M 0 -180 C 75 -195 85 -255 10 -235 Z" fill="#3AC7A8" stroke={LINE_DARK} strokeWidth={4} />
        {/* Battery gauge */}
        <g transform="translate(135 -215)">
          <rect x={-48} y={-95} width={96} height={175} rx={14} fill="#14172C" stroke={LINE_DARK} strokeWidth={4} />
          <rect x={-22} y={-110} width={44} height={18} rx={5} fill="#465278" stroke={LINE_DARK} strokeWidth={3.5} />
          {[0, 1, 2, 3, 4].map((b) => {
            const on = b < bars;
            return (
              <rect
                key={b}
                x={-34}
                y={46 - b * 31}
                width={68}
                height={22}
                rx={4}
                fill={bars <= 2 ? PALETTE.orange : PALETTE.green}
                opacity={on ? 0.92 : 0.14}
              />
            );
          })}
          <BrandChip x={0} y={115} t={t + 10} text={phoneMode ? `${Math.round(charge * 100)}% BATT` : 'RESERVES'} color={PALETTE.gold} />
        </g>
      </g>
      <WorldGround ground={ground} fill="#1B2138" rim="#6A7EA8" frost={0.2} seed={129} />
      <AtmospherePass id={id} lights={[[px, vert ? 0.42 * H : ground - 190 * sc, 360 * sc]]} t={t} W={W} H={H} veilO={0.3} />
    </g>
  );
};

// ---------------------------------------------------------------- 13. crops
export const CropsSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { segId, vert, sc } = parseShot(id, sp, W, H);
  const heavyIce = segId !== 'S42';
  const seedlings = segId === 'S124';
  const frostAmt = heavyIce ? 0.9 : lerp(0.3, 0.85, easeOut(p));

  if (layer === 'far') {
    return <DarkSky id={id} top="#080614" mid="#0F1730" horizon="#1B2B48" ground={ground} t={t} seed={131} starsN={130} />;
  }
  if (layer === 'near') {
    return (
      <g>
        <IceCornersNear W={W} H={H} ground={ground} />
        <SnowDriftParticles t={t} W={W} H={H} seed={133} n={34} wind={1.2} o={0.7} />
      </g>
    );
  }

  const sway = Math.sin(t / 10) * 4;
  return (
    <g>
      {/* Distant dark barn silhouette */}
      <g transform={`translate(${W * (vert ? 0.72 : 0.82)} ${ground}) scale(${sc * 0.8})`}>
        <polygon points="-85,0 -85,-95 0,-150 85,-95 85,0" fill="#171E36" stroke={LINE_DARK} strokeWidth={4} />
      </g>
      {/* Frozen wheat/seedling crop rows */}
      {[0.14, 0.24, 0.34, 0.68, 0.78, 0.88].map((xf, i) => {
        const h = seedlings ? 95 : 210 + (i % 2) * 35;
        return (
          <g key={i} transform={`translate(${xf * W} ${ground}) scale(${sc})`}>
            <path
              d={`M 0 0 Q ${sway + (heavyIce ? 26 : 10)} ${-h * 0.55} ${heavyIce ? 38 : 16} ${-h}`}
              fill="none"
              stroke={heavyIce ? FROST_CYAN : '#B89B5E'}
              strokeWidth={9}
              strokeLinecap="round"
            />
            <ellipse
              cx={heavyIce ? 42 : 18}
              cy={-h}
              rx={seedlings ? 10 : 18}
              ry={seedlings ? 16 : 36}
              transform={`rotate(24 ${heavyIce ? 42 : 18} ${-h})`}
              fill={heavyIce ? FROST_ICE : '#C8A552'}
              stroke={LINE_DARK}
              strokeWidth={3.5}
            />
          </g>
        );
      })}
      <WorldGround ground={ground} fill="#202E48" rim={FROST_CREAM} frost={frostAmt} seed={135} />
      <AtmospherePass id={id} lights={[[W * 0.5, ground - 160 * sc, 620 * sc]]} t={t} W={W} H={H} veilO={0.34} />
    </g>
  );
};

// ---------------------------------------------------------------- 14. bigtree
export const BigtreeSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const { segId, vert, heroX, heroSide, sc } = parseShot(id, sp, W, H);
  const returnBeat = segId === 'S125';
  const fallingLeaves = segId === 'S77';

  if (layer === 'far') {
    return <DarkSky id={id} top="#080614" mid="#101830" horizon={returnBeat ? '#2E3B59' : '#182442'} ground={ground} t={t} seed={139} starsN={returnBeat ? 65 : 130} />;
  }
  if (layer === 'near') {
    return <GroundEdgeNear W={W} H={H} ground={ground} tint="#161420" rim={FROST_ICE} />;
  }

  const tx = vert ? (heroSide === 1 ? 0.75 * W : 0.23 * W) : heroX;
  const pulse = 0.65 + 0.35 * Math.sin(t / 10);

  return (
    <g>
      <WorldGround ground={ground} fill="#201926" rim={FROST_ICE} frost={0.6} seed={141} />
      {/* Monumental oak with subterranean glowing root reserves */}
      <g transform={`translate(${tx} ${ground}) scale(${sc})`}>
        {/* Subterranean root reserves glowing gold */}
        <Glow x={0} y={85} r={210} kind="warm" o={0.45 * pulse} />
        {[-120, -55, 0, 60, 125].map((rx, i) => (
          <path
            key={i}
            d={`M 0 0 Q ${rx * 0.45} 45 ${rx} ${85 + (i % 2) * 30}`}
            fill="none"
            stroke={PALETTE.gold}
            strokeWidth={11 - Math.abs(i - 2) * 2}
            strokeLinecap="round"
            opacity={0.75 * pulse}
          />
        ))}
        {/* Gnarled trunk and layered canopy */}
        <path d="M -38 0 L -24 -220 L 24 -220 L 42 0 Z" fill="#46312D" stroke={LINE_DARK} strokeWidth={4} />
        <g transform={vert ? 'translate(0 -140)' : undefined}>
          <circle cx={0} cy={-295} r={145} fill={returnBeat ? '#2F7D6A' : '#1E524E'} stroke={LINE_DARK} strokeWidth={4} />
          <circle cx={-95} cy={-245} r={96} fill={returnBeat ? '#388F77' : '#25605A'} stroke={LINE_DARK} strokeWidth={4} />
          <circle cx={96} cy={-242} r={98} fill={returnBeat ? '#388F77' : '#25605A'} stroke={LINE_DARK} strokeWidth={4} />
          <path d="M -115 -345 Q 0 -410 115 -345" fill="none" stroke={FROST_CREAM} strokeWidth={7} strokeLinecap="round" opacity={0.6} />
        </g>
        <BrandChip x={0} y={132} t={t + 10} text="ROOT RESERVES" color={PALETTE.gold} />
      </g>
      {fallingLeaves
        ? Array.from({ length: 10 }).map((_, i) => {
            const lx = ((i * 190 + t * 1.4) % (W + 100)) - 50;
            const ly = ((i * 95 + t * 2.1) % ground);
            return <ellipse key={i} cx={lx} cy={ly} rx={9} ry={5} transform={`rotate(${t * 3 + i * 30} ${lx} ${ly})`} fill={TORCH_AMBER} opacity={0.8} />;
          })
        : null}
      <AtmospherePass id={id} lights={[[tx, ground - 160 * sc, 420 * sc]]} t={t} W={W} H={H} veilO={0.3} />
    </g>
  );
};

// ---------------------------------------------------------------- 15. animalsdark
export const AnimalsdarkSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const { segId, vert, heroX, sc } = parseShot(id, sp, W, H);
  const frozenLoss = segId === 'S126';

  if (layer === 'far') {
    return <DarkSky id={id} top="#070512" mid="#0E1329" horizon="#192340" ground={ground} t={t} seed={149} starsN={135} />;
  }
  if (layer === 'near') {
    return (
      <g>
        <path d={`M -120 ${H * 0.25} Q ${W * 0.08} ${H * 0.28} ${W * 0.14} ${H * 0.22}`} fill="none" stroke="#0C0B16" strokeWidth={24} strokeLinecap="round" />
        <GroundEdgeNear W={W} H={H} ground={ground} tint="#0D1120" rim="#4E5F8A" />
      </g>
    );
  }

  const bx = vert ? 0.48 * W : heroX;
  const by = vert ? 0.44 * H : 0.42 * H;

  return (
    <g>
      <g transform={`translate(${bx} ${by}) scale(${sc})`}>
        {/* Woodland roost branch */}
        <path d="M -230 15 Q 0 -10 230 10" fill="none" stroke="#36282A" strokeWidth={18} strokeLinecap="round" />
        {/* Perched bird silhouettes (pure geometric shapes, no faces) */}
        {[-120, -55, 10].map((px, i) => (
          <g key={i} transform={`translate(${px} ${-8 + Math.sin(t / 12 + i) * 2})`}>
            <ellipse cx={0} cy={-18} rx={22} ry={16} fill="#252E4A" stroke={LINE_DARK} strokeWidth={3.5} />
            <circle cx={14} cy={-32} r={11} fill="#252E4A" stroke={LINE_DARK} strokeWidth={3.5} />
            <polygon points="24,-33 34,-30 24,-27" fill={PALETTE.gold} />
            <polygon points="-18,-14 -38,-4 -22,-22" fill="#1C233A" stroke={LINE_DARK} strokeWidth={3} />
          </g>
        ))}
        {/* Hanging beehive */}
        <g transform={`translate(140 58) rotate(${Math.sin(t / 15) * 2})`}>
          <Glow x={0} y={24} r={110} kind={frozenLoss ? 'cool' : 'warm'} o={0.5} />
          <ellipse cx={0} cy={0} rx={44} ry={56} fill={frozenLoss ? '#546880' : '#D99438'} stroke={LINE_DARK} strokeWidth={4} />
          {[-22, 0, 22].map((ry, i) => (
            <line key={i} x1={-36} y1={ry} x2={36} y2={ry} stroke={LINE_DARK} strokeWidth={3} opacity={0.55} />
          ))}
          <circle cx={0} cy={14} r={10} fill="#140D12" />
        </g>
      </g>
      <WorldGround ground={ground} fill="#182035" rim={FROST_ICE} frost={frozenLoss ? 0.85 : 0.35} seed={151} />
      <AtmospherePass id={id} lights={[[bx + 120 * sc, by + 60 * sc, 360 * sc]]} t={t} W={W} H={H} veilO={0.34} />
    </g>
  );
};

// ---------------------------------------------------------------- 16. heatescape
export const HeatescapeSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const { segId, vert, heroX, sc } = parseShot(id, sp, W, H);
  const coldEdge = segId === 'S52' || segId === 'S50';

  if (layer === 'far') {
    return <DarkSky id={id} top="#060512" mid="#0B0F26" horizon="#131D3A" ground={ground} t={t} seed={157} starsN={150} />;
  }
  if (layer === 'near') {
    return <OrbitRingNear W={W} H={H} />;
  }

  const ex = vert ? 0.48 * W : heroX;
  const ey = vert ? 0.39 * H : 0.45 * H;
  const r = Math.min(W, H) * 0.165;

  return (
    <g>
      <g transform={`translate(${ex} ${ey})`}>
        <Glow x={0} y={0} r={r * 2.1} kind={coldEdge ? 'cool' : 'warm'} o={0.5} />
        {/* Radiating wavy infrared heat arrows escaping outward */}
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i / 8) * Math.PI * 2;
          const travel = ((t * 1.6 + i * 15) % 64);
          const dist = r + 18 + travel;
          const ax = Math.cos(a) * dist;
          const ay = Math.sin(a) * dist;
          const deg = (a * 180) / Math.PI;
          const op = clamp(1 - travel / 64);
          return (
            <g key={i} transform={`translate(${ax} ${ay}) rotate(${deg})`} opacity={op}>
              <line x1={0} y1={0} x2={34} y2={0} stroke={TORCH_AMBER} strokeWidth={5.5} strokeLinecap="round" />
              <polygon points="44,0 30,-9 30,9" fill={TORCH_AMBER} />
            </g>
          );
        })}
        <circle cx={0} cy={0} r={r} fill="#18497A" stroke={LINE_DARK} strokeWidth={4} />
        <path d={`M ${-r * 0.45} ${-r * 0.25} Q 0 ${-r * 0.45} ${r * 0.35} ${-r * 0.1} Q ${r * 0.1} ${r * 0.35} ${-r * 0.38} ${r * 0.2} Z`} fill={coldEdge ? '#6B99A8' : '#2FB7A6'} stroke={LINE_DARK} strokeWidth={3} />
        <circle cx={0} cy={0} r={r} fill="none" stroke={coldEdge ? FROST_CYAN : TORCH_AMBER} strokeWidth={4} opacity={0.65} />
        <BrandChip x={0} y={r + 48 * sc} t={t + 10} text={segId === 'S50' ? 'ZERO HEAT IN' : 'HEAT RADIATING'} color={PALETTE.orange} />
      </g>
      <WorldGround ground={ground} fill="#13192E" rim="#485B8C" frost={0.15} seed={163} />
      <AtmospherePass id={id} lights={[[ex, ey, r * 2.5]]} t={t} W={W} H={H} veilO={0.3} />
    </g>
  );
};

// ---------------------------------------------------------------- 17. thermodrop
export const ThermodropSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { segId, vert, heroX, sc } = parseShot(id, sp, W, H);
  const isWarm15 = segId === 'S51';
  const isYear73 = segId === 'S103';
  const isClimb = segId === 'S117';
  const isFreezer = segId === 'S59';

  const startT = isWarm15 ? 15 : isClimb ? -24 : isYear73 ? -18 : 15;
  const endT = isWarm15 ? 15 : isClimb ? -8 : isYear73 ? -73 : -18;
  const curT = lerp(startT, endT, easeInOut(clamp(p / 0.82)));
  const frac = clamp((curT + 80) / 110);
  const col = curT >= 0 ? '#FF6A3D' : FROST_CYAN;

  if (layer === 'far') {
    return (
      <DarkSky
        id={id}
        top="#080614"
        mid={isWarm15 ? '#201833' : '#0E1A36'}
        horizon={isWarm15 ? '#36264F' : '#1E3156'}
        ground={ground}
        t={t}
        seed={167}
        starsN={120}
      />
    );
  }
  if (layer === 'near') {
    return <GroundEdgeNear W={W} H={H} ground={ground} tint="#0D1426" rim={curT < 0 ? FROST_ICE : PALETTE.orange} />;
  }

  const tx = vert ? 0.48 * W : heroX;
  const ty = vert ? 0.39 * H : ground - 260 * sc;
  const colH = 34 + frac * 225;

  return (
    <g>
      <g transform={`translate(${tx} ${ty}) scale(${sc})`}>
        <Glow x={0} y={130} r={175} kind={curT >= 0 ? 'warm' : 'cool'} o={0.7} />
        <rect x={-42} y={-185} width={84} height={295} rx={42} fill="#182038" stroke={LINE_DARK} strokeWidth={4} />
        <circle cx={0} cy={135} r={56} fill="#182038" stroke={LINE_DARK} strokeWidth={4} />
        <rect x={-16} y={135 - colH} width={32} height={colH} rx={16} fill={col} />
        <circle cx={0} cy={135} r={36} fill={col} stroke={LINE_DARK} strokeWidth={3.5} />
        {/* Scale marks */}
        {[
          { y: -135, label: '+15C' },
          { y: -70, label: '0C' },
          { y: -5, label: '-18C' },
          { y: 65, label: '-73C' },
        ].map((tk, i) => (
          <g key={i} transform={`translate(48 ${tk.y})`}>
            <line x1={-22} y1={0} x2={0} y2={0} stroke={FROST_ICE} strokeWidth={3.5} />
            <text x={10} y={7} fontFamily={FONTS.ui} fontSize={22} fill={PALETTE.cream}>
              {tk.label}
            </text>
          </g>
        ))}
        {/* Digital readout badge */}
        <WorldSign x={-150} y={-35} t={t} title={`${Math.round(curT)}°C`} sub={isYear73 ? '1 YEAR' : isFreezer ? 'FREEZER -18C' : 'SURFACE AVG'} color={curT >= 0 ? PALETTE.orange : PALETTE.cyan} frameZero />
      </g>
      {isYear73 ? <SnowDriftParticles t={t} W={W} H={H} seed={171} n={42} wind={1.6} o={0.8} /> : null}
      <WorldGround ground={ground} fill={curT >= 0 ? '#29223B' : '#1E2D47'} rim={curT >= 0 ? PALETTE.orange : FROST_CREAM} frost={curT < 0 ? 0.85 : 0.1} seed={173} />
      <AtmospherePass id={id} lights={[[tx, ty, 440 * sc]]} t={t} W={W} H={H} veilO={0.3} />
    </g>
  );
};

// ---------------------------------------------------------------- 18. frostfields
export const FrostfieldsSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { segId, vert, heroX, sc } = parseShot(id, sp, W, H);
  const splitOcean = segId === 'S53';
  const burstPipe = segId === 'S56';
  const creep = easeOut(p);

  if (layer === 'far') {
    return <DarkSky id={id} top="#080614" mid="#101C36" horizon="#1F3356" ground={ground} t={t} seed={179} starsN={125} />;
  }
  if (layer === 'near') {
    return (
      <g>
        <IceCornersNear W={W} H={H} ground={ground} topIcicles />
        <SnowDriftParticles t={t} W={W} H={H} seed={181} n={32} wind={1.1} o={0.65} />
      </g>
    );
  }

  return (
    <g>
      {/* Rolling icy hills */}
      <path d={`M -400 ${ground} Q ${W * 0.25} ${ground - 135} ${W * 0.55} ${ground - 40} Q ${W * 0.82} ${ground - 115} ${W + 400} ${ground} Z`} fill="#1D2C4A" stroke={LINE_DARK} strokeWidth={4} />
      {splitOcean ? (
        <g>
          {/* Left frozen inland vs right liquid ocean */}
          <rect x={W * 0.52} y={ground} width={W} height={H} fill="#153E6E" />
          <line x1={W * 0.52} y1={ground + 18} x2={W * 0.95} y2={ground + 18} stroke={FROST_CYAN} strokeWidth={4} opacity={0.65} />
          <WorldSign x={vert ? 0.24 * W : 0.22 * W} y={vert ? 0.42 * H : ground - 210 * sc} t={t} title="LAND FREEZES" sub="COOLS FAST" color={PALETTE.cyan} />
          <WorldSign x={vert ? 0.74 * W : 0.78 * W} y={vert ? 0.42 * H : ground - 210 * sc} t={t} title="OCEAN HOLDS" sub="HEAT LONGER" color={PALETTE.orange} />
        </g>
      ) : null}
      {burstPipe ? (
        <g transform={`translate(${vert ? 0.48 * W : heroX} ${ground}) scale(${sc})`}>
          <rect x={-130} y={-95} width={260} height={36} rx={8} fill="#364666" stroke={LINE_DARK} strokeWidth={4} />
          <polygon points="-15,-95 15,-95 45,-215 0,-185 -45,-225" fill={FROST_ICE} stroke={LINE_DARK} strokeWidth={4} />
          <polygon points="-22,-59 26,-59 12,0 -10,0" fill={FROST_CYAN} stroke={LINE_DARK} strokeWidth={3.5} />
        </g>
      ) : null}
      <WorldGround ground={ground} fill={splitOcean ? '#263B59' : '#253957'} rim={FROST_CREAM} frost={0.6 + creep * 0.4} seed={183} />
      <AtmospherePass id={id} lights={[[W * 0.5, ground - 160 * sc, 640 * sc]]} t={t} W={W} H={H} veilO={0.3} />
    </g>
  );
};
