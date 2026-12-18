import React from 'react';
import { clamp, lerp, easeInOut, easeOut } from '../../engine/anim';
import { Glow, LightVeil, Dust } from '../../engine/light';
import { Rays, Bokeh } from '../../engine/kit';
import { GroundPlane, BrandLabel, BrandChip, PALETTE, FONTS } from '../../brand';
import type { SetProps } from './render';
import {
  DARK,
  parseShotId,
  SpaceVoidFar,
  EdgeSilhouettesNear,
  GalaxyBubble,
  SpiralGalaxyArt,
  PeriodicTile,
} from './sets-shared';

/** 1. TINYGALAXY: huge empty dark navy #080614 void vs tiny glowing pristine galaxy bubble. */
export const TinyGalaxySet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, sp, id }) => {
  const vert = H > W;
  const { num } = parseShotId(id);
  const mode =
    (sp.mode as string | undefined) ??
    ([2, 94, 144, 15].includes(num)
      ? 'count'
      : [4, 24, 75].includes(num)
        ? 'faint'
        : [36, 61, 67, 69, 8].includes(num)
          ? 'capsule'
          : [84].includes(num)
            ? 'target'
            : [120, 14].includes(num)
              ? 'bloomer'
              : [136, 139].includes(num)
                ? 'barren'
                : [12, 60, 104, 112].includes(num)
                  ? 'anomaly'
                  : 'hero');

  if (layer === 'far') {
    return (
      <SpaceVoidFar
        t={t}
        W={W}
        H={H}
        seed={101 + num * 3}
        starCount={mode === 'faint' ? 24 : 36}
        starOpacity={mode === 'faint' ? 0.35 : 0.48}
      />
    );
  }
  if (layer === 'near') {
    return <EdgeSilhouettesNear t={t} W={W} H={H} ground={ground} kind="rocks" tint="#06040E" />;
  }

  const gx = (sp.gx as number | undefined) ?? (vert ? 0.56 * W : 0.76 * W);
  const gy = (sp.gy as number | undefined) ?? (vert ? 0.41 * H : 0.41 * H);
  const countVal = Math.round(lerp(0, num === 94 ? 9900 : 10000, easeOut(clamp(t / Math.min(26, Math.max(12, len * 0.45))))));
  const beaconPulse = 0.4 + 0.6 * Math.sin(t / 10);

  return (
    <g>
      {/* Plane 1: distant low obsidian horizon ridge */}
      <path
        d={`M -600 ${ground} L -180 ${ground - 36} L 220 ${ground - 18} L 680 ${ground - 42} L 1220 ${ground - 22} L 1780 ${ground - 46} L 2500 ${ground} Z`}
        fill="#0F0D22"
        stroke={DARK}
        strokeWidth={3.5}
      />
      <path
        d={`M -180 ${ground - 36} L 220 ${ground - 18} M 680 ${ground - 42} L 1220 ${ground - 22} M 1780 ${ground - 46} L 2180 ${ground - 20}`}
        stroke="#2F3B6E"
        strokeWidth={2.5}
        opacity={0.55}
      />

      {/* Plane 2: tiny pristine galaxy bubble in vast emptiness */}
      <GalaxyBubble
        x={gx}
        y={gy}
        rx={mode === 'faint' ? 68 : 84}
        ry={mode === 'faint' ? 48 : 58}
        t={t}
        seed={40 + num}
        starCount={mode === 'faint' ? 28 : 42}
        o={mode === 'faint' ? 0.72 : 1}
        haloColor={mode === 'barren' ? '#9EE8FF' : mode === 'capsule' ? '#F2B33D' : '#7EB8FF'}
      />

      {/* Mode-specific secondary visual accents */}
      {mode === 'count' ? (
        <g transform={`translate(${gx} ${gy})`}>
          <circle
            cx={0}
            cy={0}
            r={104}
            fill="none"
            stroke={PALETTE.gold}
            strokeWidth={2.5}
            strokeDasharray="8 10"
            strokeDashoffset={-t * 0.6}
            opacity={0.7}
          />
          <BrandChip x={0} y={108} t={t + 4} text={`${num === 94 ? '< ' : ''}${countVal.toLocaleString('en-US')} ★`} color={PALETTE.gold} />
        </g>
      ) : null}

      {mode === 'target' ? (
        <g transform={`translate(${gx} ${gy})`}>
          <circle cx={0} cy={0} r={108 + Math.sin(t / 12) * 4} fill="none" stroke={PALETTE.cyan} strokeWidth={2.5} strokeDasharray="16 10" opacity={0.8} />
          <line x1={-124} y1={0} x2={-96} y2={0} stroke={PALETTE.cyan} strokeWidth={3} />
          <line x1={96} y1={0} x2={124} y2={0} stroke={PALETTE.cyan} strokeWidth={3} />
          <BrandChip x={0} y={108} t={t + 3} text="UMP-DLA-1" color={PALETTE.cyan} />
        </g>
      ) : null}

      {mode === 'capsule' ? (
        <g transform={`translate(${gx} ${gy})`}>
          <ellipse cx={0} cy={0} rx={114} ry={82} fill="none" stroke={PALETTE.gold} strokeWidth={2.8} strokeDasharray="10 8" strokeDashoffset={t * 0.5} opacity={0.75} />
          <BrandChip x={0} y={108} t={t + 4} text="1.1 GYR PURE" color={PALETTE.gold} />
        </g>
      ) : null}

      {mode === 'anomaly' ? (
        <g transform={`translate(${gx} ${gy})`}>
          <path d="M -105 -52 L -105 -78 L -78 -78 M 78 -78 L 105 -78 L 105 -52 M -105 52 L -105 78 L -78 78 M 78 78 L 105 78 L 105 52" fill="none" stroke={PALETTE.orange} strokeWidth={3.5} opacity={0.6 + 0.4 * beaconPulse} />
        </g>
      ) : null}

      {mode === 'barren' ? (
        <g transform={`translate(${gx} ${gy})`}>
          <circle cx={0} cy={0} r={104} fill="none" stroke="#9EE8FF" strokeWidth={2.2} strokeDasharray="5 9" opacity={0.6} />
          <BrandChip x={0} y={108} t={t + 4} text="0 CARBON • 0 PLANETS" color={PALETTE.sky} />
        </g>
      ) : null}

      {mode === 'bloomer' ? (
        <g transform={`translate(${gx} ${gy})`}>
          <circle cx={-20} cy={-8} r={6 + 2 * beaconPulse} fill="#FFFDF5" opacity={0.9} />
          <circle cx={24} cy={10} r={5 + 2 * beaconPulse} fill="#9EE8FF" opacity={0.85} />
        </g>
      ) : null}

      {/* Plane 3: ground plane with pale rim */}
      <GroundPlane y={ground} fill="#141328" rim="#9FB6E8" />
      <g>
        <polygon points={`${W * 0.08},${ground + 24} ${W * 0.1},${ground + 6} ${W * 0.13},${ground + 24}`} fill="#1F1D3A" stroke={DARK} strokeWidth={3.5} />
        <polygon points={`${W * 0.87},${ground + 28} ${W * 0.9},${ground + 4} ${W * 0.93},${ground + 28}`} fill="#1F1D3A" stroke={DARK} strokeWidth={3.5} />
      </g>

      <LightVeil
        id={`${id}veil`}
        lights={[
          [gx, gy, 340],
          [W * 0.46, ground - 150, 470],
        ]}
        o={0.42}
      />
      <Dust t={t} seed={11 + num} x0={0} y0={200} w={W} h={ground - 200} n={16} o={0.32} />
    </g>
  );
};

/** 2. MILKYWAY: huge crowded spiral galaxy with gold core and billions of stars. */
export const MilkyWaySet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const vert = H > W;
  const { num } = parseShotId(id);
  const mode =
    (sp.mode as string | undefined) ??
    ([46, 47, 90].includes(num) ? 'sun' : [15, 35, 59].includes(num) ? 'rich' : [95].includes(num) ? 'contrast' : 'grand');

  if (layer === 'far') {
    return (
      <g>
        <SpaceVoidFar t={t} W={W} H={H} seed={201 + num * 5} starCount={175} starOpacity={0.92} nebulaTint="#2C2157" nebulaOpacity={0.4} />
        <Bokeh seed={209 + num} n={11} x0={0} y0={120} w={W} h={ground - 140} t={t} o={0.14} />
      </g>
    );
  }
  if (layer === 'near') {
    return <EdgeSilhouettesNear t={t} W={W} H={H} ground={ground} kind="rocks" tint="#090614" />;
  }

  const gx = vert ? 0.54 * W : 0.72 * W;
  const gy = vert ? 0.43 * H : 0.41 * H;
  const rx = vert ? 310 : 380;
  const ry = vert ? 150 : 175;

  return (
    <g>
      {/* Plane 1: deep galactic dust horizon ridge */}
      <path
        d={`M -600 ${ground} L 120 ${ground - 46} L 680 ${ground - 28} L 1360 ${ground - 52} L 2400 ${ground} Z`}
        fill="#16112C"
        stroke={DARK}
        strokeWidth={3.5}
      />

      {/* Plane 2: grand spiral Milky Way */}
      <SpiralGalaxyArt x={gx} y={gy} rx={rx} ry={ry} t={t} seed={88 + num} />

      {mode === 'sun' ? (
        <g transform={`translate(${gx - rx * 0.45} ${gy + ry * 0.25})`}>
          <Glow x={0} y={0} r={46} kind="warm" o={0.8} />
          <circle cx={0} cy={0} r={11} fill="#FFD66B" stroke={DARK} strokeWidth={3.5} />
          <circle cx={0} cy={0} r={22 + Math.sin(t / 9) * 3} fill="none" stroke={PALETTE.gold} strokeWidth={2.5} />
          <BrandChip x={0} y={46} t={t + 3} text="OUR SUN" color={PALETTE.gold} />
        </g>
      ) : null}

      {mode === 'rich' ? (
        <g>
          <PeriodicTile x={gx - rx * 0.52} y={gy - ry * 0.55} symbol="C" atomic="6" color={PALETTE.gold} scale={0.78} />
          <PeriodicTile x={gx + rx * 0.48} y={gy - ry * 0.48} symbol="O" atomic="8" color={PALETTE.sky} scale={0.78} />
          <PeriodicTile x={gx + rx * 0.38} y={gy + ry * 0.62} symbol="Fe" atomic="26" color={PALETTE.orange} scale={0.78} />
        </g>
      ) : null}

      {mode === 'contrast' ? (
        <g transform={`translate(${gx - rx * 0.62} ${gy + ry * 0.72})`}>
          <rect x={-110} y={-20} width={220} height={40} rx={10} fill={PALETTE.pill} stroke={DARK} strokeWidth={3.5} />
          <rect x={-95} y={-5} width={165 * easeOut(clamp(t / 18))} height={10} rx={5} fill={PALETTE.gold} />
          <circle cx={88} cy={0} r={3} fill={PALETTE.sky} />
        </g>
      ) : null}

      {/* Plane 3: warm-rimmed ground plane */}
      <GroundPlane y={ground} fill="#1E1838" rim="#F2B33D" />
      <LightVeil
        id={`${id}veil`}
        lights={[
          [gx, gy, 460],
          [W * 0.45, ground - 150, 480],
        ]}
        o={0.34}
      />
      <Dust t={t} seed={22 + num} x0={0} y0={180} w={W} h={ground - 180} n={34} o={0.5} />
    </g>
  );
};

/** 3. STARDUST: C/O/Fe atoms gathering into an abstract glowing stardust nebula helix (no face/body). */
export const StardustSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const vert = H > W;
  const { num } = parseShotId(id);
  const absent = Boolean(sp.absent) || [29, 137, 12].includes(num);

  if (layer === 'far') {
    return <SpaceVoidFar t={t} W={W} H={H} seed={303 + num} starCount={68} starOpacity={0.62} nebulaTint={absent ? '#181430' : '#261D4A'} nebulaOpacity={0.28} />;
  }
  if (layer === 'near') {
    return <EdgeSilhouettesNear t={t} W={W} H={H} ground={ground} kind="wisps" tint="#090714" />;
  }

  const cx = vert ? 0.56 * W : 0.76 * W;
  const cy = vert ? 0.43 * H : 0.43 * H;
  const flow = easeInOut(p);

  return (
    <g>
      {/* Plane 1: soft vertical aurora nebula column */}
      <ellipse cx={cx} cy={cy} rx={vert ? 160 : 190} ry={vert ? 180 : 210} fill={absent ? '#141328' : '#1E1A42'} opacity={0.72} />

      {/* Plane 2: abstract stardust double-helix ribbons + periodic element chips (no head/face/limbs) */}
      <g transform={`translate(${cx} ${cy})`}>
        <Glow x={0} y={0} r={190} kind={absent ? 'cool' : 'warm'} o={absent ? 0.16 : 0.56} />
        {[-1, 1].map((side) => (
          <path
            key={side}
            d={`M ${side * 72} -145 C ${-side * 55} -60, ${side * 65} 40, ${-side * 42} 145`}
            fill="none"
            stroke={absent ? '#3A4668' : side > 0 ? PALETTE.gold : PALETTE.cyan}
            strokeWidth={absent ? 3 : 5}
            strokeDasharray="10 10"
            strokeDashoffset={-t * 1.4 * side}
            opacity={absent ? 0.3 : 0.85}
          />
        ))}
        {/* Swirling element sparks along the stardust vortex */}
        {Array.from({ length: 24 }).map((_, i) => {
          const u = ((i / 24 + t * 0.004) % 1) * 2 - 1;
          const sx = Math.sin(u * 4.2 + i) * (54 * (1 - Math.abs(u) * 0.35));
          const sy = u * 135;
          return (
            <circle
              key={i}
              cx={sx}
              cy={sy}
              r={absent ? 2 : 3.2}
              fill={i % 3 === 0 ? PALETTE.gold : i % 3 === 1 ? PALETTE.sky : PALETTE.orange}
              opacity={absent ? 0.2 : 0.75}
            />
          );
        })}

        {/* Orbiting C, O, Fe periodic tiles spiraling inward */}
        <PeriodicTile
          x={lerp(-150, -110, flow)}
          y={-68 + Math.sin(t / 15) * 8}
          symbol="C"
          atomic="6"
          color={PALETTE.gold}
          dim={absent}
          scale={0.86}
        />
        <PeriodicTile
          x={lerp(150, 112, flow)}
          y={-18 + Math.cos(t / 17) * 8}
          symbol="O"
          atomic="8"
          color={PALETTE.sky}
          dim={absent}
          scale={0.86}
        />
        <PeriodicTile
          x={lerp(-136, -98, flow)}
          y={76 + Math.sin(t / 13 + 1) * 8}
          symbol="Fe"
          atomic="26"
          color={PALETTE.orange}
          dim={absent}
          scale={0.86}
        />

        {absent ? (
          <g>
            <line x1={-60} y1={-60} x2={60} y2={60} stroke={PALETTE.red} strokeWidth={5} strokeLinecap="round" opacity={0.75} />
            <line x1={60} y1={-60} x2={-60} y2={60} stroke={PALETTE.red} strokeWidth={5} strokeLinecap="round" opacity={0.75} />
          </g>
        ) : null}
      </g>

      {/* Plane 3: ground plane */}
      <GroundPlane y={ground} fill="#181530" rim={absent ? '#5E6B94' : '#8FD3FF'} />
      <LightVeil
        id={`${id}veil`}
        lights={[
          [cx, cy, 380],
          [W * 0.45, ground - 150, 460],
        ]}
        o={absent ? 0.55 : 0.36}
      />
      <Dust t={t} seed={33 + num} x0={0} y0={180} w={W} h={ground - 180} n={absent ? 14 : 32} o={0.45} />
    </g>
  );
};

/** 4. PRIMORDIAL: early universe with only H and He drifting in dark primordial gas. */
export const PrimordialSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const vert = H > W;
  const { num } = parseShotId(id);
  const mode = (sp.mode as string | undefined) ?? (num === 28 ? 'missing' : num === 25 ? 'rewind' : num === 52 ? 'question' : 'pure');

  if (layer === 'far') {
    return (
      <SpaceVoidFar
        t={t}
        W={W}
        H={H}
        seed={404 + num}
        starCount={num === 30 ? 8 : 18}
        starOpacity={0.28}
        nebulaTint="#15234A"
        nebulaOpacity={0.24}
      />
    );
  }
  if (layer === 'near') {
    return <EdgeSilhouettesNear t={t} W={W} H={H} ground={ground} kind="wisps" tint="#060712" />;
  }

  const hx = vert ? 0.34 * W : 0.67 * W;
  const hy = vert ? 0.40 * H : 0.37 * H;
  const hex = vert ? 0.68 * W : 0.81 * W;
  const hey = vert ? 0.43 * H : 0.44 * H;
  const bob = Math.sin(t / 18) * 10;

  return (
    <g>
      {/* Plane 1: billowing primordial dark gas ridges */}
      <path
        d={`M -400 ${ground} Q ${W * 0.25} ${ground - 90} ${W * 0.55} ${ground - 35} T ${W + 400} ${ground} Z`}
        fill="#101530"
        stroke={DARK}
        strokeWidth={3.5}
      />

      {/* Plane 2: Hydrogen & Helium ingredient orbs */}
      <g transform={`translate(${hx} ${hy + bob})`}>
        <Glow x={0} y={0} r={115} kind="cool" o={0.62} />
        <circle cx={0} cy={0} r={54} fill="#3FA9F5" stroke={DARK} strokeWidth={4} />
        <circle cx={-16} cy={-16} r={16} fill="#AEE2FF" opacity={0.45} />
        <ellipse cx={0} cy={0} rx={78} ry={22} transform="rotate(-24)" fill="none" stroke="#9AD8FF" strokeWidth={2.5} opacity={0.75} />
        <circle
          cx={Math.cos(t * 0.08) * 72}
          cy={Math.sin(t * 0.08) * 20}
          transform="rotate(-24)"
          r={6}
          fill={PALETTE.cream}
          stroke={DARK}
          strokeWidth={2.5}
        />
        <text y={11} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={36} fill={PALETTE.cream}>
          H
        </text>
      </g>

      <g transform={`translate(${hex} ${hey - bob * 0.8})`}>
        <Glow x={0} y={0} r={96} kind="warm" o={0.5} />
        <circle cx={0} cy={0} r={42} fill="#F2B33D" stroke={DARK} strokeWidth={4} />
        <circle cx={-12} cy={-12} r={12} fill="#FFF0BA" opacity={0.5} />
        <ellipse cx={0} cy={0} rx={64} ry={18} transform="rotate(28)" fill="none" stroke="#FFE29C" strokeWidth={2.5} opacity={0.75} />
        <circle
          cx={Math.cos(-t * 0.09) * 60}
          cy={Math.sin(-t * 0.09) * 16}
          transform="rotate(28)"
          r={5.5}
          fill={PALETTE.cream}
          stroke={DARK}
          strokeWidth={2.5}
        />
        <text y={10} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={30} fill={PALETTE.cream}>
          He
        </text>
      </g>

      {mode === 'missing' ? (
        <g transform={`translate(${(hx + hex) / 2} ${hey + 115})`}>
          <PeriodicTile x={-82} y={0} symbol="C" atomic="6" color={PALETTE.red} dim scale={0.72} />
          <PeriodicTile x={0} y={0} symbol="O" atomic="8" color={PALETTE.red} dim scale={0.72} />
          <PeriodicTile x={82} y={0} symbol="Fe" atomic="26" color={PALETTE.red} dim scale={0.72} />
        </g>
      ) : null}

      {mode === 'rewind' ? (
        <path
          d={`M ${hx - 40} ${hy - 75} A 140 80 0 0 1 ${hex + 35} ${hey - 70}`}
          fill="none"
          stroke={PALETTE.cyan}
          strokeWidth={3.5}
          strokeDasharray="10 10"
          strokeDashoffset={t * 1.5}
          opacity={0.7}
        />
      ) : null}

      {mode === 'question' ? (
        <circle
          cx={(hx + hex) / 2}
          cy={(hy + hey) / 2}
          r={128 + Math.sin(t / 10) * 6}
          fill="none"
          stroke={PALETTE.sky}
          strokeWidth={2.5}
          strokeDasharray="8 10"
          opacity={0.55}
        />
      ) : null}

      {/* Plane 3: primordial ground */}
      <GroundPlane y={ground} fill="#101226" rim="#6EC6FF" />
      <LightVeil
        id={`${id}veil`}
        lights={[
          [hx, hy, 260],
          [hex, hey, 240],
          [W * 0.45, ground - 150, 440],
        ]}
        o={0.44}
      />
      <Dust t={t} seed={44 + num} x0={0} y0={200} w={W} h={ground - 200} n={24} o={0.38} />
    </g>
  );
};

/** 5. COOLING: collapsing gas cloud with heat glow, C/O radiator fins radiating heat, fragmenting or stalled. */
export const CoolingSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const vert = H > W;
  const { num } = parseShotId(id);
  const mode =
    (sp.mode as string | undefined) ??
    ([39, 40].includes(num)
      ? 'hot'
      : [41, 42, 43, 44, 6].includes(num)
        ? 'radiate'
        : num === 45
          ? 'fragment'
          : [50, 99, 101, 102].includes(num)
            ? 'broken'
            : 'squeeze');

  if (layer === 'far') {
    return <SpaceVoidFar t={t} W={W} H={H} seed={505 + num} starCount={46} starOpacity={0.5} nebulaTint={mode === 'hot' || mode === 'broken' ? '#331222' : '#142046'} nebulaOpacity={0.28} />;
  }
  if (layer === 'near') {
    return <EdgeSilhouettesNear t={t} W={W} H={H} ground={ground} kind="wisps" tint="#0A0714" />;
  }

  const cx = vert ? 0.56 * W : 0.75 * W;
  const cy = vert ? 0.41 * H : 0.41 * H;
  const isHot = mode === 'hot' || mode === 'broken';
  const pulse = 1 + 0.05 * Math.sin(t / (isHot ? 5 : 11));
  const waveCycle = (t % 36) / 36;
  const fragSpread = mode === 'fragment' ? easeOut(clamp(p * 1.4)) : 0;

  return (
    <g>
      {/* Plane 1: gravity well halo */}
      <g transform={`translate(${cx} ${cy})`}>
        {[155, 118].map((r, i) => (
          <circle
            key={r}
            cx={0}
            cy={0}
            r={r}
            fill="none"
            stroke={isHot ? '#FF7058' : '#5882CC'}
            strokeWidth={2.5}
            strokeDasharray="10 12"
            strokeDashoffset={(i === 0 ? 1 : -1) * t * 0.7}
            opacity={0.45}
          />
        ))}
      </g>

      {/* Plane 2: collapsing gas cloud + radiator fins / fragmentation */}
      <g transform={`translate(${cx} ${cy})`}>
        <Glow x={0} y={0} r={170} kind={isHot ? 'red' : mode === 'radiate' || mode === 'fragment' ? 'cool' : 'warm'} o={isHot ? 0.85 : 0.6} />

        {mode === 'fragment' ? (
          <g>
            {[
              [-58, -42, 24],
              [62, -36, 22],
              [-48, 48, 20],
              [54, 46, 25],
              [0, -4, 28],
            ].map(([ox, oy, rr], i) => (
              <g key={i} transform={`translate(${ox * fragSpread} ${oy * fragSpread}) scale(${0.92 + 0.08 * Math.sin(t / 7 + i)})`}>
                <Glow x={0} y={0} r={rr * 2.2} kind="cool" o={0.6} />
                <circle cx={0} cy={0} r={rr} fill="#A7D4FF" stroke={DARK} strokeWidth={4} />
                <circle cx={-rr * 0.25} cy={-rr * 0.25} r={rr * 0.35} fill="#FFFDF5" opacity={0.85} />
              </g>
            ))}
          </g>
        ) : (
          <g transform={`scale(${pulse})`}>
            <path
              d="M -78 -10 C -92 -66, -24 -94, 28 -74 C 82 -82, 108 -22, 86 24 C 98 74, 34 96, -16 78 C -72 90, -104 42, -78 -10 Z"
              fill={isHot ? '#D94B38' : mode === 'radiate' ? '#4C84D6' : '#C97B3B'}
              stroke={DARK}
              strokeWidth={4}
            />
            <ellipse cx={0} cy={0} rx={44} ry={34} fill={isHot ? '#FFA66B' : '#9FD4FF'} opacity={0.78} />
          </g>
        )}

        {/* Active C & O radiator fins + outward heat waves */}
        {mode === 'radiate' ? (
          <g>
            {[-1, 1].map((side) => (
              <g key={side} transform={`translate(${side * 104} 0)`}>
                <rect x={-24} y={-32} width={48} height={64} rx={10} fill="#1A244A" stroke={DARK} strokeWidth={4} />
                <line x1={-14} y1={-18} x2={14} y2={-18} stroke={PALETTE.cyan} strokeWidth={3.5} />
                <line x1={-14} y1={0} x2={14} y2={0} stroke={PALETTE.gold} strokeWidth={3.5} />
                <line x1={-14} y1={18} x2={14} y2={18} stroke={PALETTE.cyan} strokeWidth={3.5} />
                <BrandLabel x={0} y={-44} t={t + 5} text={side < 0 ? 'C' : 'O'} size={22} color={side < 0 ? PALETTE.gold : PALETTE.sky} />
                {/* Radiated heat wave pulse */}
                <path
                  d={`M ${side * (32 + waveCycle * 52)} -28 Q ${side * (50 + waveCycle * 52)} 0 ${side * (32 + waveCycle * 52)} 28`}
                  fill="none"
                  stroke={PALETTE.orange}
                  strokeWidth={4}
                  strokeLinecap="round"
                  opacity={1 - waveCycle}
                />
              </g>
            ))}
          </g>
        ) : null}

        {/* Missing / broken radiator slot outline */}
        {mode === 'broken' ? (
          <g>
            {[-104, 104].map((ox, i) => (
              <g key={i} transform={`translate(${ox} 0)`}>
                <rect x={-24} y={-32} width={48} height={64} rx={10} fill="none" stroke={PALETTE.red} strokeWidth={3} strokeDasharray="6 6" opacity={0.85} />
                <line x1={-14} y1={-14} x2={14} y2={14} stroke={PALETTE.red} strokeWidth={3.5} />
                <line x1={14} y1={-14} x2={-14} y2={14} stroke={PALETTE.red} strokeWidth={3.5} />
              </g>
            ))}
          </g>
        ) : null}
      </g>

      {/* Plane 3: ground */}
      <GroundPlane y={ground} fill="#181226" rim={isHot ? '#FF8B61' : '#7BD8FF'} />
      <LightVeil
        id={`${id}veil`}
        lights={[
          [cx, cy, 380],
          [W * 0.45, ground - 150, 460],
        ]}
        o={0.4}
      />
      <Dust t={t} seed={55 + num} x0={0} y0={180} w={W} h={ground - 180} n={26} o={0.45} />
    </g>
  );
};

/** 6. FIRSTSTARS: enormous blue-white first-generation stars igniting, fusion shells, supernova trigger. */
export const FirstStarsSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const vert = H > W;
  const { num } = parseShotId(id);
  const mode =
    (sp.mode as string | undefined) ??
    ([20, 33].includes(num) ? 'fusion' : [49, 51].includes(num) ? 'paradox' : num === 57 ? 'flash' : 'ignite');

  if (layer === 'far') {
    return <SpaceVoidFar t={t} W={W} H={H} seed={606 + num} starCount={24} starOpacity={0.35} nebulaTint="#15244E" nebulaOpacity={0.34} />;
  }
  if (layer === 'near') {
    return <EdgeSilhouettesNear t={t} W={W} H={H} ground={ground} kind="wisps" tint="#080B18" />;
  }

  const cx = vert ? 0.56 * W : 0.74 * W;
  const cy = vert ? 0.40 * H : 0.40 * H;
  const starPulse = 1 + 0.055 * Math.sin(t / (mode === 'flash' ? 4 : 8));
  const stars: [number, number, number][] = [
    [0, 0, vert ? 64 : 74],
    [-112, -32, vert ? 34 : 42],
    [108, 36, vert ? 28 : 36],
  ];

  return (
    <g>
      {/* Plane 1: dark early-universe stellar nursery filament */}
      <path
        d={`M ${cx - 240} ${cy + 65} Q ${cx} ${cy - 95} ${cx + 230} ${cy + 30}`}
        fill="none"
        stroke="#1C2E66"
        strokeWidth={54}
        strokeLinecap="round"
        opacity={0.7}
      />

      {/* Plane 2: blazing blue-white Pop III giants */}
      <g transform={`translate(${cx} ${cy})`}>
        {stars.map(([ox, oy, rr], idx) => (
          <g key={idx} transform={`translate(${ox} ${oy}) scale(${idx === 0 ? starPulse : 1 + 0.04 * Math.sin(t / 7 + idx)})`}>
            <Glow x={0} y={0} r={rr * 2.8} kind="cool" o={0.76} />
            <Rays x={0} y={0} t={t} len={rr * 3.2} n={10} o={0.14} color="#D8EEFF" />
            <circle cx={0} cy={0} r={rr} fill="#BCE2FF" stroke={DARK} strokeWidth={4} />
            <circle cx={0} cy={0} r={rr * 0.62} fill="#EFF7FF" />
            {idx === 0 && mode === 'fusion' ? (
              <g>
                <circle cx={0} cy={0} r={rr * 0.45} fill="none" stroke={PALETTE.gold} strokeWidth={3} strokeDasharray="6 4" />
                <circle cx={0} cy={0} r={rr * 0.24} fill={PALETTE.orange} stroke={DARK} strokeWidth={2.5} />
              </g>
            ) : null}
          </g>
        ))}

        {mode === 'paradox' ? (
          <g>
            <circle cx={0} cy={0} r={126} fill="none" stroke={PALETTE.gold} strokeWidth={3.5} strokeDasharray="12 10" strokeDashoffset={-t * 0.9} opacity={0.85} />
            <BrandChip x={-96} y={96} t={t + 4} text="STARS" color={PALETTE.sky} />
            <BrandChip x={96} y={96} t={t + 6} text="CARBON" color={PALETTE.gold} />
          </g>
        ) : null}

        {mode === 'flash' ? (
          <circle cx={0} cy={0} r={74 + ((t % 28) / 28) * 95} fill="none" stroke="#FFF4C8" strokeWidth={4} opacity={1 - (t % 28) / 28} />
        ) : null}
      </g>

      {/* Plane 3: ground */}
      <GroundPlane y={ground} fill="#10152B" rim="#9ED0FF" />
      <LightVeil
        id={`${id}veil`}
        lights={[
          [cx, cy, 420],
          [W * 0.45, ground - 150, 460],
        ]}
        o={0.38}
      />
      <Dust t={t} seed={66 + num} x0={0} y0={180} w={W} h={ground - 180} n={26} o={0.48} />
    </g>
  );
};

/** 7. POLLUTED: supernova explosions spreading gold/red element ash through gas clouds. */
export const PollutedSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const vert = H > W;
  const { num } = parseShotId(id);
  const spread = (sp.spread as number | undefined) ?? ([58, 65, 66].includes(num) ? 1.25 : 0.95);

  if (layer === 'far') {
    return <SpaceVoidFar t={t} W={W} H={H} seed={707 + num} starCount={72} starOpacity={0.68} nebulaTint="#3B152A" nebulaOpacity={0.38} />;
  }
  if (layer === 'near') {
    return <EdgeSilhouettesNear t={t} W={W} H={H} ground={ground} kind="debris" tint="#0E0712" />;
  }

  const bx = vert ? 0.56 * W : 0.74 * W;
  const by = vert ? 0.43 * H : 0.39 * H;
  const shockR = 46 + ((t % 40) / 40) * 145 * spread;
  const ashBurst = easeOut(clamp(p * 1.2));

  return (
    <g>
      {/* Plane 1: dark crimson/amber ash cloud sheets */}
      <ellipse cx={bx} cy={by} rx={240 * spread} ry={135 * spread} fill="#361428" opacity={0.78} stroke={DARK} strokeWidth={3.5} />

      {/* Plane 2: supernova blast core + spreading gold/red metal debris */}
      <g transform={`translate(${bx} ${by})`}>
        <Glow x={0} y={0} r={210} kind="red" o={0.72} />
        <Glow x={0} y={0} r={130} kind="warm" o={0.75} />
        <circle cx={0} cy={0} r={shockR} fill="none" stroke="#FF8A5C" strokeWidth={4} opacity={1 - (t % 40) / 40} />
        <path
          d="M 0 -58 L 16 -18 L 56 -32 L 24 6 L 62 32 L 16 24 L 8 64 L -12 22 L -56 36 L -24 2 L -58 -28 L -14 -16 Z"
          fill="#FFD166"
          stroke={DARK}
          strokeWidth={4}
          strokeLinejoin="round"
          transform={`scale(${0.92 + 0.08 * Math.sin(t / 5)})`}
        />
        <circle cx={0} cy={0} r={16} fill="#FFF8E2" />

        {/* Spreading heavy-element ash flecks + mini C/O/Fe dots */}
        {Array.from({ length: 18 }).map((_, i) => {
          const ang = (i / 18) * Math.PI * 2 + 0.2;
          const dist = (68 + (i % 3) * 42) * spread * (0.65 + 0.35 * ashBurst) + (t % 30) * 0.6;
          const ax = Math.cos(ang) * dist;
          const ay = Math.sin(ang) * dist * 0.72;
          const col = i % 3 === 0 ? PALETTE.gold : i % 3 === 1 ? PALETTE.orange : PALETTE.red;
          return <circle key={i} cx={ax} cy={ay} r={5 + (i % 3) * 2} fill={col} stroke={DARK} strokeWidth={2.5} />;
        })}
      </g>

      {/* Plane 3: ground */}
      <GroundPlane y={ground} fill="#1C1124" rim="#FF9666" />
      <LightVeil
        id={`${id}veil`}
        lights={[
          [bx, by, 420],
          [W * 0.45, ground - 150, 460],
        ]}
        o={0.36}
      />
      <Dust t={t} seed={77 + num} x0={0} y0={180} w={W} h={ground - 180} n={36} o={0.55} />
    </g>
  );
};
