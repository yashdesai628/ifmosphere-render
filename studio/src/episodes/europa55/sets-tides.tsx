import React from 'react';
import type { SetProps } from './render';
import { clamp, easeInOut, lerp } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { GroundPlane, BrandChip, BrandLabel, PALETTE } from '../../brand';
import {
  EP,
  EuropaSphere,
  MoonSphere,
  CoastFar,
  CoastPostsNear,
  StageFar,
  StageMidGround,
  StageEdgeNear,
  NightFar,
  RooftopEdgeNear,
  ScenePolish,
  sceneLayout,
  shotSeed,
  shotNum,
  spNum,
  heroPop,
} from './sets-shared';

export const TideShrinkSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const { vert, u, leftX, rightX } = sceneLayout(W, H);
  const seed = shotSeed(id, 53);
  const dropProg = easeInOut(clamp(t / 38));
  const tideRatio = spNum(sp, 'tide', lerp(1, 0.66, dropProg));
  const gaugeX = vert ? W * 0.74 : rightX + 30 * u;
  const gaugeH = 260 * u;
  const waterTop = ground - 16 - (gaugeH - 50 * u) * tideRatio;
  const waveShift = Math.sin(t / 11) * 8;

  if (layer === 'far') {
    return <CoastFar id={id} t={t} W={W} H={H} ground={ground} />;
  }
  if (layer === 'near') {
    return <CoastPostsNear W={W} H={H} ground={ground} />;
  }

  return (
    <g>
      <EuropaSphere id={`${id}eu`} cx={vert ? W * 0.30 : leftX} cy={vert ? H * 0.38 : 340} r={96 * u} t={t} glare={0.95} />
      {/* Exposed mud bank underneath dropping water */}
      <rect x={-1200} y={ground - 130 * u} width={W + 2400} height={160 * u} fill={EP.mud} stroke={EP.outline} strokeWidth={3.5} />
      <rect x={-1200} y={ground - 40 * u} width={W + 2400} height={2400} fill={EP.mudWet} />
      {/* High-tide stained watermark */}
      <line x1={-1200} y1={ground - gaugeH + 34 * u} x2={W + 1200} y2={ground - gaugeH + 34 * u} stroke="#88A4C8" strokeWidth={3} strokeDasharray="12 10" opacity={0.65} />
      {/* Receding ocean surface */}
      <path
        d={`M -1200 ${waterTop} Q ${W * 0.25} ${waterTop + waveShift} ${W * 0.5} ${waterTop} T ${W + 1200} ${waterTop} L ${W + 1200} ${ground} L -1200 ${ground} Z`}
        fill={EP.seaTop}
        opacity={0.9}
        stroke={EP.cyan}
        strokeWidth={3.5}
      />
      {/* Vertical tide gauge post */}
      <g transform={`translate(${gaugeX} ${ground}) scale(${u})`}>
        <rect x={-26} y={-300} width={52} height={310} rx={8} fill="#E4ECFA" stroke={EP.outline} strokeWidth={4} />
        {[0, 1, 2, 3, 4, 5].map((tick) => {
          const ty = -260 + tick * 42;
          return <line key={tick} x1={-14} y1={ty} x2={16} y2={ty} stroke={EP.outline} strokeWidth={3.5} />;
        })}
        {/* Moving current-level pointer */}
        <polygon
          points={`-36,${-260 + (1 - tideRatio) * 210} -56,${-272 + (1 - tideRatio) * 210} -56,${-248 + (1 - tideRatio) * 210}`}
          fill={PALETTE.orange}
          stroke={EP.outline}
          strokeWidth={3}
        />
        <BrandChip x={0} y={-330} t={t + 8} text={`${Math.round(tideRatio * 100)}% TIDE`} color={PALETTE.gold} />
      </g>
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[gaugeX, ground - 160 * u, 420], [vert ? W * 0.30 : leftX, vert ? H * 0.38 : 340, 440]]} veil={0.22} dust={26} seed={seed} />
    </g>
  );
};

export const HarbourSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, u, leftX, rightX } = sceneLayout(W, H);
  const seed = shotSeed(id, 59);
  const bob = Math.sin(t / 12) * 7;
  const wallX = vert ? W * 0.16 : leftX - 40 * u;
  const boatX = vert ? W * 0.68 : rightX - 20 * u;
  const waterY = ground - 58 * u;

  if (layer === 'far') {
    return <CoastFar id={id} t={t} W={W} H={H} ground={ground} dawn />;
  }
  if (layer === 'near') {
    return <CoastPostsNear W={W} H={H} ground={ground} />;
  }

  return (
    <g>
      {/* Oversized harbour sea wall looking way too tall for shrunk tide */}
      <g transform={`translate(${wallX} ${ground}) scale(${u})`}>
        <rect x={-160} y={-280} width={250} height={290} rx={6} fill="#363B54" stroke={EP.outline} strokeWidth={4} />
        <line x1={-150} y1={-200} x2={82} y2={-200} stroke="#7289B2" strokeWidth={4} strokeDasharray="10 8" opacity={0.7} />
        <rect x={44} y={-288} width={24} height={22} rx={4} fill="#1E2030" stroke={EP.outline} strokeWidth={3.5} />
        <BrandChip x={-35} y={-316} t={t + 8} text="HIGH MARK" color={PALETTE.cream} />
      </g>
      {/* Shrunken sea water */}
      <rect x={-1200} y={waterY} width={W + 2400} height={H - waterY + 500} fill={EP.seaDeep} stroke={EP.cyan} strokeWidth={3.5} />
      {/* Moored harbour boat sitting low */}
      <g transform={`translate(${boatX} ${waterY + bob}) scale(${u})`}>
        <path d="M -95 -6 L 95 -6 L 68 38 L -68 38 Z" fill="#C45C3E" stroke={EP.outline} strokeWidth={4} strokeLinejoin="round" />
        <rect x={-38} y={-46} width={66} height={40} rx={6} fill="#EDF3FF" stroke={EP.outline} strokeWidth={3.5} />
        <rect x={-24} y={-36} width={26} height={18} rx={3} fill="#253E6E" />
        <line x1={-92} y1={-6} x2={wallX - boatX + 80} y2={-220} stroke="#D8C290" strokeWidth={3} strokeDasharray="6 4" />
      </g>
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[boatX, waterY, 440], [wallX, ground - 180 * u, 420]]} veil={0.22} dust={22} seed={seed} />
    </g>
  );
};

export const MudflatSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, u, leftX, rightX } = sceneLayout(W, H);
  const seed = shotSeed(id, 61);
  const ripple = Math.sin(t / 14) * 5;
  const poolX = vert ? W * 0.54 : rightX - 30 * u;

  if (layer === 'far') {
    return <CoastFar id={id} t={t} W={W} H={H} ground={ground} />;
  }
  if (layer === 'near') {
    // Swaying coastal reeds at outer edges
    return (
      <g stroke={EP.outline} strokeWidth={3}>
        {[12, 34, 58, W - 58, W - 34, W - 12].map((rx, i) => {
          const sw = Math.sin(t / 13 + i) * 14;
          return (
            <g key={i}>
              <path d={`M ${rx} ${H + 80} Q ${rx + sw} ${ground - 90} ${rx + sw * 1.4} ${ground - 175}`} fill="none" stroke="#1E3028" strokeWidth={6} />
              <ellipse cx={rx + sw * 1.3} cy={ground - 155} rx={7} ry={18} fill="#5C3D2E" />
            </g>
          );
        })}
      </g>
    );
  }

  return (
    <g>
      {/* Terraced exposed mudflats */}
      <rect x={-1200} y={ground - 24} width={W + 2400} height={2400} fill={EP.mud} stroke={EP.outline} strokeWidth={3.5} />
      <path d={`M -1200 ${ground + 34} Q ${W * 0.35} ${ground + 18} ${W * 0.65} ${ground + 48} T ${W + 1200} ${ground + 26} L ${W + 1200} ${ground + 900} L -1200 ${ground + 900} Z`} fill={EP.mudWet} />
      {/* Shrinking tidal pool */}
      <g transform={`translate(${poolX} ${ground + 18 * u}) scale(${u})`}>
        <ellipse cx={0} cy={0} rx={170 + ripple} ry={32} fill={EP.seaTop} stroke={EP.cyan} strokeWidth={3.5} />
        <ellipse cx={-28} cy={-4} rx={72 - ripple} ry={10} fill={EP.cyan} opacity={0.28} />
      </g>
      {/* Shellfish beds (bivalve shells dotted on exposed mud) */}
      {[leftX - 40, leftX + 25, poolX - 180, poolX + 150].map((sx, i) => (
        <g key={i} transform={`translate(${sx} ${ground + 8 + (i % 2) * 14}) scale(${u})`}>
          <path d="M -14 4 Q 0 -16 14 4 Z" fill="#C9C5CE" stroke={EP.outline} strokeWidth={3} />
          <line x1={0} y1={-10} x2={0} y2={4} stroke={EP.outline} strokeWidth={2} />
        </g>
      ))}
      <EuropaSphere id={`${id}eu`} cx={vert ? W * 0.64 : rightX} cy={vert ? H * 0.38 : 330} r={90 * u} t={t} glare={0.9} />
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[poolX, ground, 420], [vert ? W * 0.64 : rightX, vert ? H * 0.38 : 330, 420]]} veil={0.22} dust={26} seed={seed} />
    </g>
  );
};

export const EstuarySet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, u, leftX, rightX } = sceneLayout(W, H);
  const seed = shotSeed(id, 67);
  const stall = (Math.sin(t / 16) + 1) * 0.5;
  const cx = vert ? W * 0.52 : rightX - 60 * u;
  const cy = vert ? H * 0.44 : ground - 210 * u;

  if (layer === 'far') {
    return <CoastFar id={id} t={t} W={W} H={H} ground={ground} />;
  }
  if (layer === 'near') {
    return <CoastPostsNear W={W} H={H} ground={ground} />;
  }

  return (
    <g>
      <GroundPlane y={ground} fill="#25363C" rim="#86B7D4" />
      {/* Branching estuary channel map / diagram */}
      <g transform={`translate(${cx} ${cy}) scale(${u})`}>
        <rect x={-230} y={-130} width={460} height={240} rx={22} fill="#14233C" stroke={EP.outline} strokeWidth={4} />
        {/* Estuary river channels */}
        <path d="M -195 -60 Q -80 -55 0 -10 T 185 18" fill="none" stroke={EP.seaTop} strokeWidth={34} strokeLinecap="round" />
        <path d="M -165 65 Q -60 40 20 8" fill="none" stroke={EP.seaTop} strokeWidth={24} strokeLinecap="round" />
        {/* Stalling nutrient particles & slowing arrows */}
        {[-120, -25, 70].map((ax, i) => {
          const drift = stall * (12 - i * 4);
          return (
            <g key={i} transform={`translate(${ax + drift} ${-26 + i * 16})`}>
              <circle cx={0} cy={0} r={8} fill={PALETTE.green} stroke={EP.outline} strokeWidth={2.5} opacity={1 - i * 0.2} />
              <path d="M 14 0 L 34 0 M 26 -7 L 36 0 L 26 7" fill="none" stroke={PALETTE.gold} strokeWidth={3.5} strokeLinecap="round" opacity={0.85 - i * 0.25} />
            </g>
          );
        })}
        <BrandChip x={0} y={136} t={t + 8} text="FLOW STALLING" color={PALETTE.orange} />
      </g>
      <EuropaSphere id={`${id}eu`} cx={vert ? W * 0.28 : leftX} cy={vert ? H * 0.34 : 330} r={74 * u} t={t} glare={0.85} />
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[cx, cy, 460]]} veil={0.24} dust={26} seed={seed} />
    </g>
  );
};

export const SizeCheckSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, u, leftX, rightX, stageY } = sceneLayout(W, H);
  const seed = shotSeed(id, 73);
  const cy = vert ? stageY : Math.max(365, stageY - 60);
  const lx = vert ? leftX : leftX + 20 * u;
  const rx = vert ? rightX : rightX - 20 * u;
  const moonR = (vert ? 128 : 138) * u;
  const europaR = moonR * 0.9;
  const barProg = easeInOut(clamp(t / 22));

  if (layer === 'far') {
    return <StageFar id={id} t={t} W={W} H={H} seed={seed} accent={EP.cyan} />;
  }
  if (layer === 'near') {
    return <StageEdgeNear W={W} H={H} ground={ground} />;
  }

  return (
    <g>
      <StageMidGround ground={ground} W={W} accent={EP.cyan} />
      {/* Left: Grey Moon 100% */}
      <g transform={`translate(${lx} ${cy}) scale(${heroPop(t)}) translate(${-lx} ${-cy})`}>
        <MoonSphere id={`${id}mn`} cx={lx} cy={cy} r={moonR} t={t} />
      </g>
      {/* Right: Europa 90% */}
      <g transform={`translate(${rx} ${cy}) scale(${heroPop(t)}) translate(${-rx} ${-cy})`}>
        <EuropaSphere id={`${id}eu`} cx={rx} cy={cy} r={europaR} t={t} glare={0.9} />
      </g>
      {/* Scale ruler bars under both */}
      <g stroke={PALETTE.cream} strokeWidth={4} strokeLinecap="round">
        <line x1={lx - moonR} y1={cy + moonR + 28} x2={lx + lerp(-moonR, moonR, barProg)} y2={cy + moonR + 28} />
        <line x1={rx - europaR} y1={cy + moonR + 28} x2={rx + lerp(-europaR, europaR, barProg)} y2={cy + moonR + 28} stroke={EP.cyan} />
      </g>
      <BrandChip x={lx} y={cy + moonR + 64} t={t + 8} text="MOON 3,474 KM" color={PALETTE.cream} />
      <BrandChip x={rx} y={cy + moonR + 64} t={t + 8} text="EUROPA 90%" color={PALETTE.cyan} />
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[lx, cy, 420], [rx, cy, 420]]} veil={0.22} dust={24} seed={seed} />
    </g>
  );
};

export const MoonCompareSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, u, leftX, rightX, heroY } = sceneLayout(W, H);
  const seed = shotSeed(id, 79);
  const cy = vert ? heroY : Math.max(350, heroY - 20);
  const lx = vert ? leftX : leftX + 30 * u;
  const rx = vert ? rightX : rightX - 30 * u;
  const r = (vert ? 124 : 132) * u;

  if (layer === 'far') {
    return <NightFar id={id} t={t} W={W} H={H} ground={ground} seed={seed} bright={0.48} starOpacity={0.75} />;
  }
  if (layer === 'near') {
    return <RooftopEdgeNear W={W} H={H} ground={ground} />;
  }

  return (
    <g>
      <GroundPlane y={ground} fill="#181F36" rim="#90B9EC" />
      <MoonSphere id={`${id}mn`} cx={lx} cy={cy} r={r} t={t} />
      <EuropaSphere id={`${id}eu`} cx={rx} cy={cy} r={r * 0.9} t={t} glare={1.15} />
      <BrandChip x={lx} y={cy + r + 38} t={t + 8} text="12% ALBEDO" color={PALETTE.cream} />
      <BrandChip x={rx} y={cy + r + 38} t={t + 8} text="64% ALBEDO" color={PALETTE.cyan} />
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[lx, cy, 380], [rx, cy, 460]]} veil={0.22} dust={28} seed={seed} />
    </g>
  );
};

export const AlbedoSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, u, leftX, rightX, stageY } = sceneLayout(W, H);
  const seed = shotSeed(id, 83);
  const cy = vert ? stageY : Math.max(350, stageY - 50);
  const lx = vert ? leftX : leftX + 30 * u;
  const rx = vert ? rightX : rightX - 30 * u;
  const pulse = (Math.sin(t / 12) + 1) * 0.5;

  if (layer === 'far') {
    return <StageFar id={id} t={t} W={W} H={H} seed={seed} accent={PALETTE.gold} />;
  }
  if (layer === 'near') {
    return <StageEdgeNear W={W} H={H} ground={ground} />;
  }

  return (
    <g>
      <StageMidGround ground={ground} W={W} accent={PALETTE.gold} />
      {/* Dark Moon rock bar (weak reflection) */}
      <g transform={`translate(${lx} ${cy}) scale(${u})`}>
        <rect x={-90} y={24} width={180} height={46} rx={10} fill={EP.moonDark} stroke={EP.outline} strokeWidth={4} />
        {/* Incoming sun arrow */}
        <path d="M -90 -110 L -10 18" stroke={PALETTE.gold} strokeWidth={6} strokeLinecap="round" />
        {/* Weak dim bounce arrow */}
        <path d="M 10 18 L 62 -36" stroke="#9AA3BA" strokeWidth={4} strokeLinecap="round" opacity={0.45 + 0.2 * pulse} />
        <BrandChip x={0} y={108} t={t + 8} text="MOON ~12%" color={PALETTE.cream} />
      </g>
      {/* Bright Europa ice bar (5.5x fierce reflection) */}
      <g transform={`translate(${rx} ${cy}) scale(${u})`}>
        <Glow x={0} y={0} r={210} kind="cool" o={0.45 + 0.15 * pulse} />
        <rect x={-95} y={24} width={190} height={46} rx={10} fill={EP.iceLight} stroke={EP.outline} strokeWidth={4} />
        <path d="M -95 -110 L -10 18" stroke={PALETTE.gold} strokeWidth={6} strokeLinecap="round" />
        {/* 3 bright bounced rays */}
        {[-18, 0, 18].map((dx, i) => (
          <path key={i} d={`M ${dx} 18 L ${dx + 90} -112`} stroke={EP.cyan} strokeWidth={7} strokeLinecap="round" opacity={0.85} />
        ))}
        <BrandChip x={0} y={108} t={t + 8} text="EUROPA 5.5X" color={PALETTE.cyan} />
      </g>
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[lx, cy, 340], [rx, cy, 500]]} veil={0.22} dust={26} seed={seed} />
    </g>
  );
};

export const MassCheckSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, u, stageY } = sceneLayout(W, H);
  const seed = shotSeed(id, 89);
  const cx = vert ? W * 0.5 : W * 0.72;
  const cy = vert ? stageY : Math.max(365, stageY - 55);
  const tilt = lerp(0, -14, easeInOut(clamp(t / 28))) + Math.sin(t / 15) * 1.8;

  if (layer === 'far') {
    return <StageFar id={id} t={t} W={W} H={H} seed={seed} accent={PALETTE.gold} />;
  }
  if (layer === 'near') {
    return <StageEdgeNear W={W} H={H} ground={ground} />;
  }

  return (
    <g>
      <StageMidGround ground={ground} W={W} accent={PALETTE.gold} />
      <g transform={`translate(${cx} ${cy}) scale(${u})`}>
        {/* Balance pedestal */}
        <polygon points="-44,175 44,175 16,-40 -16,-40" fill="#2A2F4D" stroke={EP.outline} strokeWidth={4} />
        <circle cx={0} cy={-40} r={16} fill={PALETTE.gold} stroke={EP.outline} strokeWidth={4} />
        {/* Tilting beam: Moon heavier on left (drops), Europa 2/3 mass rises on right */}
        <g transform={`translate(0 -40) rotate(${tilt})`}>
          <rect x={-195} y={-8} width={390} height={16} rx={8} fill="#7B87B0" stroke={EP.outline} strokeWidth={4} />
          {/* Left pan: Moon */}
          <g transform={`translate(-170 0) rotate(${-tilt})`}>
            <line x1={0} y1={0} x2={0} y2={62} stroke="#9EAAD0" strokeWidth={4} />
            <path d="M -56 62 L 56 62 L 40 80 L -40 80 Z" fill="#3B4268" stroke={EP.outline} strokeWidth={3.5} />
            <MoonSphere id={`${id}bm`} cx={0} cy={22} r={42} t={t} />
          </g>
          {/* Right pan: Europa (2/3) */}
          <g transform={`translate(170 0) rotate(${-tilt})`}>
            <line x1={0} y1={0} x2={0} y2={62} stroke="#9EAAD0" strokeWidth={4} />
            <path d="M -56 62 L 56 62 L 40 80 L -40 80 Z" fill="#3B4268" stroke={EP.outline} strokeWidth={3.5} />
            <EuropaSphere id={`${id}be`} cx={0} cy={24} r={38} t={t} glare={0.85} rays={false} />
          </g>
        </g>
        <BrandChip x={0} y={136} t={t + 8} text="EUROPA = 2/3 MASS" color={PALETTE.gold} />
      </g>
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[cx, cy, 520]]} veil={0.22} dust={24} seed={seed} />
    </g>
  );
};

export const GuessCardsSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, u, leftX, rightX, stageY } = sceneLayout(W, H);
  const seed = shotSeed(id, 97);
  const cy = vert ? stageY : Math.max(365, stageY - 55);
  const lx = vert ? leftX : leftX + 20 * u;
  const rx = vert ? rightX : rightX - 20 * u;
  const xProg = easeInOut(clamp((t - 8) / 14));
  const wob = Math.sin(t / 16) * 2.5;

  if (layer === 'far') {
    return <StageFar id={id} t={t} W={W} H={H} seed={seed} accent={PALETTE.red} />;
  }
  if (layer === 'near') {
    return <StageEdgeNear W={W} H={H} ground={ground} />;
  }

  return (
    <g>
      <StageMidGround ground={ground} W={W} accent={PALETTE.red} />
      {/* Card 1: Giant Wave Myth (crossed out in red!) */}
      <g transform={`translate(${lx} ${cy}) scale(${heroPop(t) * u}) rotate(${-4 + wob})`}>
        <rect x={-135} y={-95} width={270} height={190} rx={20} fill="#191B32" stroke={EP.outline} strokeWidth={4} />
        {/* Stylized curling giant wave inside */}
        <path d="M -95 45 Q -40 -50 40 -40 Q 80 -34 65 5 Q 30 -15 0 10 L 95 45 Z" fill={EP.seaTop} stroke={EP.cyan} strokeWidth={3} />
        <BrandLabel x={0} y={76} t={t + 8} text="GIANT WAVES?" size={24} color={PALETTE.cream} />
        {/* Animated Red X */}
        {xProg > 0.01 ? (
          <g stroke={PALETTE.red} strokeWidth={12} strokeLinecap="round">
            <line x1={-90} y1={-65} x2={lerp(-90, 90, clamp(xProg * 2))} y2={lerp(-65, 65, clamp(xProg * 2))} />
            {xProg > 0.5 ? (
              <line x1={90} y1={-65} x2={lerp(90, -90, clamp((xProg - 0.5) * 2))} y2={lerp(-65, 65, clamp((xProg - 0.5) * 2))} />
            ) : null}
          </g>
        ) : null}
      </g>
      {/* Card 2: Reality (5X Light + Smaller Tides) */}
      <g transform={`translate(${rx} ${cy}) scale(${heroPop(t) * u}) rotate(${4 - wob})`}>
        <Glow x={0} y={0} r={190} kind="cool" o={0.35} />
        <rect x={-135} y={-95} width={270} height={190} rx={20} fill="#192444" stroke={EP.cyan} strokeWidth={4} />
        <circle cx={0} cy={-22} r={34} fill={EP.iceLight} stroke={EP.outline} strokeWidth={3.5} />
        <BrandLabel x={0} y={42} t={t + 8} text="5X GLARE" size={28} color={PALETTE.gold} />
        <BrandLabel x={0} y={76} t={t + 8} text="2/3 TIDES" size={24} color={PALETTE.cyan} />
      </g>
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[lx, cy, 380], [rx, cy, 420]]} veil={0.22} dust={24} seed={seed} />
    </g>
  );
};

export const VerdictSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, u, stageY } = sceneLayout(W, H);
  const seed = shotSeed(id, 103);
  const n = shotNum(id);
  const cx = vert ? W * 0.52 : W * 0.74;
  const cy = vert ? stageY : Math.max(365, stageY - 55);
  const tilt = Math.sin(t / 18) * 6;

  if (layer === 'far') {
    return <StageFar id={id} t={t} W={W} H={H} seed={seed} accent={PALETTE.gold} />;
  }
  if (layer === 'near') {
    return <StageEdgeNear W={W} H={H} ground={ground} />;
  }

  return (
    <g>
      <StageMidGround ground={ground} W={W} accent={PALETTE.gold} />
      <g transform={`translate(${cx} ${cy}) scale(${heroPop(t) * u})`}>
        <Glow x={0} y={0} r={240} kind="warm" o={0.32} />
        <rect x={-190} y={-115} width={380} height={210} rx={22} fill="#141830" stroke={EP.outline} strokeWidth={5} />
        <rect x={-184} y={-109} width={368} height={198} rx={18} fill="none" stroke={PALETTE.gold} strokeWidth={3} />
        {/* Balance beam motif */}
        <g transform={`translate(0 -16) rotate(${tilt})`}>
          <line x1={-120} y1={0} x2={120} y2={0} stroke={EP.cyan} strokeWidth={5} strokeLinecap="round" />
          <circle cx={-110} cy={-24} r={20} fill={EP.iceLight} stroke={EP.outline} strokeWidth={3.5} />
          <circle cx={110} cy={-24} r={20} fill={EP.moonMid} stroke={EP.outline} strokeWidth={3.5} />
        </g>
        <circle cx={0} cy={-16} r={10} fill={PALETTE.gold} stroke={EP.outline} strokeWidth={3} />
        <BrandLabel x={0} y={42} t={t + 8} text={n >= 133 ? 'KEEP OR SWAP?' : 'TRADE-OFF'} size={34} color={PALETTE.gold} />
        <BrandLabel x={0} y={78} t={t + 8} text="BRIGHT NIGHT vs TIDES" size={20} color={PALETTE.cream} />
      </g>
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[cx, cy, 520]]} veil={0.22} dust={28} seed={seed} />
    </g>
  );
};
