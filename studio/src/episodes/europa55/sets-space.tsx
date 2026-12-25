import React from 'react';
import type { SetProps } from './render';
import { clamp, easeInOut, lerp, rnd } from '../../engine/anim';
import { Glow, Dust } from '../../engine/light';
import { Rays } from '../../engine/kit';
import { GroundPlane, BrandChip, PALETTE } from '../../brand';
import {
  EP,
  EuropaSphere,
  SpaceFar,
  SpaceEdgeNear,
  IceEdgeNear,
  ScenePolish,
  sceneLayout,
  shotSeed,
  spNum,
  heroPop,
} from './sets-shared';

export const CracksSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, u, heroX, heroY } = sceneLayout(W, H);
  const seed = shotSeed(id, 111);
  const cx = vert ? W * 0.54 : heroX;
  const cy = vert ? H * 0.43 : Math.max(380, heroY);
  const pulse = 0.6 + 0.4 * Math.sin(t / 11);

  if (layer === 'far') {
    return <SpaceFar id={id} t={t} seed={seed} W={W} H={H} />;
  }
  if (layer === 'near') {
    return <IceEdgeNear W={W} H={H} ground={ground} />;
  }

  return (
    <g>
      <GroundPlane y={ground} fill="#14223B" rim="#9ED7FF" />
      <g transform={`translate(${cx} ${cy}) scale(${heroPop(t) * u})`}>
        <Glow x={0} y={0} r={340} kind="cool" o={0.42} />
        <EuropaSphere id={`${id}ce`} cx={0} cy={0} r={205} t={t} glare={0.95} crackGlow={0.95} />
        {/* Detailed magnified tectonic ridge overlay beside disc */}
        <g transform="translate(-145 110) rotate(-14)">
          <rect x={-90} y={-44} width={180} height={88} rx={16} fill={EP.iceLight} stroke={EP.outline} strokeWidth={4} />
          <path d="M -76 -16 Q -12 8 76 -22" fill="none" stroke={EP.crackDark} strokeWidth={9} strokeLinecap="round" />
          <path d="M -68 22 Q 16 -14 78 16" fill="none" stroke={EP.crackRed} strokeWidth={6} strokeLinecap="round" />
          <path d="M -76 -16 Q -12 8 76 -22" fill="none" stroke={EP.crackGlow} strokeWidth={3} opacity={pulse} />
        </g>
        <BrandChip x={0} y={236} t={t + 8} text="RED-BROWN LINEAE" color={PALETTE.orange} />
      </g>
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[cx, cy, 560]]} veil={0.2} dust={28} seed={seed} />
    </g>
  );
};

export const SmoothIceSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, u, heroX, heroY } = sceneLayout(W, H);
  const seed = shotSeed(id, 117);
  const ex = vert ? W * 0.56 : heroX;
  const ey = vert ? H * 0.39 : Math.max(320, heroY - 30);
  const glintX = ((t * 9) % (W + 400)) - 200;

  if (layer === 'far') {
    return (
      <g>
        <defs>
          <linearGradient id={`${id}si`} x1="0" y1={-400} x2="0" y2={ground} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0D1936" />
            <stop offset="65%" stopColor="#1E3F6E" />
            <stop offset="100%" stopColor="#77B4E0" />
          </linearGradient>
        </defs>
        <rect x={-1400} y={-1600} width={W + 2800} height={H + 3200} fill={`url(#${id}si)`} />
      </g>
    );
  }
  if (layer === 'near') {
    return <IceEdgeNear W={W} H={H} ground={ground} />;
  }

  return (
    <g>
      <EuropaSphere id={`${id}eu`} cx={ex} cy={ey} r={108 * u} t={t} glare={1.1} />
      {/* Mirror-smooth glacial ice sheet */}
      <defs>
        <linearGradient id={`${id}ip`} x1="0" y1={ground} x2="0" y2={ground + 460} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#CBE8FD" />
          <stop offset="40%" stopColor="#78B6E2" />
          <stop offset="100%" stopColor="#284F7D" />
        </linearGradient>
      </defs>
      <rect x={-1200} y={ground} width={W + 2400} height={2400} fill={`url(#${id}ip)`} />
      <line x1={-1200} y1={ground} x2={W + 1200} y2={ground} stroke="#FFFFFF" strokeWidth={4} opacity={0.88} />
      {/* Mirror reflection & gliding specular glints */}
      <ellipse cx={ex} cy={ground + 52} rx={95 * u} ry={16 * u} fill="#FFFFFF" opacity={0.32} />
      <polygon
        points={`${glintX},${ground + 4} ${glintX + 120},${ground + 4} ${glintX + 40},${ground + 95} ${glintX - 80},${ground + 95}`}
        fill="#FFFFFF"
        opacity={0.22}
      />
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[ex, ey, 500], [ex, ground + 40, 380]]} veil={0.18} dust={24} seed={seed} />
    </g>
  );
};

export const MeltStartSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, u, heroX, heroY } = sceneLayout(W, H);
  const seed = shotSeed(id, 123);
  const ex = vert ? W * 0.54 : heroX;
  const ey = vert ? H * 0.44 : Math.max(365, heroY);
  const r = (vert ? 168 : 175) * u;

  if (layer === 'far') {
    return (
      <g>
        <SpaceFar id={id} t={t} seed={seed} W={W} H={H} />
        <Glow x={W * 0.14} y={H * 0.22} r={440} kind="warm" o={0.36} />
      </g>
    );
  }
  if (layer === 'near') {
    return <IceEdgeNear W={W} H={H} ground={ground} />;
  }

  return (
    <g>
      <GroundPlane y={ground} fill="#14233C" rim="#8FD8FF" />
      <EuropaSphere id={`${id}eu`} cx={ex} cy={ey} r={r} t={t} glare={1.05} crackGlow={1} melt={0.85} />
      {/* Curling translucent vapour wisps rising into space */}
      {Array.from({ length: 8 }).map((_, i) => {
        const cycle = ((t * 0.022 + i * 0.17) % 1);
        const wx = ex + (rnd(seed, i) - 0.5) * r * 1.4 + Math.sin(t / 12 + i) * 18;
        const wy = ey - r * 0.5 - cycle * 195 * u;
        const op = Math.sin(cycle * Math.PI) * 0.65;
        return (
          <path
            key={i}
            d={`M ${wx} ${wy + 38} Q ${wx - 18} ${wy + 18} ${wx + 12} ${wy} Q ${wx + 24} ${wy - 20} ${wx - 6} ${wy - 38}`}
            fill="none"
            stroke={EP.cyan}
            strokeWidth={5}
            strokeLinecap="round"
            opacity={op}
          />
        );
      })}
      <BrandChip x={ex} y={ey + r + 36} t={t + 8} text="SUBLIMATING" color={PALETTE.cyan} />
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[ex, ey, 560]]} veil={0.22} dust={32} seed={seed} />
    </g>
  );
};

export const JupiterFarSet: React.FC<SetProps> = ({ t, W, H, layer, id }) => {
  const { vert, u, heroX, heroY } = sceneLayout(W, H);
  const seed = shotSeed(id, 127);
  const jx = vert ? W * 0.52 : heroX;
  const jy = vert ? H * 0.43 : Math.max(365, heroY);
  const jr = (vert ? 155 : 165) * u;
  const ang = t * 0.032 + 0.6;
  const ox = jr * 1.72;
  const oy = jr * 0.48;
  const ex = jx + Math.cos(ang) * ox;
  const ey = jy + Math.sin(ang) * oy;
  const inFront = Math.sin(ang) >= 0;

  if (layer === 'far') {
    return <SpaceFar id={id} t={t} seed={seed} W={W} H={H} />;
  }
  if (layer === 'near') {
    return <SpaceEdgeNear W={W} H={H} t={t} seed={seed} />;
  }

  return (
    <g>
      <Glow x={jx} y={jy} r={jr * 2.3} kind="warm" o={0.34} />
      {/* Orbit ring back half */}
      <ellipse cx={jx} cy={jy} rx={ox} ry={oy} fill="none" stroke="#85A7DE" strokeWidth={3} strokeDasharray="10 8" opacity={0.55} />
      {!inFront ? <EuropaSphere id={`${id}eb`} cx={ex} cy={ey} r={26 * u} t={t} glare={0.8} rays={false} /> : null}
      {/* Jupiter banded gas giant */}
      <defs>
        <clipPath id={`${id}jc`}>
          <circle cx={jx} cy={jy} r={jr} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}jc)`}>
        <circle cx={jx} cy={jy} r={jr} fill="#E4C6A3" />
        <rect x={jx - jr} y={jy - jr * 0.65} width={jr * 2} height={jr * 0.28} fill="#B86B49" />
        <rect x={jx - jr} y={jy - jr * 0.14} width={jr * 2} height={jr * 0.24} fill="#CE8A62" />
        <rect x={jx - jr} y={jy + jr * 0.28} width={jr * 2} height={jr * 0.3} fill="#A3573C" />
        {/* Great Red Spot */}
        <ellipse cx={jx + jr * 0.25} cy={jy + jr * 0.26} rx={jr * 0.24} ry={jr * 0.14} fill="#D24E3B" stroke="#7A2A1E" strokeWidth={3} />
        {/* Night crescent */}
        <path
          d={`M ${jx - jr * 0.45} ${jy - jr * 1.1} A ${jr * 1.05} ${jr * 1.05} 0 0 1 ${jx - jr * 0.35} ${jy + jr * 1.1} L ${jx - jr * 1.2} ${jy + jr * 1.2} L ${jx - jr * 1.2} ${jy - jr * 1.2} Z`}
          fill="#16142A"
          opacity={0.55}
        />
      </g>
      <circle cx={jx} cy={jy} r={jr} fill="none" stroke={EP.outline} strokeWidth={4} />
      {inFront ? <EuropaSphere id={`${id}ef`} cx={ex} cy={ey} r={26 * u} t={t} glare={0.95} rays={false} /> : null}
      <BrandChip x={jx} y={jy + jr + 38} t={t + 8} text="JUPITER 5.2 AU" color={PALETTE.gold} />
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[jx, jy, 560]]} veil={0.22} dust={24} seed={seed} />
    </g>
  );
};

export const CrosscutSet: React.FC<SetProps> = ({ t, W, H, layer, id }) => {
  const { vert, u, heroX, heroY } = sceneLayout(W, H);
  const seed = shotSeed(id, 131);
  const cx = vert ? W * 0.54 : heroX;
  const cy = vert ? H * 0.43 : Math.max(370, heroY);
  const r = (vert ? 175 : 185) * u;
  const corePulse = 0.78 + 0.22 * Math.sin(t / 10);

  if (layer === 'far') {
    return <SpaceFar id={id} t={t} seed={seed} W={W} H={H} />;
  }
  if (layer === 'near') {
    return <SpaceEdgeNear W={W} H={H} t={t} seed={seed} />;
  }

  return (
    <g>
      <g transform={`translate(${cx} ${cy}) scale(${heroPop(t)}) translate(${-cx} ${-cy})`}>
        <EuropaSphere id={`${id}eu`} cx={cx} cy={cy} r={r} t={t} glare={0.95} rays={false} />
        {/* Cutaway 90-degree front-upper-right wedge */}
        <path
          d={`M ${cx} ${cy} L ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx + r} ${cy} Z`}
          fill="#1B66B2"
          stroke={EP.outline}
          strokeWidth={4}
        />
        {/* Deep cyan ocean layer (150 km) */}
        <path
          d={`M ${cx} ${cy} L ${cx} ${cy - r * 0.88} A ${r * 0.88} ${r * 0.88} 0 0 1 ${cx + r * 0.88} ${cy} Z`}
          fill="#1F88DA"
          stroke={EP.cyan}
          strokeWidth={3}
        />
        {/* Rocky silicate mantle */}
        <path
          d={`M ${cx} ${cy} L ${cx} ${cy - r * 0.52} A ${r * 0.52} ${r * 0.52} 0 0 1 ${cx + r * 0.52} ${cy} Z`}
          fill="#555270"
          stroke={EP.outline}
          strokeWidth={3.5}
        />
        {/* Glowing iron core */}
        <path
          d={`M ${cx} ${cy} L ${cx} ${cy - r * 0.24} A ${r * 0.24} ${r * 0.24} 0 0 1 ${cx + r * 0.24} ${cy} Z`}
          fill="#EF7D45"
          stroke={EP.outline}
          strokeWidth={3}
        />
        <Glow x={cx + r * 0.08} y={cy - r * 0.08} r={r * 0.55} kind="warm" o={0.55 * corePulse} />
      </g>
      <BrandChip x={cx + r * 0.72} y={cy - r * 0.92} t={t + 8} text="150 KM OCEAN" color={PALETTE.cyan} />
      <BrandChip x={cx} y={cy + r + 38} t={t + 10} text="ICE + WATER + CORE" color={PALETTE.gold} />
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[cx, cy, 560]]} veil={0.2} dust={28} seed={seed} />
    </g>
  );
};

export const OceanDeepSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, u, rightX } = sceneLayout(W, H);
  const seed = shotSeed(id, 137);
  const gx = vert ? W * 0.70 : rightX + 20 * u;
  const topIce = vert ? H * 0.30 : 250;
  const botFloor = ground;
  const depthProg = easeInOut(clamp(t / 34));
  const markerY = lerp(topIce + 30, botFloor - 40, depthProg);

  if (layer === 'far') {
    return (
      <g>
        <defs>
          <linearGradient id={`${id}od`} x1="0" y1={topIce} x2="0" y2={botFloor} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1B66AE" />
            <stop offset="45%" stopColor="#0C2D62" />
            <stop offset="100%" stopColor="#04081A" />
          </linearGradient>
        </defs>
        <rect x={-1400} y={-1600} width={W + 2800} height={H + 3200} fill={`url(#${id}od)`} />
      </g>
    );
  }
  if (layer === 'near') {
    // Abyssal rocks in outer corners only
    return (
      <g fill="#050814" stroke={EP.outline} strokeWidth={4}>
        <polygon points={`-200,${H + 200} -200,${ground - 60} ${W * 0.08},${ground - 90} ${W * 0.11},${H + 200}`} />
        <polygon points={`${W + 200},${H + 200} ${W + 200},${ground - 70} ${W * 0.91},${ground - 100} ${W * 0.89},${H + 200}`} />
      </g>
    );
  }

  return (
    <g>
      {/* Overhead icy roof slab */}
      <rect x={-1200} y={-400} width={W + 2400} height={topIce + 400} fill="#BBE0FA" stroke={EP.outline} strokeWidth={4} />
      <line x1={-1200} y1={topIce} x2={W + 1200} y2={topIce} stroke="#FFFFFF" strokeWidth={4} opacity={0.8} />
      {/* Dark seafloor */}
      <GroundPlane y={ground} fill="#080E20" rim="#2A588C" />
      {/* Vertical 150 km depth gauge */}
      <g transform={`translate(${gx} 0)`}>
        <line x1={0} y1={topIce + 24} x2={0} y2={botFloor - 24} stroke={EP.cyan} strokeWidth={5} strokeLinecap="round" />
        {[0, 0.25, 0.5, 0.75, 1].map((f, i) => {
          const ty = lerp(topIce + 24, botFloor - 24, f);
          return <line key={i} x1={-14} y1={ty} x2={14} y2={ty} stroke="#DCE6FF" strokeWidth={3.5} />;
        })}
        <circle cx={0} cy={markerY} r={14} fill={PALETTE.gold} stroke={EP.outline} strokeWidth={3.5} />
        <BrandChip x={-10} y={markerY} t={t + 8} text={`${Math.round(depthProg * 150)} KM`} color={PALETTE.gold} />
      </g>
      <Dust t={t} seed={seed} x0={80} y0={topIce + 20} w={W - 160} h={botFloor - topIce - 40} n={38} o={0.45} />
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[W * 0.5, topIce + 60, 540], [gx, markerY, 340]]} veil={0.3} dust={12} seed={seed} />
    </g>
  );
};

export const IceShellSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, u, heroX, heroY } = sceneLayout(W, H);
  const seed = shotSeed(id, 139);
  const cx = vert ? W * 0.52 : heroX;
  const cy = vert ? H * 0.44 : Math.max(365, heroY);
  const pulse = 0.75 + 0.25 * Math.sin(t / 13);

  if (layer === 'far') {
    return <SpaceFar id={id} t={t} seed={seed} W={W} H={H} />;
  }
  if (layer === 'near') {
    return <IceEdgeNear W={W} H={H} ground={ground} />;
  }

  return (
    <g>
      <GroundPlane y={ground} fill="#102546" rim="#6CD6FF" />
      <g transform={`translate(${cx} ${cy}) scale(${heroPop(t) * u})`}>
        {/* Ocean underneath ice slab */}
        <rect x={-215} y={40} width={430} height={115} rx={12} fill="#165AA6" stroke={EP.outline} strokeWidth={4} />
        {/* Thick 25 km ice shell cross-section block */}
        <rect x={-215} y={-110} width={430} height={156} rx={12} fill={EP.iceLight} stroke={EP.outline} strokeWidth={4} />
        <path d="M -210 -20 L 210 -20 L 210 42 L -210 42 Z" fill={EP.iceMid} opacity={0.75} />
        {/* Red cracks slicing down through ice */}
        <path d="M -120 -110 L -95 -30 L -112 42" fill="none" stroke={EP.crackRed} strokeWidth={6} opacity={pulse} />
        <path d="M 80 -110 L 62 -42 L 88 12" fill="none" stroke={EP.crackDark} strokeWidth={5} />
        {/* Dwarfed Mount Everest silhouette inside comparison box */}
        <polygon points="-175,42 -135,-16 -95,42" fill="#2A3250" stroke={EP.outline} strokeWidth={3.5} />
        <polygon points="-148,-1 -135,-16 -122,-1" fill="#FFFFFF" />
        <BrandChip x={-128} y={-44} t={t + 8} text="EVEREST 8.8 KM" color={PALETTE.cream} />
        <BrandChip x={96} y={-142} t={t + 8} text="ICE 15-25 KM" color={PALETTE.cyan} />
      </g>
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[cx, cy, 540]]} veil={0.22} dust={26} seed={seed} />
    </g>
  );
};

export const PlumesSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, u, heroX, heroY } = sceneLayout(W, H);
  const seed = shotSeed(id, 149);
  const ex = vert ? W * 0.54 : heroX;
  const ey = vert ? H * 0.45 : Math.max(380, heroY + 20);
  const r = (vert ? 165 : 172) * u;

  if (layer === 'far') {
    return <SpaceFar id={id} t={t} seed={seed} W={W} H={H} />;
  }
  if (layer === 'near') {
    return <IceEdgeNear W={W} H={H} ground={ground} />;
  }

  const jets = [-0.42, 0.08, 0.52];

  return (
    <g>
      <EuropaSphere id={`${id}eu`} cx={ex} cy={ey} r={r} t={t} glare={0.95} crackGlow={1} />
      {/* Erupting cryovolcanic vapour plumes */}
      {jets.map((ang, ji) => {
        const bx = ex + Math.sin(ang) * r * 0.96;
        const by = ey - Math.cos(ang) * r * 0.96;
        const deg = (ang * 180) / Math.PI;
        return (
          <g key={ji} transform={`translate(${bx} ${by}) rotate(${deg}) scale(${u})`}>
            <path d="M -10 4 L -48 -145 L 48 -145 L 10 4 Z" fill={EP.cyan} opacity={0.24} />
            {Array.from({ length: 7 }).map((_, pi) => {
              const prog = ((t * 0.045 + pi * 0.14 + ji * 0.3) % 1);
              const px = Math.sin(pi * 2.1 + ji) * 26 * prog;
              const py = -16 - prog * 138;
              return (
                <circle
                  key={pi}
                  cx={px}
                  cy={py}
                  r={4 + prog * 11}
                  fill="#EBF8FF"
                  opacity={Math.sin(prog * Math.PI) * 0.85}
                />
              );
            })}
          </g>
        );
      })}
      <BrandChip x={ex} y={ey + r + 38} t={t + 8} text="VAPOUR PLUMES" color={PALETTE.cyan} />
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[ex, ey - r * 0.7, 520]]} veil={0.2} dust={32} seed={seed} />
    </g>
  );
};

export const SunStrongSet: React.FC<SetProps> = ({ t, W, H, layer, id }) => {
  const { vert, u, leftX, rightX, heroY } = sceneLayout(W, H);
  const seed = shotSeed(id, 151);
  const sx = vert ? W * 0.24 : leftX + 20 * u;
  const ex = vert ? W * 0.76 : rightX - 20 * u;
  const cy = vert ? H * 0.44 : Math.max(365, heroY);
  const pulse = ((t * 0.03) % 1);
  const waveX = lerp(sx + 60, ex - 60, pulse);

  if (layer === 'far') {
    return <SpaceFar id={id} t={t} seed={seed} W={W} H={H} />;
  }
  if (layer === 'near') {
    return <SpaceEdgeNear W={W} H={H} t={t} seed={seed} color="#FFE4A8" />;
  }

  return (
    <g>
      {/* Blazing Sun */}
      <Glow x={sx} y={cy} r={240 * u} kind="warm" o={0.75} />
      <Rays x={sx} y={cy} t={t} len={900} n={14} o={0.18} color="#FFE29B" />
      <circle cx={sx} cy={cy} r={76 * u} fill="#FFD468" stroke={EP.outline} strokeWidth={4} />
      {/* 25x intensity sunlight beam arrows hitting Europa */}
      {[-36, 0, 36].map((dy, i) => (
        <line
          key={i}
          x1={sx + 88 * u}
          y1={cy + dy * u}
          x2={ex - 96 * u}
          y2={cy + dy * u}
          stroke={PALETTE.gold}
          strokeWidth={6}
          strokeDasharray="24 14"
          strokeLinecap="round"
          opacity={0.78}
        />
      ))}
      <circle cx={waveX} cy={cy} r={14 * u} fill="#FFF2BA" opacity={0.85} />
      <EuropaSphere id={`${id}eu`} cx={ex} cy={cy} r={88 * u} t={t} glare={1.1} crackGlow={0.95} melt={0.5} />
      <BrandChip x={(sx + ex) / 2} y={cy + 128 * u} t={t + 8} text="25X AT 1 AU" color={PALETTE.gold} />
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[sx, cy, 460], [ex, cy, 420]]} veil={0.2} dust={28} seed={seed} />
    </g>
  );
};

export const AtmosphereSet: React.FC<SetProps> = ({ t, W, H, layer, sp, id }) => {
  const { vert, u, heroX, heroY } = sceneLayout(W, H);
  const seed = shotSeed(id, 157);
  const ex = vert ? W * 0.54 : heroX;
  const ey = vert ? H * 0.43 : Math.max(365, heroY);
  const r = (vert ? 148 : 155) * u;
  const breathe = Math.sin(t / 13) * 8;
  const haloBoost = spNum(sp, 'halo', 1);

  if (layer === 'far') {
    return <SpaceFar id={id} t={t} seed={seed} W={W} H={H} />;
  }
  if (layer === 'near') {
    return <SpaceEdgeNear W={W} H={H} t={t} seed={seed} color={EP.cyan} />;
  }

  return (
    <g>
      <Glow x={ex} y={ey} r={r * 2.8 * haloBoost} kind="cool" o={0.62} />
      {/* Three shimmering vapour atmosphere rings */}
      {[1.18, 1.34, 1.52].map((mult, i) => (
        <circle
          key={i}
          cx={ex}
          cy={ey}
          r={r * mult + breathe * (i + 1) * 0.6}
          fill="none"
          stroke={EP.cyan}
          strokeWidth={4 - i}
          opacity={0.58 - i * 0.14}
        />
      ))}
      <EuropaSphere id={`${id}eu`} cx={ex} cy={ey} r={r} t={t} glare={1.15} melt={0.7} />
      <BrandChip x={ex} y={ey + r * 1.58 + 20} t={t + 8} text="VAPOUR HALO" color={PALETTE.cyan} />
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[ex, ey, 580]]} veil={0.2} dust={36} seed={seed} />
    </g>
  );
};
