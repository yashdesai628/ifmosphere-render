import React from 'react';
import { clamp, easeInOut, backOut } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { GroundPlane, PALETTE, BrandChip, FONTS } from '../../brand';
import type { SetProps } from './render';
import {
  C, INK, layout, variantOf, FarNight, FarDawn, FarStage, FarOcean, FullSky,
  OceanPlane, CityCluster, IslandSlab, NearSparks, NearCornerFrame, StageAtmosphere,
} from './sets-shared';
import { TownHouse, RainStreaks } from './sets-widgets';

export const SETS_F: Record<string, React.FC<SetProps>> = {
  rainroof: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FullSky id={id} W={W} H={H} top="#091224" mid="#152947" bottom="#2B4E75" horizon={ground} t={t} seed={1001} starO={0.15} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="rooftops" />;
    const span = vert ? W * 0.28 : W * 0.28;
    return (
      <g>
        <GroundPlane y={ground} fill="#1E253B" rim={C.waterPale} />
        <TownHouse x={cx - span} y={ground} w={120} h={160} t={t} seed={4} />
        <TownHouse x={cx + span} y={ground} w={120} h={172} t={t} seed={7} />
        <RainStreaks x0={-200} y0={-200} w={W + 400} h={ground + 240} t={t} n={55} seed={1002} />
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 110, 560]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  raincatch: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FullSky id={id} W={W} H={H} top="#0A1429" mid="#172D4F" bottom="#325985" horizon={ground} t={t} seed={1011} starO={0.2} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="crates" />;
    const span = vert ? W * 0.24 : W * 0.24;
    const fill = 0.5 + 0.35 * Math.sin(t / 18);
    return (
      <g>
        <GroundPlane y={ground} fill="#1F2840" rim={C.waterBlue} />
        <RainStreaks x0={-100} y0={-200} w={W + 200} h={ground + 180} t={t} n={45} seed={1012} />
        {[-span, span].map((bx, i) => (
          <g key={i} transform={`translate(${cx + bx} ${ground})`}>
            {/* Collection barrel + funnel */}
            <rect x={-38} y={-95} width={76} height={95} rx={8} fill="#253A5C" stroke={INK} strokeWidth={4} />
            <rect x={-32} y={-90 + 82 * (1 - fill)} width={64} height={82 * fill} rx={4} fill={C.waterBlue} />
            <polygon points="-58,-135 58,-135 22,-95 -22,-95" fill="#5D7496" stroke={INK} strokeWidth={4} />
            <Glow x={0} y={-60} r={90} kind="cool" o={0.35} />
          </g>
        ))}
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 100, 560]]} veil={0.2 + v.phase * 0.04} />
      </g>
    );
  },

  powerstay: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarNight id={id} W={W} H={H} ground={ground} t={t} seed={1021} warm />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="rooftops" />;
    const ox = vert ? W * 0.25 : W * 0.24;
    return (
      <g>
        <GroundPlane y={ground} fill="#1C1D30" rim={C.grainGold} />
        {[-ox, ox].map((tx, i) => (
          <g key={i} transform={`translate(${cx + tx} ${ground})`}>
            <path d="M -68 0 Q -42 -120 -46 -220 L 46 -220 Q 42 -120 68 0 Z" fill="#3B3D59" stroke={INK} strokeWidth={4} />
            <ellipse cx={0} cy={-220} rx={46} ry={10} fill="#25263B" stroke={INK} strokeWidth={3.5} />
            {/* Rising steam puffs */}
            {[0, 1, 2].map((s) => (
              <circle
                key={s}
                cx={Math.sin(t / 15 + s + i) * 14}
                cy={-245 - ((t * 1.4 + s * 35) % 90)}
                r={18 + s * 6}
                fill="#D6E4FF"
                opacity={0.26 * (1 - ((t * 1.4 + s * 35) % 90) / 90)}
              />
            ))}
            <Glow x={0} y={-80} r={110} kind="warm" o={0.38} />
          </g>
        ))}
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 130, 560]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  minegone: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarNight id={id} W={W} H={H} ground={ground} t={t} seed={1031} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="rocks" />;
    const fade = easeInOut(p);
    return (
      <g>
        <OceanPlane y={ground + 14} W={W} t={t} seed={1032} dark />
        {/* Dissolving coal mine headframe & fuel tank */}
        <g transform={`translate(${cx + 120} ${ground})`} opacity={1 - fade * 0.85}>
          <path d="M -85 0 L -35 -165 L 35 -165 L 85 0 Z" fill="#3B313B" stroke={INK} strokeWidth={4} />
          <circle cx={0} cy={-165} r={24} fill="none" stroke={C.grainGold} strokeWidth={5} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 90, 520]]} veil={0.24 + v.phase * 0.04} />
      </g>
    );
  },

  solarroof: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FullSky id={id} W={W} H={H} top="#132D59" mid="#2E5F9E" bottom="#E8AF5A" horizon={ground} t={t} seed={1041} sun={{ x: W * 0.78, y: ground * 0.38, r: 48 }} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="solar" />;
    const span = vert ? W * 0.25 : W * 0.26;
    return (
      <g>
        <GroundPlane y={ground} fill="#253252" rim={C.windowCyan} />
        {[-span, 0, span].map((px, i) => (
          <g key={i} transform={`translate(${cx + px} ${ground})`}>
            <rect x={-72} y={-85} width={144} height={85} fill="#2F334F" stroke={INK} strokeWidth={4} />
            <polygon points="-82,-85 82,-85 62,-142 -62,-142" fill="#1C579C" stroke={INK} strokeWidth={4} />
            <line x1={-40} y1={-140} x2={-50} y2={-87} stroke="#9AD6FF" strokeWidth={2.5} opacity={0.7} />
            <line x1={0} y1={-140} x2={0} y2={-87} stroke="#9AD6FF" strokeWidth={2.5} opacity={0.7} />
            <line x1={40} y1={-140} x2={50} y2={-87} stroke="#9AD6FF" strokeWidth={2.5} opacity={0.7} />
            <Glow x={0} y={-115} r={95} kind="cool" o={0.4 + 0.15 * Math.sin(t / 12 + i)} />
          </g>
        ))}
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 110, 580]]} veil={0.18 + v.phase * 0.04} />
      </g>
    );
  },

  roofinfra: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarDawn id={id} W={W} H={H} ground={ground} t={t} seed={1051} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="rooftops" />;
    const span = vert ? W * 0.28 : W * 0.28;
    const rot = t * 2.5;
    return (
      <g>
        <GroundPlane y={ground} fill="#252840" rim={C.landRim} />
        <TownHouse x={cx - span} y={ground} w={118} h={148} t={t} seed={11} />
        <TownHouse x={cx + span} y={ground} w={118} h={148} t={t} seed={12} />
        {/* Spinning roof wind turbine + garden + tank */}
        <g transform={`translate(${cx - span} ${ground - 185})`}>
          <line x1={0} y1={35} x2={0} y2={-35} stroke={INK} strokeWidth={5} />
          <g transform={`translate(0 -35) rotate(${rot})`}>
            {[0, 120, 240].map((a) => (
              <polygon key={a} transform={`rotate(${a})`} points="-4,0 0,-36 4,0" fill={PALETTE.cream} stroke={INK} strokeWidth={2.5} />
            ))}
          </g>
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 120, 560]]} veil={0.2 + v.phase * 0.04} />
      </g>
    );
  },

  engineering: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FullSky id={id} W={W} H={H} top="#061224" mid="#0B2242" bottom="#123866" horizon={ground} t={t} seed={1061} starO={0.2} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="edge" />;
    return (
      <g>
        <GroundPlane y={ground} fill="#0A1B33" rim={C.windowCyan} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          <Glow x={0} y={0} r={240} kind="cool" o={0.45} />
          <rect x={-210} y={-110} width={420} height={220} rx={16} fill="#081A33" stroke={C.windowCyan} strokeWidth={4} />
          {[-72, 72].map((gx, i) => (
            <g key={i} transform={`translate(${gx} 0) rotate(${t * (i === 0 ? 1.5 : -1.5)})`}>
              <circle r={52} fill="none" stroke={C.windowCyan} strokeWidth={8} strokeDasharray="16 12" />
              <circle r={22} fill="#143A66" stroke={C.grainGold} strokeWidth={4} />
            </g>
          ))}
          <BrandChip x={0} y={136} t={t + 4} text="CITY ENGINEERING" color={PALETTE.cyan} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.2 + v.phase * 0.04} />
      </g>
    );
  },

  growquestion: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarDawn id={id} W={W} H={H} ground={ground} t={t} seed={1071} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="rooftops" />;
    return (
      <g>
        <OceanPlane y={ground + 16} W={W} t={t} seed={1072} dark />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          <Glow x={0} y={-15} r={220} kind="cool" o={0.42} />
          <CityCluster x={0} y={76} t={t} seed={42} count={5} maxH={88} scale={0.75} />
          {/* Sprout curling into question mark */}
          <path d="M 0 12 L 0 -55 Q 0 -92 34 -92 Q 62 -92 62 -65 Q 62 -40 28 -36" fill="none" stroke={C.landRim} strokeWidth={10} strokeLinecap="round" />
          <ellipse cx={-26} cy={-24} rx={24} ry={12} transform="rotate(-25 -26 -24)" fill={C.landGreen} stroke={INK} strokeWidth={3.5} />
          <circle cx={28} cy={-14} r={7} fill={C.landRim} stroke={INK} strokeWidth={3} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  roofgarden: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarDawn id={id} W={W} H={H} ground={ground} t={t} seed={1081} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="crates" />;
    const span = vert ? W * 0.25 : W * 0.25;
    return (
      <g>
        <GroundPlane y={ground} fill="#2B2E47" rim={C.landRim} />
        {[-span, 0, span].map((px, i) => (
          <g key={i} transform={`translate(${cx + px} ${ground})`}>
            <rect x={-74} y={-46} width={148} height={46} rx={6} fill="#6E4B3A" stroke={INK} strokeWidth={4} />
            {[-42, 0, 42].map((gx, j) => (
              <circle key={j} cx={gx} cy={-56 + Math.sin(t / 12 + j) * 2} r={18} fill={C.landGreen} stroke={INK} strokeWidth={3.5} />
            ))}
          </g>
        ))}
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 90, 560]]} veil={0.2 + v.phase * 0.04} />
      </g>
    );
  },

  verticalfarm: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarNight id={id} W={W} H={H} ground={ground} t={t} seed={1091} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="rooftops" />;
    return (
      <g>
        <GroundPlane y={ground} fill={C.asphalt} rim="#EB72FF" />
        <g transform={`translate(${cx} ${heroY}) scale(${hs * backOut(clamp(t / 7))})`}>
          <Glow x={0} y={0} r={240} kind="warm" o={0.45} />
          <rect x={-96} y={-135} width={192} height={270} rx={12} fill="#1E2542" stroke={INK} strokeWidth={4} />
          {Array.from({ length: 5 }).map((_, tier) => {
            const sy = -104 + tier * 50;
            return (
              <g key={tier}>
                <rect x={-78} y={sy} width={156} height={34} rx={5} fill="#131930" stroke={INK} strokeWidth={3} />
                <line x1={-70} y1={sy + 6} x2={70} y2={sy + 6} stroke="#F075FF" strokeWidth={4} opacity={0.7 + 0.3 * Math.sin(t / 8 + tier)} />
                <rect x={-66} y={sy + 18} width={132} height={11} rx={3} fill={C.landGreen} />
              </g>
            );
          })}
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  caloriearea: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={1101} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="edge" />;
    return (
      <g>
        <GroundPlane y={ground} fill="#141326" rim={C.grainGold} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          <Glow x={85} y={0} r={200} kind="warm" o={0.42} />
          <ellipse cx={-135} cy={0} rx={58} ry={22} fill={PALETTE.cream} stroke={INK} strokeWidth={4} />
          <text x={-45} y={10} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={36} fill={PALETTE.gold}>
            =
          </text>
          <rect x={15} y={-88} width={176} height={176} rx={12} fill="#87631D" stroke={C.grainGold} strokeWidth={4} />
          {[-44, 0, 44].map((o, i) => (
            <line key={i} x1={15} y1={o} x2={191} y2={o} stroke={C.grainWarm} strokeWidth={2.5} opacity={0.55} />
          ))}
          <BrandChip x={103} y={114} t={t + 4} text="NEEDS AREA" color={PALETTE.gold} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  stomachs: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={1111} />;
    if (layer === 'near') return <NearSparks W={W} H={H} t={t} seed={1112} color={PALETTE.cream} />;
    return (
      <g>
        <GroundPlane y={ground} fill="#141326" rim={PALETTE.cream} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          {Array.from({ length: 18 }).map((_, i) => {
            const px = ((i % 6) - 2.5) * 68;
            const py = (Math.floor(i / 6) - 1) * 56;
            const pulse = 0.85 + 0.15 * Math.sin(t / 10 + i);
            return (
              <ellipse key={i} cx={px} cy={py} rx={22 * pulse} ry={9 * pulse} fill={PALETTE.cream} stroke={INK} strokeWidth={3} />
            );
          })}
          <BrandChip x={0} y={120} t={t + 4} text="8B STOMACHS" color={PALETTE.gold} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  oceanedge: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarOcean id={id} W={W} H={H} ground={ground} t={t} seed={1121} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="waves" />;
    const iw = vert ? W * 0.78 : W * 0.56;
    return (
      <g>
        <OceanPlane y={ground + 16} W={W} t={t} seed={1122} />
        <IslandSlab x={cx} y={ground} w={iw} surfaceColor={C.pavement} rimColor={C.waterPale} />
        <CityCluster x={cx} y={ground} t={t} seed={66} count={6} maxH={225} scale={0.95} />
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 120, 560]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  fishlifeline: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarOcean id={id} W={W} H={H} ground={ground} t={t} seed={1131} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="waves" />;
    const bob = Math.sin(t / 13) * 5;
    return (
      <g>
        <OceanPlane y={ground + 8} W={W} t={t} seed={1132} />
        {/* Fishing trawler & green seaweed raft */}
        <g transform={`translate(${cx - 110} ${ground + 6 + bob})`}>
          <path d="M -78 0 L 82 0 L 60 32 L -60 32 Z" fill="#327A8E" stroke={INK} strokeWidth={4} />
          <rect x={-20} y={-36} width={44} height={36} fill={PALETTE.cream} stroke={INK} strokeWidth={4} />
          <line x1={38} y1={-46} x2={75} y2={20} stroke={C.grainGold} strokeWidth={4} />
          <Glow x={0} y={-35} r={90} kind="warm" o={0.45} />
        </g>
        <g transform={`translate(${cx + 150} ${ground + 10 - bob})`}>
          <rect x={-88} y={-8} width={176} height={18} rx={6} fill={C.landGreen} stroke={INK} strokeWidth={4} />
          {[-50, 0, 50].map((kx, i) => (
            <path key={i} d={`M ${kx} 10 Q ${kx + 12} 45 ${kx - 6} 85`} fill="none" stroke="#4FD696" strokeWidth={6} strokeLinecap="round" />
          ))}
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY + 60, 540]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  floatfarm: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { vert, cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarOcean id={id} W={W} H={H} ground={ground} t={t} seed={1141} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="waves" />;
    const spread = backOut(clamp(p * 1.2 + (v.vIdx % 2) * 0.25));
    const step = vert ? 140 : 175;
    return (
      <g>
        <OceanPlane y={ground + 8} W={W} t={t} seed={1142} />
        {[-1, 0, 1].map((idx, i) => (
          <g key={i} transform={`translate(${cx + idx * step * spread} ${ground - 2 + Math.sin(t / 13 + i) * 4})`}>
            <polygon points="-68,14 68,14 54,-10 -54,-10" fill="#2E7D64" stroke={INK} strokeWidth={4} />
            <path d="M -46 -10 Q 0 -58 46 -10 Z" fill="#63C7E8" opacity={0.65} stroke={INK} strokeWidth={3.5} />
            <Glow x={0} y={-24} r={85} kind="cool" o={0.35} />
          </g>
        ))}
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 60, 560]]} />
      </g>
    );
  },
};
