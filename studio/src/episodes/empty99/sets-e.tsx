import React from 'react';
import { clamp, easeInOut } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { GroundPlane, PALETTE, BrandChip, FONTS } from '../../brand';
import type { SetProps } from './render';
import {
  C, INK, layout, variantOf, FarDusk, FarStage, FarMap, FarOcean, FullSky,
  OceanPlane, CityCluster, IslandSlab, NearSparks, NearCornerFrame, StageAtmosphere,
} from './sets-shared';
import { WorldGrainSack, CalendarBoard, TownHouse } from './sets-widgets';

export const SETS_E: Record<string, React.FC<SetProps>> = {
  unevenmap: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarMap id={id} W={W} H={H} ground={ground} t={t} seed={801} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="pins" />;
    const bars = [
      { x: -165, h: 36, c: C.alarmRed },
      { x: -85, h: 68, c: '#E68A3E' },
      { x: -5, h: 28, c: C.alarmRed },
      { x: 75, h: 52, c: C.grainGold },
      { x: 155, h: 175, c: C.grainWarm },
    ];
    return (
      <g>
        <GroundPlane y={ground} fill="#0F182E" rim={C.grainGold} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          <Glow x={155} y={-20} r={190} kind="warm" o={0.5} />
          <rect x={-230} y={-110} width={460} height={220} rx={16} fill="#0D1C36" stroke={INK} strokeWidth={4} />
          {bars.map((b, i) => (
            <g key={i} transform={`translate(${b.x} 76)`}>
              <rect x={-24} y={-b.h} width={48} height={b.h} rx={6} fill={b.c} stroke={INK} strokeWidth={4} />
            </g>
          ))}
          <BrandChip x={0} y={136} t={t + 4} text="UNEVEN RESERVES" color={PALETTE.gold} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  uglyturn: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx, heroY } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FullSky id={id} W={W} H={H} top="#090A14" mid="#1B1830" bottom="#4A1A2C" horizon={ground} t={t} seed={811} starO={0.25} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="rooftops" />;
    const iw = vert ? W * 0.82 : W * 0.68;
    const flash = 0.25 + 0.2 * Math.sin(t / 7);
    return (
      <g>
        <OceanPlane y={ground + 18} W={W} t={t} seed={812} dark />
        <IslandSlab x={cx} y={ground} w={iw} surfaceColor={C.asphalt} rimColor={C.alarmRed} />
        <CityCluster x={cx} y={ground} t={t} seed={91} count={7} maxH={245} scale={1} alert />
        {/* Storm clouds lowering overhead */}
        <g transform={`translate(${cx} ${heroY - 40})`} opacity={0.85}>
          <path d="M -210 15 Q -170 -45 -80 -35 Q 0 -75 90 -30 Q 175 -40 210 15 Z" fill="#1F2238" stroke={INK} strokeWidth={4} />
          <Glow x={0} y={10} r={160} kind="red" o={flash} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 130, 520]]} veil={0.3 + v.phase * 0.04} />
      </g>
    );
  },

  halfgrain: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={821} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="crates" />;
    return (
      <g>
        <GroundPlane y={ground} fill="#141324" rim={C.grainGold} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          <Glow x={100} y={0} r={190} kind="warm" o={0.5} />
          {/* Left half dimmed, right half bright */}
          <WorldGrainSack x={-110} y={10} scale={0.95} t={t} dim />
          <WorldGrainSack x={-62} y={10} scale={0.95} t={t} dim />
          <WorldGrainSack x={-86} y={-50} scale={0.9} t={t} dim />
          <line x1={0} y1={-110} x2={0} y2={95} stroke={C.alarmRed} strokeWidth={5} strokeDasharray="10 8" />
          <WorldGrainSack x={65} y={10} scale={0.95} t={t} />
          <WorldGrainSack x={115} y={10} scale={0.95} t={t} />
          <WorldGrainSack x={90} y={-50} scale={0.9} t={t} />
          <BrandChip x={90} y={105} t={t + 4} text="50% ELSEWHERE" color={PALETTE.gold} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  chinagrain: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarMap id={id} W={W} H={H} ground={ground} t={t} seed={831} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="pins" />;
    const pulse = 1 + 0.04 * Math.sin(t / 11);
    return (
      <g>
        <GroundPlane y={ground} fill="#10182C" rim={C.grainGold} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs * (v.vIdx === 1 ? 1.12 : 1) * pulse})`}>
          <Glow x={0} y={0} r={240} kind="warm" o={0.5} />
          {/* Stylized China outline */}
          <path
            d="M -180 -10 L -130 -62 L -20 -58 L 65 -98 L 160 -78 L 138 -20 L 175 24 L 118 82 L 22 76 L -64 46 L -148 34 Z"
            fill="#473316"
            stroke={C.grainGold}
            strokeWidth={5}
            strokeLinejoin="round"
          />
          {[-70, 0, 70].map((sx, i) => (
            <g key={i} transform={`translate(${sx} 18)`}>
              <rect x={-18} y={-58} width={36} height={68} rx={6} fill={C.grainGold} stroke={INK} strokeWidth={3.5} />
              <ellipse cx={0} cy={-58} rx={18} ry={8} fill={C.grainWarm} stroke={INK} strokeWidth={3} />
            </g>
          ))}
          <BrandChip x={0} y={118} t={t + 4} text={v.vIdx === 2 ? '~50% STOCKS' : 'DEEP RESERVE'} color={PALETTE.gold} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} />
      </g>
    );
  },

  weeksleft: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={841} glowColor="#33111E" />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="edge" />;
    return (
      <g>
        <GroundPlane y={ground} fill="#141022" rim={C.alarmRed} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          <CalendarBoard cx={0} cy={-8} t={t} litCount={10} total={28} alert chip="WEEKS ONLY" />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  daysleft: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={851} glowColor="#45111E" />;
    if (layer === 'near') return <NearSparks W={W} H={H} t={t} seed={852} color={C.alarmRed} />;
    return (
      <g>
        <GroundPlane y={ground} fill="#160F20" rim={C.alarmRed} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          <CalendarBoard cx={0} cy={-8} t={t} litCount={3} total={14} alert chip="MERE DAYS" />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  walkhungry: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarDusk id={id} W={W} H={H} ground={ground} t={t} seed={861} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="edge" />;
    const dash = -(t * 2.5) % 36;
    return (
      <g>
        <GroundPlane y={ground} fill={C.asphalt} rim={C.grainGold} />
        <CityCluster x={W * 0.78} y={ground} t={t} seed={71} count={5} maxH={220} scale={0.9} />
        {/* Illuminated trail markers & empty roadside bowls */}
        <path d={`M ${W * 0.14} ${ground - 4} Q ${cx} ${ground - 18} ${W * 0.74} ${ground - 4}`} fill="none" stroke={C.grainGold} strokeWidth={5} strokeDasharray="18 18" strokeDashoffset={dash} />
        {[0.24, 0.42, 0.58].map((fx, i) => (
          <g key={i} transform={`translate(${W * fx} ${ground})`}>
            <line x1={0} y1={0} x2={0} y2={-68} stroke={INK} strokeWidth={4} />
            <polygon points="-14,-68 24,-56 -14,-44" fill={C.grainGold} stroke={INK} strokeWidth={3} />
          </g>
        ))}
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[W * 0.78, ground - 110, 420], [cx, ground - 80, 460]]} veil={0.25 + v.phase * 0.04} />
      </g>
    );
  },

  shareconflict: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={871} glowColor="#331222" />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="edge" />;
    const tilt = Math.sin(t / 16) * 9;
    return (
      <g>
        <GroundPlane y={ground} fill="#141022" rim={C.alarmRed} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          <Glow x={0} y={0} r={240} kind="red" o={0.38} />
          <line x1={0} y1={-90} x2={0} y2={110} stroke="#4C486B" strokeWidth={12} strokeLinecap="round" />
          <rect x={-70} y={96} width={140} height={22} rx={6} fill="#322E4D" stroke={INK} strokeWidth={4} />
          <g transform={`translate(0 -75) rotate(${tilt})`}>
            <line x1={-145} y1={0} x2={145} y2={0} stroke={PALETTE.cream} strokeWidth={8} strokeLinecap="round" />
            <g transform={`translate(-145 58) rotate(${-tilt})`}>
              <line x1={0} y1={-58} x2={0} y2={0} stroke={PALETTE.cream} strokeWidth={3} />
              <WorldGrainSack x={0} y={10} scale={0.85} t={t} />
            </g>
            <g transform={`translate(145 58) rotate(${-tilt})`}>
              <line x1={0} y1={-58} x2={0} y2={0} stroke={PALETTE.cream} strokeWidth={3} />
              <rect x={-32} y={-24} width={64} height={48} rx={10} fill={C.alarmRed} stroke={INK} strokeWidth={4} />
              <text y={8} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={PALETTE.cream}>
                LOCK
              </text>
            </g>
          </g>
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.24 + v.phase * 0.04} />
      </g>
    );
  },

  grainship: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarOcean id={id} W={W} H={H} ground={ground} t={t} seed={881} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="waves" />;
    const bob = Math.sin(t / 14) * 5;
    const shipX = cx + Math.sin(t / 35) * 90;
    return (
      <g>
        <OceanPlane y={ground + 12} W={W} t={t} seed={882} />
        <IslandSlab x={W * 0.22} y={ground} w={270} surfaceColor={C.pavement} />
        <CityCluster x={W * 0.22} y={ground} t={t} seed={15} count={4} maxH={160} scale={0.75} />
        {/* Bulk cargo grain ship circling offshore */}
        <g transform={`translate(${shipX} ${heroY + 120 + bob})`}>
          <path d="M -125 0 L 135 0 L 105 42 L -105 42 Z" fill="#9E3338" stroke={INK} strokeWidth={4} />
          <rect x={-90} y={-24} width={150} height={24} fill={C.grainGold} stroke={INK} strokeWidth={4} />
          <rect x={70} y={-48} width={38} height={48} fill={PALETTE.cream} stroke={INK} strokeWidth={4} />
          <Glow x={88} y={-36} r={75} kind="warm" o={0.45} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY + 40, 560]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  portstay: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarOcean id={id} W={W} H={H} ground={ground} t={t} seed={891} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="waves" />;
    const iw = vert ? W * 0.78 : W * 0.62;
    return (
      <g>
        <OceanPlane y={ground + 18} W={W} t={t} seed={892} />
        <IslandSlab x={cx} y={ground} w={iw} surfaceColor={C.asphalt} />
        {/* Harbour gantry cranes & containers */}
        {[-iw * 0.24, iw * 0.2].map((kx, i) => (
          <g key={i} transform={`translate(${cx + kx} ${ground})`}>
            <path d="M -28 0 L -18 -195 L 18 -195 L 28 0" fill="none" stroke={C.alarmRed} strokeWidth={10} />
            <line x1={-60} y1={-195} x2={85} y2={-195} stroke={C.alarmRed} strokeWidth={10} strokeLinecap="round" />
            <rect x={-48} y={-38} width={52} height={38} fill={i === 0 ? C.waterBlue : C.grainGold} stroke={INK} strokeWidth={3.5} />
            <Glow x={80} y={-195} r={85} kind="warm" o={0.5} />
          </g>
        ))}
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 130, 560]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  firstcrisis: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { vert, cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={901} glowColor="#0F263E" />;
    if (layer === 'near') return <NearSparks W={W} H={H} t={t} seed={902} color={C.waterBlue} />;
    const gap = vert ? 145 : 175;
    const wProg = clamp(0.25 - p * 0.18, 0.04, 0.35);
    return (
      <g>
        <GroundPlane y={ground} fill="#101526" rim={C.waterBlue} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          {/* Water clock ahead (red/blue urgent) vs Food clock (gold) */}
          <g transform={`translate(${-gap} 0)`}>
            <Glow x={0} y={0} r={140} kind="cool" o={0.55} />
            <circle r={88} fill="#111930" stroke={C.waterBlue} strokeWidth={5} />
            <circle r={66} fill="none" stroke={C.alarmRed} strokeWidth={10} strokeDasharray={`${414 * wProg} 414`} transform="rotate(-90)" />
            <text y={8} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={26} fill={PALETTE.sky}>
              WATER
            </text>
            <BrandChip x={0} y={118} t={t + 3} text="FIRST!" color={PALETTE.red} />
          </g>
          <g transform={`translate(${gap} 0)`}>
            <circle r={88} fill="#141326" stroke={C.grainGold} strokeWidth={5} />
            <circle r={66} fill="none" stroke={C.grainGold} strokeWidth={10} strokeDasharray="310 414" transform="rotate(-90)" />
            <text y={8} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={26} fill={PALETTE.gold}>
              FOOD
            </text>
            <BrandChip x={0} y={118} t={t + 5} text="118 DAYS" color={PALETTE.gold} />
          </g>
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 520], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  watercrisis: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FullSky id={id} W={W} H={H} top="#241016" mid="#5E281F" bottom="#B35C36" horizon={ground} t={t} seed={911} starO={0.25} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="rocks" />;
    const dropY = (t * 6) % 130;
    return (
      <g>
        <GroundPlane y={ground} fill="#362523" rim={C.alarmRed} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          <Glow x={0} y={0} r={220} kind={v.vIdx === 1 ? 'red' : 'cool'} o={0.42} />
          {/* Stylized brass tap & single falling droplet */}
          <path d="M -110 -50 L 35 -50 Q 65 -50 65 -15 L 65 8 L 28 8 L 28 -15 L -110 -15 Z" fill="#8C99B3" stroke={INK} strokeWidth={4} />
          <rect x={-35} y={-80} width={56} height={16} rx={6} fill={C.alarmRed} stroke={INK} strokeWidth={3.5} />
          <path d={`M 46 ${24 + dropY} Q 58 ${44 + dropY} 46 ${54 + dropY} Q 34 ${44 + dropY} 46 ${24 + dropY} Z`} fill={C.waterBlue} stroke={INK} strokeWidth={3} opacity={1 - dropY / 140} />
          <BrandChip x={0} y={120} t={t + 4} text="DRY TAPS" color={PALETTE.red} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} />
      </g>
    );
  },

  rivergone: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { vert, cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarDusk id={id} W={W} H={H} ground={ground} t={t} seed={921} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="rocks" />;
    const span = vert ? W * 0.28 : W * 0.28;
    const gap = easeInOut(p);
    return (
      <g>
        <OceanPlane y={ground + 14} W={W} t={t} seed={922} dark />
        <TownHouse x={cx - span} y={ground} w={90} h={124} t={t} seed={2} />
        <TownHouse x={cx + span} y={ground} w={90} h={124} t={t} seed={5} />
        <path
          d={`M ${cx - span + 45} ${ground - 4} Q ${cx} ${ground + 24} ${cx + span - 45} ${ground - 4}`}
          fill="none"
          stroke={C.waterBlue}
          strokeWidth={18}
          strokeDasharray="16 20"
          opacity={1 - gap * 0.78}
        />
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 80, 520]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  reservoirgone: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarDusk id={id} W={W} H={H} ground={ground} t={t} seed={931} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="rocks" />;
    return (
      <g>
        <GroundPlane y={ground} fill="#362A28" rim="#947B6A" />
        {/* Huge concrete dam wall holding back empty basin */}
        <g transform={`translate(${cx} ${ground})`}>
          <polygon points="-240,0 -185,-190 185,-190 240,0" fill="#4E556B" stroke={INK} strokeWidth={4} />
          {[-100, 0, 100].map((dx, i) => (
            <rect key={i} x={dx - 16} y={-150} width={32} height={150} fill="#31374A" stroke={INK} strokeWidth={3} />
          ))}
          <BrandChip x={0} y={-220} t={t + 4} text="EMPTY BASIN" color={PALETTE.orange} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 110, 540]]} veil={0.24 + v.phase * 0.04} />
      </g>
    );
  },

  citytank: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { vert, cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarDusk id={id} W={W} H={H} ground={ground} t={t} seed={941} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="rooftops" />;
    const span = vert ? W * 0.25 : W * 0.24;
    const lvl = clamp(0.32 - p * 0.16, 0.08, 0.4);
    return (
      <g>
        <GroundPlane y={ground} fill={C.cityDark} rim={PALETTE.cream} />
        {[-span, 0, span].map((tx, i) => (
          <g key={i} transform={`translate(${cx + tx} ${ground})`}>
            <line x1={-32} y1={0} x2={-32} y2={-65} stroke={INK} strokeWidth={6} />
            <line x1={32} y1={0} x2={32} y2={-65} stroke={INK} strokeWidth={6} />
            <rect x={-48} y={-175} width={96} height={110} rx={10} fill="#6B4A3E" stroke={INK} strokeWidth={4} />
            <polygon points="-54,-175 0,-208 54,-175" fill="#463336" stroke={INK} strokeWidth={4} />
            {/* Sight-glass gauge low */}
            <rect x={-8} y={-158} width={16} height={78} rx={5} fill="#14182B" stroke={INK} strokeWidth={3} />
            <rect x={-5} y={-80 - 72 * lvl} width={10} height={72 * lvl} rx={3} fill={C.alarmRed} />
            <Glow x={0} y={-120} r={85} kind="red" o={0.35 + 0.15 * Math.sin(t / 8 + i)} />
          </g>
        ))}
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 120, 560]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },
};
