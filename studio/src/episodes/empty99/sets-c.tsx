import React from 'react';
import { clamp, easeInOut, easeOut, rnd } from '../../engine/anim';
import { Glow, Cone } from '../../engine/light';
import { GroundPlane, PALETTE, BrandChip, FONTS } from '../../brand';
import type { SetProps } from './render';
import {
  C, INK, layout, variantOf, FarDusk, FarDawn, FarStage, FarOcean, FullSky,
  OceanPlane, CityCluster, IslandSlab, NearSparks, NearCornerFrame, StageAtmosphere,
} from './sets-shared';
import { TownHouse, StreetLamp, PieDiagram } from './sets-widgets';

export const SETS_C: Record<string, React.FC<SetProps>> = {
  stitchland: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarOcean id={id} W={W} H={H} ground={ground} t={t} seed={401} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="waves" />;
    const merge = easeInOut(p);
    const patches = [
      { dx: -165, dy: -32, d: 'M -62 -46 L 54 -56 L 68 38 L -48 48 Z', c: '#2D7D6E' },
      { dx: -25, dy: -45, d: 'M -58 -42 L 62 -36 L 52 54 L -64 40 Z', c: '#2A637D' },
      { dx: 135, dy: -22, d: 'M -66 -46 L 60 -52 L 68 42 L -56 46 Z', c: '#368C76' },
      { dx: -65, dy: 55, d: 'M -70 -38 L 58 -44 L 66 44 L -60 36 Z', c: '#2F826C' },
      { dx: 82, dy: 58, d: 'M -60 -42 L 68 -36 L 58 48 L -66 36 Z', c: '#316E88' },
    ];
    return (
      <g>
        <OceanPlane y={ground + 16} W={W} t={t} seed={402} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          {patches.map((pt, i) => (
            <g key={i} transform={`translate(${pt.dx * (1 - merge * 0.56)} ${pt.dy * (1 - merge * 0.56)})`}>
              <path d={pt.d} fill={pt.c} stroke={C.grainGold} strokeWidth={4} strokeDasharray={merge > 0.45 ? '10 6' : undefined} strokeLinejoin="round" />
              <circle cx={0} cy={0} r={7} fill={C.windowWarm} stroke={INK} strokeWidth={2.5} />
            </g>
          ))}
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  citycontinent: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FullSky id={id} W={W} H={H} top="#060714" mid="#0B1836" bottom="#184375" horizon={ground} t={t} seed={411} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="stars" />;
    return (
      <g>
        <OceanPlane y={ground + 20} W={W} t={t} seed={412} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs * (v.vIdx === 1 ? 1.15 : 1)})`}>
          <Glow x={0} y={0} r={250} kind="warm" o={0.45} />
          <path d="M -180 -28 L -85 -98 L 45 -104 L 165 -42 L 188 45 L 92 98 L -68 88 L -175 34 Z" fill="#1F2E4A" stroke={C.grainGold} strokeWidth={4.5} strokeLinejoin="round" />
          <CityCluster x={-52} y={24} t={t} seed={11} count={5} maxH={110} scale={0.75} />
          <CityCluster x={58} y={32} t={t} seed={14} count={5} maxH={120} scale={0.78} />
          <BrandChip x={0} y={132} t={t + 4} text="CITY CONTINENT" color={PALETTE.gold} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} />
      </g>
    );
  },

  neighbours: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarDawn id={id} W={W} H={H} ground={ground} t={t} seed={421} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="crates" />;
    const gap = vert ? W * 0.25 : W * 0.22;
    return (
      <g>
        <GroundPlane y={ground} fill={C.pavement} rim={PALETTE.cream} />
        <TownHouse x={cx - gap} y={ground} w={116} h={168} t={t} seed={1} wallColor="#5C363B" roofColor="#A84A3A" />
        <TownHouse x={cx + gap} y={ground} w={116} h={162} t={t} seed={2} wallColor="#2E4E5C" roofColor="#27827B" />
        {/* Two opposing country signposts inches apart */}
        <g transform={`translate(${cx} ${ground})`}>
          <line x1={-16} y1={0} x2={-16} y2={-136} stroke={INK} strokeWidth={5} />
          <rect x={-76} y={-132} width={64} height={26} rx={5} fill="#C94B4B" stroke={INK} strokeWidth={3.5} />
          <line x1={16} y1={0} x2={16} y2={-136} stroke={INK} strokeWidth={5} />
          <rect x={12} y={-110} width={64} height={26} rx={5} fill="#3687B8" stroke={INK} strokeWidth={3.5} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 110, 560]]} veil={0.2 + v.phase * 0.04} />
      </g>
    );
  },

  borderstreet: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarDusk id={id} W={W} H={H} ground={ground} t={t} seed={431} alert={v.vIdx === 1 || v.alert} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="edge" />;
    const span = vert ? W * 0.28 : W * 0.24;
    const lineCol = v.vIdx === 1 ? C.alarmRed : C.grainGold;
    return (
      <g>
        <GroundPlane y={ground} fill={C.asphalt} rim={PALETTE.cream} />
        <TownHouse x={cx - span} y={ground} w={104} h={150} t={t} seed={3} />
        <TownHouse x={cx + span} y={ground} w={104} h={150} t={t} seed={4} wallColor="#3D4C66" />
        {/* Painted border line across street */}
        <line x1={cx} y1={ground - 8} x2={cx} y2={ground + 260} stroke={lineCol} strokeWidth={10} strokeDasharray="18 14" />
        <Glow x={cx} y={ground + 10} r={140} kind={v.vIdx === 1 ? 'red' : 'warm'} o={0.45} />
        <StreetLamp x={cx - span * 0.48} y={ground} h={200} t={t} />
        <StreetLamp x={cx + span * 0.48} y={ground} h={200} t={t} alert={v.vIdx === 1} />
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 100, 560]]} />
      </g>
    );
  },

  londonmeet: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarDusk id={id} W={W} H={H} ground={ground} t={t} seed={441} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="rooftops" />;
    const ox = vert ? W * 0.24 : W * 0.22;
    return (
      <g>
        <GroundPlane y={ground} fill={C.pavement} rim={PALETTE.cream} />
        {/* Left: stylized clock tower (London) */}
        <g transform={`translate(${cx - ox} ${ground})`}>
          <rect x={-26} y={-230} width={52} height={230} fill="#463E59" stroke={INK} strokeWidth={4} />
          <polygon points="-32,-230 0,-305 32,-230" fill="#2E364D" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <circle cx={0} cy={-196} r={16} fill={C.windowWarm} stroke={INK} strokeWidth={3} />
          <Glow x={0} y={-196} r={90} kind="warm" o={0.5} />
        </g>
        {/* Right: unfamiliar megacity / pagoda towers */}
        <CityCluster x={cx + ox} y={ground} t={t} seed={77} count={4} maxH={265} scale={1.0} />
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 150, 580]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  walkdist: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx, heroY } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarDawn id={id} W={W} H={H} ground={ground} t={t} seed={451} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="edge" />;
    const span = vert ? W * 0.28 : W * 0.28;
    return (
      <g>
        <GroundPlane y={ground} fill={C.pavement} rim={C.windowCyan} />
        <CityCluster x={cx - span} y={ground} t={t} seed={19} count={4} maxH={185} scale={0.85} />
        <CityCluster x={cx + span} y={ground} t={t} seed={22} count={4} maxH={195} scale={0.85} />
        {/* Animated dotted walking trail */}
        <path
          d={`M ${cx - span + 60} ${heroY + 30} Q ${cx} ${heroY - 80} ${cx + span - 60} ${heroY + 30}`}
          fill="none"
          stroke={C.grainGold}
          strokeWidth={6}
          strokeDasharray="14 14"
          strokeDashoffset={-(t * 2.5) % 28}
        />
        <BrandChip x={cx} y={heroY - 62} t={t + 4} text="WALKING DISTANCE" color={PALETTE.gold} />
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 420]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  eightbillion: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={461} />;
    if (layer === 'near') return <NearSparks W={W} H={H} t={t} seed={462} color={C.grainGold} />;
    const val = Math.round(8000000000 * easeOut(clamp(p * 1.3)));
    return (
      <g>
        <GroundPlane y={ground} fill="#111224" rim={C.grainGold} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          <Glow x={0} y={0} r={260} kind="warm" o={0.45} />
          {Array.from({ length: 90 }).map((_, i) => {
            const px = (rnd(51, i) - 0.5) * 420;
            const py = (rnd(53, i) - 0.5) * 180;
            return <circle key={i} cx={px} cy={py} r={3.5 + Math.sin(t / 10 + i) * 1.2} fill={i % 4 === 0 ? C.windowCyan : C.grainGold} opacity={0.75} />;
          })}
          <rect x={-215} y={-46} width={430} height={92} rx={18} fill="#141226" stroke={C.grainGold} strokeWidth={4} />
          <text y={16} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={42} fill={PALETTE.gold}>
            {val.toLocaleString()}
          </text>
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 500], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  urban58: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={471} />;
    if (layer === 'near') return <NearSparks W={W} H={H} t={t} seed={472} color={C.windowCyan} />;
    return (
      <g>
        <GroundPlane y={ground} fill="#101526" rim={C.windowCyan} />
        <PieDiagram
          cx={cx}
          cy={heroY}
          r={136 * hs}
          t={t}
          p={p}
          donut={0.56}
          centerText="58%"
          centerSub="URBAN"
          slices={[
            { frac: 0.58, color: C.windowCyan, pop: true },
            { frac: 0.42, color: '#222845' },
          ]}
        />
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  crowdstreet: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarDusk id={id} W={W} H={H} ground={ground} t={t} seed={481} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="crates" />;
    const w = vert ? W * 0.85 : W * 0.78;
    return (
      <g>
        <GroundPlane y={ground} fill={C.asphalt} rim={C.grainGold} />
        <TownHouse x={cx - w * 0.34} y={ground} w={118} h={184} t={t} seed={7} />
        <TownHouse x={cx + w * 0.34} y={ground} w={118} h={184} t={t} seed={9} wallColor="#3D3154" />
        {/* Warm market stalls & glowing festoon lights */}
        {[-w * 0.16, w * 0.16].map((sx, i) => (
          <g key={i} transform={`translate(${cx + sx} ${ground})`}>
            <rect x={-54} y={-88} width={108} height={88} fill="#2A2644" stroke={INK} strokeWidth={4} />
            <polygon points="-62,-88 62,-88 52,-116 -52,-116" fill={i === 0 ? C.alarmRed : C.grainGold} stroke={INK} strokeWidth={4} />
            <Glow x={0} y={-68} r={95} kind="warm" o={0.55} />
          </g>
        ))}
        <StreetLamp x={cx} y={ground} h={215} t={t} />
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 120, 620]]} veil={0.18 + v.phase * 0.04} />
      </g>
    );
  },

  walkborder: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarDawn id={id} W={W} H={H} ground={ground} t={t} seed={491} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="grass" />;
    return (
      <g>
        <GroundPlane y={ground} fill={C.pavement} rim={C.landRim} />
        {/* Border archway spanning footpath */}
        <g transform={`translate(${cx} ${ground})`}>
          <rect x={-110} y={-230} width={22} height={230} fill="#3A3859" stroke={INK} strokeWidth={4} />
          <rect x={88} y={-230} width={22} height={230} fill="#3A3859" stroke={INK} strokeWidth={4} />
          <rect x={-124} y={-268} width={248} height={46} rx={10} fill="#212540" stroke={INK} strokeWidth={4} />
          <text y={-236} textAnchor="middle" fontFamily={FONTS.ui} fontSize={24} fill={PALETTE.gold}>
            BORDER
          </text>
          <Glow x={0} y={-245} r={140} kind="warm" o={0.4} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 460], [cx, ground - 120, 420]]} veil={0.2 + v.phase * 0.04} />
      </g>
    );
  },

  trapdoor: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={501} glowColor="#361020" />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="edge" />;
    const open = easeInOut(clamp(p * 1.2));
    return (
      <g>
        <GroundPlane y={ground} fill="#140F20" rim={C.alarmRed} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          <Glow x={0} y={40} r={220} kind="red" o={0.45} />
          <CityCluster x={0} y={-35} t={t} seed={8} count={5} maxH={110} scale={0.75} alert />
          {/* Hinged trapdoor opening downward */}
          <rect x={-165} y={-35} width={330} height={24} rx={6} fill="#363252" stroke={INK} strokeWidth={4} />
          <g transform={`translate(-85 -11) rotate(${open * 58})`}>
            <rect x={0} y={0} width={170} height={18} rx={4} fill={C.alarmRed} stroke={INK} strokeWidth={4} />
          </g>
          {/* Empty plate revealed below */}
          <g transform="translate(0 92)" opacity={clamp(open * 1.4)}>
            <ellipse cx={0} cy={0} rx={62} ry={22} fill={PALETTE.cream} stroke={INK} strokeWidth={4} />
            <ellipse cx={0} cy={2} rx={40} ry={13} fill="#D6CCBE" />
          </g>
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.25 + v.phase * 0.04} />
      </g>
    );
  },

  nodinner: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={511} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="crates" />;
    const sway = Math.sin(t / 18) * 3;
    return (
      <g>
        <GroundPlane y={ground} fill="#141122" rim={PALETTE.cream} />
        {/* Bare kitchen table & empty plate */}
        <g transform={`translate(${cx} ${ground})`}>
          <rect x={-190} y={-88} width={380} height={22} rx={6} fill="#5C3D31" stroke={INK} strokeWidth={4} />
          <rect x={-160} y={-66} width={20} height={66} fill="#3D2720" stroke={INK} strokeWidth={4} />
          <rect x={140} y={-66} width={20} height={66} fill="#3D2720" stroke={INK} strokeWidth={4} />
          <ellipse cx={0} cy={-94} rx={58} ry={14} fill={PALETTE.cream} stroke={INK} strokeWidth={4} />
        </g>
        {/* Overhead swaying pendant cone */}
        <g transform={`translate(${cx} ${heroY - 140}) rotate(${sway})`}>
          <line x1={0} y1={-300} x2={0} y2={0} stroke={INK} strokeWidth={4} />
          <polygon points="-36,24 36,24 18,0 -18,0" fill="#2E2A45" stroke={INK} strokeWidth={4} />
          <Cone d="M -32 24 L 32 24 L 190 420 L -190 420 Z" o={0.25} />
          <Glow x={0} y={24} r={120} kind="warm" o={0.5} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 110, 440]]} veil={0.32 + v.phase * 0.04} />
      </g>
    );
  },

  wheatfields: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarDawn id={id} W={W} H={H} ground={ground} t={t} seed={521} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="wheat" />;
    const span = vert ? W * 0.42 : W * 0.42;
    return (
      <g>
        <GroundPlane y={ground} fill="#3B6E47" rim={C.grainGold} />
        {/* Golden wheat terrace + emerald rice paddies */}
        <path d={`M -300 ${ground} Q ${cx - span * 0.4} ${ground - 70} ${cx} ${ground - 20} L ${cx} ${ground} Z`} fill="#C48F2D" stroke={INK} strokeWidth={4} />
        <path d={`M ${cx} ${ground} Q ${cx + span * 0.5} ${ground - 60} ${W + 300} ${ground} Z`} fill="#2E8F64" stroke={INK} strokeWidth={4} />
        {Array.from({ length: 18 }).map((_, i) => {
          const sx = cx - span + i * 24;
          const sw = Math.sin(t / 13 + i) * 5;
          return <line key={i} x1={sx} y1={ground - 12} x2={sx + sw} y2={ground - 58} stroke={C.grainWarm} strokeWidth={3.5} strokeLinecap="round" />;
        })}
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 80, 580]]} veil={0.18 + v.phase * 0.04} />
      </g>
    );
  },

  fieldsgone: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FullSky id={id} W={W} H={H} top="#131926" mid="#2E3C52" bottom="#596E87" horizon={ground} t={t} seed={531} starO={0.3} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="waves" />;
    return (
      <g>
        <OceanPlane y={ground + 8} W={W} t={t} seed={532} />
        <IslandSlab x={W * 0.16} y={ground} w={360} surfaceColor={C.pavement} />
        <CityCluster x={W * 0.14} y={ground} t={t} seed={34} count={4} maxH={160} scale={0.8} />
        {/* Faint ghost grid lines where fields used to sit */}
        {Array.from({ length: 6 }).map((_, i) => (
          <line key={i} x1={W * 0.34 + i * 95} y1={ground + 14} x2={W * 0.3 + i * 115} y2={ground + 140} stroke={C.waterPale} strokeWidth={2} strokeDasharray="8 10" opacity={0.28} />
        ))}
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 80, 540]]} veil={0.24 + v.phase * 0.04} />
      </g>
    );
  },

  cropgone: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { cx, heroY } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarDusk id={id} W={W} H={H} ground={ground} t={t} seed={541} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="rocks" />;
    const lift = easeInOut(p);
    return (
      <g>
        <OceanPlane y={ground + 10} W={W} t={t} seed={542} dark />
        {Array.from({ length: 14 }).map((_, i) => {
          const rx = W * 0.18 + i * (W * 0.64 / 13);
          const dy = lift * (60 + (i % 4) * 35) + Math.sin(t / 10 + i) * 6;
          return (
            <g key={i} transform={`translate(${rx} ${ground - 20 - dy})`} opacity={clamp(1 - lift * 0.85)}>
              <line x1={0} y1={0} x2={0} y2={-48} stroke={C.landGreen} strokeWidth={4} strokeLinecap="round" />
              <circle cx={0} cy={-54} r={7} fill={C.grainGold} stroke={INK} strokeWidth={2.5} />
            </g>
          );
        })}
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 440], [cx, ground - 80, 420]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },
};
