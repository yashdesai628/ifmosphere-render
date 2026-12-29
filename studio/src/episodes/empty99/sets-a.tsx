import React from 'react';
import { clamp, easeInOut, easeOut, backOut } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { GroundPlane, PALETTE, BrandChip, FONTS } from '../../brand';
import type { SetProps } from './render';
import {
  C, INK, layout, variantOf, FarNight, FarDusk, FarDawn, FarStage, FarMap, FarOcean, FullSky,
  OceanPlane, CityCluster, IslandSlab, NearSparks, NearCornerFrame, StageAtmosphere,
} from './sets-shared';
import { TownHouse, StreetLamp, WorldMapGraphic, PieDiagram } from './sets-widgets';

export const SETS_A: Record<string, React.FC<SetProps>> = {
  mapcollapse: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { vert, cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarMap id={id} W={W} H={H} ground={ground} t={t} seed={v.seed * 7} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="waves" />;
    const collapse = clamp(0.28 + v.phase + 0.62 * easeInOut(p));
    const streetW = vert ? W * 0.86 : W * 0.7;
    return (
      <g>
        <OceanPlane y={ground + 24} W={W} t={t} seed={14 + v.vIdx} />
        <WorldMapGraphic cx={cx} cy={heroY} scale={hs} t={t} collapse={collapse} chip={v.vIdx % 2 === 1 ? '99% GONE' : undefined} />
        {/* Surviving city street island right around Pip */}
        <IslandSlab x={cx} y={ground} w={streetW} surfaceColor={C.pavement} rimColor={PALETTE.cream} />
        <TownHouse x={cx - streetW * 0.36} y={ground} w={92} h={136} t={t} seed={1} />
        <TownHouse x={cx + streetW * 0.35} y={ground} w={98} h={152} t={t} seed={4} roofColor="#334B5E" />
        <StreetLamp x={cx - streetW * 0.22} y={ground} h={195} t={t} alert={v.alert} />
        <StreetLamp x={cx + streetW * 0.22} y={ground} h={195} t={t} alert={v.alert} />
        {/* Crosswalk markings */}
        {[-60, -20, 20, 60].map((dx) => (
          <rect key={dx} x={cx + dx - 12} y={ground - 4} width={24} height={6} rx={2} fill={PALETTE.cream} opacity={0.75} />
        ))}
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 440], [cx - streetW * 0.22, ground - 150, 280], [cx + streetW * 0.22, ground - 150, 280]]} />
      </g>
    );
  },

  fieldsfade: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { cx, heroY } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarDusk id={id} W={W} H={H} ground={ground} t={t} seed={23 + v.vIdx} alert={v.alert} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="wheat" />;
    const fade = easeInOut(clamp(p + v.phase * 0.5));
    return (
      <g>
        <OceanPlane y={ground + 12} W={W} t={t} seed={31} />
        {/* Distant surviving city cluster on central island */}
        <CityCluster x={cx + W * 0.2} y={ground} t={t} seed={7} count={5} maxH={180} scale={0.85} />
        <IslandSlab x={cx + W * 0.2} y={ground} w={300} surfaceColor={C.pavement} />
        {/* Dissolving wheat field strip on left/center */}
        <g opacity={clamp(1 - fade * 0.88, 0.12, 1)}>
          <path d={`M -100 ${ground} L ${cx + 40} ${ground} L ${cx - 40} ${ground - 28} L -100 ${ground - 22} Z`} fill="#B57E22" stroke={INK} strokeWidth={4} />
          {Array.from({ length: 24 }).map((_, i) => {
            const sx = 60 + i * ((W * 0.56) / 24);
            const dissolve = clamp((fade * 1.4 - i / 28) * 2.2);
            const sway = Math.sin(t / 12 + i * 0.6) * 6;
            return (
              <g key={i} transform={`translate(${sx} ${ground - 12 - dissolve * 110})`} opacity={clamp(1 - dissolve)}>
                <line x1={0} y1={0} x2={sway} y2={-62} stroke={C.grainGold} strokeWidth={4} strokeLinecap="round" />
                <ellipse cx={sway} cy={-66} rx={5} ry={12} fill={C.grainWarm} stroke={INK} strokeWidth={2.5} />
              </g>
            );
          })}
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 420], [cx + W * 0.2, ground - 90, 320]]} />
      </g>
    );
  },

  desertfade: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { cx, heroY } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') {
      return <FullSky id={id} W={W} H={H} top="#24101B" mid="#7A3122" bottom="#DF7F43" horizon={ground} t={t} seed={33} sun={{ x: W * 0.78, y: ground * 0.48, r: 50 }} haze />;
    }
    if (layer === 'near') return <NearSparks W={W} H={H} t={t} seed={55} color="#FFB86B" />;
    const fade = easeInOut(p);
    return (
      <g>
        <OceanPlane y={ground + 8} W={W} t={t} seed={42} />
        {/* Dissolving desert dunes */}
        <g opacity={1 - fade * 0.75} transform={`translate(0 ${fade * 26})`}>
          <path d={`M -300 ${ground} Q ${W * 0.2} ${ground - 140} ${W * 0.55} ${ground} Q ${W * 0.85} ${ground - 120} ${W + 300} ${ground} Z`} fill="#B55B31" stroke={INK} strokeWidth={4} />
          <path d={`M -300 ${ground} Q ${W * 0.35} ${ground - 90} ${W * 0.7} ${ground} L -300 ${ground} Z`} fill="#D87D44" stroke={INK} strokeWidth={3.5} />
        </g>
        {/* Surviving oasis town */}
        <IslandSlab x={cx} y={ground} w={340} surfaceColor="#C28D59" rimColor="#FFE4BA" />
        <ellipse cx={cx} cy={ground - 6} rx={72} ry={10} fill={C.waterBlue} stroke={INK} strokeWidth={3} />
        <TownHouse x={cx - 88} y={ground} w={84} h={118} t={t} seed={2} wallColor="#C79F73" roofColor="#8B4D3B" />
        <TownHouse x={cx + 88} y={ground} w={84} h={132} t={t} seed={5} wallColor="#B68B62" roofColor="#6E3B34" />
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 70, 380], [W * 0.78, heroY, 340]]} />
      </g>
    );
  },

  streetstay: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarNight id={id} W={W} H={H} ground={ground} t={t} seed={19} warm />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="edge" />;
    const w = vert ? W * 0.84 : W * 0.66;
    return (
      <g>
        <OceanPlane y={ground + 24} W={W} t={t} seed={18} dark />
        <IslandSlab x={cx} y={ground} w={w} surfaceColor={C.asphalt} rimColor={PALETTE.cream} />
        <TownHouse x={cx - w * 0.36} y={ground} w={106} h={158} t={t} seed={10} />
        <TownHouse x={cx - w * 0.16} y={ground} w={92} h={134} t={t} seed={11} wallColor="#383459" roofColor="#5E3545" />
        <TownHouse x={cx + w * 0.16} y={ground} w={96} h={146} t={t} seed={12} wallColor="#2C3A52" />
        <TownHouse x={cx + w * 0.36} y={ground} w={104} h={164} t={t} seed={13} roofColor="#4D3D5C" />
        <StreetLamp x={cx - w * 0.27} y={ground} h={205} t={t} />
        <StreetLamp x={cx + w * 0.02} y={ground} h={205} t={t} />
        <StreetLamp x={cx + w * 0.28} y={ground} h={205} t={t} />
        {/* End barriers at cliff edges */}
        {[-w * 0.48, w * 0.48].map((bx, i) => (
          <rect key={i} x={cx + bx - 6} y={ground - 36} width={12} height={36} rx={3} fill={C.alarmRed} stroke={INK} strokeWidth={3} />
        ))}
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 120, 520], [cx - w * 0.27, ground - 160, 260], [cx + w * 0.28, ground - 160, 260]]} veil={0.3 + v.damage * 0.1} />
      </g>
    );
  },

  citystay: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarNight id={id} W={W} H={H} ground={ground} t={t} seed={29} warm />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="rooftops" />;
    const iw = vert ? W * 0.82 : W * 0.62;
    return (
      <g>
        <OceanPlane y={ground + 22} W={W} t={t} seed={26} />
        <IslandSlab x={cx} y={ground} w={iw} surfaceColor={C.pavement} />
        <CityCluster x={cx - iw * 0.24} y={ground} t={t} seed={21} count={5} maxH={260} scale={0.95} />
        <CityCluster x={cx + iw * 0.22} y={ground} t={t} seed={25} count={5} maxH={290} scale={1.0} alert={v.alert} />
        {/* Cut-off bridge stub */}
        <path d={`M ${cx + iw * 0.45} ${ground - 22} L ${cx + iw * 0.62} ${ground - 22} L ${cx + iw * 0.6} ${ground - 4} L ${cx + iw * 0.45} ${ground - 4} Z`} fill={C.cityMid} stroke={INK} strokeWidth={4} />
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 160, 560]]} />
      </g>
    );
  },

  roofedge: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { vert, cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarDusk id={id} W={W} H={H} ground={ground} t={t} seed={43} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="rooftops" />;
    const edgeX = vert ? W * 0.72 : W * 0.64;
    return (
      <g>
        <OceanPlane y={ground + 18} W={W} t={t} seed={44} />
        {/* Wide rooftop block terminating at sheer cliff over empty ocean */}
        <rect x={-400} y={ground - 12} width={edgeX + 400} height={190} fill={C.cityDark} stroke={INK} strokeWidth={4} />
        <line x1={-400} y1={ground - 12} x2={edgeX} y2={ground - 12} stroke={PALETTE.cream} strokeWidth={3.5} opacity={0.7} />
        <TownHouse x={edgeX - 110} y={ground - 12} w={110} h={160} t={t} seed={6} />
        <TownHouse x={edgeX - 240} y={ground - 12} w={100} h={130} t={t} seed={8} />
        <TownHouse x={edgeX - 365} y={ground - 12} w={110} h={175} t={t} seed={9} />
        {/* Rooftop water tank near edge */}
        <rect x={edgeX - 50} y={ground - 88} width={38} height={46} rx={4} fill="#5C443B" stroke={INK} strokeWidth={3.5} />
        <line x1={edgeX - 42} y1={ground - 42} x2={edgeX - 42} y2={ground - 12} stroke={INK} strokeWidth={4} />
        <line x1={edgeX - 20} y1={ground - 42} x2={edgeX - 20} y2={ground - 12} stroke={INK} strokeWidth={4} />
        <Glow x={edgeX + 180} y={ground - 100} r={240 + p * 40} kind="cool" o={0.35 + v.phase * 0.1} />
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 110, 520], [edgeX + 80, ground, 280]]} />
      </g>
    );
  },

  pavementedge: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarOcean id={id} W={W} H={H} ground={ground} t={t} seed={52} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="waves" />;
    const endX = W * 0.68;
    return (
      <g>
        <OceanPlane y={ground + 28} W={W} t={t} seed={51} />
        {/* Cantilevered concrete pavement slab ending abruptly over ocean */}
        <rect x={-500} y={ground - 10} width={endX + 500} height={58} rx={4} fill={C.pavement} stroke={INK} strokeWidth={4} />
        <line x1={-500} y1={ground - 10} x2={endX} y2={ground - 10} stroke={PALETTE.cream} strokeWidth={3.5} opacity={0.8} />
        {/* Yellow warning end strip */}
        <rect x={endX - 36} y={ground - 10} width={36} height={14} fill={C.grainGold} stroke={INK} strokeWidth={3} />
        {/* Paving joints */}
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={i} x1={endX - 110 * (i + 1)} y1={ground - 10} x2={endX - 110 * (i + 1)} y2={ground + 48} stroke={INK} strokeWidth={3} opacity={0.5} />
        ))}
        <StreetLamp x={endX - 85} y={ground - 10} h={210} t={t} alert={v.alert} />
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 100, 480], [endX - 45, ground - 150, 260]]} />
      </g>
    );
  },

  survivors: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarDawn id={id} W={W} H={H} ground={ground} t={t} seed={63 + v.vIdx} />;
    if (layer === 'near') return <NearSparks W={W} H={H} t={t} seed={64} color="#FFE08A" />;
    const w = vert ? W * 0.86 : W * 0.78;
    const warmBoost = v.vIdx === 1 ? 0.25 : 0;
    return (
      <g>
        <GroundPlane y={ground} fill={C.pavement} rim={PALETTE.gold} />
        {/* Intact thriving town blocks with glowing warm windows */}
        <TownHouse x={cx - w * 0.36} y={ground} w={116} h={176} t={t} seed={1} wallColor="#3A3154" />
        <TownHouse x={cx - w * 0.19} y={ground} w={100} h={148} t={t} seed={2} wallColor="#4A385C" roofColor="#8B4A4A" />
        <TownHouse x={cx + w * 0.19} y={ground} w={108} h={162} t={t} seed={3} wallColor="#343F5E" />
        <TownHouse x={cx + w * 0.36} y={ground} w={116} h={184} t={t} seed={4} wallColor="#3F3459" roofColor="#6E4652" />
        {/* Warm cafe tables & glowing string lanterns */}
        {[-w * 0.28, w * 0.28].map((tx, i) => (
          <g key={i} transform={`translate(${cx + tx} ${ground})`}>
            <line x1={0} y1={0} x2={0} y2={-38} stroke={INK} strokeWidth={4} />
            <ellipse cx={0} cy={-38} rx={26} ry={7} fill="#D98A4E" stroke={INK} strokeWidth={3.5} />
            <circle cx={0} cy={-48} r={6} fill={C.windowWarm} stroke={INK} strokeWidth={2.5} />
            <Glow x={0} y={-48} r={85} kind="warm" o={0.5 + warmBoost} />
          </g>
        ))}
        <StreetLamp x={cx - w * 0.08} y={ground} h={215} t={t} />
        <StreetLamp x={cx + w * 0.09} y={ground} h={215} t={t} />
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 130, 620]]} veil={0.18} />
      </g>
    );
  },

  foodclock: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={71} glowColor={v.alert || v.vIdx === 2 ? '#3A1120' : '#261C3D'} />;
    if (layer === 'near') return <NearSparks W={W} H={H} t={t} seed={72} color={v.alert ? C.alarmRed : C.grainGold} />;
    const r = 135 * hs;
    const circ = 2 * Math.PI * (r - 16);
    const frac = clamp(0.85 - p * 0.35 - v.phase * 0.2, 0.15, 0.95);
    const accent = v.alert || v.vIdx >= 2 ? C.alarmRed : C.grainGold;
    return (
      <g>
        <GroundPlane y={ground} fill="#141124" rim={accent} />
        <g transform={`translate(${cx} ${heroY}) scale(${backOut(clamp(t / 8))})`}>
          <Glow x={0} y={0} r={r * 1.9} kind={v.alert ? 'red' : 'warm'} o={0.48} />
          <circle cx={0} cy={0} r={r} fill="#131024" stroke={INK} strokeWidth={4} />
          <circle cx={0} cy={0} r={r - 16} fill="none" stroke="#282342" strokeWidth={12} />
          <circle cx={0} cy={0} r={r - 16} fill="none" stroke={accent} strokeWidth={12} strokeLinecap="round" strokeDasharray={`${circ * frac} ${circ}`} transform="rotate(-90)" />
          {/* 12 tick notches */}
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={i} x1={0} y1={-r + 28} x2={0} y2={-r + 38} stroke={PALETTE.cream} strokeWidth={3} transform={`rotate(${i * 30})`} opacity={0.6} />
          ))}
          {/* Grain-sack-weighted clock hands */}
          <g transform={`rotate(${t * 1.5})`}>
            <line x1={0} y1={12} x2={0} y2={-r + 44} stroke={C.grainGold} strokeWidth={5} strokeLinecap="round" />
            <circle cx={0} cy={-r + 48} r={10} fill={C.grainGold} stroke={INK} strokeWidth={3} />
          </g>
          <g transform={`rotate(${t * 5.2 + 95})`}>
            <line x1={0} y1={10} x2={0} y2={-r + 56} stroke={PALETTE.cream} strokeWidth={3.5} strokeLinecap="round" />
          </g>
          <circle cx={0} cy={0} r={8} fill={accent} stroke={INK} strokeWidth={3} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 100, 320]]} />
      </g>
    );
  },

  guesscards: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={81} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="edge" />;
    const gap = vert ? 185 : 210;
    const cols = [C.waterBlue, C.grainGold, C.alarmRed];
    const labels = ['?? DAYS', '??? DAYS', '? DAYS'];
    return (
      <g>
        <GroundPlane y={ground} fill="#141122" rim={PALETTE.gold} />
        {[-1, 0, 1].map((idx, i) => {
          const active = i === v.vIdx % 3;
          const bob = Math.sin(t / 12 + i * 1.6) * 8;
          const s = backOut(clamp((t - i * 3) / 7)) * (active ? 1.08 : 0.96) * hs;
          return (
            <g key={i} transform={`translate(${cx + idx * gap} ${heroY + bob - (active ? 14 : 0)}) scale(${s})`}>
              <Glow x={0} y={0} r={140} kind={i === 2 ? 'red' : i === 0 ? 'cool' : 'warm'} o={active ? 0.5 : 0.22} />
              <rect x={-72} y={-102} width={144} height={204} rx={16} fill="#16142B" stroke={INK} strokeWidth={4} />
              <rect x={-64} y={-94} width={128} height={188} rx={12} fill="none" stroke={cols[i]} strokeWidth={3} opacity={0.85} />
              <text y={8} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={78} fill={PALETTE.gold}>
                ?
              </text>
              <text y={68} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.cream}>
                {labels[i]}
              </text>
            </g>
          );
        })}
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 540], [cx, ground - 90, 320]]} />
      </g>
    );
  },

  defineempty: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarMap id={id} W={W} H={H} ground={ground} t={t} seed={91} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="edge" />;
    const fade = easeOut(clamp(p + (v.vIdx % 2) * 0.35));
    const parcels = [
      { gx: -1, gy: -1, city: false }, { gx: 0, gy: -1, city: true }, { gx: 1, gy: -1, city: false },
      { gx: -1, gy: 0, city: false }, { gx: 0, gy: 0, city: true }, { gx: 1, gy: 0, city: false },
    ];
    return (
      <g>
        <GroundPlane y={ground} fill="#11192E" rim={C.landRim} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          <Glow x={0} y={0} r={260} kind="cool" o={0.38} />
          {parcels.map((pc, i) => {
            const px = pc.gx * 168;
            const py = pc.gy * 114 + 45;
            const drop = pc.city ? 0 : fade * 40;
            const op = pc.city ? 1 : clamp(1 - fade * 0.72, 0.2, 1);
            return (
              <g key={i} transform={`translate(${px} ${py + drop})`} opacity={op}>
                <rect
                  x={-74}
                  y={-46}
                  width={148}
                  height={92}
                  rx={12}
                  fill={pc.city ? '#2D2A4A' : '#18544A'}
                  stroke={INK}
                  strokeWidth={4}
                  strokeDasharray={pc.city ? undefined : '8 6'}
                />
                <text y={8} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={pc.city ? PALETTE.gold : PALETTE.cyan}>
                  {pc.city ? 'CITY' : 'EMPTY'}
                </text>
              </g>
            );
          })}
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 500], [cx, ground - 100, 340]]} />
      </g>
    );
  },

  townsstay: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarDawn id={id} W={W} H={H} ground={ground} t={t} seed={103} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="crates" />;
    const iw = vert ? W * 0.8 : W * 0.6;
    return (
      <g>
        <OceanPlane y={ground + 22} W={W} t={t} seed={104} />
        <IslandSlab x={cx} y={ground} w={iw} surfaceColor="#3D594A" rimColor={C.landRim} />
        {/* Village houses & church steeple */}
        <TownHouse x={cx - iw * 0.3} y={ground} w={86} h={118} t={t} seed={1} wallColor="#4A3F5C" roofColor="#A35249" />
        <g transform={`translate(${cx} ${ground})`}>
          <rect x={-36} y={-140} width={72} height={140} fill="#4E4A66" stroke={INK} strokeWidth={4} />
          <polygon points="-24,-140 0,-230 24,-140" fill="#7D4952" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <circle cx={0} cy={-110} r={14} fill={C.windowWarm} stroke={INK} strokeWidth={3} />
          <Glow x={0} y={-110} r={90} kind="warm" o={0.4 + v.phase * 0.1} />
        </g>
        <TownHouse x={cx + iw * 0.3} y={ground} w={86} h={124} t={t} seed={3} wallColor="#453D56" roofColor="#8C4E42" />
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 130, 520]]} />
      </g>
    );
  },

  roadsstay: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx, heroY } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarOcean id={id} W={W} H={H} ground={ground} t={t} seed={115} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="waves" />;
    const dash = -(t * 3) % 48;
    const span = vert ? W * 0.34 : W * 0.32;
    return (
      <g>
        <OceanPlane y={ground + 18} W={W} t={t} seed={116} />
        {/* Elevated road ribbon connecting two islands over ocean */}
        <path
          d={`M ${-200} ${ground} Q ${cx - span} ${ground - 36} ${cx} ${ground} Q ${cx + span} ${ground + 26} ${W + 200} ${ground - 10}`}
          fill="none"
          stroke={INK}
          strokeWidth={44}
        />
        <path
          d={`M ${-200} ${ground} Q ${cx - span} ${ground - 36} ${cx} ${ground} Q ${cx + span} ${ground + 26} ${W + 200} ${ground - 10}`}
          fill="none"
          stroke={C.asphalt}
          strokeWidth={34}
        />
        <path
          d={`M ${-200} ${ground} Q ${cx - span} ${ground - 36} ${cx} ${ground} Q ${cx + span} ${ground + 26} ${W + 200} ${ground - 10}`}
          fill="none"
          stroke={C.grainGold}
          strokeWidth={4}
          strokeDasharray="22 26"
          strokeDashoffset={dash}
        />
        <TownHouse x={cx - span} y={ground - 28} w={74} h={96} t={t} seed={2} />
        <TownHouse x={cx + span} y={ground - 6} w={78} h={104} t={t} seed={5} />
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 440], [cx, ground - 60, 460]]} veil={0.22 + v.phase * 0.05} />
      </g>
    );
  },

  onepercent: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={121} glowColor="#122B4A" />;
    if (layer === 'near') return <NearSparks W={W} H={H} t={t} seed={122} color={C.windowCyan} />;
    const r = 135 * hs;
    const pct = v.vIdx === 2 ? '1%' : '1.0%';
    return (
      <g>
        <GroundPlane y={ground} fill="#101326" rim={C.windowCyan} />
        <PieDiagram
          cx={cx}
          cy={heroY}
          r={r}
          t={t}
          p={p}
          donut={0.56}
          centerText={pct}
          centerSub="BUILT LAND"
          slices={[
            { frac: 0.03, color: C.grainGold, pop: true },
            { frac: 0.97, color: '#1B223B' },
          ]}
        />
        <CityCluster x={cx + r + 52} y={heroY + 35} t={t} seed={3} count={4} maxH={88} scale={0.55} />
        <BrandChip x={cx} y={heroY + r + 38} t={t + 4} text={v.vIdx === 1 ? 'ONLY 1%' : '1% BUILT'} color={PALETTE.cyan} />
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 460], [cx, ground - 90, 320]]} />
      </g>
    );
  },

  habitablepie: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={131} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="edge" />;
    const r = 138 * hs;
    return (
      <g>
        <GroundPlane y={ground} fill="#121426" rim={C.landRim} />
        <PieDiagram
          cx={cx}
          cy={heroY}
          r={r}
          t={t}
          p={p}
          slices={[
            { frac: 0.02, color: C.windowCyan, pop: true },
            { frac: 0.49, color: C.grainGold },
            { frac: 0.37, color: C.landGreen },
            { frac: 0.12, color: '#537A96' },
          ]}
        />
        <BrandChip x={cx - 170} y={heroY - 80} t={t + 2} text="FARMS 50%" color={PALETTE.gold} />
        <BrandChip x={cx + 175} y={heroY + 60} t={t + 5} text="FOREST 37%" color={PALETTE.green} />
        <BrandChip x={cx} y={heroY - r - 32} t={t + 8} text="CITY 1%" color={PALETTE.cyan} />
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 500], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.05} />
      </g>
    );
  },
};
