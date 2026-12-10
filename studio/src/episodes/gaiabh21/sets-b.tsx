import React from 'react';
import { clamp, easeInOut, easeOut, lerp, rnd, backOut } from '../../engine/anim';
import { Glow, LightVeil, Dust } from '../../engine/light';
import { Rays } from '../../engine/kit';
import { GroundPlane, BrandLabel, PALETTE, FONTS } from '../../brand';
import type { SetProps } from './render';
import {
  OUTLINE,
  STROKE_W,
  shotSeed,
  heroAnchor,
  SpaceSkyFar,
  SpaceFloor,
  BlackHoleDisc,
  DarkPanel,
  EdgeSilhouettesNear,
} from './sets-shared';

/** 6. GLOW: Gaia BH4 X-ray mystery with toggleable faint violet shimmer (soft bloom only) and distant star. */
export const GlowSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const seed = shotSeed(id);
  const glowOn = sp.glow !== 'off';
  const { vert, scale, hx, hy } = heroAnchor(W, H);

  if (layer === 'far') {
    return (
      <SpaceSkyFar
        id={id}
        t={t}
        W={W}
        H={H}
        seed={seed}
        tintTop="#080614"
        tintMid={glowOn ? '#141030' : '#0E1226'}
        tintBot={glowOn ? '#231A4A' : '#171C36'}
        rayColor={glowOn ? '#C7AEFF' : '#B8C8EE'}
        rayO={glowOn ? 0.09 : 0.06}
        rayX={hx + 65 * scale}
        rayY={hy}
      />
    );
  }

  if (layer === 'mid') {
    const bhX = hx + (vert ? 80 : 90) * scale;
    const bhY = hy + 18 * scale;
    const bhR = (vert ? 118 : 132) * scale;
    const starX = hx - (vert ? 185 : 220) * scale;
    const starY = hy - 82 * scale;
    const pulse = 0.55 + 0.45 * Math.sin(t / 11);

    return (
      <g>
        {/* Back plane: spectral wavelength bars & rapid 1.88-day orbit guide */}
        <g stroke={glowOn ? '#281F4F' : '#1C223D'} strokeWidth={2} opacity={0.7}>
          {[-140, -70, 0, 70, 140].map((oy, i) => (
            <line key={i} x1={-0.3 * W} y1={hy + oy * scale} x2={1.3 * W} y2={hy + oy * scale} />
          ))}
        </g>
        <ellipse
          cx={hx - 35 * scale}
          cy={hy - 22 * scale}
          rx={245 * scale}
          ry={86 * scale}
          transform={`rotate(-14 ${hx - 35 * scale} ${hy - 22 * scale})`}
          fill="none"
          stroke={glowOn ? '#9E7BFF' : '#58668E'}
          strokeWidth={2.5}
          strokeDasharray="10 10"
          strokeDashoffset={-t * 1.4}
          opacity={0.62}
        />

        {/* Wide gap line proving the star cannot feed BH4 */}
        <line
          x1={starX + 34 * scale}
          y1={starY + 14 * scale}
          x2={bhX - bhR - 20 * scale}
          y2={bhY - 24 * scale}
          stroke={PALETTE.cream}
          strokeWidth={2}
          strokeDasharray="5 11"
          opacity={0.4}
        />

        {/* Distant companion star */}
        <g transform={`translate(${starX} ${starY})`}>
          <Glow x={0} y={0} r={78 * scale} kind="warm" o={0.68} />
          <circle r={24 * scale} fill="#FFF2B8" stroke={OUTLINE} strokeWidth={STROKE_W} />
          <circle cx={-6 * scale} cy={-6 * scale} r={7 * scale} fill="#FFFFFF" opacity={0.8} />
        </g>

        {/* Faint violet X-ray shimmer (soft bloom only, no fire) */}
        {glowOn ? (
          <g transform={`translate(${bhX} ${bhY})`} style={{ mixBlendMode: 'screen' }}>
            <defs>
              <radialGradient id={`${id}xray`}>
                <stop offset="0%" stopColor="#D6BFFF" stopOpacity={0.65} />
                <stop offset="45%" stopColor="#8E59FF" stopOpacity={0.36} />
                <stop offset="100%" stopColor="#6030C8" stopOpacity={0} />
              </radialGradient>
            </defs>
            <circle r={bhR * (2.3 + 0.15 * pulse)} fill={`url(#${id}xray)`} opacity={0.7 + 0.25 * pulse} />
            {[1, 2].map((k) => {
              const rr = bhR * (1.1 + ((t * 0.015 + k * 0.45) % 0.9));
              const op = clamp(1 - (rr - bhR * 1.1) / (bhR * 0.9)) * 0.45;
              return (
                <circle key={k} r={rr} fill="none" stroke="#C5A3FF" strokeWidth={2.5} opacity={op} />
              );
            })}
          </g>
        ) : null}

        {/* BH4 Black Disc */}
        <BlackHoleDisc
          id={id}
          cx={bhX}
          cy={bhY}
          r={bhR}
          t={t}
          rimColor={glowOn ? '#DCC7FF' : '#B8C8E8'}
          bloomKind="cool"
          bloomO={glowOn ? 0.26 : 0.1}
          ringColor={glowOn ? '#7F5ED4' : '#3C476B'}
          rippleO={glowOn ? 0.34 : 0.14}
        />
        <BrandLabel
          x={bhX}
          y={bhY + bhR + 40 * scale}
          t={t}
          text={glowOn ? 'X-RAY SHIMMER?' : 'DORMANT // NO GLOW'}
          size={20 * scale}
          color={glowOn ? PALETTE.sky : PALETTE.cream}
        />

        <SpaceFloor
          ground={ground}
          W={W}
          fill={glowOn ? '#1B1633' : '#161A2E'}
          rim={glowOn ? '#C8B8FF' : '#9CB0D6'}
          shadowX={bhX}
        />
        <LightVeil
          id={`${id}veil`}
          lights={[
            [bhX, bhY, 500 * scale],
            [starX, starY, 260 * scale],
            [0.46 * W, ground - 150 * scale, 500 * scale],
          ]}
          o={0.38}
        />
        <Dust t={t} seed={seed + 51} x0={0} y0={0.12 * H} w={W} h={ground - 0.12 * H} n={26} o={glowOn ? 0.45 : 0.25} />
      </g>
    );
  }

  return (
    <EdgeSilhouettesNear
      t={t}
      W={W}
      H={H}
      ground={ground}
      seed={seed}
      kind="console"
      dustColor={glowOn ? PALETTE.sky : undefined}
    />
  );
};

/** 7. FALL: Plunging into the black hole — stars streaking upward, disc growing, edge speed lines. */
export const FallSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const seed = shotSeed(id);
  const fast = sp.speed === 'fast';
  const spd = fast ? 2.7 : 1.0;
  const { vert, scale, hx, hy } = heroAnchor(W, H);

  if (layer === 'far') {
    const streakCount = fast ? 72 : 48;
    return (
      <g>
        <defs>
          <linearGradient id={`${id}sky`} x1="0" y1={-0.5 * H} x2="0" y2={1.3 * H} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#080614" />
            <stop offset="65%" stopColor="#0E1028" />
            <stop offset="100%" stopColor="#1D173D" />
          </linearGradient>
        </defs>
        <rect x={-1.2 * W} y={-1.2 * H} width={3.4 * W} height={3.4 * H} fill={`url(#${id}sky)`} />
        {/* Upward-streaking stars as Pip plunges downward */}
        {Array.from({ length: streakCount }).map((_, i) => {
          const sx = -0.5 * W + rnd(seed + 13, i) * 2.0 * W;
          const baseV = (8 + rnd(seed + 17, i) * 14) * spd;
          const span = 1.6 * H;
          const sy = 1.25 * H - ((t * baseV + rnd(seed + 23, i) * span) % span);
          const len = (fast ? 34 : 16) + rnd(seed + 29, i) * (fast ? 52 : 24);
          return (
            <line
              key={i}
              x1={sx}
              y1={sy}
              x2={sx}
              y2={sy + len}
              stroke={i % 5 === 0 ? PALETTE.gold : PALETTE.cream}
              strokeWidth={1.6 + rnd(seed + 31, i) * 1.6}
              strokeLinecap="round"
              opacity={0.35 + rnd(seed + 37, i) * 0.55}
            />
          );
        })}
        <Rays x={hx} y={hy + 120 * scale} t={t} len={Math.max(W, H) * 1.3} o={0.08} color="#B8CAFF" />
      </g>
    );
  }

  if (layer === 'mid') {
    const grow = lerp(0.86, fast ? 1.32 : 1.18, easeInOut(p));
    const bhR = (vert ? 140 : 158) * scale * grow;
    const bhY = hy + 36 * scale;
    const flowPhase = (t * 4.2 * spd) % 140;

    return (
      <g>
        {/* Back plane: curved spacetime gravity funnel lines */}
        <g fill="none" stroke="#242754" strokeWidth={3} opacity={0.75}>
          {[0, 1, 2, 3].map((i) => {
            const yOff = (i * 140 - flowPhase + 560) % 560;
            const py = 0.22 * H + yOff * (vert ? 1.1 : 0.85);
            const curve = 48 * scale + (yOff / 560) * 90 * scale;
            return (
              <path
                key={i}
                d={`M ${-0.3 * W} ${py} Q ${hx} ${py + curve} ${1.3 * W} ${py}`}
              />
            );
          })}
        </g>

        {/* Growing black hole disc */}
        <BlackHoleDisc
          id={id}
          cx={hx}
          cy={bhY}
          r={bhR}
          t={t}
          rimColor={fast ? '#E2ECFF' : '#C8D8FF'}
          bloomO={fast ? 0.28 : 0.2}
          ringColor="#5C6BA8"
          rippleO={0.32}
        />

        {/* Rising spacetime measurement ticks passing Pip */}
        <g opacity={0.55}>
          {Array.from({ length: 6 }).map((_, i) => {
            const ry = ground - ((t * 6 * spd + i * 115) % (ground - 0.24 * H));
            const rx = (vert ? 0.18 : 0.22) * W + (i % 2) * 32 * scale;
            return (
              <g key={i} transform={`translate(${rx} ${ry})`}>
                <line x1={-14} y1={0} x2={14} y2={0} stroke={PALETTE.sky} strokeWidth={3} strokeLinecap="round" />
                <circle cx={24} cy={0} r={3.5} fill={PALETTE.gold} />
              </g>
            );
          })}
        </g>

        {/* Translucent gravitational horizon floor so Pip stays grounded while plunging */}
        <g opacity={0.76}>
          <GroundPlane y={ground} fill="#100D22" rim="#9FB6F0" />
          <g stroke="#506099" strokeWidth={2} opacity={0.35}>
            {[-0.2, 0.1, 0.4, 0.7, 1.0, 1.3].map((k, i) => (
              <line key={i} x1={k * W} y1={ground} x2={hx + (k - 0.5) * 260} y2={ground + 380} />
            ))}
          </g>
        </g>
        <LightVeil
          id={`${id}veil`}
          lights={[
            [hx, bhY, 520 * scale],
            [0.46 * W, ground - 150 * scale, 520 * scale],
          ]}
          o={0.38}
        />
        <Dust t={t} seed={seed + 59} x0={0} y0={0.1 * H} w={W} h={ground - 0.1 * H} n={24} o={0.4} />
      </g>
    );
  }

  // near: crisp speed lines hugging left/right outer margins (never covering Pip or text slots)
  const lineN = fast ? 18 : 10;
  return (
    <g>
      {Array.from({ length: lineN }).map((_, i) => {
        const right = i % 2 === 1;
        const margin = (vert ? 0.11 : 0.13) * W;
        const lx = right
          ? W - rnd(seed + 71, i) * margin
          : rnd(seed + 73, i) * margin;
        const lineSpd = (18 + rnd(seed + 79, i) * 22) * spd;
        const span = H * 1.4;
        const ly = H * 1.2 - ((t * lineSpd + rnd(seed + 83, i) * span) % span);
        const len = (fast ? 150 : 95) + rnd(seed + 89, i) * 110;
        return (
          <line
            key={i}
            x1={lx}
            y1={ly}
            x2={lx}
            y2={ly + len}
            stroke={i % 3 === 0 ? PALETTE.sky : PALETTE.cream}
            strokeWidth={fast ? 3.5 : 2.5}
            strokeLinecap="round"
            opacity={0.38 + rnd(seed + 97, i) * 0.42}
          />
        );
      })}
      <EdgeSilhouettesNear t={t} W={W} H={H} ground={ground} seed={seed} kind="rock" />
    </g>
  );
};

/** 8. DWARF: Brilliant white dwarf (Earth-sized core) with faint halo, orbiting a distant black disc. */
export const DwarfSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const seed = shotSeed(id);
  const { vert, scale, hx, hy } = heroAnchor(W, H);

  if (layer === 'far') {
    return (
      <SpaceSkyFar
        id={id}
        t={t}
        W={W}
        H={H}
        seed={seed}
        tintTop="#080614"
        tintMid="#0E1733"
        tintBot="#192852"
        rayColor="#CFE8FF"
        rayO={0.1}
        starN={105}
        goldN={16}
        rayX={hx + 70 * scale}
        rayY={hy}
      />
    );
  }

  if (layer === 'mid') {
    const bhX = hx - (vert ? 185 : 225) * scale;
    const bhY = hy - 68 * scale;
    const dwX = hx + (vert ? 68 : 88) * scale;
    const dwY = hy + 8 * scale + Math.sin(t / 20) * 6 * scale;
    const dwR = (vert ? 72 : 82) * scale;
    const haloPulse = 1 + 0.04 * Math.sin(t / 14);

    return (
      <g>
        {/* Back plane: wide orbital path connecting white dwarf to distant dark partner */}
        <ellipse
          cx={hx - 60 * scale}
          cy={hy - 28 * scale}
          rx={275 * scale}
          ry={102 * scale}
          transform={`rotate(-12 ${hx - 60 * scale} ${hy - 28 * scale})`}
          fill="none"
          stroke={PALETTE.sky}
          strokeWidth={2.5}
          strokeDasharray="11 11"
          strokeDashoffset={-t * 0.7}
          opacity={0.58}
        />

        {/* Distant dark black hole disc */}
        <BlackHoleDisc id={id} cx={bhX} cy={bhY} r={46 * scale} t={t} bloomO={0.14} />

        {/* Brilliant Earth-sized White Dwarf core */}
        <g transform={`translate(${dwX} ${dwY})`}>
          <Glow x={0} y={0} r={dwR * 3.1 * haloPulse} kind="cool" o={0.72} />
          <circle r={dwR * 1.32 * haloPulse} fill="none" stroke="#B6DEFF" strokeWidth={2.5} opacity={0.45} />
          <circle r={dwR * 1.15} fill="none" stroke={PALETTE.sky} strokeWidth={2} strokeDasharray="6 8" opacity={0.55} />
          <circle r={dwR} fill="#F4F9FF" stroke="#13192B" strokeWidth={STROKE_W} />
          {/* Cool terminator crescent */}
          <path
            d={`M ${dwR * 0.15} ${-dwR * 0.94} A ${dwR * 0.96} ${dwR * 0.96} 0 1 1 ${-dwR * 0.52} ${dwR * 0.8} A ${dwR * 0.85} ${dwR * 0.85} 0 0 0 ${dwR * 0.15} ${-dwR * 0.94} Z`}
            fill="#C9E2FF"
            opacity={0.55}
          />
          <circle cx={-dwR * 0.34} cy={-dwR * 0.34} r={dwR * 0.22} fill="#FFFFFF" opacity={0.9} />
          <BrandLabel
            x={0}
            y={dwR + 42 * scale}
            t={t}
            text="EARTH-SIZED CORE"
            size={20 * scale}
            color={PALETTE.sky}
          />
        </g>

        <SpaceFloor ground={ground} W={W} fill="#18223C" rim="#C8E2FF" shadowX={dwX} />
        <LightVeil
          id={`${id}veil`}
          lights={[
            [dwX, dwY, 500 * scale],
            [0.46 * W, ground - 150 * scale, 500 * scale],
          ]}
          o={0.34}
        />
        <Dust t={t} seed={seed + 61} x0={0} y0={0.12 * H} w={W} h={ground - 0.12 * H} n={26} o={0.42} />
      </g>
    );
  }

  return <EdgeSilhouettesNear t={t} W={W} H={H} ground={ground} seed={seed} kind="rock" />;
};

/** 9. CATALOGUE: Tall Gaia data panel with rows (BH candidates, exoplanets, variables, pairs) and count pills. */
export const CatalogueSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const seed = shotSeed(id);
  const { vert, scale, hx, hy } = heroAnchor(W, H);

  if (layer === 'far') {
    return (
      <SpaceSkyFar
        id={id}
        t={t}
        W={W}
        H={H}
        seed={seed}
        tintTop="#080614"
        tintMid="#10142C"
        tintBot="#1B2147"
        rayColor="#DCE6FF"
        rayO={0.07}
        rayX={hx}
        rayY={hy}
      />
    );
  }

  if (layer === 'mid') {
    const pw = (vert ? 720 : 660) * scale;
    const ph = (vert ? 430 : 485) * scale;
    const panelY = vert ? 0.45 * H : 0.45 * H;
    const rows = [
      { label: 'BH CANDIDATES', count: 111, suffix: '', color: PALETTE.orange },
      { label: 'EXOPLANETS', count: 9600, suffix: '', color: PALETTE.gold },
      { label: 'VARIABLE STARS', count: 280, suffix: 'M', color: PALETTE.sky },
      { label: 'BINARY PAIRS', count: 33, suffix: 'M', color: PALETTE.green },
    ];
    const activeIdx = Math.floor((t / 28) % rows.length);
    const blink = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t / 8));

    return (
      <g>
        {/* Back plane: observatory archive columns */}
        <g fill="#12142B" stroke={OUTLINE} strokeWidth={STROKE_W}>
          <rect x={-0.3 * W} y={-0.3 * H} width={0.42 * W} height={ground + 0.3 * H} />
          <rect x={0.89 * W} y={-0.3 * H} width={0.41 * W} height={ground + 0.3 * H} />
        </g>

        <DarkPanel x={hx} y={panelY} w={pw} h={ph} t={t} accent={PALETTE.gold}>
          {/* Header bar */}
          <rect
            x={-pw / 2 + 24}
            y={-ph / 2 + 22}
            width={pw - 48}
            height={52 * scale}
            rx={12}
            fill="#0B0D1F"
            stroke="#2D3663"
            strokeWidth={2}
          />
          <circle cx={-pw / 2 + 52} cy={-ph / 2 + 22 + 26 * scale} r={7 * scale} fill={PALETTE.green} opacity={blink} />
          <text
            x={-pw / 2 + 76}
            y={-ph / 2 + 22 + 34 * scale}
            fontFamily={FONTS.ui}
            fontWeight={700}
            fontSize={22 * scale}
            fill={PALETTE.cream}
            letterSpacing={2}
          >
            GAIA DR4 CATALOGUE
          </text>

          {/* Animated catalogue rows */}
          {rows.map((r, i) => {
            const rowY = -ph / 2 + (116 + i * 82) * scale;
            const rowP = clamp((t - i * 4) / 14);
            const pop = backOut(clamp((t - i * 4) / 10));
            const val = Math.round(r.count * easeOut(rowP));
            const valStr = `${val >= 1000 ? val.toLocaleString('en-US') : val}${r.suffix}`;
            const isActive = i === activeIdx;
            const pillW = Math.max(125, valStr.length * 22 + 44) * scale;

            return (
              <g key={i} transform={`translate(0 ${rowY}) scale(${pop})`}>
                <rect
                  x={-pw / 2 + 28}
                  y={-28 * scale}
                  width={pw - 56}
                  height={64 * scale}
                  rx={14}
                  fill={isActive ? '#1E244D' : '#121530'}
                  stroke={isActive ? r.color : '#2A335C'}
                  strokeWidth={isActive ? 3 : 2}
                />
                <circle cx={-pw / 2 + 56} cy={4 * scale} r={6 * scale} fill={r.color} />
                <text
                  x={-pw / 2 + 78}
                  y={12 * scale}
                  fontFamily={FONTS.ui}
                  fontSize={22 * scale}
                  fill={PALETTE.cream}
                  letterSpacing={1.5}
                >
                  {r.label}
                </text>
                {/* Count pill */}
                <g transform={`translate(${pw / 2 - 44 - pillW / 2} ${4 * scale})`}>
                  <rect
                    x={-pillW / 2}
                    y={-21 * scale}
                    width={pillW}
                    height={42 * scale}
                    rx={12}
                    fill={PALETTE.pill}
                    stroke={r.color}
                    strokeWidth={3}
                  />
                  <text
                    y={8 * scale}
                    textAnchor="middle"
                    fontFamily={FONTS.ui}
                    fontWeight={700}
                    fontSize={22 * scale}
                    fill={r.color}
                  >
                    {valStr}
                  </text>
                </g>
              </g>
            );
          })}
        </DarkPanel>

        <SpaceFloor ground={ground} W={W} fill="#1A1F38" rim="#D5DCF0" shadowX={hx} />
        <LightVeil
          id={`${id}veil`}
          lights={[
            [hx, panelY, 540 * scale],
            [0.46 * W, ground - 150 * scale, 500 * scale],
          ]}
          o={0.34}
        />
        <Dust t={t} seed={seed + 67} x0={0} y0={0.12 * H} w={W} h={ground - 0.12 * H} n={22} o={0.35} />
      </g>
    );
  }

  return <EdgeSilhouettesNear t={t} W={W} H={H} ground={ground} seed={seed} kind="console" dustColor={PALETTE.gold} />;
};

/** 10. BIGPIC: Wide spiral Milky Way galaxy band across the frame with highlighted points. */
export const BigpicSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const seed = shotSeed(id);
  const { vert, scale, hx, hy } = heroAnchor(W, H);

  if (layer === 'far') {
    return (
      <SpaceSkyFar
        id={id}
        t={t}
        W={W}
        H={H}
        seed={seed}
        tintTop="#080614"
        tintMid="#12102C"
        tintBot="#21193D"
        rayColor="#FFE2B0"
        rayO={0.09}
        starN={145}
        goldN={28}
        rayX={vert ? 0.5 * W : 0.56 * W}
        rayY={hy}
      />
    );
  }

  if (layer === 'mid') {
    const gx = vert ? 0.5 * W : 0.58 * W;
    const gy = vert ? 0.45 * H : 0.44 * H;
    const tilt = vert ? -24 : -14;
    const spin = t * 0.04;
    const rxOuter = (vert ? 400 : 540) * scale;
    const ryOuter = (vert ? 145 : 165) * scale;
    const beacons: { x: number; y: number; color: string; label?: string }[] = [
      { x: -0.45, y: -0.22, color: PALETTE.cyan, label: 'BH21' },
      { x: 0.42, y: 0.18, color: PALETTE.gold, label: 'BH15' },
      { x: -0.18, y: 0.34, color: PALETTE.orange },
      { x: 0.24, y: -0.32, color: PALETTE.sky },
      { x: -0.62, y: 0.12, color: PALETTE.gold },
      { x: 0.64, y: -0.12, color: PALETTE.green },
    ];

    return (
      <g>
        {/* Back plane: faint galactic dust halo */}
        <ellipse
          cx={gx}
          cy={gy}
          rx={rxOuter * 1.28}
          ry={ryOuter * 1.45}
          transform={`rotate(${tilt} ${gx} ${gy})`}
          fill="#1B193E"
          opacity={0.55}
        />

        {/* Wide flat-vector spiral Milky Way band */}
        <g transform={`translate(${gx} ${gy}) rotate(${tilt})`}>
          <Glow x={0} y={0} r={rxOuter * 0.72} kind="warm" o={0.34} />
          {/* Outer spiral disc */}
          <ellipse
            cx={0}
            cy={0}
            rx={rxOuter}
            ry={ryOuter}
            fill="#232856"
            stroke={OUTLINE}
            strokeWidth={STROKE_W}
          />
          {/* Spiral arms rotating gently */}
          <g transform={`rotate(${spin})`}>
            {[0, 180].map((a, idx) => (
              <path
                key={idx}
                transform={`rotate(${a})`}
                d={`M 0 0 C ${rxOuter * 0.25} ${-ryOuter * 0.8}, ${rxOuter * 0.75} ${-ryOuter * 0.5}, ${rxOuter * 0.94} ${ryOuter * 0.12} C ${rxOuter * 0.62} ${-ryOuter * 0.15}, ${rxOuter * 0.22} ${-ryOuter * 0.32}, 0 0 Z`}
                fill="#3E498C"
                stroke={OUTLINE}
                strokeWidth={3}
                opacity={0.9}
              />
            ))}
            {[90, 270].map((a, idx) => (
              <path
                key={idx}
                transform={`rotate(${a})`}
                d={`M 0 0 C ${rxOuter * 0.18} ${-ryOuter * 0.62}, ${rxOuter * 0.56} ${-ryOuter * 0.35}, ${rxOuter * 0.72} ${ryOuter * 0.08} C ${rxOuter * 0.42} ${-ryOuter * 0.08}, ${rxOuter * 0.16} ${-ryOuter * 0.22}, 0 0 Z`}
                fill="#5A66B0"
                opacity={0.68}
              />
            ))}
          </g>

          {/* Bright galactic core */}
          <ellipse cx={0} cy={0} rx={rxOuter * 0.22} ry={ryOuter * 0.36} fill="#FFE2B0" stroke={OUTLINE} strokeWidth={3.5} />
          <ellipse cx={0} cy={0} rx={rxOuter * 0.11} ry={ryOuter * 0.18} fill="#FFF7DF" />

          {/* Star knots scattered along galactic plane */}
          {Array.from({ length: 34 }).map((_, i) => {
            const ang = rnd(seed + 3, i) * Math.PI * 2;
            const rad = 0.22 + rnd(seed + 7, i) * 0.72;
            const sx = Math.cos(ang) * rad * rxOuter;
            const sy = Math.sin(ang) * rad * ryOuter;
            return (
              <circle
                key={i}
                cx={sx}
                cy={sy}
                r={(1.8 + rnd(seed + 11, i) * 2.4) * scale}
                fill={i % 3 === 0 ? PALETTE.gold : PALETTE.cream}
                opacity={0.75}
              />
            );
          })}

          {/* Highlighted black hole discovery points */}
          {beacons.map((b, i) => {
            const bx = b.x * rxOuter;
            const by = b.y * ryOuter;
            const pop = backOut(clamp((t - i * 3) / 10));
            const pulseR = (10 + ((t * 0.8 + i * 7) % 18)) * scale;
            const pulseO = clamp(1 - (pulseR - 10 * scale) / (18 * scale)) * 0.75;
            return (
              <g key={i} transform={`translate(${bx} ${by}) scale(${pop})`}>
                <circle r={pulseR} fill="none" stroke={b.color} strokeWidth={2.5} opacity={pulseO} />
                <circle r={7 * scale} fill={b.color} stroke={OUTLINE} strokeWidth={3} />
                {b.label ? (
                  <g transform={`rotate(${-tilt})`}>
                    <BrandLabel x={0} y={-20 * scale} t={t - i * 3} text={b.label} size={18 * scale} color={b.color} />
                  </g>
                ) : null}
              </g>
            );
          })}
        </g>

        <SpaceFloor ground={ground} W={W} fill="#1B1933" rim="#F2D29B" shadowX={gx} />
        <LightVeil
          id={`${id}veil`}
          lights={[
            [gx, gy, 560 * scale],
            [0.46 * W, ground - 150 * scale, 520 * scale],
          ]}
          o={0.34}
        />
        <Dust t={t} seed={seed + 79} x0={0} y0={0.12 * H} w={W} h={ground - 0.12 * H} n={28} o={0.42} />
      </g>
    );
  }

  return <EdgeSilhouettesNear t={t} W={W} H={H} ground={ground} seed={seed} kind="rock" />;
};
