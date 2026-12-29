import React from 'react';
import { clamp, easeInOut, backOut } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { GroundPlane, PALETTE, BrandChip, FONTS } from '../../brand';
import type { SetProps } from './render';
import {
  C, INK, layout, variantOf, FarDawn, FarStage, FarMap, FarOcean, FullSky,
  OceanPlane, CityCluster, NearSparks, NearCornerFrame, StageAtmosphere,
} from './sets-shared';
import { WorldMapGraphic, CalendarBoard } from './sets-widgets';

export const SETS_G: Record<string, React.FC<SetProps>> = {
  seasons: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { vert, cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarOcean id={id} W={W} H={H} ground={ground} t={t} seed={1201} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="waves" />;
    const cols = ['#57D188', C.grainGold, '#E87B3E', '#7BC8FF'];
    const names = ['SPR', 'SUM', 'AUT', 'WIN'];
    const active = Math.floor(p * 4) % 4;
    const gap = vert ? 92 : 108;
    return (
      <g>
        <OceanPlane y={ground + 12} W={W} t={t} seed={1202} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          {names.map((nm, i) => {
            const lit = i === active;
            return (
              <g key={nm} transform={`translate(${(i - 1.5) * gap} ${lit ? -12 : 0})`}>
                <rect x={-38} y={-72} width={76} height={144} rx={12} fill="#14233D" stroke={lit ? cols[i] : INK} strokeWidth={4} />
                <circle cx={0} cy={-16} r={20} fill={cols[i]} stroke={INK} strokeWidth={3} opacity={lit ? 1 : 0.45} />
                <text y={44} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.cream}>
                  {nm}
                </text>
              </g>
            );
          })}
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 500], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  rebuildfarm: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={1211} glowColor="#331524" />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="crates" />;
    return (
      <g>
        <GroundPlane y={ground} fill="#1A1526" rim={C.alarmRed} />
        <g transform={`translate(${cx - 125} ${heroY}) scale(${hs * 0.72})`}>
          <CalendarBoard cx={0} cy={0} t={t} litCount={5} total={21} alert chip="118 DAYS" />
        </g>
        <g transform={`translate(${cx + 125} ${heroY + 35}) scale(${hs})`}>
          <rect x={-70} y={24} width={140} height={24} rx={6} fill="#5C3E31" stroke={INK} strokeWidth={4} />
          {[-28, 18].map((sx, i) => (
            <g key={i} transform={`translate(${sx} 24)`}>
              <line x1={0} y1={0} x2={0} y2={-36 + Math.sin(t / 14 + i) * 3} stroke={C.landGreen} strokeWidth={5} strokeLinecap="round" />
              <ellipse cx={-10} cy={-34} rx={12} ry={6} fill={C.landRim} stroke={INK} strokeWidth={2.5} />
            </g>
          ))}
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  reversebutton: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={1221} glowColor="#122B4A" />;
    if (layer === 'near') return <NearSparks W={W} H={H} t={t} seed={1222} color={C.windowCyan} />;
    const pulse = 1 + 0.05 * Math.sin(t / 9);
    return (
      <g>
        <GroundPlane y={ground} fill="#101528" rim={C.windowCyan} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs * pulse})`}>
          <Glow x={0} y={0} r={240} kind="cool" o={0.55} />
          <circle cx={0} cy={0} r={110} fill="#152B4D" stroke={C.windowCyan} strokeWidth={5} />
          <path d="M -38 -10 A 46 46 0 1 1 -18 42" fill="none" stroke={PALETTE.cream} strokeWidth={10} strokeLinecap="round" />
          <polygon points="-58,-18 -20,-24 -42,8" fill={PALETTE.cream} stroke={INK} strokeWidth={3} />
          <BrandChip x={0} y={136} t={t + 4} text="REVERSE?" color={PALETTE.cyan} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  neverempty: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FullSky id={id} W={W} H={H} top="#071A1A" mid="#153E38" bottom="#2F7862" horizon={ground} t={t} seed={1231} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="pine" />;
    const span = vert ? W * 0.28 : W * 0.28;
    const glowBoost = v.vIdx === 1 ? 0.25 : 0;
    return (
      <g>
        <GroundPlane y={ground} fill="#1D4A3B" rim={C.landRim} />
        {/* Lush glowing forest + wetland + grassland */}
        <path d={`M -200 ${ground} Q ${cx} ${ground - 75} ${W + 200} ${ground} Z`} fill="#246B54" stroke={INK} strokeWidth={4} />
        {[-span, -span * 0.55, span * 0.55, span].map((tx, i) => (
          <g key={i} transform={`translate(${cx + tx} ${ground - 12})`}>
            <polygon points="-34,0 0,-135 34,0" fill="#2FA87A" stroke={INK} strokeWidth={4} />
            <Glow x={0} y={-60} r={95} kind="cool" o={0.35 + glowBoost} />
          </g>
        ))}
        <ellipse cx={cx} cy={ground + 18} rx={170} ry={16} fill={C.waterBlue} stroke={INK} strokeWidth={3.5} />
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 100, 620]]} veil={0.18} />
      </g>
    );
  },

  forestrain: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx, heroY } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FullSky id={id} W={W} H={H} top="#081E1E" mid="#164740" bottom="#388573" horizon={ground} t={t} seed={1241} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="grass" />;
    const span = vert ? W * 0.25 : W * 0.25;
    return (
      <g>
        <GroundPlane y={ground} fill="#1E4D3E" rim={C.landRim} />
        {[-span, 0, span].map((tx, i) => (
          <g key={i} transform={`translate(${cx + tx} ${ground})`}>
            <circle cx={0} cy={-95} r={54} fill="#257D5D" stroke={INK} strokeWidth={4} />
            <circle cx={-34} cy={-74} r={38} fill="#2FA87A" stroke={INK} strokeWidth={4} />
            <circle cx={34} cy={-74} r={38} fill="#2FA87A" stroke={INK} strokeWidth={4} />
          </g>
        ))}
        {/* Rising mist arrows forming rain cloud */}
        <g transform={`translate(${cx} ${heroY - 30})`}>
          <path d="M -115 20 Q -80 -35 -10 -24 Q 40 -55 95 -20 Q 130 5 110 28 L -110 28 Z" fill="#6AAEE0" stroke={INK} strokeWidth={4} />
          <Glow x={0} y={0} r={170} kind="cool" o={0.35} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 440]]} veil={0.2 + v.phase * 0.04} />
      </g>
    );
  },

  wetlandfilter: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarDawn id={id} W={W} H={H} ground={ground} t={t} seed={1251} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="reeds" />;
    return (
      <g>
        <GroundPlane y={ground} fill="#1E383C" rim={C.waterPale} />
        {/* Incoming muddy water on left -> filtered pure blue on right */}
        <rect x={-200} y={ground - 12} width={W * 0.45 + 200} height={24} fill="#7A5B3E" stroke={INK} strokeWidth={3.5} />
        <rect x={W * 0.45} y={ground - 12} width={W * 0.55 + 200} height={24} fill={C.waterBlue} stroke={INK} strokeWidth={3.5} />
        {[-65, -20, 25, 65].map((rx, i) => (
          <g key={i} transform={`translate(${cx + rx} ${ground})`}>
            <line x1={0} y1={10} x2={Math.sin(t / 14 + i) * 5} y2={-110} stroke="#459E6E" strokeWidth={5} strokeLinecap="round" />
            <ellipse cx={Math.sin(t / 14 + i) * 5} cy={-95} rx={6} ry={16} fill="#6E422E" stroke={INK} strokeWidth={2.5} />
          </g>
        ))}
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 70, 560]]} veil={0.2 + v.phase * 0.04} />
      </g>
    );
  },

  soilhold: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarDawn id={id} W={W} H={H} ground={ground} t={t} seed={1261} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="grass" />;
    return (
      <g>
        <GroundPlane y={ground} fill="#3B2924" rim={C.landRim} />
        {/* Subsurface root network holding soil strata */}
        <rect x={-300} y={ground} width={W + 600} height={90} fill="#4D352B" />
        {Array.from({ length: 12 }).map((_, i) => {
          const rx = W * 0.14 + i * (W * 0.72 / 11);
          const sway = Math.sin(t / 15 + i) * 4;
          return (
            <g key={i} transform={`translate(${rx} ${ground})`}>
              <line x1={0} y1={0} x2={sway} y2={-62} stroke={C.landGreen} strokeWidth={5} strokeLinecap="round" />
              <path d="M 0 0 Q -14 36 -26 78 M 0 0 Q 14 34 22 72" fill="none" stroke="#E3C796" strokeWidth={3.5} strokeLinecap="round" />
            </g>
          );
        })}
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 40, 580]]} veil={0.2 + v.phase * 0.04} />
      </g>
    );
  },

  silentwork: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarDawn id={id} W={W} H={H} ground={ground} t={t} seed={1271} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="grass" />;
    return (
      <g>
        <GroundPlane y={ground} fill="#1F3E37" rim={C.landRim} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          <Glow x={0} y={0} r={240} kind="cool" o={0.35} />
          {[-95, 95].map((gx, i) => (
            <g key={i} transform={`translate(${gx} 0) rotate(${t * (i === 0 ? 0.9 : -0.9)})`}>
              <circle r={66} fill="none" stroke={i === 0 ? C.waterBlue : C.landRim} strokeWidth={9} strokeDasharray="20 12" opacity={0.75} />
              <circle r={34} fill="#122B38" stroke={INK} strokeWidth={4} />
            </g>
          ))}
          <BrandChip x={0} y={115} t={t + 4} text="SILENT SYSTEM" color={PALETTE.green} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.2 + v.phase * 0.04} />
      </g>
    );
  },

  lifesupport: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={1281} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="edge" />;
    const gap = vert ? 140 : 175;
    const dash = -(t * 3) % 24;
    return (
      <g>
        <GroundPlane y={ground} fill="#101424" rim={C.windowCyan} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          <Glow x={0} y={0} r={240} kind="cool" o={0.42} />
          {/* City node on left fed by forest/river heart on right */}
          <CityCluster x={-gap} y={48} t={t} seed={81} count={4} maxH={105} scale={0.75} />
          <path d={`M ${gap - 45} 0 C ${gap * 0.4} -40 ${-gap * 0.4} 40 ${-gap + 45} 0`} fill="none" stroke={C.waterBlue} strokeWidth={8} strokeDasharray="12 12" strokeDashoffset={dash} />
          <g transform={`translate(${gap} 0)`}>
            <circle r={56} fill="#174D42" stroke={C.landRim} strokeWidth={4} />
            <polygon points="-24,22 0,-34 24,22" fill={C.landGreen} stroke={INK} strokeWidth={3} />
          </g>
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  unusedland: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarMap id={id} W={W} H={H} ground={ground} t={t} seed={1291} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="pins" />;
    const fade = easeInOut(p);
    return (
      <g>
        <GroundPlane y={ground} fill="#10182C" rim={C.alarmRed} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          <rect x={-170} y={-95} width={340} height={190} rx={16} fill="#236153" stroke={INK} strokeWidth={4} opacity={1 - fade * 0.65} />
          <g transform="rotate(-12) scale(1)">
            <rect x={-110} y={-34} width={220} height={68} rx={10} fill="none" stroke={C.alarmRed} strokeWidth={6} />
            <text y={14} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={42} fill={PALETTE.red}>
              UNUSED?
            </text>
          </g>
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  headfake: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={1301} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="edge" />;
    const flip = Math.cos(easeInOut(p) * Math.PI);
    const flipped = flip < 0;
    return (
      <g>
        <GroundPlane y={ground} fill="#121426" rim={flipped ? C.landRim : C.grainGold} />
        <WorldMapGraphic
          cx={cx}
          cy={heroY}
          scale={hs}
          t={t}
          flip={Math.max(0.12, Math.abs(flip))}
          grey={!flipped}
          collapse={flipped ? 0 : 0.2}
          chip={flipped ? 'LIFE MACHINE' : 'HEAD FAKE'}
        />
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  wastemap: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarMap id={id} W={W} H={H} ground={ground} t={t} seed={1311} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="pins" />;
    return (
      <g>
        <GroundPlane y={ground} fill="#121828" rim="#7584A3" />
        <WorldMapGraphic cx={cx} cy={heroY} scale={hs} t={t} grey collapse={0.1} chip="LOOKED EMPTY" />
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.24 + v.phase * 0.04} />
      </g>
    );
  },

  landmachine: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={1321} glowColor="#12302A" />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="edge" />;
    return (
      <g>
        <GroundPlane y={ground} fill="#101B24" rim={C.landRim} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          <Glow x={0} y={0} r={240} kind="cool" o={0.45} />
          {[-110, 0, 110].map((gx, i) => (
            <g key={i} transform={`translate(${gx} ${i === 1 ? -22 : 12}) rotate(${t * (i % 2 === 0 ? 1.4 : -1.4)})`}>
              <circle r={54} fill="#183A3E" stroke={C.landRim} strokeWidth={8} strokeDasharray="16 10" />
              <circle r={20} fill={i === 0 ? C.waterBlue : i === 1 ? C.landGreen : C.grainGold} stroke={INK} strokeWidth={3.5} />
            </g>
          ))}
          <BrandChip x={0} y={118} t={t + 4} text="PLANET MACHINE" color={PALETTE.green} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  controlroom: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={1331} glowColor="#0F1F3D" />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="crates" />;
    const dimOuter = v.vIdx === 1;
    const gap = vert ? 140 : 175;
    return (
      <g>
        <GroundPlane y={ground} fill="#121629" rim={C.windowCyan} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          {/* Outer faded machine monitors vs bright central city control desk */}
          <rect x={-gap - 65} y={-68} width={130} height={95} rx={10} fill="#131D36" stroke={INK} strokeWidth={4} opacity={dimOuter ? 0.25 : 0.85} />
          <rect x={gap - 65} y={-68} width={130} height={95} rx={10} fill="#131D36" stroke={INK} strokeWidth={4} opacity={dimOuter ? 0.25 : 0.85} />
          <rect x={-85} y={-88} width={170} height={130} rx={14} fill="#182B4D" stroke={C.windowCyan} strokeWidth={4.5} />
          <CityCluster x={0} y={24} t={t} seed={17} count={4} maxH={78} scale={0.55} />
          <Glow x={0} y={-20} r={160} kind="cool" o={0.45} />
          <BrandChip x={0} y={88} t={t + 4} text="CONTROL ROOM" color={PALETTE.cyan} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} />
      </g>
    );
  },

  whosurvives: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx, heroY } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarDawn id={id} W={W} H={H} ground={ground} t={t} seed={1341} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="rooftops" />;
    const iw = vert ? W * 0.8 : W * 0.64;
    return (
      <g>
        <OceanPlane y={ground + 16} W={W} t={t} seed={1342} />
        <CityCluster x={cx} y={ground} t={t} seed={55} count={7} maxH={215} scale={0.95} />
        <rect x={cx - iw / 2} y={ground - 6} width={iw} height={14} rx={4} fill={C.pavement} stroke={INK} strokeWidth={4} />
        <g transform={`translate(${cx} ${heroY - 35 + Math.sin(t / 14) * 6}) scale(${backOut(clamp(t / 7))})`}>
          <Glow x={0} y={0} r={140} kind="warm" o={0.5} />
          <text y={26} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={92} fill={PALETTE.gold}>
            ?
          </text>
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 460], [cx, ground - 110, 440]]} veil={0.2 + v.phase * 0.04} />
      </g>
    );
  },
};
