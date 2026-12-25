import React from 'react';
import type { SetProps } from './render';
import { clamp, easeInOut } from '../../engine/anim';
import { Glow, Cone, Dust } from '../../engine/light';
import { Rays, DuskSky, Skyline } from '../../engine/kit';
import { GroundPlane, BrandChip, BrandLabel, PALETTE } from '../../brand';
import {
  EP,
  EuropaSphere,
  MoonSphere,
  NightFar,
  RooftopRow,
  RooftopEdgeNear,
  ScenePolish,
  sceneLayout,
  shotSeed,
  shotNum,
  isHeroShot,
  spNum,
  spBool,
  heroPop,
} from './sets-shared';

export const SwapHeroSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const { vert, u, heroX, heroY } = sceneLayout(W, H);
  const seed = shotSeed(id, 3);
  const hero = isHeroShot(id);
  const n = shotNum(id);
  const glare = spNum(sp, 'glare', hero ? 1.15 : 0.9 + (n % 3) * 0.12);
  const melt = spNum(sp, 'melt', n === 94 ? 0.55 : 0);
  const showGhost = spBool(sp, 'ghost', hero || n === 17 || n === 24);
  const europaR = (vert ? 210 : 205) * u;
  const ex = vert ? W * 0.56 : heroX;
  const ey = vert ? H * 0.43 : Math.max(255 + europaR, heroY + 25);

  if (layer === 'far') {
    return (
      <g>
        <NightFar id={id} t={t} W={W} H={H} ground={ground} seed={seed} bright={0.78} starOpacity={hero ? 0.78 : 0.52} />
        <Glow x={ex} y={ey} r={europaR * 3.4} kind="cool" o={0.35} />
      </g>
    );
  }
  if (layer === 'near') {
    return <RooftopEdgeNear W={W} H={H} ground={ground} />;
  }

  const gx = ex - europaR * (vert ? 1.25 : 1.48);
  const gy = ey - europaR * 0.28;
  const swapRot = Math.sin(t / 22) * 3;

  return (
    <g>
      <RooftopRow W={W} ground={ground} seed={seed} lit={0.55} europaRim shadowDir={-1} />
      {/* Floodlight beam pouring from Europa onto street */}
      <Cone
        d={`M ${ex - europaR * 0.45} ${ey + europaR * 0.4} L ${ex + europaR * 0.65} ${ey + europaR * 0.2} L ${W + 250} ${ground + 160} L ${-250} ${ground + 160} Z`}
        o={0.18 * glare}
      />
      {/* Ghost Moon swap indicator */}
      {showGhost ? (
        <g>
          <MoonSphere id={`${id}gm`} cx={gx} cy={gy} r={europaR * 0.52} ghost t={t} />
          <path
            d={`M ${gx + europaR * 0.56} ${gy - 12} Q ${(gx + ex) / 2} ${gy - 85 + swapRot} ${ex - europaR * 1.05} ${ey - 22}`}
            fill="none"
            stroke={PALETTE.gold}
            strokeWidth={4}
            strokeDasharray="10 8"
            strokeLinecap="round"
            opacity={0.85}
          />
          <polygon
            points={`${ex - europaR * 1.03},${ey - 22} ${ex - europaR * 1.18},${ey - 36} ${ex - europaR * 1.16},${ey - 10}`}
            fill={PALETTE.gold}
            opacity={0.9}
          />
        </g>
      ) : null}
      <g transform={`translate(${ex} ${ey}) scale(${heroPop(t)}) translate(${-ex} ${-ey})`}>
        <EuropaSphere id={`${id}eu`} cx={ex} cy={ey} r={europaR} t={t} glare={glare} crackGlow={0.75} melt={melt} />
      </g>
      {/* Orbit slot ring for S24 */}
      {n === 24 ? (
        <circle cx={ex} cy={ey} r={europaR * 1.18} fill="none" stroke={PALETTE.gold} strokeWidth={3} strokeDasharray="12 10" opacity={0.6} />
      ) : null}
      <BrandChip x={ex} y={ey + europaR + 36} t={t + 8} text={n === 94 ? 'MELT / FREEZE' : '5X BRIGHTER'} color={PALETTE.cyan} />
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[ex, ey, 680], [W * 0.42, ground - 120, 460]]} veil={0.22} dust={38} seed={seed} />
    </g>
  );
};

export const BrightNightSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const { vert, u, heroX, heroY } = sceneLayout(W, H);
  const n = shotNum(id);
  const seed = shotSeed(id, 7);
  const eclipseDark = spBool(sp, 'dark', n === 112);
  const glare = eclipseDark ? 0.22 : spNum(sp, 'glare', 1.15);
  const ex = vert ? W * 0.62 : heroX + 40 * u;
  const ey = vert ? H * 0.39 : Math.max(290, heroY - 20);
  const er = (vert ? 130 : 125) * u;

  if (layer === 'far') {
    return (
      <g>
        <NightFar
          id={id}
          t={t}
          W={W}
          H={H}
          ground={ground}
          seed={seed}
          bright={eclipseDark ? 0.14 : 0.95}
          starOpacity={eclipseDark ? 0.92 : 0.2}
        />
        {!eclipseDark ? <Rays x={ex} y={ey} t={t} len={1700} n={16} o={0.11} color="#D2EEFF" /> : null}
      </g>
    );
  }
  if (layer === 'near') {
    return <RooftopEdgeNear W={W} H={H} ground={ground} />;
  }

  const shadowLen = eclipseDark ? 65 : 220;
  const posts = [0.16, 0.84];

  return (
    <g>
      <RooftopRow W={W} ground={ground} seed={seed} lit={eclipseDark ? 0.9 : 0.35} europaRim={!eclipseDark} shadowDir={-1} />
      {/* Sharp floodlit street bollards with razor-edged long shadows */}
      {posts.map((px, i) => {
        const bx = px * W;
        return (
          <g key={i}>
            <polygon
              points={`${bx - 12},${ground} ${bx + 12},${ground} ${bx - shadowLen},${ground + 46} ${bx - shadowLen - 22},${ground + 46}`}
              fill={EP.shadow}
              opacity={eclipseDark ? 0.35 : 0.82}
            />
            <rect x={bx - 12} y={ground - 82 * u} width={24} height={82 * u} rx={6} fill="#252A44" stroke={EP.outline} strokeWidth={4} />
            <line x1={bx + 6} y1={ground - 76 * u} x2={bx + 6} y2={ground - 6} stroke={EP.cyan} strokeWidth={3} opacity={glare * 0.7} />
          </g>
        );
      })}
      <Cone
        d={`M ${ex - er * 0.5} ${ey + er * 0.3} L ${ex + er * 0.5} ${ey + er * 0.3} L ${W + 200} ${ground + 120} L ${-200} ${ground + 120} Z`}
        o={0.2 * glare}
      />
      <EuropaSphere id={`${id}eu`} cx={ex} cy={ey} r={er} t={t} glare={glare} eclipse={eclipseDark ? 0.82 : 0} />
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[ex, ey, 650], [W * 0.48, ground - 100, 520]]} veil={eclipseDark ? 0.45 : 0.18} dust={34} seed={seed} />
    </g>
  );
};

export const StreetlampSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, u, leftX, heroX, heroY } = sceneLayout(W, H);
  const seed = shotSeed(id, 11);
  const ex = vert ? W * 0.68 : heroX;
  const ey = vert ? H * 0.40 : Math.max(300, heroY);
  const lx = vert ? W * 0.24 : leftX;
  const lampTop = ground - (vert ? 320 : 340) * u;
  const flicker = 0.75 + 0.25 * Math.sin(t / 5 + 1.2);

  if (layer === 'far') {
    return <NightFar id={id} t={t} W={W} H={H} ground={ground} seed={seed} bright={0.92} starOpacity={0.24} />;
  }
  if (layer === 'near') {
    return <RooftopEdgeNear W={W} H={H} ground={ground} />;
  }

  return (
    <g>
      <RooftopRow W={W} ground={ground} seed={seed} lit={0.35} europaRim shadowDir={-1} />
      {/* Classic streetlamp overwhelmed by Europa glare */}
      <g transform={`translate(${lx} ${ground})`}>
        <path
          d={`M 0 0 L 0 ${lampTop - ground} Q 0 ${lampTop - ground - 45 * u} 48 ${lampTop - ground - 45 * u}`}
          fill="none"
          stroke={EP.outline}
          strokeWidth={15}
          strokeLinecap="round"
        />
        <path
          d={`M 0 0 L 0 ${lampTop - ground} Q 0 ${lampTop - ground - 45 * u} 48 ${lampTop - ground - 45 * u}`}
          fill="none"
          stroke="#2E324D"
          strokeWidth={8}
          strokeLinecap="round"
        />
        <ellipse cx={54} cy={lampTop - ground - 36 * u} rx={24} ry={10} fill="#1A1828" stroke={EP.outline} strokeWidth={3.5} />
        <circle cx={54} cy={lampTop - ground - 26 * u} r={11} fill={EP.warmBulb} opacity={0.55 * flicker} />
        <Glow x={54} y={lampTop - ground - 26 * u} r={70} kind="warm" o={0.28 * flicker} />
        <Cone
          d={`M 40 ${lampTop - ground - 22 * u} L 68 ${lampTop - ground - 22 * u} L 140 0 L -30 0 Z`}
          o={0.14 * flicker}
        />
        <BrandChip x={28} y={lampTop - ground - 82 * u} t={t + 8} text="LAMP 1X" color={PALETTE.gold} />
      </g>
      {/* Towering Europa floodlight */}
      <Cone
        d={`M ${ex - 95 * u} ${ey + 55 * u} L ${ex + 95 * u} ${ey + 55 * u} L ${ex + 420 * u} ${ground + 80} L ${ex - 420 * u} ${ground + 80} Z`}
        o={0.25}
      />
      <EuropaSphere id={`${id}eu`} cx={ex} cy={ey} r={125 * u} t={t} glare={1.25} />
      <BrandChip x={ex} y={ey + 158 * u} t={t + 8} text="EUROPA 5X" color={PALETTE.cyan} />
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[ex, ey, 650], [lx + 54, lampTop, 220]]} veil={0.2} dust={32} seed={seed} />
    </g>
  );
};

export const ReadNightSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, u, heroX, heroY } = sceneLayout(W, H);
  const seed = shotSeed(id, 15);
  const ex = vert ? W * 0.72 : heroX + 60 * u;
  const ey = vert ? H * 0.35 : Math.max(270, heroY - 60);
  const bx = vert ? W * 0.44 : heroX - 60 * u;
  const by = vert ? H * 0.49 : ground - 165 * u;
  const pageFlip = Math.sin(t / 16) * 14;

  if (layer === 'far') {
    return <NightFar id={id} t={t} W={W} H={H} ground={ground} seed={seed} bright={0.9} starOpacity={0.25} />;
  }
  if (layer === 'near') {
    // Bench edges at outer frame left/right only
    return (
      <g>
        <rect x={-100} y={ground - 60} width={W * 0.08 + 100} height={H - ground + 300} rx={8} fill="#14111E" stroke={EP.outline} strokeWidth={4} />
        <rect x={W - W * 0.08} y={ground - 60} width={W * 0.08 + 100} height={H - ground + 300} rx={8} fill="#14111E" stroke={EP.outline} strokeWidth={4} />
      </g>
    );
  }

  return (
    <g>
      <GroundPlane y={ground} fill="#1E2942" rim="#9ED7FF" />
      <Cone d={`M ${ex - 70} ${ey + 40} L ${ex + 70} ${ey + 40} L ${bx + 220} ${by + 80} L ${bx - 220} ${by + 80} Z`} o={0.24} />
      <EuropaSphere id={`${id}eu`} cx={ex} cy={ey} r={105 * u} t={t} glare={1.2} />
      {/* Park lectern & oversized illuminated open book */}
      <g transform={`translate(${bx} ${by}) scale(${u})`}>
        {!vert ? <rect x={-14} y={40} width={28} height={Math.max(40, ground - by - 36)} fill="#28233A" stroke={EP.outline} strokeWidth={4} /> : null}
        <Glow x={0} y={-20} r={210} kind="cool" o={0.42} />
        {/* Book cover */}
        <path d="M -145 36 L 0 54 L 145 36 L 130 -64 L 0 -46 L -130 -64 Z" fill="#2A3A63" stroke={EP.outline} strokeWidth={4} strokeLinejoin="round" />
        {/* Left & right crisp cream pages */}
        <path d="M -132 24 L -4 40 L -4 -52 L -120 -66 Z" fill="#F4F6FC" stroke={EP.outline} strokeWidth={3.5} strokeLinejoin="round" />
        <path d="M 4 40 L 132 24 L 120 -66 L 4 -52 Z" fill="#E8EEF9" stroke={EP.outline} strokeWidth={3.5} strokeLinejoin="round" />
        {/* Fluttering turning page */}
        <path
          d={`M 0 38 Q ${-45 + pageFlip} ${-18 - Math.abs(pageFlip) * 0.4} ${-80 + pageFlip * 1.4} -62 L 0 -52 Z`}
          fill="#FFFFFF"
          stroke={EP.outline}
          strokeWidth={3}
          opacity={0.9}
        />
        {/* Clean crisp text bars */}
        {[-40, -24, -8, 8].map((ly, i) => (
          <g key={i} stroke="#4C5F88" strokeWidth={3.5} strokeLinecap="round">
            <line x1={-105} y1={ly} x2={-22} y2={ly + 8} />
            <line x1={22} y1={ly + 8} x2={105} y2={ly} />
          </g>
        ))}
      </g>
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[bx, by, 420], [ex, ey, 460]]} veil={0.22} dust={28} seed={seed} />
    </g>
  );
};

export const SunglassesSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, u, heroX, heroY } = sceneLayout(W, H);
  const seed = shotSeed(id, 21);
  const ex = vert ? W * 0.70 : heroX + 60 * u;
  const ey = vert ? H * 0.34 : Math.max(270, heroY - 70);
  const gx = vert ? W * 0.44 : heroX - 40 * u;
  const gy = vert ? H * 0.49 : heroY + 85 * u;
  const sweep = ((t * 5) % 240) - 120;
  const bob = Math.sin(t / 14) * 6;

  if (layer === 'far') {
    return (
      <g>
        <NightFar id={id} t={t} W={W} H={H} ground={ground} seed={seed} bright={0.92} starOpacity={0.22} />
        <Rays x={ex} y={ey} t={t} len={1700} n={16} o={0.14} color="#D8F2FF" />
      </g>
    );
  }
  if (layer === 'near') {
    return <RooftopEdgeNear W={W} H={H} ground={ground} />;
  }

  return (
    <g>
      <RooftopRow W={W} ground={ground} seed={seed} lit={0.3} europaRim shadowDir={-1} />
      <EuropaSphere id={`${id}eu`} cx={ex} cy={ey} r={105 * u} t={t} glare={1.25} />
      {/* Hero Sunglasses display */}
      <g transform={`translate(${gx} ${gy + bob}) scale(${heroPop(t) * 1.15 * u}) rotate(-5)`}>
        <Glow x={0} y={0} r={220} kind="cool" o={0.44} />
        <defs>
          <clipPath id={`${id}glc`}>
            <rect x={-114} y={-42} width={96} height={74} rx={16} />
            <rect x={18} y={-42} width={96} height={74} rx={16} />
          </clipPath>
        </defs>
        <rect x={-124} y={-52} width={248} height={92} rx={22} fill="#1E1C2E" stroke={EP.outline} strokeWidth={4} />
        <rect x={-114} y={-42} width={96} height={74} rx={16} fill="#123052" stroke={EP.cyan} strokeWidth={3} />
        <rect x={18} y={-42} width={96} height={74} rx={16} fill="#123052" stroke={EP.cyan} strokeWidth={3} />
        <g clipPath={`url(#${id}glc)`}>
          <circle cx={-66} cy={-6} r={20} fill={EP.iceLight} opacity={0.55} />
          <circle cx={66} cy={-6} r={20} fill={EP.iceLight} opacity={0.55} />
          <polygon points={`${sweep - 30},-60 ${sweep},-60 ${sweep - 50},50 ${sweep - 80},50`} fill="#FFFFFF" opacity={0.35} />
        </g>
        <g transform={`translate(98 -48) scale(${0.8 + 0.25 * Math.sin(t / 7)})`}>
          <path d="M 0 -18 L 4 -4 L 18 0 L 4 4 L 0 18 L -4 4 L -18 0 L -4 -4 Z" fill="#FFFFFF" stroke={EP.cyan} strokeWidth={1.5} />
        </g>
      </g>
      <BrandChip x={gx} y={gy + 100 * u} t={t + 8} text="MIDNIGHT GLARE" color={PALETTE.gold} />
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[gx, gy, 440], [ex, ey, 460]]} veil={0.2} dust={32} seed={seed} />
    </g>
  );
};

export const BedroomSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, u, leftX, rightX } = sceneLayout(W, H);
  const seed = shotSeed(id, 27);
  const winX = vert ? W * 0.56 : rightX - 20 * u;
  const winY = vert ? H * 0.41 : ground - 310 * u;
  const winW = 240 * u;
  const winH = 260 * u;
  const sway = Math.sin(t / 15) * 10;

  if (layer === 'far') {
    return (
      <g>
        <rect x={-1400} y={-1600} width={W + 2800} height={H + 3200} fill="#101228" />
        {/* Subtle vertical bedroom wallpaper panels */}
        {Array.from({ length: 14 }).map((_, i) => (
          <line key={i} x1={-400 + i * 240} y1={-400} x2={-400 + i * 240} y2={ground} stroke="#191D3C" strokeWidth={4} />
        ))}
        {/* Framed astronomical print on far left wall */}
        <g transform={`translate(${vert ? W * 0.22 : W * 0.16} ${vert ? H * 0.38 : ground - 350 * u}) scale(${u})`}>
          <rect x={-64} y={-50} width={128} height={100} rx={6} fill="#171E3E" stroke={EP.outline} strokeWidth={4} />
          <circle cx={0} cy={0} r={24} fill={EP.iceMid} opacity={0.6} />
        </g>
      </g>
    );
  }
  if (layer === 'near') {
    // Edge curtains & foreground rug corner
    return (
      <g>
        <path d={`M -200 -200 L ${W * 0.08} -200 Q ${W * 0.095 + sway * 0.4} ${H * 0.5} ${W * 0.075} ${H + 200} L -200 ${H + 200} Z`} fill="#090814" stroke={EP.outline} strokeWidth={4} />
        <path d={`M ${W + 200} -200 L ${W * 0.92} -200 Q ${W * 0.905 - sway * 0.4} ${H * 0.5} ${W * 0.925} ${H + 200} L ${W + 200} ${H + 200} Z`} fill="#090814" stroke={EP.outline} strokeWidth={4} />
      </g>
    );
  }

  return (
    <g>
      <GroundPlane y={ground} fill="#1D182C" rim="#6A82B5" />
      {/* Cozy bed tucked left so center Pip stays clear */}
      {!vert ? (
        <g transform={`translate(${leftX - 40} ${ground}) scale(${u})`}>
          <rect x={-175} y={-145} width={22} height={145} rx={6} fill="#362742" stroke={EP.outline} strokeWidth={4} />
          <rect x={-155} y={-78} width={310} height={78} rx={10} fill="#26335A" stroke={EP.outline} strokeWidth={4} />
          <rect x={-145} y={-105} width={78} height={32} rx={10} fill="#DCE6FF" stroke={EP.outline} strokeWidth={3.5} />
          <path d="M -55 -78 L 155 -78 L 155 -10 L -55 -10 Z" fill="#3B5B96" stroke={EP.outline} strokeWidth={4} />
        </g>
      ) : null}
      {/* Tall bedroom window with blinding Europa outside */}
      <g transform={`translate(${winX} ${winY})`}>
        <rect x={-winW / 2 - 14} y={-winH / 2 - 14} width={winW + 28} height={winH + 28} rx={10} fill="#1E233E" stroke={EP.outline} strokeWidth={4} />
        <rect x={-winW / 2} y={-winH / 2} width={winW} height={winH} fill="#264C84" stroke={EP.outline} strokeWidth={3.5} />
        <EuropaSphere id={`${id}weu`} cx={winW * 0.14} cy={-winH * 0.12} r={54 * u} t={t} glare={1.1} rays={false} />
        {/* Window mullions */}
        <line x1={0} y1={-winH / 2} x2={0} y2={winH / 2} stroke={EP.outline} strokeWidth={5} />
        <line x1={-winW / 2} y1={0} x2={winW / 2} y2={0} stroke={EP.outline} strokeWidth={5} />
        {/* Swaying window curtains */}
        <path
          d={`M ${-winW / 2 - 10} ${-winH / 2 - 10} L ${-winW / 2 + 44 * u} ${-winH / 2 - 10} Q ${-winW / 2 + 34 * u + sway} 0 ${-winW / 2 + 52 * u + sway * 0.6} ${winH / 2 + 12} L ${-winW / 2 - 10} ${winH / 2 + 12} Z`}
          fill="#2D294A"
          stroke={EP.outline}
          strokeWidth={3.5}
        />
        <path
          d={`M ${winW / 2 + 10} ${-winH / 2 - 10} L ${winW / 2 - 44 * u} ${-winH / 2 - 10} Q ${winW / 2 - 34 * u - sway} 0 ${winW / 2 - 52 * u - sway * 0.6} ${winH / 2 + 12} L ${winW / 2 + 10} ${winH / 2 + 12} Z`}
          fill="#2D294A"
          stroke={EP.outline}
          strokeWidth={3.5}
        />
      </g>
      {/* Dramatic floodlight beam cutting diagonally across the bedroom floor */}
      <Cone
        d={`M ${winX - winW * 0.42} ${winY + winH * 0.45} L ${winX + winW * 0.42} ${winY + winH * 0.45} L ${winX - 240 * u} ${ground + 90} L ${winX - 720 * u} ${ground + 90} Z`}
        o={0.28}
      />
      <Glow x={winX} y={winY} r={340 * u} kind="cool" o={0.5} />
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[winX, winY, 540], [winX - 320 * u, ground - 60, 420]]} veil={0.38} dust={36} seed={seed} />
    </g>
  );
};

export const AnimalsNightSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, u, leftX, rightX, heroY } = sceneLayout(W, H);
  const seed = shotSeed(id, 31);
  const bx = vert ? W * 0.25 : leftX;
  const ox = vert ? W * 0.72 : rightX;
  const oy = vert ? H * 0.41 : Math.max(300, heroY);
  const duck = 0.5 + 0.5 * Math.sin(t / 14);
  const swoop = Math.sin(t / 16) * 10;

  if (layer === 'far') {
    return (
      <g>
        <NightFar id={id} t={t} W={W} H={H} ground={ground} seed={seed} bright={0.9} starOpacity={0.24} />
        <path
          d={`M -1200 ${ground} Q ${W * 0.25} ${ground - 90} ${W * 0.55} ${ground - 35} Q ${W * 0.85} ${ground - 105} ${W + 1200} ${ground - 20} L ${W + 1200} ${ground} Z`}
          fill="#132238"
        />
      </g>
    );
  }
  if (layer === 'near') {
    // Grass tufts strictly at far left and right edges
    return (
      <g fill="#0A1424" stroke={EP.outline} strokeWidth={3}>
        {[-10, 20, 50, W - 50, W - 20, W + 10].map((gx, i) => {
          const lean = Math.sin(t / 13 + i) * 12;
          return (
            <path
              key={i}
              d={`M ${gx - 18} ${H + 80} Q ${gx + lean} ${ground - 70} ${gx + lean * 1.4} ${ground - 130} Q ${gx + 14 + lean * 0.6} ${ground - 55} ${gx + 18} ${H + 80} Z`}
            />
          );
        })}
      </g>
    );
  }

  return (
    <g>
      <GroundPlane y={ground} fill="#14293B" rim="#8FD8FF" />
      <EuropaSphere id={`${id}eu`} cx={W * 0.52} cy={vert ? H * 0.36 : 330} r={96 * u} t={t} glare={1.15} />
      {/* Left: burrow mound & hiding rodent silhouettes (NO faces/eyes!) */}
      <g transform={`translate(${bx} ${ground}) scale(${u})`}>
        <path d="M -120 0 Q -50 -70 30 -58 Q 110 -45 140 0 Z" fill="#1C273D" stroke={EP.outline} strokeWidth={4} />
        <ellipse cx={16} cy={-16} rx={36} ry={16} fill="#080A14" />
        {/* Rodent silhouette ducking into burrow (no face) */}
        <g transform={`translate(${12 + duck * 18} ${-16 + duck * 12})`}>
          <ellipse cx={0} cy={-10} rx={24} ry={15} fill="#0D101D" stroke={EP.cyan} strokeWidth={2} opacity={0.9} />
          <circle cx={-16} cy={-24} r={7} fill="#0D101D" />
          <circle cx={-8} cy={-26} r={7} fill="#0D101D" />
          <path d="M 22 -8 Q 48 -18 56 -6" fill="none" stroke="#0D101D" strokeWidth={4} strokeLinecap="round" />
        </g>
      </g>
      {/* Right: dead-tree branch & swooping owl silhouette (NO faces/eyes!) */}
      <g transform={`translate(${ox} ${oy + swoop}) scale(${u})`}>
        <Glow x={0} y={0} r={160} kind="cool" o={0.32} />
        {/* Pure silhouette wings + body + ear tufts, zero eyes/mouth */}
        <path
          d="M 0 -28 C -28 -68 -95 -62 -136 -22 C -85 -12 -48 4 -24 14 L -16 42 L 16 42 L 24 14 C 48 4 85 -12 136 -22 C 95 -62 28 -68 0 -28 Z"
          fill="#0E1324"
          stroke={EP.outline}
          strokeWidth={4}
        />
        <path d="M -16 -34 L -24 -52 L -6 -40 L 6 -40 L 24 -52 L 16 -34 Z" fill="#0E1324" />
        <path d="M -120 -24 Q -62 -46 -18 -22" fill="none" stroke={EP.cyan} strokeWidth={2.5} opacity={0.65} />
        <path d="M 120 -24 Q 62 -46 18 -22" fill="none" stroke={EP.cyan} strokeWidth={2.5} opacity={0.65} />
      </g>
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[W * 0.52, vert ? H * 0.36 : 330, 560], [ox, oy, 320]]} veil={0.22} dust={30} seed={seed} />
    </g>
  );
};

export const MothsSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, u, heroX, heroY } = sceneLayout(W, H);
  const seed = shotSeed(id, 37);
  const gx = vert ? W * 0.54 : heroX;
  const gy = vert ? H * 0.43 : Math.max(300, heroY);

  if (layer === 'far') {
    return <NightFar id={id} t={t} W={W} H={H} ground={ground} seed={seed} bright={0.92} starOpacity={0.22} />;
  }
  if (layer === 'near') {
    return (
      <g fill="#0A1220" stroke={EP.outline} strokeWidth={3.5}>
        {[0, 1, 2].map((i) => {
          const sway = Math.sin(t / 15 + i) * 10;
          return (
            <g key={i}>
              <ellipse cx={30} cy={ground - 120 - i * 95 + sway} rx={58} ry={22} transform={`rotate(${-18 + i * 12} 30 ${ground - 120 - i * 95})`} />
              <ellipse cx={W - 30} cy={ground - 140 - i * 95 - sway} rx={58} ry={22} transform={`rotate(${18 - i * 12} ${W - 30} ${ground - 140 - i * 95})`} />
            </g>
          );
        })}
      </g>
    );
  }

  return (
    <g>
      <GroundPlane y={ground} fill="#18223A" rim="#9ED8FF" />
      <EuropaSphere id={`${id}eu`} cx={gx} cy={gy} r={108 * u} t={t} glare={1.2} />
      {/* Swirling moth silhouettes around the bright glare (no faces!) */}
      <circle cx={gx} cy={gy} r={195 * u} fill="none" stroke={EP.cyan} strokeWidth={2.5} strokeDasharray="8 12" opacity={0.38} />
      {Array.from({ length: 7 }).map((_, i) => {
        const ang = (t * (0.045 + (i % 3) * 0.015) + i * 1.1) * (i % 2 === 0 ? 1 : -1);
        const rad = (155 + (i % 3) * 48) * u;
        const mx = gx + Math.cos(ang) * rad * 1.25;
        const my = gy + Math.sin(ang) * rad * 0.85;
        const flap = 0.55 + 0.45 * Math.sin(t * 0.7 + i * 2);
        return (
          <g key={i} transform={`translate(${mx} ${my}) rotate(${(ang * 180) / Math.PI + 90}) scale(${(0.75 + (i % 2) * 0.2) * u})`}>
            <ellipse cx={-12 * flap} cy={0} rx={15 * flap} ry={9} fill="#131628" stroke={EP.cyan} strokeWidth={2} />
            <ellipse cx={12 * flap} cy={0} rx={15 * flap} ry={9} fill="#131628" stroke={EP.cyan} strokeWidth={2} />
            <ellipse cx={0} cy={0} rx={4} ry={13} fill="#0A0B14" />
          </g>
        );
      })}
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[gx, gy, 540]]} veil={0.22} dust={38} seed={seed} />
    </g>
  );
};

export const StarsGoneSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const { vert, u, heroX, heroY, rightX } = sceneLayout(W, H);
  const n = shotNum(id);
  const seed = shotSeed(id, 43);
  const reappear = spBool(sp, 'reappear', n === 113);
  const fade = reappear ? 0.55 + 0.45 * easeInOut(clamp(t / 28)) : 0.14 + 0.1 * Math.cos(t / 18);
  const ex = vert ? W * 0.34 : heroX;
  const ey = vert ? H * 0.39 : Math.max(290, heroY);
  const tx = vert ? W * 0.72 : rightX + 30 * u;

  if (layer === 'far') {
    return (
      <g>
        <NightFar id={id} t={t} W={W} H={H} ground={ground} seed={seed} bright={reappear ? 0.25 : 0.96} starOpacity={fade} />
        {!reappear ? <Rays x={ex} y={ey} t={t} len={1750} n={16} o={0.14} color="#D8F2FF" /> : null}
      </g>
    );
  }
  if (layer === 'near') {
    return <RooftopEdgeNear W={W} H={H} ground={ground} />;
  }

  return (
    <g>
      <RooftopRow W={W} ground={ground} seed={seed} lit={reappear ? 0.7 : 0.3} europaRim={!reappear} shadowDir={-1} />
      <EuropaSphere id={`${id}eu`} cx={ex} cy={ey} r={96 * u} t={t} glare={reappear ? 0.3 : 1.3} eclipse={reappear ? 0.78 : 0} />
      {/* Tripod telescope aimed up at the washed-out sky */}
      <g transform={`translate(${tx} ${ground}) scale(${u})`}>
        <line x1={0} y1={-155} x2={-52} y2={0} stroke={EP.outline} strokeWidth={12} strokeLinecap="round" />
        <line x1={0} y1={-155} x2={52} y2={0} stroke={EP.outline} strokeWidth={12} strokeLinecap="round" />
        <line x1={0} y1={-155} x2={0} y2={0} stroke={EP.outline} strokeWidth={10} strokeLinecap="round" />
        <line x1={0} y1={-155} x2={-52} y2={0} stroke="#363D5E" strokeWidth={5} strokeLinecap="round" />
        <line x1={0} y1={-155} x2={52} y2={0} stroke="#363D5E" strokeWidth={5} strokeLinecap="round" />
        <g transform="translate(0 -162) rotate(-36)">
          <rect x={-70} y={-20} width={148} height={40} rx={10} fill="#2C3454" stroke={EP.outline} strokeWidth={4} />
          <rect x={68} y={-25} width={22} height={50} rx={6} fill={PALETTE.gold} stroke={EP.outline} strokeWidth={3.5} />
          <rect x={-92} y={-11} width={24} height={22} rx={4} fill="#1E243D" stroke={EP.outline} strokeWidth={3.5} />
        </g>
      </g>
      <BrandChip
        x={ex}
        y={ey + 135 * u}
        t={t + 8}
        text={reappear ? 'STARS RETURN' : 'STARS WASHED OUT'}
        color={reappear ? PALETTE.gold : PALETTE.cyan}
      />
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[ex, ey, 560], [tx, ground - 140, 320]]} veil={reappear ? 0.32 : 0.16} dust={28} seed={seed} />
    </g>
  );
};

export const VanishSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, u, leftX, rightX } = sceneLayout(W, H);
  const seed = shotSeed(id, 49);
  const bx = vert ? W * 0.65 : rightX - 20 * u;
  const tlx = vert ? W * 0.25 : leftX - 30 * u;
  const amberOn = Math.sin(t / 14) > -0.2;
  const wheelSpin = t * 2.4;

  if (layer === 'far') {
    return (
      <g>
        <DuskSky id={`${id}vd`} x0={-1400} y0={-1600} w={W + 2800} h={H + 3200} horizonY={ground} />
        <Skyline y={ground} seed={seed} color="#241B40" h={135} />
      </g>
    );
  }
  if (layer === 'near') {
    return <RooftopEdgeNear W={W} H={H} ground={ground} />;
  }

  return (
    <g>
      <RooftopRow W={W} ground={ground} seed={seed} lit={0.12} europaRim={false} shadowDir={1} />
      <GroundPlane y={ground} fill="#251F38" rim="#FFB15A" />
      {/* Traffic signal blinking in empty street */}
      <g transform={`translate(${tlx} ${ground}) scale(${u})`}>
        <rect x={-7} y={-280} width={14} height={280} fill="#222036" stroke={EP.outline} strokeWidth={4} />
        <rect x={-26} y={-350} width={52} height={116} rx={12} fill="#181626" stroke={EP.outline} strokeWidth={4} />
        <circle cx={0} cy={-322} r={12} fill="#441820" />
        <circle cx={0} cy={-292} r={12} fill={amberOn ? PALETTE.gold : '#3C2D16'} />
        <circle cx={0} cy={-262} r={12} fill="#153226" />
        {amberOn ? <Glow x={0} y={-292} r={90} kind="warm" o={0.55} /> : null}
      </g>
      {/* Abandoned bicycle leaning against kerb */}
      <g transform={`translate(${bx} ${ground}) scale(${u})`}>
        <ellipse cx={0} cy={6} rx={96} ry={10} fill="#000" opacity={0.45} />
        {/* Wheels */}
        {[-54, 54].map((wx, idx) => (
          <g key={idx} transform={`translate(${wx} -36) rotate(${idx === 1 ? wheelSpin : 0})`}>
            <circle cx={0} cy={0} r={34} fill="none" stroke={EP.outline} strokeWidth={8} />
            <circle cx={0} cy={0} r={34} fill="none" stroke="#4D5475" strokeWidth={3} />
            <line x1={-32} y1={0} x2={32} y2={0} stroke="#8B94B8" strokeWidth={2} />
            <line x1={0} y1={-32} x2={0} y2={32} stroke="#8B94B8" strokeWidth={2} />
          </g>
        ))}
        {/* Frame, handlebars, saddle */}
        <path
          d="M -54 -36 L -8 -36 L 26 -78 L -28 -74 Z M -8 -36 L -34 -90 M 54 -36 L 22 -96 L 42 -102"
          fill="none"
          stroke={PALETTE.orange}
          strokeWidth={6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x={-48} y={-96} width={28} height={9} rx={4} fill={EP.outline} />
      </g>
      {/* Lonely drifting dust motes */}
      <Dust t={t} seed={seed} x0={60} y0={180} w={W - 120} h={ground - 180} n={26} o={0.35} />
      <BrandLabel x={bx} y={ground - 148 * u} t={t + 8} text="NO ONE LEFT" size={26} color={PALETTE.gold} />
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[tlx, ground - 292 * u, 300], [bx, ground - 80 * u, 360]]} veil={0.28} dust={16} seed={seed} />
    </g>
  );
};
