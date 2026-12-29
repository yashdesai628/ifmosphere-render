import React from 'react';
import { clamp, easeOut, backOut } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { GroundPlane, PALETTE, BrandChip, FONTS } from '../../brand';
import type { SetProps } from './render';
import {
  C, INK, layout, variantOf, FarDusk, FarDawn, FarStage, FarMap, FullSky,
  CityCluster, NearSparks, NearCornerFrame, StageAtmosphere,
} from './sets-shared';
import { WorldGrainSack, TownHouse, CalendarBoard } from './sets-widgets';

export const SETS_H: Record<string, React.FC<SetProps>> = {
  smartcity: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarDawn id={id} W={W} H={H} ground={ground} t={t} seed={1401} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="rooftops" />;
    const span = vert ? W * 0.28 : W * 0.28;
    return (
      <g>
        <GroundPlane y={ground} fill="#212B42" rim={C.landRim} />
        <CityCluster x={cx - span} y={ground} t={t} seed={61} count={4} maxH={200} scale={0.9} />
        <CityCluster x={cx + span} y={ground} t={t} seed={63} count={4} maxH={200} scale={0.9} />
        {/* Solar array + rain tank highlight */}
        <g transform={`translate(${cx} ${ground})`}>
          <rect x={-52} y={-84} width={44} height={84} rx={8} fill={C.waterBlue} stroke={INK} strokeWidth={4} />
          <polygon points="8,-52 72,-52 62,-84 18,-84" fill="#1D5A9E" stroke={INK} strokeWidth={4} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 110, 580]]} veil={0.18 + v.phase * 0.04} />
      </g>
    );
  },

  sharegrain: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarDawn id={id} W={W} H={H} ground={ground} t={t} seed={1411} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="edge" />;
    const span = vert ? W * 0.26 : W * 0.26;
    const prog = (t * 0.025) % 1;
    const sx = cx - span + 60 + (span * 2 - 120) * prog;
    const sy = ground - 45 - Math.sin(prog * Math.PI) * 70;
    return (
      <g>
        <GroundPlane y={ground} fill={C.pavement} rim={C.grainGold} />
        <TownHouse x={cx - span} y={ground} w={106} h={146} t={t} seed={1} />
        <TownHouse x={cx + span} y={ground} w={106} h={146} t={t} seed={2} wallColor="#324663" />
        <path d={`M ${cx - span + 55} ${ground - 40} Q ${cx} ${ground - 135} ${cx + span - 55} ${ground - 40}`} fill="none" stroke={C.grainGold} strokeWidth={4} strokeDasharray="10 10" opacity={0.65} />
        <WorldGrainSack x={sx} y={sy} scale={0.78} t={t} />
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 100, 560]]} veil={0.2 + v.phase * 0.04} />
      </g>
    );
  },

  ration: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FullSky id={id} W={W} H={H} top="#121829" mid="#202B47" bottom="#33456B" horizon={ground} t={t} seed={1421} starO={0} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="crates" />;
    const span = vert ? W * 0.24 : W * 0.24;
    return (
      <g>
        <GroundPlane y={ground} fill="#21253B" rim={C.grainGold} />
        {/* Ration counter + orderly crates + stanchion posts */}
        <g transform={`translate(${cx} ${ground})`}>
          <rect x={-120} y={-88} width={240} height={88} rx={6} fill="#3B3654" stroke={INK} strokeWidth={4} />
          <rect x={-70} y={-148} width={140} height={44} rx={8} fill="#14182B" stroke={C.grainGold} strokeWidth={3.5} />
          <text y={-119} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={PALETTE.gold}>
            RATION
          </text>
          <WorldGrainSack x={-span} y={-40} scale={0.85} t={t} />
          <WorldGrainSack x={span} y={-40} scale={0.85} t={t} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 110, 560]]} veil={0.2 + v.phase * 0.04} />
      </g>
    );
  },

  sizestrength: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarMap id={id} W={W} H={H} ground={ground} t={t} seed={1431} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="pins" />;
    const gap = vert ? 130 : 160;
    return (
      <g>
        <GroundPlane y={ground} fill="#10182C" rim={C.grainGold} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          {/* Deflated empty giant on left vs bright dense city block on right */}
          <path d={`M ${-gap - 80} -35 L ${-gap + 60} -55 L ${-gap + 78} 25 L ${-gap - 50} 45 Z`} fill="#27324D" stroke="#53688A" strokeWidth={3.5} strokeDasharray="8 6" opacity={0.5} />
          <CityCluster x={gap} y={45} t={t} seed={88} count={5} maxH={130} scale={0.85} />
          <BrandChip x={gap} y={88} t={t + 4} text="RESILIENT" color={PALETTE.gold} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  trustgrain: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={1441} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="edge" />;
    return (
      <g>
        <GroundPlane y={ground} fill="#131629" rim={C.grainGold} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          <Glow x={0} y={0} r={220} kind="warm" o={0.48} />
          {/* Interlocked trust rings behind glowing grain sack */}
          <circle cx={-48} cy={-16} r={54} fill="none" stroke={C.windowCyan} strokeWidth={8} opacity={0.75} />
          <circle cx={48} cy={-16} r={54} fill="none" stroke={C.grainGold} strokeWidth={8} opacity={0.85} />
          <WorldGrainSack x={0} y={24} scale={1.15} t={t} />
          <BrandChip x={0} y={115} t={t + 4} text="TRUST + FOOD" color={PALETTE.gold} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  arguing: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={1451} glowColor="#38101C" />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="edge" />;
    const rem = Math.max(2, Math.round(14 * (1 - p * 0.6)));
    return (
      <g>
        <GroundPlane y={ground} fill="#161022" rim={C.alarmRed} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          <CalendarBoard cx={0} cy={20} t={t} litCount={rem} total={21} alert />
          {/* Clashing speech bubbles overhead */}
          {[-105, 105].map((bx, i) => (
            <g key={i} transform={`translate(${bx} ${-92 + Math.sin(t / 7 + i * 2) * 5})`}>
              <rect x={-52} y={-24} width={104} height={44} rx={12} fill={i === 0 ? C.alarmRed : '#D97B34'} stroke={INK} strokeWidth={4} />
              <text y={6} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={PALETTE.cream}>
                !?!
              </text>
            </g>
          ))}
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  sharequestion: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarDusk id={id} W={W} H={H} ground={ground} t={t} seed={1461} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="edge" />;
    return (
      <g>
        <GroundPlane y={ground} fill={C.pavement} rim={C.grainGold} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs * (v.vIdx === 1 ? 1.08 : 1)})`}>
          <Glow x={0} y={0} r={220} kind="warm" o={0.5} />
          <WorldGrainSack x={0} y={32} scale={1.15} t={t} />
          <text y={-44 + Math.sin(t / 12) * 5} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={88} fill={PALETTE.gold}>
            ?
          </text>
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  comments: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={1471} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="edge" />;
    return (
      <g>
        <GroundPlane y={ground} fill="#121426" rim={C.windowCyan} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          {[-1, 0, 1].map((row, i) => {
            const floatY = row * 72 + Math.sin(t / 13 + i * 2) * 8;
            const bx = (i % 2 === 0 ? -24 : 24);
            return (
              <g key={i} transform={`translate(${bx} ${floatY}) scale(${backOut(clamp((t - i * 3) / 7))})`}>
                <rect x={-160} y={-24} width={320} height={48} rx={14} fill="#18203B" stroke={i === 1 ? C.grainGold : C.windowCyan} strokeWidth={4} />
                <circle cx={-126} cy={0} r={10} fill={i === 1 ? C.grainGold : C.windowCyan} />
                <rect x={-100} y={-6} width={220} height={12} rx={6} fill="#364873" />
              </g>
            );
          })}
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  stationteaser: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FullSky id={id} W={W} H={H} top="#060612" mid="#080B1C" bottom="#102145" horizon={ground} t={t} seed={1481} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="stars" />;
    const leak = v.vIdx === 1 ? 1.35 : 1;
    return (
      <g>
        {/* Curved Earth horizon limb below */}
        <path d={`M -400 ${ground + 340} Q ${cx} ${ground - 90} ${W + 400} ${ground + 340} L ${W + 400} ${H + 600} L -400 ${H + 600} Z`} fill="#113A6E" stroke={C.waterPale} strokeWidth={4} />
        <g transform={`translate(${cx} ${heroY}) rotate(-10) scale(${hs})`}>
          <Glow x={0} y={0} r={220} kind="cool" o={0.42} />
          {/* Solar wings + cylindrical hull */}
          <rect x={-175} y={-52} width={78} height={104} rx={6} fill="#1E4D8C" stroke={INK} strokeWidth={4} />
          <rect x={97} y={-52} width={78} height={104} rx={6} fill="#1E4D8C" stroke={INK} strokeWidth={4} />
          <rect x={-96} y={-24} width={192} height={48} rx={18} fill={PALETTE.cream} stroke={INK} strokeWidth={4} />
          {/* Air leak jet hissing out */}
          <circle cx={24} cy={-24} r={7} fill={C.alarmRed} />
          {Array.from({ length: 6 }).map((_, k) => {
            const d = ((t * 4.5 + k * 14) % 80) * leak;
            return <circle key={k} cx={24 + d * 0.4} cy={-32 - d} r={4 + d * 0.14} fill="#CBEBFF" opacity={0.75 * (1 - d / (85 * leak))} />;
          })}
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} />
      </g>
    );
  },

  stationclock: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FullSky id={id} W={W} H={H} top="#060612" mid="#160B1E" bottom="#381428" horizon={ground} t={t} seed={1491} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="stars" />;
    const r = 132 * hs;
    const circ = 2 * Math.PI * (r - 14);
    const sec = Math.max(10, Math.round(299 * (1 - p * 0.45)));
    const mm = String(Math.floor(sec / 60)).padStart(2, '0');
    const ss = String(sec % 60).padStart(2, '0');
    return (
      <g>
        <GroundPlane y={ground} fill="#0D1022" rim={C.alarmRed} />
        <g transform={`translate(${cx} ${heroY})`}>
          <Glow x={0} y={0} r={r * 1.8} kind="red" o={0.5} />
          <circle r={r} fill="#141024" stroke={INK} strokeWidth={4} />
          <circle r={r - 14} fill="none" stroke={C.alarmRed} strokeWidth={10} strokeDasharray={`${circ * (sec / 300)} ${circ}`} transform="rotate(-90)" />
          <text y={14} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={44} fill={PALETTE.red}>
            {mm}:{ss}
          </text>
          <BrandChip x={0} y={r + 30} t={t + 4} text="AIR LEAK" color={PALETTE.red} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  fieldcalm: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarDawn id={id} W={W} H={H} ground={ground} t={t} seed={1501 + v.vIdx} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="wheat" />;
    const span = vert ? W * 0.34 : W * 0.34;
    return (
      <g>
        <GroundPlane y={ground} fill="#356B45" rim={C.grainGold} />
        <path d={`M -300 ${ground} Q ${cx} ${ground - 75} ${W + 300} ${ground} Z`} fill="#B5842A" stroke={INK} strokeWidth={4} />
        <CityCluster x={cx + span} y={ground - 12} t={t} seed={27} count={4} maxH={120} scale={0.65} />
        {Array.from({ length: 24 }).map((_, i) => {
          const sx = W * 0.1 + i * (W * 0.55 / 23);
          const sw = Math.sin(t / 14 + i * 0.5) * 6;
          return <line key={i} x1={sx} y1={ground - 6} x2={sx + sw} y2={ground - 52} stroke={C.grainWarm} strokeWidth={3.5} strokeLinecap="round" />;
        })}
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 90, 620]]} veil={0.16} />
      </g>
    );
  },

  quiet99: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarDawn id={id} W={W} H={H} ground={ground} t={t} seed={1511} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="grass" />;
    return (
      <g>
        <GroundPlane y={ground} fill="#255C45" rim={C.landRim} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          <Glow x={0} y={0} r={240} kind="cool" o={0.45} />
          <text y={26} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={128} fill={PALETTE.green} opacity={0.85}>
            99%
          </text>
          <BrandChip x={0} y={84} t={t + 4} text="SILENT WORK" color={PALETTE.cream} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 500], [cx, ground - 90, 340]]} veil={0.18 + v.phase * 0.04} />
      </g>
    );
  },

  citytop: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarDawn id={id} W={W} H={H} ground={ground} t={t} seed={1521} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="rooftops" />;
    return (
      <g>
        <GroundPlane y={ground} fill="#1F4A3C" rim={C.landRim} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          {/* Vast 99% landscape foundation supporting tiny 1% city cube on top */}
          <rect x={-220} y={24} width={440} height={58} rx={10} fill="#2D785C" stroke={INK} strokeWidth={4} />
          <rect x={-200} y={-14} width={400} height={38} rx={8} fill="#B5842A" stroke={INK} strokeWidth={4} />
          <CityCluster x={0} y={-14} t={t} seed={93} count={4} maxH={84} scale={0.62} />
          <BrandChip x={0} y={114} t={t + 4} text="1% ON TOP OF 99%" color={PALETTE.gold} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.2 + v.phase * 0.04} />
      </g>
    );
  },

  countcal: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={1531} />;
    if (layer === 'near') return <NearSparks W={W} H={H} t={t} seed={1532} color={C.grainGold} />;
    const val = Math.round(118 * easeOut(clamp(p * 1.4)));
    return (
      <g>
        <GroundPlane y={ground} fill="#121224" rim={C.grainGold} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs * backOut(clamp(t / 7))})`}>
          <Glow x={0} y={0} r={240} kind="warm" o={0.5} />
          <rect x={-175} y={-95} width={350} height={190} rx={20} fill="#17152E" stroke={C.grainGold} strokeWidth={4.5} />
          <text y={26} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={96} fill={PALETTE.gold}>
            {val}
          </text>
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.2 + v.phase * 0.04} />
      </g>
    );
  },

  cushion: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={1541} glowColor="#2B1C28" />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="edge" />;
    const flex = Math.sin(t / 14) * 3;
    return (
      <g>
        <GroundPlane y={ground} fill="#121022" rim={C.grainGold} />
        <g transform={`translate(${cx} ${heroY + flex}) scale(${hs})`}>
          <Glow x={0} y={10} r={220} kind="warm" o={0.45} />
          <CityCluster x={0} y={8} t={t} seed={98} count={5} maxH={105} scale={0.78} />
          {/* Strikingly thin glowing grain cushion bar */}
          <rect x={-170} y={8} width={340} height={22} rx={11} fill={C.grainGold} stroke={INK} strokeWidth={4} />
          <BrandChip x={0} y={70} t={t + 4} text="118-DAY CUSHION" color={PALETTE.gold} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },
};
