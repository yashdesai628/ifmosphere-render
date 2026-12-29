import React from 'react';
import { clamp, easeInOut, easeOut, backOut } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { Shaft } from '../../engine/kit';
import { GroundPlane, PALETTE, BrandChip, FONTS } from '../../brand';
import type { SetProps } from './render';
import {
  C, INK, layout, variantOf, FarDawn, FarStage, FarNight, FullSky,
  OceanPlane, NearSparks, NearCornerFrame, StageAtmosphere,
} from './sets-shared';
import { WorldGrainSack, PieDiagram, CalendarBoard } from './sets-widgets';

export const SETS_D: Record<string, React.FC<SetProps>> = {
  pasturegone: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarDawn id={id} W={W} H={H} ground={ground} t={t} seed={601} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="grass" />;
    const fade = easeInOut(p);
    return (
      <g>
        <OceanPlane y={ground + 10} W={W} t={t} seed={602} />
        <g opacity={1 - fade * 0.78}>
          <path d={`M -200 ${ground} Q ${cx} ${ground - 80} ${W + 200} ${ground} Z`} fill="#3E7A56" stroke={INK} strokeWidth={4} />
          {Array.from({ length: 7 }).map((_, i) => {
            const fx = W * 0.16 + i * (W * 0.68 / 6);
            return <rect key={i} x={fx - 6} y={ground - 68} width={12} height={68} rx={3} fill="#6E4E3D" stroke={INK} strokeWidth={3} />;
          })}
          <line x1={W * 0.15} y1={ground - 46} x2={W * 0.85} y2={ground - 46} stroke="#8A6550" strokeWidth={8} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 80, 560]]} veil={0.2 + v.phase * 0.04} />
      </g>
    );
  },

  supermarket: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FullSky id={id} W={W} H={H} top="#131A2C" mid="#212E4A" bottom="#33466B" horizon={ground} t={t} seed={611} starO={0} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="crates" />;
    const span = vert ? W * 0.28 : W * 0.28;
    const cols = ['#E86B58', C.grainGold, '#4DB88A', '#4B9CE2'];
    return (
      <g>
        <GroundPlane y={ground} fill="#25293E" rim="#99B7E0" />
        {/* Stocked supermarket aisle shelves left & right */}
        {[-1, 1].map((side) => (
          <g key={side} transform={`translate(${cx + side * span} ${ground})`}>
            <rect x={-95} y={-230} width={190} height={230} rx={6} fill="#2A314C" stroke={INK} strokeWidth={4} />
            {[0, 1, 2].map((tier) => (
              <g key={tier}>
                <line x1={-85} y1={-56 - tier * 64} x2={85} y2={-56 - tier * 64} stroke="#8B98B8" strokeWidth={5} />
                {Array.from({ length: 5 }).map((_, b) => (
                  <rect
                    key={b}
                    x={-78 + b * 32}
                    y={-88 - tier * 64}
                    width={24}
                    height={30}
                    rx={3}
                    fill={cols[(b + tier) % cols.length]}
                    stroke={INK}
                    strokeWidth={2.5}
                  />
                ))}
              </g>
            ))}
            <Glow x={0} y={-240} r={120} kind="warm" o={0.42} />
          </g>
        ))}
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 130, 580]]} veil={0.18 + v.phase * 0.04} />
      </g>
    );
  },

  warehouse: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FullSky id={id} W={W} H={H} top="#0E1422" mid="#1D2A42" bottom="#2F4262" horizon={ground} t={t} seed={621} starO={0} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="crates" />;
    const span = vert ? W * 0.25 : W * 0.25;
    return (
      <g>
        <GroundPlane y={ground} fill="#1E2033" rim={C.grainGold} />
        <Shaft d={`M ${cx - 140} -200 L ${cx + 140} -200 L ${cx + 300} ${ground} L ${cx - 300} ${ground} Z`} o={0.18} />
        {[-1, 1].map((side) => (
          <g key={side} transform={`translate(${cx + side * span} ${ground})`}>
            <rect x={-90} y={-18} width={180} height={18} fill="#6E4E3D" stroke={INK} strokeWidth={4} />
            <WorldGrainSack x={-48} y={-58} scale={0.9} t={t} />
            <WorldGrainSack x={0} y={-58} scale={0.9} t={t} />
            <WorldGrainSack x={48} y={-58} scale={0.9} t={t} />
            <WorldGrainSack x={-24} y={-124} scale={0.85} t={t} />
            <WorldGrainSack x={24} y={-124} scale={0.85} t={t} />
          </g>
        ))}
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 120, 620]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  grainstore: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={631} glowColor="#2B2114" />;
    if (layer === 'near') return <NearSparks W={W} H={H} t={t} seed={632} color={C.grainGold} />;
    const level = 0.72 - 0.1 * Math.sin(p * Math.PI);
    return (
      <g>
        <GroundPlane y={ground} fill="#141326" rim={C.grainGold} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs * backOut(clamp(t / 7))})`}>
          <Glow x={0} y={0} r={240} kind="warm" o={0.48} />
          {/* Cutaway metallic grain silo + reserve bar */}
          <path d="M -90 -90 Q 0 -145 90 -90 L 90 105 L -90 105 Z" fill="#2A314C" stroke={INK} strokeWidth={4} />
          <rect x={-70} y={105 - 170 * level} width={140} height={170 * level} rx={6} fill={C.grainGold} stroke={INK} strokeWidth={3.5} />
          <rect x={115} y={-90} width={32} height={195} rx={10} fill="#1E2338" stroke={INK} strokeWidth={4} />
          <rect x={121} y={105 - 180 * level} width={20} height={180 * level - 6} rx={6} fill={C.grainWarm} />
          <BrandChip x={0} y={136} t={t + 4} text="STORED RESERVE" color={PALETTE.gold} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  noharvest: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={641} glowColor="#2B1420" />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="edge" />;
    return (
      <g>
        <GroundPlane y={ground} fill="#131122" rim={C.alarmRed} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          <CalendarBoard cx={0} cy={-10} t={t} litCount={0} total={21} alert chip="0 HARVEST" />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  mealspend: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={651} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="crates" />;
    const rem = clamp(0.85 - easeOut(p) * 0.55, 0.15, 0.9);
    return (
      <g>
        <GroundPlane y={ground} fill="#141124" rim={C.grainGold} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs * backOut(clamp(t / 7))})`}>
          <Glow x={0} y={-20} r={220} kind="warm" o={0.42} />
          <ellipse cx={0} cy={-34} rx={108} ry={40} fill={PALETTE.cream} stroke={INK} strokeWidth={4} />
          <ellipse cx={0} cy={-32} rx={72} ry={24} fill="#DED2C1" stroke="#B5A48B" strokeWidth={2.5} />
          {/* Shrinking reserve bar beneath plate */}
          <rect x={-165} y={48} width={330} height={34} rx={12} fill="#1F223A" stroke={INK} strokeWidth={4} />
          <rect x={-157} y={55} width={314 * rem} height={20} rx={8} fill={rem < 0.35 ? C.alarmRed : C.grainGold} />
          <BrandChip x={0} y={114} t={t + 4} text="RESERVE SPENT" color={PALETTE.gold} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  countreserve: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={661} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="edge" />;
    const num = Math.round(900 * easeOut(clamp(p * 1.4)));
    return (
      <g>
        <GroundPlane y={ground} fill="#121326" rim={C.grainGold} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          <Glow x={0} y={0} r={240} kind="warm" o={0.42} />
          <rect x={-165} y={-95} width={330} height={190} rx={18} fill="#181A33" stroke={INK} strokeWidth={4} />
          <rect x={-135} y={-68} width={270} height={68} rx={10} fill="#0D1629" stroke={C.windowCyan} strokeWidth={3} />
          <text y={-22} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={36} fill={PALETTE.cyan}>
            {num}M TONNES
          </text>
          <WorldGrainSack x={-78} y={48} scale={0.75} t={t} />
          <WorldGrainSack x={0} y={48} scale={0.75} t={t} />
          <WorldGrainSack x={78} y={48} scale={0.75} t={t} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  grainmountain: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={671} glowColor="#2B2112" />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="crates" />;
    const rows = [5, 4, 3, 2, 1];
    return (
      <g>
        <GroundPlane y={ground} fill="#1A1729" rim={C.grainGold} />
        <Glow x={cx} y={ground - 130} r={340} kind="warm" o={0.5} />
        {rows.map((cnt, r) =>
          Array.from({ length: cnt }).map((_, c) => {
            const sx = cx + (c - (cnt - 1) / 2) * 68;
            const sy = ground - 38 - r * 54;
            return <WorldGrainSack key={`${r}-${c}`} x={sx} y={sy} scale={0.95} t={t} />;
          }),
        )}
        {v.vIdx === 1 ? <BrandChip x={cx} y={heroY - 80} t={t + 4} text="~1 BILLION TONNES" color={PALETTE.gold} /> : null}
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 150, 560]]} veil={0.2} />
      </g>
    );
  },

  planeteats: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FullSky id={id} W={W} H={H} top="#060612" mid="#0A1128" bottom="#12274A" horizon={ground} t={t} seed={681} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="stars" />;
    const orbR = 148 * hs;
    return (
      <g>
        <GroundPlane y={ground} fill="#0D1326" rim={C.waterBlue} />
        <g transform={`translate(${cx} ${heroY})`}>
          <Glow x={0} y={0} r={240 * hs} kind="cool" o={0.45} />
          <circle cx={0} cy={0} r={74 * hs} fill="#14488A" stroke={INK} strokeWidth={4} />
          <path d={`M ${-42 * hs} ${-24 * hs} Q 0 ${-48 * hs} ${36 * hs} ${-16 * hs} Q ${18 * hs} ${28 * hs} ${-30 * hs} ${32 * hs} Z`} fill={C.landGreen} stroke={INK} strokeWidth={3} />
          {/* Orbiting dinner plates */}
          {Array.from({ length: 6 }).map((_, i) => {
            const ang = (i / 6) * Math.PI * 2 + t * 0.035;
            const px = Math.cos(ang) * orbR;
            const py = Math.sin(ang) * orbR * 0.55;
            return <ellipse key={i} cx={px} cy={py} rx={22 * hs} ry={9 * hs} fill={PALETTE.cream} stroke={INK} strokeWidth={3} />;
          })}
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  thirdyear: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={691} />;
    if (layer === 'near') return <NearSparks W={W} H={H} t={t} seed={692} color={C.grainGold} />;
    const pct = v.vIdx === 1 ? '32%' : '1/3 YEAR';
    return (
      <g>
        <GroundPlane y={ground} fill="#121224" rim={C.grainGold} />
        <PieDiagram
          cx={cx}
          cy={heroY}
          r={136 * hs}
          t={t}
          p={p}
          donut={0.56}
          centerText={pct}
          centerSub="STOCK"
          slices={[
            { frac: 0.32, color: C.grainGold, pop: true },
            { frac: 0.68, color: '#222640' },
          ]}
        />
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} />
      </g>
    );
  },

  fractiondays: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={701} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="edge" />;
    const days = Math.round(118 * easeOut(clamp(p * 1.4)));
    return (
      <g>
        <GroundPlane y={ground} fill="#121224" rim={C.grainGold} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          <Glow x={0} y={0} r={240} kind="warm" o={0.42} />
          <rect x={-185} y={-88} width={370} height={176} rx={18} fill="#181A32" stroke={C.grainGold} strokeWidth={4} />
          <text y={-20} textAnchor="middle" fontFamily={FONTS.ui} fontSize={28} fill={PALETTE.cream}>
            0.32 × 365 DAYS
          </text>
          <text y={44} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={56} fill={PALETTE.gold}>
            = {days}
          </text>
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  days118: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={711} glowColor={v.vIdx >= 2 ? '#3A1120' : '#261D36'} />;
    if (layer === 'near') return <NearSparks W={W} H={H} t={t} seed={712} color={v.vIdx >= 2 ? C.alarmRed : C.grainGold} />;
    const cnt = v.vIdx === 0 ? Math.round(118 * easeOut(clamp(p * 1.4))) : 118;
    const accent = v.vIdx >= 2 ? C.alarmRed : C.grainGold;
    return (
      <g>
        <GroundPlane y={ground} fill="#131024" rim={accent} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs * backOut(clamp(t / 7))})`}>
          <Glow x={0} y={0} r={240} kind={v.vIdx >= 2 ? 'red' : 'warm'} o={0.5} />
          <rect x={-165} y={-105} width={330} height={210} rx={20} fill="#16142C" stroke={accent} strokeWidth={4.5} />
          <text y={18} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={106} fill={v.vIdx >= 2 ? PALETTE.red : PALETTE.gold}>
            {cnt}
          </text>
          <text y={68} textAnchor="middle" fontFamily={FONTS.ui} fontSize={24} fill={PALETTE.cream}>
            DAYS REMAINING
          </text>
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} />
      </g>
    );
  },

  normalpace: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarNight id={id} W={W} H={H} ground={ground} t={t} seed={721} warm />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="rooftops" />;
    const span = vert ? W * 0.25 : W * 0.26;
    return (
      <g>
        <GroundPlane y={ground} fill={C.pavement} rim={C.grainGold} />
        {[-span, 0, span].map((ox, i) => (
          <g key={i} transform={`translate(${cx + ox} ${ground})`}>
            <rect x={-64} y={-68} width={128} height={14} rx={4} fill="#664538" stroke={INK} strokeWidth={3.5} />
            <rect x={-48} y={-54} width={12} height={54} fill="#3E2A24" stroke={INK} strokeWidth={3} />
            <rect x={36} y={-54} width={12} height={54} fill="#3E2A24" stroke={INK} strokeWidth={3} />
            <ellipse cx={-20} cy={-74} rx={22} ry={8} fill={PALETTE.cream} stroke={INK} strokeWidth={3} />
            <ellipse cx={22} cy={-74} rx={22} ry={8} fill={PALETTE.cream} stroke={INK} strokeWidth={3} />
            <Glow x={0} y={-105} r={95} kind="warm" o={0.45 + 0.1 * Math.sin(t / 11 + i)} />
          </g>
        ))}
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 100, 560]]} veil={0.2 + v.phase * 0.04} />
      </g>
    );
  },

  feedfuel: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={731} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="edge" />;
    const dash = -(t * 3) % 28;
    return (
      <g>
        <GroundPlane y={ground} fill="#121324" rim={C.grainGold} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          <Glow x={0} y={-40} r={240} kind="warm" o={0.42} />
          <WorldGrainSack x={0} y={-76} scale={1.0} t={t} />
          {[-145, 0, 145].map((tx, i) => (
            <path
              key={i}
              d={`M 0 -20 Q ${tx * 0.5} 18 ${tx} 58`}
              fill="none"
              stroke={i === 0 ? C.grainGold : i === 1 ? '#E68A3E' : C.windowCyan}
              strokeWidth={5}
              strokeDasharray="14 14"
              strokeDashoffset={dash}
            />
          ))}
          <BrandChip x={-145} y={88} t={t + 2} text="FOOD" color={PALETTE.gold} />
          <BrandChip x={0} y={88} t={t + 4} text="FEED" color={PALETTE.orange} />
          <BrandChip x={145} y={88} t={t + 6} text="FUEL" color={PALETTE.cyan} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  stopfeed: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarDawn id={id} W={W} H={H} ground={ground} t={t} seed={741} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="crates" />;
    return (
      <g>
        <GroundPlane y={ground} fill="#14182B" rim={C.landRim} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          {/* Empty shut trough on left -> full plate on right */}
          <rect x={-195} y={-20} width={110} height={44} rx={8} fill="#2A283E" stroke={C.alarmRed} strokeWidth={4} opacity={0.65} />
          <line x1={-175} y1={-32} x2={-105} y2={36} stroke={C.alarmRed} strokeWidth={6} strokeLinecap="round" />
          <line x1={-105} y1={-32} x2={-175} y2={36} stroke={C.alarmRed} strokeWidth={6} strokeLinecap="round" />
          <path d="M -55 0 L 55 0" fill="none" stroke={C.landRim} strokeWidth={6} strokeDasharray="12 10" strokeDashoffset={-(t * 2.5) % 22} />
          <ellipse cx={145} cy={0} rx={72} ry={28} fill={PALETTE.cream} stroke={INK} strokeWidth={4} />
          <BrandChip x={145} y={62} t={t + 4} text="+TIME GAINED" color={PALETTE.green} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },
};
