import React from 'react';
import { clamp, lerp, easeInOut, easeOut, rnd } from '../../engine/anim';
import { Glow, LightVeil, Dust, Cone } from '../../engine/light';
import { Rays, Stars, NightSky } from '../../engine/kit';
import { GroundPlane, PALETTE, FONTS } from '../../brand';
import type { SetProps } from './render';
import { DragonflyCraft } from './props';

const INK = '#121019';

export const rayTintOf = (glow?: unknown): string => {
  if (glow === 'cyan') return '#6CE8FF';
  if (glow === 'red') return '#FF6D7A';
  if (glow === 'orange') return '#FFA657';
  return '#FFE2A8';
};

// ---------------------------------------------------------------- 1. descent
export const DescentSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const vert = H > W;
  const u = Math.min(W, H) / 1080;
  const phase = Number(sp.t ?? 0) * 120;
  const animT = t + phase;
  const rayCol = rayTintOf(sp.glow ?? 'orange');

  if (layer === 'far') {
    return (
      <g>
        <defs>
          <linearGradient id={`${id}_sky`} x1="0" y1={-900} x2="0" y2={H + 400} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2A120A" />
            <stop offset="45%" stopColor="#853D19" />
            <stop offset="100%" stopColor="#E68B3C" />
          </linearGradient>
        </defs>
        <rect x={-1400} y={-1500} width={W + 2800} height={H + 3000} fill={`url(#${id}_sky)`} />
        <Stars seed={41} x0={-900} y0={-1100} w={W + 1800} h={H * 0.48 + 1100} t={animT} n={45} o={0.45} />
        <Glow x={W * 0.65} y={H * 0.16} r={520 * u} kind={sp.glow === 'cyan' ? 'cool' : 'warm'} o={0.5} />
        <Rays x={W * 0.65} y={H * 0.16} t={animT} len={2100} n={14} o={0.14} color={rayCol} />
        {/* Drifting orange-brown atmospheric haze bands */}
        {[0.28, 0.56, 0.78].map((yf, i) => {
          const drift = ((animT * (0.6 + i * 0.25)) % (W + 800)) - 400;
          return (
            <ellipse
              key={i}
              cx={W * 0.5 + (i % 2 === 0 ? drift * 0.12 : -drift * 0.1)}
              cy={H * yf}
              rx={W * 0.9}
              ry={75 * u}
              fill={i === 0 ? '#5C2713' : '#B55B24'}
              opacity={0.32}
            />
          );
        })}
      </g>
    );
  }

  if (layer === 'near') {
    return (
      <g>
        {[0, 1].map((i) => {
          const xSide = i === 0 ? -40 : W + 40;
          const wy = ((animT * -3.5 + i * H * 0.55) % (H + 300) + H + 300) % (H + 300) - 150;
          return (
            <ellipse key={i} cx={xSide} cy={wy} rx={160 * u} ry={58 * u} fill="#4D2111" opacity={0.55} filter="url(#blur10)" />
          );
        })}
      </g>
    );
  }

  // mid layer
  const drogue = sp.chute === 'drogue';
  const poseTarget = Number(sp.pose ?? 0);
  const poseVal = poseTarget > 0 && poseTarget < 1 ? lerp(Math.max(0, poseTarget - 0.35), poseTarget, easeOut(p)) : poseTarget;
  const rotorTarget = Number(sp.rotors ?? 0);
  const rotorVal = rotorTarget > 0 && rotorTarget < 1 ? lerp(0.1, rotorTarget, easeOut(p)) : rotorTarget;
  const sepTarget = Number(sp.sep ?? 0);
  const lidarVal = Number(sp.lidar ?? 0);
  const sepVal =
    sepTarget > 0
      ? sepTarget === 1 && lidarVal > 0
        ? 1
        : lerp(0.12, sepTarget, easeInOut(p))
      : 0;
  const shieldTarget = Number(sp.shield ?? 0);
  const shieldVal = shieldTarget > 0 ? lerp(0.08, shieldTarget, easeInOut(p)) : 0;

  const sway = Math.sin(animT / 22) * 3.5;
  const cx = vert ? W * 0.62 : W * 0.58;
  const baseY = (vert ? H * 0.24 : H * 0.16) - sepVal * 115 * u;
  const shellY = baseY + (drogue ? 210 : 240) * u;
  const craftDrop = 36 + poseVal * 120;
  const craftX = sepVal * 145 * u;
  const craftY = shellY + craftDrop * u + sepVal * 135 * u;
  const craftScale = u * (vert ? 1.15 : 1.32);

  return (
    <g>
      {/* Distant lower haze shelf */}
      <rect x={-1400} y={ground} width={W + 2800} height={H + 1500} fill="#7B3718" opacity={0.48} />
      <line x1={-1400} y1={ground} x2={W + 1400} y2={ground} stroke="#FFB870" strokeWidth={3.5} opacity={0.45} />

      {/* Parachute + Backshell */}
      <g transform={`translate(${cx} ${baseY}) rotate(${sway}) scale(${u})`}>
        {drogue ? (
          <g>
            {[-42, 0, 42].map((lx, i) => (
              <line key={i} x1={lx} y1={-40} x2={0} y2={196} stroke={PALETTE.cream} strokeWidth={2.5} opacity={0.85} />
            ))}
            <path d="M -54 -40 A 54 44 0 0 1 54 -40 Q 26 -46 0 -40 Q -26 -46 -54 -40 Z" fill={PALETTE.orange} stroke={INK} strokeWidth={4} />
            <path d="M -22 -42 Q 0 -84 22 -42 Z" fill={PALETTE.cream} stroke={INK} strokeWidth={3.5} />
          </g>
        ) : (
          <g>
            {[-124, -64, 0, 64, 124].map((lx, i) => (
              <line key={i} x1={lx} y1={28} x2={0} y2={220} stroke={PALETTE.cream} strokeWidth={2.5} opacity={0.82} />
            ))}
            <path d="M -144 30 A 144 106 0 0 1 144 30 Q 72 16 0 30 Q -72 16 -144 30 Z" fill={PALETTE.orange} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d="M -86 24 Q -46 -76 0 -76 Q 46 -76 86 24 Q 0 14 -86 24 Z" fill={PALETTE.cream} stroke={INK} strokeWidth={3.5} />
            <path d="M -34 26 Q -18 -76 0 -76 Q 18 -76 34 26 Z" fill={PALETTE.orange} stroke={INK} strokeWidth={3.5} />
          </g>
        )}

        {/* Cone-shaped grey backshell */}
        <g transform="translate(0 240)">
          <polygon points="-24,-22 24,-22 104,46 -104,46" fill="#6F768C" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <polygon points="-24,-22 0,-22 36,46 -36,46" fill="#8C94AC" opacity={0.65} />
          <ellipse cx={0} cy={46} rx={104} ry={16} fill="#3F4458" stroke={INK} strokeWidth={4} />
          {/* Metal pose drop frame */}
          {poseVal > 0.05 ? (
            <g>
              <line x1={-36} y1={42} x2={-28} y2={42 + poseVal * 98} stroke={INK} strokeWidth={9} />
              <line x1={36} y1={42} x2={28} y2={42 + poseVal * 98} stroke={INK} strokeWidth={9} />
              <line x1={-36} y1={42} x2={-28} y2={42 + poseVal * 98} stroke="#B8C0D6" strokeWidth={4} />
              <line x1={36} y1={42} x2={28} y2={42 + poseVal * 98} stroke="#B8C0D6" strokeWidth={4} />
              <line x1={-28} y1={42 + poseVal * 52} x2={28} y2={42 + poseVal * 88} stroke="#8D95AE" strokeWidth={3.5} />
            </g>
          ) : null}
        </g>
      </g>

      {/* Falling heat shield */}
      {shieldVal > 0 ? (
        <g transform={`translate(${cx + shieldVal * 26 * u} ${shellY + (110 + shieldVal * 420) * u}) scale(${u * lerp(1, 0.42, shieldVal)}) rotate(${shieldVal * 18})`} opacity={1 - shieldVal * 0.35}>
          <path d="M -112 0 Q 0 58 112 0 Q 0 -18 -112 0 Z" fill="#464A5E" stroke={INK} strokeWidth={4} />
          <path d="M -96 -2 Q 0 36 96 -2" fill="none" stroke={PALETTE.orange} strokeWidth={3.5} opacity={0.75} />
        </g>
      ) : null}

      {/* Dragonfly rotorcraft */}
      <g transform={`translate(${cx + craftX} ${craftY}) scale(${craftScale})`}>
        {lidarVal > 0 ? (
          <g>
            {[-28, -14, 0, 14, 28].map((ang, i) => {
              const sw = ang + Math.sin(animT / 7 + i * 0.4) * 9;
              const rad = (sw * Math.PI) / 180;
              const lenL = 330;
              return (
                <g key={i} opacity={0.78 * lidarVal}>
                  <line x1={12} y1={18} x2={12 + Math.sin(rad) * lenL} y2={18 + Math.cos(rad) * lenL} stroke="#4DFF9D" strokeWidth={2.5} />
                  <circle cx={12 + Math.sin(rad) * lenL} cy={18 + Math.cos(rad) * lenL} r={3.5} fill="#A8FFD0" />
                </g>
              );
            })}
            <Glow x={12} y={24} r={75} kind="cool" o={0.35 * lidarVal} />
          </g>
        ) : null}
        <DragonflyCraft t={animT} rotors={rotorVal} tilt={sepVal > 0.2 ? 9 : sway * 0.5} id={`${id}_df`} />
      </g>

      <LightVeil id={`${id}_veil`} lights={[[cx + craftX, craftY, 440 * u], [W * 0.3, ground - 120 * u, 380 * u]]} o={0.34} />
      <Dust t={animT} seed={77} x0={0} y0={0} w={W} h={H} n={34} o={0.45} />
    </g>
  );
};

// ---------------------------------------------------------------- 2. titansky
export const TitanskySet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const vert = H > W;
  const u = Math.min(W, H) / 1080;
  const phase = Number(sp.t ?? 0) * 120;
  const animT = t + phase;
  const alt = clamp(Number(sp.alt ?? 0.5));
  const speed = clamp(Number(sp.speed ?? 0.5));
  const lights = clamp(Number(sp.lights ?? 0));
  const rayCol = rayTintOf(sp.glow ?? 'gold');

  if (layer === 'far') {
    const sunX = W * 0.78;
    const sunY = vert ? H * 0.15 : H * 0.19;
    return (
      <g>
        <defs>
          <linearGradient id={`${id}_sky`} x1="0" y1={-900} x2="0" y2={ground} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2A150D" />
            <stop offset="52%" stopColor="#8E461F" />
            <stop offset="100%" stopColor="#EA9A49" />
          </linearGradient>
        </defs>
        <rect x={-1400} y={-1500} width={W + 2800} height={H + 3000} fill={`url(#${id}_sky)`} />
        <Glow x={sunX} y={sunY} r={280 * u} kind="warm" o={0.5} />
        <Rays x={sunX} y={sunY} t={animT} len={1900} n={12} o={0.13} color={rayCol} />
        <circle cx={sunX} cy={sunY} r={34 * u} fill="#FFF2D6" opacity={0.42} filter="url(#blur6)" />
      </g>
    );
  }

  if (layer === 'near') {
    const streakSpeed = 4 + speed * 14;
    return (
      <g>
        {Array.from({ length: 7 }).map((_, i) => {
          const sx = W - (((animT * streakSpeed + i * 320) % (W + 400)) - 200);
          const sy = i % 2 === 0 ? ground + 40 + i * 18 : H * 0.1 + i * 22;
          return <line key={i} x1={sx} y1={sy} x2={sx + 90 + speed * 110} y2={sy} stroke="#D9945A" strokeWidth={2.5} opacity={0.38} strokeLinecap="round" />;
        })}
      </g>
    );
  }

  const horizonY = ground - lerp(55, 220, alt) * u;
  const scroll = (animT * (2.5 + speed * 11)) % 360;
  const craftX = vert ? W * 0.66 : W * 0.62;
  const craftY = lerp(ground - 90 * u, vert ? H * 0.5 : H * 0.39, alt) + Math.sin(animT / 11) * 9 * u;

  return (
    <g>
      {/* Distant dune mesa ridge */}
      <path
        d={`M -1400 ${horizonY + 40} L -400 ${horizonY - 22} L 600 ${horizonY + 8} L 1400 ${horizonY - 26} L ${W + 1400} ${horizonY + 30} L ${W + 1400} ${ground + 50} L -1400 ${ground + 50} Z`}
        fill="#5C2A1A"
      />
      <line x1={-1400} y1={horizonY} x2={W + 1400} y2={horizonY} stroke="#E89D5C" strokeWidth={3} opacity={0.5} />

      {/* Ground plain + scrolling straight parallel dunes */}
      <GroundPlane y={horizonY + 28} fill="#3E1D13" rim="#DF9152" />
      <g>
        {[0.18, 0.42, 0.7].map((f, r) => {
          const yy = lerp(horizonY + 38, ground + 120, f);
          const ridgeH = (16 + f * 24) * u;
          return (
            <g key={r} transform={`translate(${-scroll * (0.45 + f * 0.7)} 0)`}>
              {Array.from({ length: 12 }).map((_, c) => {
                const bx = -900 + c * 360;
                return (
                  <g key={c}>
                    <polygon points={`${bx},${yy + ridgeH} ${bx + 180},${yy - ridgeH} ${bx + 360},${yy + ridgeH}`} fill="#2E140C" stroke={INK} strokeWidth={3.5} />
                    <line x1={bx + 180} y1={yy - ridgeH} x2={bx + 360} y2={yy + ridgeH} stroke="#C97C46" strokeWidth={3} opacity={0.55} />
                  </g>
                );
              })}
            </g>
          );
        })}
      </g>

      {/* Foreground ground plane for Pip */}
      <GroundPlane y={ground} fill="#2A120B" rim="#DE8E50" />

      {/* Flying Dragonfly */}
      <g transform={`translate(${craftX} ${craftY}) scale(${u * (vert ? 1.15 : 1.35)})`}>
        {lights > 0.05 ? <Cone d="M 65 -2 L 320 75 L 320 -55 Z" o={0.34 * lights} /> : null}
        {speed > 0.25 ? (
          <g stroke="#FFE0B2" strokeWidth={2.5} opacity={0.38 * speed} strokeLinecap="round">
            <line x1={-135} y1={-36} x2={-220} y2={-36} />
            <line x1={-115} y1={24} x2={-195} y2={24} />
          </g>
        ) : null}
        <DragonflyCraft t={animT} rotors={1} lights={lights} tilt={-4 - speed * 6} id={`${id}_df`} />
      </g>

      <LightVeil id={`${id}_veil`} lights={[[craftX, craftY, 440 * u], [W * 0.3, ground - 100 * u, 380 * u]]} o={0.3} />
      <Dust t={animT} seed={91} x0={0} y0={0} w={W} h={H} n={36} o={0.48} />
    </g>
  );
};

// ---------------------------------------------------------------- 3. dunes
export const DunesSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const vert = H > W;
  const u = Math.min(W, H) / 1080;
  const phase = Number(sp.t ?? 0) * 120;
  const animT = t + phase;
  const rayCol = rayTintOf(sp.glow ?? 'gold');

  if (layer === 'far') {
    const ridgeY = ground - 185 * u;
    return (
      <g>
        <defs>
          <linearGradient id={`${id}_sky`} x1="0" y1={-900} x2="0" y2={ground} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2F160E" />
            <stop offset="55%" stopColor="#994A1E" />
            <stop offset="100%" stopColor="#EC9B4B" />
          </linearGradient>
        </defs>
        <rect x={-1400} y={-1500} width={W + 2800} height={H + 3000} fill={`url(#${id}_sky)`} />
        <Glow x={W * 0.78} y={vert ? H * 0.16 : H * 0.24} r={340 * u} kind={sp.glow === 'cyan' ? 'cool' : 'warm'} o={0.45} />
        <Rays x={W * 0.78} y={vert ? H * 0.16 : H * 0.24} t={animT} len={1800} n={12} o={0.12} color={rayCol} />
        {/* Huge distant straight dune crest */}
        <path d={`M -1400 ${ground} L -500 ${ridgeY} L 500 ${ridgeY + 26} L 1500 ${ridgeY - 12} L ${W + 1400} ${ridgeY + 24} L ${W + 1400} ${ground + 100} L -1400 ${ground + 100} Z`} fill="#592819" />
        <line x1={-1400} y1={ridgeY + 6} x2={W + 1400} y2={ridgeY + 6} stroke="#F0A565" strokeWidth={3.5} opacity={0.5} />
      </g>
    );
  }

  if (layer === 'near') {
    const slide = Math.sin(animT / 32) * 18;
    return (
      <g>
        <path d={`M -400 ${H + 60} Q ${W * 0.15 + slide} ${H - 60} ${W * 0.32} ${H + 60} Z`} fill="#1D0C07" opacity={0.7} filter="url(#blur6)" />
        <path d={`M ${W * 0.72} ${H + 60} Q ${W * 0.88 - slide} ${H - 55} ${W + 400} ${H + 60} Z`} fill="#1D0C07" opacity={0.7} filter="url(#blur6)" />
      </g>
    );
  }

  const dx = vert ? W * 0.62 : W * 0.52;
  const craftScale = u * (vert ? 1.15 : 1.32);
  const dy = ground - 46 * craftScale;
  const drillAmt = clamp(Number(sp.drill ?? 0)) * easeOut(clamp(p / 0.55));
  const seismoAmt = clamp(Number(sp.seismo ?? 0));
  const scanAmt = clamp(Number(sp.scan ?? 0));

  return (
    <g>
      {/* Mid dune bank */}
      <path d={`M -1400 ${ground} Q ${W * 0.25} ${ground - 72 * u} ${W * 0.58} ${ground - 26 * u} Q ${W * 0.85} ${ground - 82 * u} ${W + 1400} ${ground} Z`} fill="#482014" stroke={INK} strokeWidth={3.5} />
      {/* Dark coffee-brown dune sand floor */}
      <GroundPlane y={ground} fill="#31160E" rim="#E39758" />
      {/* Sand ripples */}
      {[-260, 140, 620, 1180, 1680].map((rx, i) => (
        <path key={i} d={`M ${rx} ${ground + 48 + (i % 2) * 32} Q ${rx + 120} ${ground + 34 + (i % 2) * 32} ${rx + 250} ${ground + 48 + (i % 2) * 32}`} fill="none" stroke="#6E3823" strokeWidth={4} strokeLinecap="round" opacity={0.65} />
      ))}

      {/* Downward cyan camera scan cones */}
      {scanAmt > 0 ? (
        <g opacity={0.45 * scanAmt}>
          <polygon points={`${dx - 20 * craftScale},${dy + 20 * craftScale} ${dx - 110 * u},${ground + 18 * u} ${dx + 10 * u},${ground + 18 * u}`} fill={PALETTE.cyan} />
          <polygon points={`${dx + 32 * craftScale},${dy + 20 * craftScale} ${dx - 10 * u},${ground + 18 * u} ${dx + 120 * u},${ground + 18 * u}`} fill={PALETTE.cyan} />
          <ellipse cx={dx} cy={ground + 18 * u} rx={125 * u} ry={16 * u} fill="none" stroke={PALETTE.cyan} strokeWidth={3} strokeDasharray="12 8" opacity={0.7 + 0.3 * Math.sin(animT / 6)} />
        </g>
      ) : null}

      {/* Landed Dragonfly */}
      <g transform={`translate(${dx} ${dy}) scale(${craftScale})`}>
        {/* Drill arm reaching down from belly */}
        {drillAmt > 0 ? (
          <g transform={`translate(18 ${lerp(0, 26, drillAmt)})`}>
            <line x1={0} y1={-4} x2={0} y2={24} stroke={INK} strokeWidth={10} />
            <line x1={0} y1={-4} x2={0} y2={24} stroke="#B8C0D6" strokeWidth={5} />
            <polygon points="-5,22 5,22 0,36" fill="#E0E6F5" stroke={INK} strokeWidth={3} />
            {[0, 1, 2].map((i) => {
              const cyc = ((animT * 0.8 + i * 10) % 30) / 30;
              return <circle key={i} cx={(i % 2 === 0 ? -1 : 1) * (8 + cyc * 18)} cy={32 - cyc * 12} r={4 + cyc * 5} fill="#A37355" opacity={0.75 * (1 - cyc)} />;
            })}
          </g>
        ) : null}
        <DragonflyCraft t={animT} rotors={0} camsLit={scanAmt > 0 ? 7 : 0} id={`${id}_df`} />
      </g>

      {/* Deployed seismometer puck on the sand */}
      {seismoAmt > 0 ? (
        <g transform={`translate(${dx - 145 * u} ${ground + 18 * u}) scale(${u})`}>
          <ellipse cx={0} cy={8} rx={36} ry={10} fill="#000" opacity={0.4} />
          <rect x={-26} y={-10} width={52} height={18} rx={7} fill="#D5A158" stroke={INK} strokeWidth={3.5} />
          <circle cx={0} cy={-10} r={6} fill={PALETTE.cyan} stroke={INK} strokeWidth={2.5} />
          <path
            d={`M 28 0 Q 44 ${-12 * Math.sin(animT / 4)} 60 0 T 92 0`}
            fill="none"
            stroke={PALETTE.cream}
            strokeWidth={3}
            strokeLinecap="round"
            opacity={seismoAmt}
          />
        </g>
      ) : null}

      <LightVeil id={`${id}_veil`} lights={[[dx, dy, 460 * u], [W * 0.3, ground - 100 * u, 380 * u]]} o={0.32} />
      <Dust t={animT} seed={53} x0={0} y0={0} w={W} h={H} n={32} o={0.46} />
    </g>
  );
};

// ---------------------------------------------------------------- 4. night
export const NightSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const vert = H > W;
  const u = Math.min(W, H) / 1080;
  const phase = Number(sp.t ?? 0) * 120;
  const animT = t + phase;
  const cyanTint = sp.tint === 'cyan';

  if (layer === 'far') {
    return (
      <g>
        <NightSky id={`${id}_nsky`} x0={-1400} y0={-1500} w={W + 2800} h={H + 3000} horizonY={ground} />
        <Stars seed={33} x0={-900} y0={-1100} w={W + 1800} h={ground + 1000} t={animT} n={110} o={0.85} />
        {/* Faint dark-orange horizon haze glow */}
        <rect x={-1400} y={ground - 220 * u} width={W + 2800} height={240 * u} fill="#5C2512" opacity={0.42} filter="url(#blur10)" />
        <path d={`M -1400 ${ground} L -350 ${ground - 135 * u} L 680 ${ground - 95 * u} L 1520 ${ground - 145 * u} L ${W + 1400} ${ground - 90 * u} L ${W + 1400} ${ground + 60} L -1400 ${ground + 60} Z`} fill="#141628" />
      </g>
    );
  }

  if (layer === 'near') {
    return (
      <g>
        <path d={`M -400 ${H + 60} Q ${W * 0.14} ${H - 60} ${W * 0.3} ${H + 60} Z`} fill="#070812" opacity={0.85} />
        <path d={`M ${W * 0.74} ${H + 60} Q ${W * 0.88} ${H - 55} ${W + 400} ${H + 60} Z`} fill="#070812" opacity={0.85} />
      </g>
    );
  }

  const dx = vert ? W * 0.52 : W * 0.48;
  const craftScale = u * (vert ? 1.1 : 1.3);
  const dy = ground - 46 * craftScale;
  const led = String(sp.led ?? 'white');
  const coneCol = led === 'uv' ? '#A46BFF' : led === 'ir' ? '#FF384C' : '#FFF1C8';
  const glowKind: 'warm' | 'cool' | 'red' = led === 'uv' ? 'cool' : led === 'ir' ? 'red' : 'warm';
  const glowAmt = clamp(Number(sp.glow ?? 0));

  return (
    <g>
      <GroundPlane y={ground} fill="#121424" rim={cyanTint ? '#7AC4FF' : '#D98F54'} />

      {/* LED cone of light onto sand */}
      <g transform={`translate(${dx + 66 * craftScale} ${dy - 2 * craftScale})`}>
        <polygon points={`0,-6 ${360 * u},${92 * u} ${360 * u},${-24 * u}`} fill={coneCol} opacity={0.26} style={{ mixBlendMode: 'screen' }} />
        <Glow x={190 * u} y={45 * u} r={190 * u} kind={glowKind} o={0.52} />
      </g>

      {/* Organic specs glowing inside UV/LED sand cone */}
      {glowAmt > 0 ? (
        <g>
          {Array.from({ length: 14 }).map((_, i) => {
            const sx = dx + (130 + rnd(81, i) * 260) * u;
            const sy = ground + (12 + rnd(82, i) * 58) * u;
            const tw = 0.5 + 0.5 * Math.sin(animT / 6 + i * 1.3);
            return (
              <g key={i}>
                <Glow x={sx} y={sy} r={18 * u} kind="cool" o={0.65 * glowAmt * tw} />
                <circle cx={sx} cy={sy} r={3.5 * u} fill={i % 2 === 0 ? PALETTE.cyan : '#CE94FF'} opacity={glowAmt * tw} />
              </g>
            );
          })}
        </g>
      ) : null}

      <g transform={`translate(${dx} ${dy}) scale(${craftScale})`}>
        <DragonflyCraft t={animT} rotors={0} lights={1} rimColor={cyanTint ? '#86D6FF' : '#FFB56B'} id={`${id}_df`} />
      </g>

      <LightVeil id={`${id}_veil`} lights={[[dx + 160 * u, dy + 20 * u, 420 * u], [W * 0.3, ground - 100 * u, 360 * u]]} o={0.55} />
      <Dust t={animT} seed={63} x0={0} y0={0} w={W} h={H} n={28} o={0.35} />
    </g>
  );
};

// ---------------------------------------------------------------- 5. lab
export const LabSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const vert = H > W;
  const u = Math.min(W, H) / 1080;
  const phase = Number(sp.t ?? 0) * 120;
  const animT = t + phase;
  const headerY = vert ? 390 : 185;

  if (layer === 'far') {
    return (
      <g>
        {/* Cleanroom bright white walls + dark architectural ceiling soffit for top text readability */}
        <rect x={-1400} y={-1500} width={W + 2800} height={H + 3000} fill="#E6EEF7" />
        <rect x={-1400} y={-1500} width={W + 2800} height={1500 + headerY} fill="#1E2538" />
        {/* Architectural wall panel seams */}
        {Array.from({ length: 14 }).map((_, i) => (
          <line key={i} x1={-600 + i * 240} y1={headerY} x2={-600 + i * 240} y2={ground} stroke="#C7D3E6" strokeWidth={3} />
        ))}
        {/* Ceiling light panels */}
        {[0.25, 0.5, 0.75].map((xf, i) => (
          <g key={i} transform={`translate(${W * xf} ${headerY + 26 * u})`}>
            <rect x={-120 * u} y={-12 * u} width={240 * u} height={24 * u} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={3.5} />
            <Glow x={0} y={24 * u} r={190 * u} kind="cool" o={0.45} />
          </g>
        ))}
        {/* Control-room window band with soft blue light (no people) */}
        <g transform={`translate(${W * 0.5} ${lerp(headerY, ground, 0.36)})`}>
          <rect x={-W * 0.42} y={-78 * u} width={W * 0.84} height={156 * u} rx={12} fill="#254C7D" stroke={INK} strokeWidth={4} />
          <rect x={-W * 0.42 + 8} y={-70 * u} width={W * 0.84 - 16} height={140 * u} rx={8} fill="#4D95D8" opacity={0.48} />
          {/* Empty monitor silhouettes inside control room */}
          {[-0.25, 0, 0.25].map((mf, k) => (
            <g key={k} transform={`translate(${W * mf} ${24 * u})`}>
              <rect x={-48 * u} y={-34 * u} width={96 * u} height={54 * u} rx={5} fill="#172A47" />
              <line x1={-32 * u} y1={-8 * u} x2={24 * u} y2={-8 * u} stroke="#78D2FF" strokeWidth={3} opacity={0.7 + 0.3 * Math.sin(animT / 9 + k)} />
            </g>
          ))}
        </g>
      </g>
    );
  }

  if (layer === 'near') {
    const sway = Math.sin(animT / 18) * 14;
    return (
      <g>
        {/* Left out-of-focus white cleanroom curtain strip */}
        <rect x={-180} y={-200} width={230} height={H + 400} fill="#F7FAFF" opacity={0.78} filter="url(#blur6)" />
        {/* Right hanging cleanroom cable */}
        <path d={`M ${W - 44} -100 Q ${W - 62 + sway} ${H * 0.45} ${W - 36} ${H + 100}`} fill="none" stroke="#1E2233" strokeWidth={12} opacity={0.75} />
      </g>
    );
  }

  const dx = vert ? W * 0.64 : W * 0.54;
  const craftScale = u * (vert ? 1.1 : 1.3);
  const standH = 128 * u;
  const dy = ground - standH - 46 * craftScale;
  const targetCams = Math.round(clamp(Number(sp.cams ?? 0), 0, 7));
  const camsLit = targetCams > 0 ? Math.min(7, Math.floor(lerp(0, targetCams + 0.99, easeOut(clamp(p / 0.72))))) : 0;
  const flash = clamp(Number(sp.flash ?? 0));
  const flashPop = flash > 0 ? flash * Math.exp(-Math.pow((p - 0.35) * 12, 2)) : 0;
  const yellow = clamp(Number(sp.yellow ?? 0));

  return (
    <g>
      {/* Dark anti-static cleanroom epoxy floor so cream/gold labels stay 100% readable */}
      <GroundPlane y={ground} fill="#252C3D" rim="#D0DEF0" />
      {[-400, 100, 600, 1100, 1600].map((tx, i) => (
        <line key={i} x1={tx} y1={ground} x2={tx - 240} y2={ground + 260} stroke="#364057" strokeWidth={3} />
      ))}

      {/* Grey test stand */}
      <g transform={`translate(${dx} ${ground})`}>
        <ellipse cx={0} cy={8} rx={170 * u} ry={16 * u} fill="#000" opacity={0.38} />
        <rect x={-136 * u} y={-standH} width={272 * u} height={18 * u} rx={4} fill="#7B849C" stroke={INK} strokeWidth={4} />
        <line x1={-110 * u} y1={-standH + 18 * u} x2={-118 * u} y2={0} stroke={INK} strokeWidth={14 * u} />
        <line x1={110 * u} y1={-standH + 18 * u} x2={118 * u} y2={0} stroke={INK} strokeWidth={14 * u} />
        <line x1={-110 * u} y1={-standH + 18 * u} x2={-118 * u} y2={0} stroke="#5F677D" strokeWidth={7 * u} />
        <line x1={110 * u} y1={-standH + 18 * u} x2={118 * u} y2={0} stroke="#5F677D" strokeWidth={7 * u} />
        <line x1={-110 * u} y1={-standH + 22 * u} x2={112 * u} y2={-10 * u} stroke="#5A6278" strokeWidth={5 * u} />
        <line x1={110 * u} y1={-standH + 22 * u} x2={-112 * u} y2={-10 * u} stroke="#5A6278" strokeWidth={5 * u} />
      </g>

      {/* Dragonfly with bare rotor hubs (blades not yet fitted) */}
      <g transform={`translate(${dx} ${dy}) scale(${craftScale})`}>
        <DragonflyCraft t={animT} bareHubs={true} camsLit={camsLit} rimColor="#9EEBFF" id={`${id}_df`} />
      </g>

      <LightVeil id={`${id}_veil`} lights={[[dx, dy, 520 * u], [W * 0.3, ground - 100 * u, 420 * u]]} o={0.22} />

      {/* Camera flash pop */}
      {flashPop > 0.02 ? (
        <g>
          <Glow x={dx} y={dy} r={680 * u} kind="warm" o={flashPop} />
          <rect x={-1400} y={-1500} width={W + 2800} height={H + 3000} fill="#FFFFFF" opacity={0.48 * flashPop} />
        </g>
      ) : null}

      {/* Yellow raw test-image tint */}
      {yellow > 0 ? <rect x={-1400} y={-1500} width={W + 2800} height={H + 3000} fill="#FFD538" opacity={0.34 * yellow} style={{ mixBlendMode: 'multiply' }} /> : null}

      <Dust t={animT} seed={42} x0={0} y0={0} w={W} h={H} n={20} o={0.28} />
    </g>
  );
};

// ---------------------------------------------------------------- 6. camdiagram
export const CamdiagramSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const vert = H > W;
  const u = Math.min(W, H) / 1080;
  const phase = Number(sp.t ?? 0) * 120;
  const animT = t + phase;
  const rayCol = rayTintOf(sp.glow ?? 'cyan');

  if (layer === 'far') {
    return (
      <g>
        <rect x={-1400} y={-1500} width={W + 2800} height={H + 3000} fill="#0A1228" />
        {/* Blueprint grid */}
        <g stroke="#1C305E" strokeWidth={2} opacity={0.75}>
          {Array.from({ length: 42 }).map((_, i) => (
            <line key={`vx${i}`} x1={-800 + i * 90} y1={-900} x2={-800 + i * 90} y2={H + 900} />
          ))}
          {Array.from({ length: 34 }).map((_, i) => (
            <line key={`hy${i}`} x1={-900} y1={-800 + i * 90} x2={W + 900} y2={-800 + i * 90} />
          ))}
        </g>
        <Rays x={W * 0.5} y={H * 0.5} t={animT} len={1700} n={10} o={0.08} color={rayCol} />
      </g>
    );
  }

  if (layer === 'near') {
    return (
      <g stroke="#5088D8" strokeWidth={3} fill="none" opacity={0.42}>
        <path d={`M 48 92 L 48 48 L 92 48 M ${W - 92} 48 L ${W - 48} 48 L ${W - 48} 92 M 48 ${H - 92} L 48 ${H - 48} L 92 ${H - 48} M ${W - 92} ${H - 48} L ${W - 48} ${H - 48} L ${W - 48} ${H - 92}`} />
      </g>
    );
  }

  const hl = Math.round(clamp(Number(sp.hl ?? 0), 0, 4));
  const cx = vert ? W * 0.56 : W * 0.51;
  const cy = vert ? H * 0.52 : H * 0.5;
  const sc = u * (vert ? 1.35 : 1.72);
  const pulse = 0.72 + 0.28 * Math.sin(animT / 7);

  // 9 camera dots by group (0=forward, 1=side, 2=down, 3=micro, 4=nav)
  const nodes: { x: number; y: number; g: number }[] = [
    { x: 64, y: -6, g: 0 },
    { x: 58, y: 6, g: 0 },
    { x: -16, y: 2, g: 1 },
    { x: 14, y: 2, g: 1 },
    { x: -12, y: 22, g: 2 },
    { x: 14, y: 22, g: 2 },
    { x: 34, y: 22, g: 3 },
    { x: 48, y: -18, g: 4 },
    { x: 34, y: -18, g: 4 },
  ];

  return (
    <g>
      <GroundPlane y={ground} fill="#0D1630" rim="#3B68B8" />
      <circle cx={cx} cy={cy} r={240 * u} fill="none" stroke="#24427A" strokeWidth={3} strokeDasharray="10 10" />
      <circle cx={cx} cy={cy} r={160 * u} fill="none" stroke="#24427A" strokeWidth={2.5} />

      <g transform={`translate(${cx} ${cy}) scale(${sc})`}>
        {/* View cones for highlighted camera group */}
        {hl === 0 ? (
          <g>
            <path d="M 64 -6 L 260 -135 L 260 125 Z" fill={PALETTE.cyan} opacity={0.18 * pulse} stroke={PALETTE.cyan} strokeWidth={2} />
            <path d="M 58 6 L 260 -52 L 260 64 Z" fill={PALETTE.cyan} opacity={0.3 * pulse} />
          </g>
        ) : hl === 1 ? (
          <g>
            <path d="M -16 2 L -230 -88 L -230 92 Z" fill={PALETTE.cyan} opacity={0.22 * pulse} stroke={PALETTE.cyan} strokeWidth={2} />
            <path d="M 14 2 L 230 -88 L 230 92 Z" fill={PALETTE.cyan} opacity={0.22 * pulse} stroke={PALETTE.cyan} strokeWidth={2} />
          </g>
        ) : hl === 2 ? (
          <g>
            <path d="M -12 22 L -68 155 L 34 155 Z" fill={PALETTE.cyan} opacity={0.24 * pulse} stroke={PALETTE.cyan} strokeWidth={2} />
            <path d="M 14 22 L -28 155 L 74 155 Z" fill={PALETTE.cyan} opacity={0.24 * pulse} stroke={PALETTE.cyan} strokeWidth={2} />
          </g>
        ) : hl === 3 ? (
          <g>
            <path d="M 34 22 L 16 142 L 54 142 Z" fill={PALETTE.cyan} opacity={0.34 * pulse} stroke={PALETTE.cyan} strokeWidth={2} />
            <circle cx={35} cy={142} r={18} fill="none" stroke={PALETTE.gold} strokeWidth={3} strokeDasharray="6 4" />
          </g>
        ) : (
          <g>
            <path d="M 48 -18 L 220 -82 L 220 45 Z" fill={PALETTE.cyan} opacity={0.25 * pulse} stroke={PALETTE.cyan} strokeWidth={2} />
            <path d="M 34 -18 L 195 -105 L 195 10 Z" fill={PALETTE.gold} opacity={0.18 * pulse} />
          </g>
        )}

        {/* Simple schematic outlines for the 8 rotors */}
        {[
          [-114, -28],
          [112, -34],
          [-98, 10],
          [102, 6],
        ].map(([rx, ry], i) => (
          <g key={i} stroke="#6A89C8" strokeWidth={2.5} fill="none" opacity={0.7}>
            <line x1={rx * 0.45} y1={ry * 0.45} x2={rx} y2={ry} />
            <ellipse cx={rx} cy={ry - 12} rx={36} ry={7} />
            <ellipse cx={rx} cy={ry - 24} rx={36} ry={7} />
          </g>
        ))}

        {/* Dragonfly hull */}
        <path d="M -64 -20 L 42 -24 L 68 -8 L 64 20 L -56 22 L -68 6 Z" fill="#D97428" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d="M -58 -20 L 38 -24 L 46 -12 L -52 -10 Z" fill="#222035" stroke={INK} strokeWidth={4} />
        <ellipse cx={-16} cy={-44} rx={26} ry={8} fill={PALETTE.cream} stroke={INK} strokeWidth={3.5} />

        {/* Nine camera dots */}
        {nodes.map((n, i) => {
          const active = n.g === hl;
          return (
            <g key={i} transform={`translate(${n.x} ${n.y})`}>
              {active ? <Glow x={0} y={0} r={22} kind="warm" o={0.85 * pulse} /> : null}
              <circle r={active ? 6.5 : 4.2} fill={active ? PALETTE.gold : PALETTE.cream} stroke={INK} strokeWidth={2.5} />
            </g>
          );
        })}
      </g>

      <LightVeil id={`${id}_veil`} lights={[[cx, cy, 480 * u]]} o={0.34} />
      <Dust t={animT} seed={29} x0={0} y0={0} w={W} h={H} n={20} o={0.28} />
    </g>
  );
};

// ---------------------------------------------------------------- 7. camview
export const CamviewSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const vert = H > W;
  const u = Math.min(W, H) / 1080;
  const phase = Number(sp.t ?? 0) * 120;
  const animT = t + phase;
  const tint = String(sp.tint ?? 'true');
  const mode = String(sp.mode ?? 'wide');
  const isUv = tint === 'uv';
  const isYellow = tint === 'yellow';

  const skyTop = isUv ? '#100C26' : isYellow ? '#5E4B10' : '#3C1D11';
  const skyBot = isUv ? '#352269' : isYellow ? '#E8BE35' : '#DB8B44';
  const duneDark = isUv ? '#15112E' : isYellow ? '#634E16' : '#35190F';
  const duneRim = isUv ? '#8D6BFF' : isYellow ? '#FFE57A' : '#DF9556';

  if (layer === 'far') {
    return (
      <g>
        <defs>
          <linearGradient id={`${id}_sky`} x1="0" y1={-900} x2="0" y2={ground} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={skyTop} />
            <stop offset="100%" stopColor={skyBot} />
          </linearGradient>
        </defs>
        <rect x={-1400} y={-1500} width={W + 2800} height={H + 3000} fill={`url(#${id}_sky)`} />
        <Rays x={W * 0.68} y={H * 0.25} t={animT} len={1700} n={10} o={0.1} color={isUv ? '#A57CFF' : '#FFE4A3'} />
      </g>
    );
  }

  if (layer === 'near') {
    const recBlink = Math.sin(animT / 6) > -0.2 ? 1 : 0.25;
    const mx = 68;
    const my = vert ? 220 : 62;
    return (
      <g>
        {/* Viewfinder corner brackets */}
        <g stroke={PALETTE.cream} strokeWidth={4} fill="none" opacity={0.78}>
          <path d={`M ${mx} ${my + 44} L ${mx} ${my} L ${mx + 44} ${my}`} />
          <path d={`M ${W - mx - 44} ${my} L ${W - mx} ${my} L ${W - mx} ${my + 44}`} />
          <path d={`M ${mx} ${H - my - 44} L ${mx} ${H - my} L ${mx + 44} ${H - my}`} />
          <path d={`M ${W - mx - 44} ${H - my} L ${W - mx} ${H - my} L ${W - mx} ${H - my - 44}`} />
        </g>
        {/* Center crosshair */}
        <g transform={`translate(${W * 0.5} ${H * 0.5})`} stroke={PALETTE.cream} strokeWidth={2.5} opacity={0.35}>
          <line x1={-18} y1={0} x2={-6} y2={0} />
          <line x1={6} y1={0} x2={18} y2={0} />
          <line x1={0} y1={-18} x2={0} y2={-6} />
          <line x1={0} y1={6} x2={0} y2={18} />
        </g>
        {/* REC indicator */}
        <g transform={`translate(${W - mx - 90} ${my + 26})`}>
          <circle cx={0} cy={0} r={8} fill={PALETTE.red} opacity={recBlink} />
          <text x={18} y={7} fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.cream} letterSpacing={2}>
            REC
          </text>
        </g>
      </g>
    );
  }

  const panX = Math.sin(animT / 42) * 35;

  return (
    <g>
      <GroundPlane y={ground} fill={duneDark} rim={duneRim} />

      {mode === 'micro' ? (
        <g transform={`translate(${W * 0.52 + panX * 0.3} ${ground - 20 * u})`}>
          {/* Macro sand grains */}
          {[
            [-210, 42, 48],
            [-115, 22, 56],
            [-18, 48, 52],
            [86, 26, 58],
            [192, 46, 46],
            [-64, 88, 44],
            [42, 92, 48],
            [148, 84, 42],
          ].map(([gx, gy, gr], i) => (
            <g key={i} transform={`translate(${gx * u} ${gy * u})`}>
              <circle r={gr * u} fill={isUv ? '#211942' : '#4E2A1B'} stroke={INK} strokeWidth={4} />
              <circle cx={-gr * 0.3 * u} cy={-gr * 0.3 * u} r={gr * 0.22 * u} fill={isUv ? '#9F74FF' : '#9C6245'} opacity={0.75} />
              {isUv ? (
                <circle cx={gr * 0.2 * u} cy={gr * 0.1 * u} r={5.5 * u} fill={PALETTE.cyan} opacity={0.55 + 0.45 * Math.sin(animT / 6 + i)} />
              ) : null}
            </g>
          ))}
          {/* 1 mm scale bar */}
          <g transform={`translate(${0} ${142 * u})`}>
            <line x1={-60 * u} y1={0} x2={60 * u} y2={0} stroke={PALETTE.cream} strokeWidth={3.5} />
            <line x1={-60 * u} y1={-9 * u} x2={-60 * u} y2={9 * u} stroke={PALETTE.cream} strokeWidth={3.5} />
            <line x1={60 * u} y1={-9 * u} x2={60 * u} y2={9 * u} stroke={PALETTE.cream} strokeWidth={3.5} />
            <text y={28 * u} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={PALETTE.cream} letterSpacing={2}>
              1 MM
            </text>
          </g>
        </g>
      ) : mode === 'stereo' ? (
        <g transform={`translate(${W * 0.56} ${H * 0.52})`}>
          {[-165, 165].map((ox, idx) => (
            <g key={idx} transform={`translate(${ox * u} 0)`}>
              <rect x={-175 * u} y={-130 * u} width={350 * u} height={260 * u} rx={14} fill="#2A150D" stroke={PALETTE.cream} strokeWidth={4} opacity={0.92} />
              <path d={`M ${-165 * u} ${24 * u} Q ${(-40 + idx * 28 + panX * 0.4) * u} ${-26 * u} ${165 * u} ${28 * u}`} fill="none" stroke={duneRim} strokeWidth={4} />
              <path d={`M ${-165 * u} ${68 * u} Q ${(20 + idx * 24) * u} ${22 * u} ${165 * u} ${72 * u}`} fill="none" stroke="#9B5630" strokeWidth={3.5} />
            </g>
          ))}
        </g>
      ) : mode === 'pano' ? (
        <g transform={`translate(${W * 0.52} ${H * 0.54})`}>
          {[-260, 0, 260].map((px, idx) => (
            <g key={idx} transform={`translate(${px * u} 0)`}>
              <rect x={-124 * u} y={-110 * u} width={248 * u} height={220 * u} rx={8} fill="#2E160E" stroke={PALETTE.cream} strokeWidth={3.5} opacity={0.9} />
              <path d={`M ${-116 * u} ${(18 + idx * 10) * u} Q ${panX * 0.4 * u} ${(-18 + idx * 6) * u} ${116 * u} ${(26 - idx * 8) * u}`} fill="none" stroke={duneRim} strokeWidth={4} />
            </g>
          ))}
        </g>
      ) : (
        /* wide mode */
        <g transform={`translate(${panX} 0)`}>
          <path d={`M -1400 ${ground - 70 * u} L -350 ${ground - 135 * u} L 650 ${ground - 85 * u} L 1550 ${ground - 140 * u} L ${W + 1400} ${ground - 90 * u} L ${W + 1400} ${ground + 30} L -1400 ${ground + 30} Z`} fill="#522616" />
          <line x1={-1400} y1={ground - 110 * u} x2={W + 1400} y2={ground - 110 * u} stroke={duneRim} strokeWidth={3.5} opacity={0.65} />
        </g>
      )}

      {isYellow ? <rect x={-1400} y={-1500} width={W + 2800} height={H + 3000} fill="#FFD63B" opacity={0.28} style={{ mixBlendMode: 'multiply' }} /> : null}
      <LightVeil id={`${id}_veil`} lights={[[W * 0.52, H * 0.54, 620 * u]]} o={0.34} />
      <Dust t={animT} seed={19} x0={0} y0={0} w={W} h={H} n={26} o={0.42} />
    </g>
  );
};

export const SETS_A: Record<string, React.FC<SetProps>> = {
  descent: DescentSet,
  titansky: TitanskySet,
  dunes: DunesSet,
  night: NightSet,
  lab: LabSet,
  camdiagram: CamdiagramSet,
  camview: CamviewSet,
};
