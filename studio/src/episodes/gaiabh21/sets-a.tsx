import React from 'react';
import { clamp, easeOut, lerp, rnd } from '../../engine/anim';
import { Glow, LightVeil, Dust } from '../../engine/light';
import { BrandLabel, PALETTE, FONTS } from '../../brand';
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

/** 1. VOID: Deep #080614 space with dormant black disc, thin pale rim, subtle buoy, GroundPlane. */
export const VoidSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const seed = shotSeed(id);
  const warm = sp.light === 'warm';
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
        tintMid={warm ? '#1B1126' : '#0E1228'}
        tintBot={warm ? '#2D1A30' : '#161C3B'}
        rayColor={warm ? '#FFE2B0' : '#DCE6FF'}
        rayO={warm ? 0.1 : 0.07}
        rayX={hx}
        rayY={hy}
      />
    );
  }

  if (layer === 'mid') {
    const bhR = (vert ? 142 : 162) * scale;
    const buoyX = vert ? 0.17 * W : 0.16 * W;
    const buoyY = vert ? 0.56 * H : 0.53 * H + Math.sin(t / 19) * 8;
    const blink = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t / 10));
    return (
      <g>
        {/* Back plane: dark deep-space horizon ridges */}
        <path
          d={`M ${-0.8 * W} ${ground} L ${-0.3 * W} ${ground - 90 * scale} L ${0.15 * W} ${ground - 35 * scale} L ${0.52 * W} ${ground - 110 * scale} L ${0.95 * W} ${ground - 45 * scale} L ${1.6 * W} ${ground - 95 * scale} L ${2.2 * W} ${ground} Z`}
          fill={warm ? '#1B1226' : '#10142A'}
          stroke={OUTLINE}
          strokeWidth={STROKE_W}
        />
        {/* Middle hero: dormant black hole disc + tiny distant space beacon */}
        <BlackHoleDisc
          id={id}
          cx={hx}
          cy={hy}
          r={bhR}
          t={t}
          rimColor={warm ? '#FFD8A6' : '#DCE6FF'}
          bloomKind={warm ? 'warm' : 'cool'}
          bloomO={warm ? 0.18 : 0.14}
          ringColor={warm ? '#734B5E' : '#435282'}
          rippleO={0.22}
        />
        {/* Subtle distant space probe buoy for secondary motion without clutter */}
        <g transform={`translate(${buoyX} ${buoyY}) scale(${scale})`}>
          <line x1={0} y1={-32} x2={0} y2={24} stroke={OUTLINE} strokeWidth={5} />
          <rect x={-16} y={-14} width={32} height={24} rx={6} fill="#2A2E4B" stroke={OUTLINE} strokeWidth={STROKE_W} />
          <circle cx={0} cy={-36} r={5} fill={warm ? PALETTE.orange : PALETTE.cyan} opacity={blink} />
          <Glow x={0} y={-36} r={26} kind={warm ? 'warm' : 'cool'} o={0.45 * blink} />
        </g>
        {/* Floor tonal plane */}
        <SpaceFloor
          ground={ground}
          W={W}
          fill={warm ? '#23172B' : '#161C34'}
          rim={warm ? '#F5B882' : '#B8CCFA'}
          shadowX={hx}
        />
        <LightVeil
          id={`${id}veil`}
          lights={[
            [hx, hy, 480 * scale],
            [0.46 * W, ground - 150 * scale, 520 * scale],
          ]}
          o={0.38}
        />
        <Dust t={t} seed={seed + 3} x0={0} y0={0.12 * H} w={W} h={ground - 0.12 * H} n={24} o={0.35} />
      </g>
    );
  }

  return <EdgeSilhouettesNear t={t} W={W} H={H} ground={ground} seed={seed} kind="rock" />;
};

/** 2. MAP: Gaia star map panel with constellation lines and highlighted region. */
export const MapSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const seed = shotSeed(id);
  const isDr4 = sp.region === 'dr4';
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
        tintMid={isDr4 ? '#11162E' : '#0D132B'}
        tintBot={isDr4 ? '#1E2144' : '#192248'}
        rayColor={isDr4 ? '#FFE2B0' : '#A9CEFF'}
        rayO={0.09}
        starN={150}
        goldN={32}
        rayX={hx}
        rayY={hy}
      />
    );
  }

  if (layer === 'mid') {
    const pw = (vert ? 760 : 810) * scale;
    const ph = (vert ? 410 : 440) * scale;
    const panelY = vert ? 0.455 * H : hy;
    const reveal = easeOut(clamp(t / 18));
    const accent = isDr4 ? PALETTE.gold : PALETTE.sky;
    const sweepX = -pw * 0.42 + ((t * 4.5) % (pw * 0.84));
    const nodes: [number, number][] = [
      [-0.28, -0.18],
      [-0.14, -0.05],
      [-0.02, -0.22],
      [0.14, -0.08],
      [0.29, -0.16],
      [0.18, 0.12],
      [-0.06, 0.16],
      [-0.24, 0.1],
    ];
    const targetX = (isDr4 ? 0.14 : -0.02) * pw;
    const targetY = (isDr4 ? -0.08 : -0.05) * ph;

    return (
      <g>
        {/* Back plane: observatory structural frame columns */}
        <g fill="#12142B" stroke={OUTLINE} strokeWidth={STROKE_W}>
          <rect x={-0.3 * W} y={-0.3 * H} width={0.44 * W} height={ground + 0.3 * H} />
          <rect x={0.88 * W} y={-0.3 * H} width={0.42 * W} height={ground + 0.3 * H} />
        </g>
        {/* Middle hero: Gaia Sky Map Panel */}
        <DarkPanel x={hx} y={panelY} w={pw} h={ph} t={t} accent={accent}>
          <clipPath id={`${id}clip`}>
            <rect x={-pw / 2 + 16} y={-ph / 2 + 16} width={pw - 32} height={ph - 32} rx={12} />
          </clipPath>
          <g clipPath={`url(#${id}clip)`}>
            {/* Elliptical all-sky projection grid */}
            <ellipse cx={0} cy={0} rx={pw * 0.44} ry={ph * 0.38} fill="#0B0D20" stroke="#2B3663" strokeWidth={2.5} />
            <ellipse cx={0} cy={0} rx={pw * 0.28} ry={ph * 0.38} fill="none" stroke="#242E54" strokeWidth={1.8} />
            <ellipse cx={0} cy={0} rx={pw * 0.44} ry={ph * 0.18} fill="none" stroke="#242E54" strokeWidth={1.8} />
            <line x1={-pw * 0.44} y1={0} x2={pw * 0.44} y2={0} stroke="#2E3B6E" strokeWidth={2} />
            <line x1={0} y1={-ph * 0.38} x2={0} y2={ph * 0.38} stroke="#2E3B6E" strokeWidth={2} />

            {/* Milky Way or DR4 survey swath */}
            <ellipse
              cx={0}
              cy={0}
              rx={pw * 0.41}
              ry={ph * 0.085}
              transform="rotate(-14)"
              fill={isDr4 ? '#382B1D' : '#1E3158'}
              opacity={0.75}
            />

            {/* Scattered catalog stars inside projection */}
            {Array.from({ length: 48 }).map((_, i) => {
              const ang = rnd(seed + 5, i) * Math.PI * 2;
              const rad = Math.sqrt(rnd(seed + 9, i));
              const sx = Math.cos(ang) * rad * pw * 0.4;
              const sy = Math.sin(ang) * rad * ph * 0.34;
              const tw = 0.5 + 0.5 * Math.sin(t / 10 + i);
              return (
                <circle
                  key={i}
                  cx={sx}
                  cy={sy}
                  r={1.6 + rnd(seed + 13, i) * 2.2}
                  fill={i % 4 === 0 ? PALETTE.gold : PALETTE.cream}
                  opacity={0.85 * tw}
                />
              );
            })}

            {/* Constellation lines */}
            <g stroke={accent} strokeWidth={2.5} opacity={0.7 * reveal} strokeLinecap="round">
              {nodes.slice(0, -1).map(([nx, ny], i) => {
                const [nx2, ny2] = nodes[i + 1];
                return <line key={i} x1={nx * pw} y1={ny * ph} x2={nx2 * pw} y2={ny2 * ph} />;
              })}
            </g>
            {nodes.map(([nx, ny], i) => (
              <circle
                key={i}
                cx={nx * pw}
                cy={ny * ph}
                r={(i % 2 === 0 ? 5.5 : 4) * scale}
                fill={i === 2 || i === 3 ? PALETTE.gold : PALETTE.cream}
                stroke={OUTLINE}
                strokeWidth={2}
              />
            ))}

            {/* Highlighted target region */}
            <g transform={`translate(${targetX} ${targetY})`}>
              <Glow x={0} y={0} r={54 * scale} kind={isDr4 ? 'warm' : 'cool'} o={0.55} />
              <circle
                r={(28 + Math.sin(t / 11) * 4) * scale}
                fill="none"
                stroke={isDr4 ? PALETTE.orange : PALETTE.gold}
                strokeWidth={3}
                strokeDasharray="8 6"
              />
              <circle r={6 * scale} fill={PALETTE.gold} />
            </g>

            {/* DR4 sweeping scan beam */}
            {isDr4 ? (
              <g>
                <rect x={sweepX - 28} y={-ph / 2} width={56} height={ph} fill={PALETTE.gold} opacity={0.14} />
                <line x1={sweepX} y1={-ph / 2} x2={sweepX} y2={ph / 2} stroke={PALETTE.gold} strokeWidth={2.5} opacity={0.8} />
              </g>
            ) : null}

            {/* Telemetry caption inside map frame */}
            <text
              x={-pw * 0.42}
              y={-ph * 0.39}
              fontFamily={FONTS.ui}
              fontSize={18 * scale}
              fill={accent}
              letterSpacing={2}
            >
              {isDr4 ? 'GAIA DR4 // 66 MONTHS' : 'MILKY WAY // SKY SURVEY'}
            </text>
            <text
              x={pw * 0.42}
              y={ph * 0.42}
              textAnchor="end"
              fontFamily={FONTS.ui}
              fontSize={16 * scale}
              fill={PALETTE.cream}
              opacity={0.85}
            >
              {isDr4 ? 'TARGET LOCK: BH21' : '2.8B OBJECTS'}
            </text>
          </g>
        </DarkPanel>

        {/* Floor plane */}
        <SpaceFloor
          ground={ground}
          W={W}
          fill="#1B1F38"
          rim={isDr4 ? '#F5D59B' : '#B8D4FF'}
          shadowX={hx}
        />
        <LightVeil
          id={`${id}veil`}
          lights={[
            [hx, panelY, 540 * scale],
            [0.46 * W, ground - 150 * scale, 500 * scale],
          ]}
          o={0.34}
        />
        <Dust t={t} seed={seed + 19} x0={0} y0={0.12 * H} w={W} h={ground - 0.12 * H} n={26} o={0.38} />
      </g>
    );
  }

  return <EdgeSilhouettesNear t={t} W={W} H={H} ground={ground} seed={seed} kind="console" dustColor={PALETTE.sky} />;
};

/** 3. WOBBLE: Bright star oscillating on a dashed orbit pulled by an unseen heavy point. */
export const WobbleSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const seed = shotSeed(id);
  const isReturn = sp.phase === 'return';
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
        tintMid="#101530"
        tintBot="#1A224A"
        rayColor="#CFE0FF"
        rayO={0.08}
        rayX={hx}
        rayY={hy}
      />
    );
  }

  if (layer === 'mid') {
    const orbitRx = (vert ? 235 : 265) * scale;
    const orbitRy = (vert ? 92 : 104) * scale;
    const osc = Math.sin(t / 16 + (isReturn ? Math.PI : 0));
    const starX = hx + osc * orbitRx * 0.72;
    const starY = hy - 22 * scale + Math.cos(t / 16 + (isReturn ? Math.PI : 0)) * orbitRy * 0.45;
    const baryX = hx - (isReturn ? -32 : 32) * scale;
    const baryY = hy - 22 * scale;
    const dx = baryX - starX;
    const dy = baryY - starY;
    const len = Math.max(1, Math.hypot(dx, dy));
    const ux = dx / len;
    const uy = dy / len;
    const arrowTipX = starX + ux * Math.min(len * 0.65, 118 * scale);
    const arrowTipY = starY + uy * Math.min(len * 0.65, 118 * scale);
    const waveY = hy + 148 * scale;

    return (
      <g>
        {/* Back plane: astrometry measurement grid */}
        <g stroke="#1C2242" strokeWidth={2} opacity={0.7}>
          <circle cx={hx} cy={hy - 20 * scale} r={240 * scale} fill="none" />
          <circle cx={hx} cy={hy - 20 * scale} r={140 * scale} fill="none" strokeDasharray="8 12" />
          <line x1={hx - 360 * scale} y1={hy - 20 * scale} x2={hx + 360 * scale} y2={hy - 20 * scale} />
          <line x1={hx} y1={hy - 260 * scale} x2={hx} y2={hy + 190 * scale} />
        </g>

        {/* Middle hero: dashed wobble orbit, unseen barycenter, pulling arrow, glowing star */}
        <g>
          <ellipse
            cx={hx}
            cy={hy - 22 * scale}
            rx={orbitRx}
            ry={orbitRy}
            fill="none"
            stroke={isReturn ? PALETTE.cyan : PALETTE.cream}
            strokeWidth={3}
            strokeDasharray="12 10"
            strokeDashoffset={-t * 0.9}
            opacity={0.72}
          />
          {/* Unseen heavy point */}
          <g transform={`translate(${baryX} ${baryY})`}>
            {[1, 2].map((k) => {
              const rRing = ((t * 0.9 + k * 24) % 52) * scale;
              return (
                <circle
                  key={k}
                  r={rRing}
                  fill="none"
                  stroke={PALETTE.sky}
                  strokeWidth={2}
                  opacity={clamp(1 - rRing / (52 * scale)) * 0.55}
                />
              );
            })}
            <circle r={16 * scale} fill="#04030A" stroke={PALETTE.sky} strokeWidth={2.5} strokeDasharray="5 4" />
            <line x1={-10} y1={0} x2={10} y2={0} stroke={PALETTE.sky} strokeWidth={2} />
            <line x1={0} y1={-10} x2={0} y2={10} stroke={PALETTE.sky} strokeWidth={2} />
          </g>

          {/* Pull / return force vector arrow */}
          <line
            x1={starX}
            y1={starY}
            x2={arrowTipX}
            y2={arrowTipY}
            stroke={OUTLINE}
            strokeWidth={10}
            strokeLinecap="round"
          />
          <line
            x1={starX}
            y1={starY}
            x2={arrowTipX}
            y2={arrowTipY}
            stroke={isReturn ? PALETTE.cyan : PALETTE.gold}
            strokeWidth={5}
            strokeLinecap="round"
          />
          <polygon
            points="0,-10 18,0 0,10"
            fill={isReturn ? PALETTE.cyan : PALETTE.gold}
            stroke={OUTLINE}
            strokeWidth={3}
            transform={`translate(${arrowTipX} ${arrowTipY}) rotate(${(Math.atan2(dy, dx) * 180) / Math.PI}) scale(${scale})`}
          />

          {/* Bright wobbling star */}
          <g transform={`translate(${starX} ${starY})`}>
            <Glow x={0} y={0} r={92 * scale} kind="warm" o={0.7} />
            <circle r={26 * scale} fill="#FFF2BA" stroke={OUTLINE} strokeWidth={STROKE_W} />
            <circle cx={-6 * scale} cy={-6 * scale} r={9 * scale} fill="#FFFFFF" opacity={0.85} />
          </g>

          {/* Astrometric wobble trace waveform */}
          <g transform={`translate(${hx} ${waveY})`}>
            <rect
              x={-230 * scale}
              y={-34 * scale}
              width={460 * scale}
              height={68 * scale}
              rx={12}
              fill="#10132B"
              stroke={OUTLINE}
              strokeWidth={STROKE_W}
            />
            <path
              d={Array.from({ length: 24 })
                .map((_, i) => {
                  const px = lerp(-195 * scale, 195 * scale, i / 23);
                  const py = Math.sin(i * 0.55 - t * 0.14) * 16 * scale;
                  return `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
                })
                .join(' ')}
              fill="none"
              stroke={isReturn ? PALETTE.cyan : PALETTE.gold}
              strokeWidth={3.5}
              strokeLinecap="round"
            />
            <BrandLabel
              x={0}
              y={-46 * scale}
              t={t}
              text={isReturn ? 'RECOIL PHASE' : 'GRAVITY PULL'}
              size={20 * scale}
              color={isReturn ? PALETTE.cyan : PALETTE.gold}
            />
          </g>
        </g>

        <SpaceFloor ground={ground} W={W} fill="#1A1F38" rim="#C8D8FF" shadowX={hx} />
        <LightVeil
          id={`${id}veil`}
          lights={[
            [hx, hy, 500 * scale],
            [0.46 * W, ground - 150 * scale, 500 * scale],
          ]}
          o={0.35}
        />
        <Dust t={t} seed={seed + 29} x0={0} y0={0.1 * H} w={W} h={ground - 0.1 * H} n={24} o={0.38} />
      </g>
    );
  }

  return <EdgeSilhouettesNear t={t} W={W} H={H} ground={ground} seed={seed} kind="caliper" />;
};

/** 4. BH21: Gaia BH21 close/wide view with 60 km black disc and white dwarf point beside it. */
export const Bh21Set: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const seed = shotSeed(id);
  const wide = sp.scale === 'wide';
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
        tintMid="#0F142C"
        tintBot="#1B2144"
        rayColor="#CBE0FF"
        rayO={0.07}
        starN={95}
        goldN={16}
        rayX={hx}
        rayY={hy}
      />
    );
  }

  if (layer === 'mid') {
    const bhR = (wide ? 72 : vert ? 142 : 162) * scale;
    const orbitRx = (wide ? 260 : 275) * scale;
    const orbitRy = (wide ? 86 : 95) * scale;
    const ang = t * 0.035 + (wide ? 0.6 : 0.35);
    const dwX = wide ? hx + Math.cos(ang) * orbitRx : hx - 210 * scale;
    const dwY = wide ? hy + Math.sin(ang) * orbitRy : hy - 68 * scale + Math.sin(t / 18) * 6;
    const barW = (wide ? 320 : 280) * scale * easeOut(clamp(t / 14));
    const barY = hy + (wide ? 165 : 196) * scale;

    return (
      <g>
        {/* Back plane: faint distance arc and coordinate ticks */}
        <g stroke="#1D2445" strokeWidth={2} opacity={0.72}>
          <circle cx={hx} cy={hy} r={320 * scale} fill="none" strokeDasharray="10 14" />
          <line x1={hx - 350 * scale} y1={hy} x2={hx + 350 * scale} y2={hy} />
        </g>

        {/* Orbit path connecting BH21 and White Dwarf */}
        <ellipse
          cx={hx}
          cy={hy}
          rx={orbitRx}
          ry={orbitRy}
          fill="none"
          stroke={PALETTE.sky}
          strokeWidth={2.5}
          strokeDasharray="10 10"
          opacity={wide ? 0.72 : 0.4}
        />

        {/* Black hole disc */}
        <BlackHoleDisc id={id} cx={hx} cy={hy} r={bhR} t={t} bloomO={0.18} />

        {/* Companion White Dwarf point */}
        <g transform={`translate(${dwX} ${dwY})`}>
          <Glow x={0} y={0} r={(wide ? 64 : 74) * scale} kind="cool" o={0.75} />
          <circle
            r={(wide ? 17 : 22) * scale}
            fill="#F6FBFF"
            stroke={OUTLINE}
            strokeWidth={STROKE_W}
          />
          <circle r={(wide ? 22 : 28) * scale} fill="none" stroke="#B8E0FF" strokeWidth={2} opacity={0.65} />
        </g>

        {/* Scale bar readout */}
        <g transform={`translate(${hx} ${barY})`}>
          <rect
            x={-barW / 2}
            y={-5}
            width={barW}
            height={10}
            rx={4}
            fill={PALETTE.cream}
            stroke={OUTLINE}
            strokeWidth={3.5}
          />
          <rect
            x={-barW / 2 - 5}
            y={-15}
            width={10}
            height={30}
            rx={3}
            fill={PALETTE.gold}
            stroke={OUTLINE}
            strokeWidth={3}
          />
          <rect
            x={barW / 2 - 5}
            y={-15}
            width={10}
            height={30}
            rx={3}
            fill={PALETTE.gold}
            stroke={OUTLINE}
            strokeWidth={3}
          />
          <BrandLabel
            x={0}
            y={-24}
            t={t}
            text={wide ? '650 LY // BINARY' : '60 KM ACROSS'}
            size={22 * scale}
            color={PALETTE.gold}
          />
        </g>

        <SpaceFloor ground={ground} W={W} fill="#1B203B" rim="#D5DCF0" shadowX={hx} />
        <LightVeil
          id={`${id}veil`}
          lights={[
            [hx, hy, 500 * scale],
            [0.46 * W, ground - 150 * scale, 500 * scale],
          ]}
          o={0.36}
        />
        <Dust t={t} seed={seed + 37} x0={0} y0={0.12 * H} w={W} h={ground - 0.12 * H} n={22} o={0.36} />
      </g>
    );
  }

  return <EdgeSilhouettesNear t={t} W={W} H={H} ground={ground} seed={seed} kind="rock" />;
};

/** 5. BH15: Huge 37-sun BH15 black disc beside smaller 10-sun BH21 disc, with scale bar below. */
export const Bh15Set: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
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
        tintMid="#13112B"
        tintBot="#221D42"
        rayColor="#E2D6FF"
        rayO={0.08}
        starN={95}
        goldN={18}
        rayX={hx + 90 * scale}
        rayY={hy}
      />
    );
  }

  if (layer === 'mid') {
    const bigX = hx + (vert ? 95 : 105) * scale;
    const bigR = (vert ? 148 : 172) * scale;
    const smallX = hx - (vert ? 185 : 210) * scale;
    const smallY = hy + 38 * scale;
    const smallR = (vert ? 44 : 50) * scale;
    const barW = (vert ? 540 : 600) * scale * easeOut(clamp(t / 15));
    const barY = hy + (vert ? 182 : 206) * scale;

    return (
      <g>
        {/* Back plane: calibrated astronomical scale grid */}
        <g stroke="#1E1F3E" strokeWidth={2} opacity={0.75}>
          {[-260, -130, 0, 130, 260].map((ox, i) => (
            <line key={i} x1={hx + ox * scale} y1={hy - 220 * scale} x2={hx + ox * scale} y2={barY} />
          ))}
          <line x1={smallX} y1={smallY} x2={bigX} y2={hy} strokeDasharray="8 10" stroke={PALETTE.gold} opacity={0.5} />
        </g>

        {/* Small BH21 disc for scale contrast */}
        <BlackHoleDisc id={`${id}sm`} cx={smallX} cy={smallY} r={smallR} t={t} bloomO={0.14} />
        <BrandLabel x={smallX} y={smallY - smallR - 22 * scale} t={t} text="BH21 (10 SUNS)" size={20 * scale} color={PALETTE.cream} />

        {/* Massive BH15 disc */}
        <BlackHoleDisc
          id={`${id}lg`}
          cx={bigX}
          cy={hy}
          r={bigR}
          t={t}
          rimColor="#F2E4FF"
          bloomO={0.22}
          ringColor="#6B5BA8"
        />
        <BrandLabel x={bigX} y={hy - bigR - 18 * scale} t={t} text="BH15 (37 SUNS)" size={22 * scale} color={PALETTE.gold} />

        {/* Scale bar below both */}
        <g transform={`translate(${hx - 15 * scale} ${barY})`}>
          <rect
            x={-barW / 2}
            y={-6}
            width={barW}
            height={12}
            rx={5}
            fill={PALETTE.cream}
            stroke={OUTLINE}
            strokeWidth={STROKE_W}
          />
          <rect x={-barW / 2 - 6} y={-18} width={12} height={36} rx={4} fill={PALETTE.gold} stroke={OUTLINE} strokeWidth={3.5} />
          <rect x={barW / 2 - 6} y={-18} width={12} height={36} rx={4} fill={PALETTE.gold} stroke={OUTLINE} strokeWidth={3.5} />
          <BrandLabel x={0} y={32 * scale} t={t} text="MASS SCALE COMPARISON" size={19 * scale} color={PALETTE.cream} />
        </g>

        <SpaceFloor ground={ground} W={W} fill="#1E1B36" rim="#D9D6F5" shadowX={bigX} />
        <LightVeil
          id={`${id}veil`}
          lights={[
            [bigX, hy, 540 * scale],
            [0.46 * W, ground - 150 * scale, 500 * scale],
          ]}
          o={0.36}
        />
        <Dust t={t} seed={seed + 43} x0={0} y0={0.12 * H} w={W} h={ground - 0.12 * H} n={24} o={0.36} />
      </g>
    );
  }

  return <EdgeSilhouettesNear t={t} W={W} H={H} ground={ground} seed={seed} kind="caliper" />;
};
