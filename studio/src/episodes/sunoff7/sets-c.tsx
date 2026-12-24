// Chapters 5-7 sets (9 sets): deepcold, oceanice, icecap, iceprotect, deepocean, vents, corefurnace, oxygen, freezeface.
import React from 'react';
import { PALETTE, FONTS, BrandChip } from '../../brand';
import { Glow, Cone } from '../../engine/light';
import { clamp, lerp, easeInOut, easeOut, rnd } from '../../engine/anim';
import type { SetProps } from './render';
import {
  LINE_DARK, FROST_CREAM, FROST_ICE, FROST_CYAN, TORCH_AMBER, TORCH_GOLD,
  parseShot, DarkSky, WorldGround, SnowDriftParticles, SnowDriftsNear,
  GroundEdgeNear, IceCornersNear, OrbitRingNear, WorldSign, AtmospherePass,
} from './sets-common';

// ---------------------------------------------------------------- 19. deepcold
export const DeepcoldSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const { segId, vert, heroX, sc } = parseShot(id, sp, W, H);
  const co2Snow = segId === 'S104';
  const airFreeze = segId === 'S105';

  if (layer === 'far') {
    return (
      <g>
        <DarkSky id={id} top="#060814" mid="#0D1933" horizon="#1D3354" ground={ground} t={t} seed={191} starsN={135} />
        {/* Faint polar aurora ribbons */}
        <path
          d={`M -300 ${ground * 0.36} Q ${W * 0.3} ${ground * 0.22 + Math.sin(t / 18) * 30} ${W * 0.65} ${ground * 0.34} T ${W + 300} ${ground * 0.26}`}
          fill="none"
          stroke={PALETTE.cyan}
          strokeWidth={46 * sc}
          opacity={0.14}
          strokeLinecap="round"
        />
      </g>
    );
  }
  if (layer === 'near') {
    return (
      <g>
        <SnowDriftsNear W={W} H={H} ground={ground} />
        <SnowDriftParticles t={t} W={W} H={H} seed={193} n={48} wind={co2Snow ? 0.5 : 2.1} o={0.85} />
      </g>
    );
  }

  return (
    <g>
      {/* Distant jagged polar ice ridge */}
      <path
        d={`M -400 ${ground} L -150 ${ground - 135} L 140 ${ground - 65} L 420 ${ground - 185} L 760 ${ground - 75} L 1120 ${ground - 160} L 1480 ${ground - 70} L 1840 ${ground - 190} L 2300 ${ground} Z`}
        fill="#172742"
        stroke={LINE_DARK}
        strokeWidth={4}
      />
      {/* Fast blizzard wind streaks */}
      {Array.from({ length: 9 }).map((_, i) => {
        const wy = ground * (0.3 + (i % 5) * 0.13);
        const wx = ((((t * 16 + i * 240) % (W + 400)) + (W + 400)) % (W + 400)) - 200;
        return <line key={i} x1={wx} y1={wy} x2={wx + 135 * sc} y2={wy + 6} stroke={FROST_ICE} strokeWidth={3.5} strokeLinecap="round" opacity={0.45} />;
      })}
      {co2Snow || airFreeze ? (
        <WorldSign
          x={vert ? 0.48 * W : heroX}
          y={vert ? 0.41 * H : 0.42 * H}
          t={t}
          title={co2Snow ? 'CO2 SNOW' : 'AIR FREEZES'}
          sub={co2Snow ? '-78°C DRY ICE' : 'LIQUID TO SOLID'}
          color={PALETTE.cyan}
        />
      ) : null}
      <WorldGround ground={ground} fill="#253957" rim={FROST_CREAM} frost={1} seed={197} />
      <AtmospherePass id={id} lights={[[W * 0.5, ground - 220 * sc, 720 * sc]]} t={t} W={W} H={H} veilO={0.28} />
    </g>
  );
};

// ---------------------------------------------------------------- 20. oceanice
export const OceaniceSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { segId, vert, sc } = parseShot(id, sp, W, H);
  const resist = segId === 'S61';
  const thaw = segId === 'S118' || segId === 'S119' || segId === 'S120';

  if (layer === 'far') {
    return (
      <DarkSky
        id={id}
        top={thaw ? '#141E3E' : '#070614'}
        mid={thaw ? '#223663' : '#0D1833'}
        horizon={thaw ? '#4C5B7A' : '#182D4F'}
        ground={ground}
        t={t}
        seed={203}
        starsN={thaw ? 55 : 135}
      />
    );
  }
  if (layer === 'near') {
    return <IceCornersNear W={W} H={H} ground={ground} />;
  }

  const iceCov = resist ? 0.25 : thaw ? lerp(0.9, 0.45, easeInOut(p)) : lerp(0.35, 0.92, easeInOut(p));
  const floeW = W * 0.34 * iceCov;

  return (
    <g>
      {/* Horizon ocean band */}
      <rect x={-1400} y={ground} width={4800} height={2400} fill="#103159" />
      <line x1={-1400} y1={ground} x2={3400} y2={ground} stroke={thaw ? TORCH_GOLD : FROST_CYAN} strokeWidth={4} opacity={0.75} />
      {/* Animated ocean waves */}
      {Array.from({ length: 8 }).map((_, i) => {
        const wy = ground + 28 + i * 24;
        const wx = -200 + i * 240 + Math.sin(t / 11 + i) * 28;
        return <path key={i} d={`M ${wx} ${wy} Q ${wx + 70} ${wy - 14} ${wx + 140} ${wy}`} fill="none" stroke={FROST_CYAN} strokeWidth={3.5} opacity={0.4} strokeLinecap="round" />;
      })}
      {/* Left and right spreading / cracking sea-ice slabs */}
      {[
        { x: -80, w: floeW + 180, bob: Math.sin(t / 9) * (thaw ? 8 : 2) },
        { x: W - floeW - 80, w: floeW + 180, bob: Math.cos(t / 10) * (thaw ? 8 : 2) },
      ].map((s, i) => (
        <g key={i} transform={`translate(0 ${s.bob})`}>
          <rect x={s.x} y={ground - 12} width={s.w} height={36} rx={10} fill={FROST_CREAM} stroke={LINE_DARK} strokeWidth={4} />
          <rect x={s.x + 8} y={ground + 14} width={s.w - 16} height={14} rx={4} fill={FROST_CYAN} opacity={0.65} />
        </g>
      ))}
      {thaw ? (
        <g>
          <Glow x={W * 0.5} y={ground * 0.45} r={340 * sc} kind="warm" o={0.55} />
          <WorldSign x={W * 0.5} y={vert ? 0.41 * H : 0.36 * H} t={t} title="ICE THAWING" sub="RIVERS FLOW" color={PALETTE.gold} />
        </g>
      ) : null}
      <AtmospherePass id={id} lights={[[W * 0.5, ground - 100, 680 * sc]]} t={t} W={W} H={H} veilO={thaw ? 0.2 : 0.32} />
    </g>
  );
};

// ---------------------------------------------------------------- 21. icecap
export const IcecapSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { segId, vert, heroX, sc } = parseShot(id, sp, W, H);
  const iceSpread = segId === 'S66' ? lerp(0.28, 0.72, easeInOut(p)) : segId === 'S101' ? 0.78 : 0.62;
  const showScale = segId === 'S72';
  const showEndure = segId === 'S131';

  if (layer === 'far') {
    return <DarkSky id={id} top="#060512" mid="#0B0F26" horizon="#131D3A" ground={ground} t={t} seed={211} starsN={155} />;
  }
  if (layer === 'near') {
    return <OrbitRingNear W={W} H={H} />;
  }

  const ex = vert ? 0.48 * W : heroX;
  const ey = vert ? 0.39 * H : 0.46 * H;
  const r = Math.min(W, H) * 0.175;

  return (
    <g>
      <g transform={`translate(${ex} ${ey})`}>
        <defs>
          <clipPath id={`${id}eclip`}>
            <circle cx={0} cy={0} r={r} />
          </clipPath>
        </defs>
        <Glow x={0} y={0} r={r * 2} kind="cool" o={0.65} />
        <circle cx={0} cy={0} r={r} fill="#18497A" stroke={LINE_DARK} strokeWidth={4} />
        <g clipPath={`url(#${id}eclip)`}>
          <path d={`M ${-r * 0.45} ${-r * 0.15} Q 0 ${-r * 0.35} ${r * 0.4} 0 Q ${r * 0.1} ${r * 0.38} ${-r * 0.4} ${r * 0.18} Z`} fill="#2FB7A6" />
          {/* Spreading polar ice caps */}
          <path d={`M ${-r - 10} ${-r} L ${r + 10} ${-r} L ${r + 10} ${-r + iceSpread * r * 0.95} Q 0 ${-r + iceSpread * r * 1.15} ${-r - 10} ${-r + iceSpread * r * 0.95} Z`} fill={FROST_CREAM} stroke={FROST_CYAN} strokeWidth={3.5} />
          <path d={`M ${-r - 10} ${r} L ${r + 10} ${r} L ${r + 10} ${r - iceSpread * r * 0.85} Q 0 ${r - iceSpread * r * 1.05} ${-r - 10} ${r - iceSpread * r * 0.85} Z`} fill={FROST_CREAM} stroke={FROST_CYAN} strokeWidth={3.5} />
        </g>
        <circle cx={0} cy={0} r={r} fill="none" stroke={FROST_ICE} strokeWidth={4} />
        <circle cx={0} cy={0} r={r} fill="none" stroke={LINE_DARK} strokeWidth={4} />
        <BrandChip x={0} y={r + 48 * sc} t={t + 10} text={showScale ? '1 WEEK vs 1,000 YRS' : showEndure ? 'EARTH ENDURES' : 'WHITE ICE CAP'} color={PALETTE.cyan} />
      </g>
      <WorldGround ground={ground} fill="#141C33" rim={FROST_CYAN} frost={0.45} seed={215} />
      <AtmospherePass id={id} lights={[[ex, ey, r * 2.4]]} t={t} W={W} H={H} veilO={0.3} />
    </g>
  );
};

// ---------------------------------------------------------------- 22. iceprotect
export const IceprotectSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const { vert, heroX, sc } = parseShot(id, sp, W, H);

  if (layer === 'far') {
    return <DarkSky id={id} top="#070814" mid="#0E1C36" horizon="#163052" ground={ground} t={t} seed={223} starsN={110} />;
  }
  if (layer === 'near') {
    return <IceCornersNear W={W} H={H} ground={ground} />;
  }

  const cx = vert ? 0.48 * W : heroX;
  const cy = vert ? 0.44 * H : ground - 235 * sc;

  return (
    <g>
      {/* Scientific cross-section cutaway tank */}
      <g transform={`translate(${cx} ${cy}) scale(${sc})`}>
        <Glow x={0} y={65} r={220} kind="cool" o={0.55} />
        <rect x={-195} y={-120} width={390} height={285} rx={18} fill="#133D6E" stroke={LINE_DARK} strokeWidth={4} />
        {/* Thick insulating ice roof */}
        <rect x={-195} y={-120} width={390} height={74} rx={10} fill={FROST_CREAM} stroke={LINE_DARK} strokeWidth={4} />
        <line x1={-175} y1={-65} x2={175} y2={-65} stroke={FROST_CYAN} strokeWidth={5} opacity={0.75} />
        {/* Cold bounce arrows off top */}
        {[-105, 0, 105].map((ax, i) => {
          const bounce = Math.abs(Math.sin(t / 10 + i)) * 18;
          return (
            <g key={i} transform={`translate(${ax} ${-155 - bounce})`}>
              <line x1={0} y1={-32} x2={0} y2={14} stroke={FROST_CYAN} strokeWidth={5} strokeLinecap="round" />
              <polygon points="-9,10 9,10 0,24" fill={FROST_CYAN} />
            </g>
          );
        })}
        {/* Swimming liquid-water fish silhouettes (no faces) + bubbles below ice */}
        {[-80, 45].map((fx, i) => {
          const sx = fx + Math.sin(t / 16 + i * 2) * 35;
          const sy = 35 + i * 48;
          return (
            <g key={i} transform={`translate(${sx} ${sy})`}>
              <ellipse cx={0} cy={0} rx={22} ry={10} fill="#4CC9B0" stroke={LINE_DARK} strokeWidth={3} />
              <polygon points="-18,0 -32,-10 -32,10" fill="#4CC9B0" stroke={LINE_DARK} strokeWidth={3} />
            </g>
          );
        })}
        <BrandChip x={0} y={-83} t={t + 10} text="ICE LID INSULATES" color={PALETTE.sky} />
        <BrandChip x={0} y={118} t={t + 10} text="LIQUID BELOW (+2C)" color={PALETTE.green} />
      </g>
      <WorldGround ground={ground} fill="#142C4A" rim={FROST_CYAN} frost={0.65} seed={227} />
      <AtmospherePass id={id} lights={[[cx, cy, 420 * sc]]} t={t} W={W} H={H} veilO={0.3} />
    </g>
  );
};

// ---------------------------------------------------------------- 23. deepocean
export const DeepoceanSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const { segId, vert, heroX, sc } = parseShot(id, sp, W, H);
  const depthMetric = segId === 'S71';
  const warmHeat = segId === 'S62';
  const clearLife = segId === 'S130';

  if (layer === 'far') {
    return (
      <DarkSky
        id={id}
        top="#081C38"
        mid="#071226"
        horizon="#040814"
        ground={ground}
        t={t}
        seed={229}
        starsN={0}
      />
    );
  }
  if (layer === 'near') {
    return <GroundEdgeNear W={W} H={H} ground={ground} tint="#050914" rim="#265A78" />;
  }

  return (
    <g>
      {/* Translucent surface ice ceiling overhead (clear of top text band) */}
      <rect x={-400} y={-120} width={W + 800} height={145} fill={FROST_ICE} opacity={0.22} />
      <Cone d={`M ${W * 0.28} 0 L ${W * 0.44} 0 L ${W * 0.65} ${ground} L ${W * 0.12} ${ground} Z`} o={clearLife ? 0.18 : 0.08} />
      {/* Gliding deep ocean fish silhouettes (no faces) */}
      {Array.from({ length: 5 }).map((_, i) => {
        const fx = ((W * 0.15 + i * 260 + t * (1.2 + i * 0.2)) % (W + 300)) - 150;
        const fy = ground * (0.42 + (i % 3) * 0.15) + Math.sin(t / 11 + i) * 18;
        return (
          <g key={i} transform={`translate(${fx} ${fy}) scale(${sc})`}>
            <ellipse cx={0} cy={0} rx={24} ry={11} fill={warmHeat ? TORCH_AMBER : '#3A9AB8'} stroke={LINE_DARK} strokeWidth={3} opacity={0.85} />
            <polygon points="-20,0 -35,-11 -35,11" fill={warmHeat ? TORCH_AMBER : '#3A9AB8'} stroke={LINE_DARK} strokeWidth={3} opacity={0.85} />
          </g>
        );
      })}
      {/* Rising deep ocean bubbles */}
      {Array.from({ length: 16 }).map((_, i) => {
        const bx = W * (0.1 + rnd(233, i) * 0.8);
        const by = ground - (((t * 1.9 + i * 65) % (ground * 0.85)));
        return <circle key={i} cx={bx} cy={by} r={4 + (i % 4) * 2} fill={FROST_CYAN} opacity={0.45} />;
      })}
      {depthMetric ? (
        <WorldSign x={vert ? 0.48 * W : heroX} y={vert ? 0.41 * H : 0.44 * H} t={t} title="4,000 m DEEP" sub="1,000 YRS TO FREEZE" color={PALETTE.cyan} />
      ) : null}
      <WorldGround ground={ground} fill="#0B1424" rim="#326D8A" frost={0} seed={239} />
      <AtmospherePass id={id} lights={[[W * 0.45, ground * 0.5, 650 * sc]]} t={t} W={W} H={H} veilO={0.28} />
    </g>
  );
};

// ---------------------------------------------------------------- 24. vents
export const VentsSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const { segId, vert, heroX, sc } = parseShot(id, sp, W, H);
  const focusRight = segId === 'S80' || segId === 'S82';

  if (layer === 'far') {
    return <DarkSky id={id} top="#03050C" mid="#070C1C" horizon="#11162B" ground={ground} t={t} seed={241} starsN={0} />;
  }
  if (layer === 'near') {
    return <GroundEdgeNear W={W} H={H} ground={ground} tint="#070912" rim="#8F3B2E" />;
  }

  const vx = vert ? 0.48 * W : (focusRight ? 0.72 * W : heroX);

  return (
    <g>
      {/* Distant basalt ridges */}
      <polygon points={`-300,${ground} 120,${ground - 180} 480,${ground - 70} 920,${ground - 190} 1520,${ground - 90} 2100,${ground}`} fill="#0C1120" stroke={LINE_DARK} strokeWidth={4} />
      {/* Black smoker chimneys */}
      <g transform={`translate(${vx} ${ground}) scale(${sc})`}>
        <Glow x={0} y={-240} r={230} kind="red" o={0.65} />
        {[-90, 0, 95].map((cx, i) => {
          const ch = i === 1 ? 265 : 185;
          return (
            <g key={i} transform={`translate(${cx} 0)`}>
              {/* Rising dark mineral smoke plume */}
              {[0, 1, 2, 3].map((k) => {
                const rise = ((t * 1.6 + k * 42 + i * 18) % 165);
                const drift = Math.sin(t / 12 + k + i) * 14;
                return (
                  <circle
                    key={k}
                    cx={drift}
                    cy={-ch - 18 - rise}
                    r={16 + rise * 0.16}
                    fill={k === 0 ? TORCH_AMBER : '#1A2034'}
                    opacity={clamp(1 - rise / 165) * 0.75}
                  />
                );
              })}
              <polygon points={`${-34},0 ${-16},${-ch} ${16},${-ch} ${36},0`} fill="#1A1E2E" stroke={LINE_DARK} strokeWidth={4} />
              <ellipse cx={0} cy={-ch} rx={16} ry={6} fill={TORCH_AMBER} stroke={LINE_DARK} strokeWidth={3} />
            </g>
          );
        })}
        {/* Tube worm cluster around base */}
        {[-145, -130, 140, 155].map((wx, i) => (
          <g key={i} transform={`translate(${wx} 0) rotate(${Math.sin(t / 9 + i) * 4})`}>
            <rect x={-5} y={-58} width={10} height={58} rx={4} fill="#E8E4D8" stroke={LINE_DARK} strokeWidth={3} />
            <circle cx={0} cy={-62} r={8} fill="#E85A4F" stroke={LINE_DARK} strokeWidth={3} />
          </g>
        ))}
      </g>
      <WorldGround ground={ground} fill="#121626" rim={TORCH_AMBER} frost={0} seed={251} />
      <AtmospherePass id={id} lights={[[vx, ground - 220 * sc, 460 * sc]]} t={t} W={W} H={H} veilO={0.35} />
    </g>
  );
};

// ---------------------------------------------------------------- 25. corefurnace
export const CorefurnaceSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const { segId, vert, heroX, sc } = parseShot(id, sp, W, H);
  const geoFlow = segId === 'S84';

  if (layer === 'far') {
    return <DarkSky id={id} top="#060512" mid="#100D24" horizon="#221730" ground={ground} t={t} seed={257} starsN={135} />;
  }
  if (layer === 'near') {
    return <GroundEdgeNear W={W} H={H} ground={ground} tint="#120E18" rim={TORCH_AMBER} />;
  }

  const ex = vert ? 0.48 * W : heroX;
  const ey = vert ? 0.39 * H : 0.48 * H;
  const r = Math.min(W, H) * 0.18;
  const pulse = 1 + 0.05 * Math.sin(t / 7);

  return (
    <g>
      <g transform={`translate(${ex} ${ey})`}>
        <Glow x={0} y={0} r={r * 2.2} kind="warm" o={0.75} />
        <circle cx={0} cy={0} r={r} fill="#18497A" stroke={LINE_DARK} strokeWidth={4} />
        {/* Mantle & molten outer core cutaway */}
        <circle cx={0} cy={0} r={r * 0.84} fill="#7B2834" stroke={LINE_DARK} strokeWidth={3.5} />
        <circle cx={0} cy={0} r={r * 0.56} fill={TORCH_AMBER} stroke={LINE_DARK} strokeWidth={3.5} />
        <circle cx={0} cy={0} r={r * 0.32 * pulse} fill="#FFF2B2" stroke={PALETTE.gold} strokeWidth={4} />
        {/* Rising geothermal heat arrows */}
        {(geoFlow ? [0, 1, 2, 3] : [0, 2]).map((i) => {
          const deg = -60 + i * 40;
          const dist = r * 0.4 + ((t * 1.4 + i * 20) % (r * 0.65));
          return (
            <g key={i} transform={`rotate(${deg}) translate(0 ${-dist})`}>
              <line x1={0} y1={14} x2={0} y2={-12} stroke="#FFF5CE" strokeWidth={5} strokeLinecap="round" />
              <polygon points="0,-20 -7,-8 7,-8" fill="#FFF5CE" />
            </g>
          );
        })}
        <BrandChip x={0} y={r + 48 * sc} t={t + 10} text={geoFlow ? 'GEOTHERMAL ON' : '5,500°C CORE'} color={PALETTE.gold} />
      </g>
      <WorldGround ground={ground} fill="#1C1524" rim={TORCH_AMBER} frost={0.2} seed={263} />
      <AtmospherePass id={id} lights={[[ex, ey, r * 2.5]]} t={t} W={W} H={H} veilO={0.28} />
    </g>
  );
};

// ---------------------------------------------------------------- 26. oxygen
export const OxygenSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const { segId, vert, heroX, sc } = parseShot(id, sp, W, H);
  const onePercent = segId === 'S78';
  const durationBadge = segId === 'S75' || segId === 'S76' || (vert && segId === 'S8');

  if (layer === 'far') {
    return <DarkSky id={id} top="#070614" mid="#0B162C" horizon="#132A48" ground={ground} t={t} seed={269} starsN={125} />;
  }
  if (layer === 'near') {
    return <GroundEdgeNear W={W} H={H} ground={ground} tint="#0D1626" rim={FROST_CYAN} />;
  }

  const tx = vert ? 0.48 * W : heroX;
  const ty = vert ? 0.39 * H : ground - 215 * sc;

  return (
    <g>
      <g transform={`translate(${tx} ${ty}) scale(${sc})`}>
        <Glow x={0} y={0} r={240} kind="cool" o={0.65} />
        {/* Monumental O2 Tank */}
        <rect x={-98} y={-165} width={196} height={330} rx={48} fill="#12213B" stroke={LINE_DARK} strokeWidth={4} />
        <rect x={-86} y={onePercent ? -138 : -150} width={172} height={onePercent ? 302 : 314} rx={38} fill="#2592AD" opacity={0.85} />
        {onePercent ? (
          <rect x={-86} y={-152} width={172} height={14} rx={4} fill={PALETTE.red} opacity={0.85} />
        ) : null}
        {/* Rising O2 bubbles */}
        {Array.from({ length: 10 }).map((_, i) => {
          const bx = -55 + (i % 5) * 28;
          const by = 140 - (((t * 1.8 + i * 32) % 260));
          return <circle key={i} cx={bx} cy={by} r={7 + (i % 3) * 3} fill={FROST_CREAM} opacity={0.65} />;
        })}
        <rect x={-98} y={-165} width={196} height={330} rx={48} fill="none" stroke={LINE_DARK} strokeWidth={4} />
        <text y={14} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={54} fill={PALETTE.cream}>
          O2
        </text>
        <BrandChip
          x={0}
          y={-196}
          t={t + 10}
          text={onePercent ? '99% FULL (-1%)' : durationBadge ? '1000s YRS SUPPLY' : 'OXYGEN FULL'}
          color={PALETTE.cyan}
        />
      </g>
      <WorldGround ground={ground} fill="#162238" rim={FROST_CYAN} frost={0.25} seed={271} />
      <AtmospherePass id={id} lights={[[tx, ty, 440 * sc]]} t={t} W={W} H={H} veilO={0.3} />
    </g>
  );
};

// ---------------------------------------------------------------- 27. freezeface
export const FreezefaceSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { segId, vert, heroX, sc } = parseShot(id, sp, W, H);
  const creep = easeOut(p);
  const fastWind = segId === 'S10' || segId === 'S89' || (vert && segId === 'S9');

  if (layer === 'far') {
    return <DarkSky id={id} top="#070B18" mid="#10203D" horizon="#1E3961" ground={ground} t={t} seed={277} starsN={115} />;
  }
  if (layer === 'near') {
    return (
      <g>
        <IceCornersNear W={W} H={H} ground={ground} topIcicles />
        <SnowDriftParticles t={t} W={W} H={H} seed={281} n={44} wind={fastWind ? 2.2 : 1.1} o={0.8} />
      </g>
    );
  }

  const wx = vert ? 0.48 * W : heroX;
  const wy = vert ? 0.43 * H : 0.45 * H;

  return (
    <g>
      {/* Frosted window frame */}
      <g transform={`translate(${wx} ${wy}) scale(${sc})`}>
        <Glow x={0} y={0} r={220} kind="cool" o={0.6} />
        <rect x={-135} y={-155} width={270} height={310} rx={16} fill="#142947" stroke={LINE_DARK} strokeWidth={4} />
        <rect x={-115} y={-135} width={230} height={270} rx={10} fill="#1B3A63" stroke={FROST_ICE} strokeWidth={3} />
        {/* Creeping frost ferns along corners */}
        <path
          d={`M -115 -135 L ${-115 + 170 * creep} -135 L -115 ${-135 + 185 * creep} Z`}
          fill={FROST_CREAM}
          opacity={0.55}
        />
        <path
          d={`M 115 135 L ${115 - 170 * creep} 135 L 115 ${135 - 185 * creep} Z`}
          fill={FROST_CREAM}
          opacity={0.55}
        />
        <line x1={0} y1={-135} x2={0} y2={135} stroke={LINE_DARK} strokeWidth={6} />
        <line x1={-115} y1={0} x2={115} y2={0} stroke={LINE_DARK} strokeWidth={6} />
        <BrandChip x={0} y={-185} t={t + 10} text={fastWind ? 'FREEZES IN MINUTES' : 'COLD CREEPING'} color={PALETTE.cyan} />
      </g>
      <WorldGround ground={ground} fill="#233754" rim={FROST_CREAM} frost={0.95} seed={283} />
      <AtmospherePass id={id} lights={[[wx, wy, 420 * sc]]} t={t} W={W} H={H} veilO={0.3} />
    </g>
  );
};
