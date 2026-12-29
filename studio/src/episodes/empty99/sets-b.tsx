import React from 'react';
import { clamp, easeInOut, easeOut, backOut, rnd } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { GroundPlane, PALETTE, BrandChip } from '../../brand';
import type { SetProps } from './render';
import {
  C, INK, layout, variantOf, FarNight, FarMap, FarStage, FullSky,
  OceanPlane, CityCluster, IslandSlab, NearSparks, NearCornerFrame, StageAtmosphere,
} from './sets-shared';
import { PieDiagram, WorldMapGraphic, TownHouse } from './sets-widgets';

export const SETS_B: Record<string, React.FC<SetProps>> = {
  farmpie: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={201} glowColor="#2B2214" />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="wheat" />;
    const alert = v.vIdx === 1 || v.alert;
    return (
      <g>
        <GroundPlane y={ground} fill="#181524" rim={C.grainGold} />
        <PieDiagram
          cx={cx}
          cy={heroY}
          r={138 * hs}
          t={t}
          p={p}
          slices={[
            { frac: 0.5, color: alert ? '#D97B34' : C.grainGold, pop: true },
            { frac: 0.37, color: '#244A47' },
            { frac: 0.13, color: '#242942' },
          ]}
        />
        <BrandChip x={cx + 155} y={heroY - 40} t={t + 4} text={alert ? 'FARMS DELETED' : '~50% FARMLAND'} color={alert ? PALETTE.red : PALETTE.gold} />
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} />
      </g>
    );
  },

  forestpie: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={211} glowColor="#0F2D27" />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="pine" />;
    const r = 136 * hs;
    return (
      <g>
        <GroundPlane y={ground} fill="#111C22" rim={C.landRim} />
        <PieDiagram
          cx={cx}
          cy={heroY}
          r={r}
          t={t}
          p={p}
          slices={[
            { frac: 0.37, color: C.landGreen, pop: true },
            { frac: 0.5, color: '#3B364C' },
            { frac: 0.13, color: '#242A3E' },
          ]}
        />
        {/* Stylized conifers sitting inside popped forest slice */}
        {[[-38, -22], [-14, -36], [10, -18]].map(([tx, ty], i) => (
          <polygon
            key={i}
            transform={`translate(${cx + 72 + tx} ${heroY + 34 + ty})`}
            points="-12,18 0,-18 12,18"
            fill="#76E8BE"
            stroke={INK}
            strokeWidth={3}
          />
        ))}
        <BrandChip x={cx + 150} y={heroY + 75} t={t + 5} text="37% FOREST" color={PALETTE.green} />
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.25 + v.phase * 0.05} />
      </g>
    );
  },

  icepie: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FullSky id={id} W={W} H={H} top="#13223D" mid="#2E547D" bottom="#82B2D4" horizon={ground} t={t} seed={221} starO={0.35} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="rocks" />;
    return (
      <g>
        <GroundPlane y={ground} fill="#1E2C42" rim="#C9EAFF" />
        <PieDiagram
          cx={cx}
          cy={heroY}
          r={136 * hs}
          t={t}
          p={p}
          slices={[
            { frac: 0.14, color: '#D6F0FF', pop: true },
            { frac: 0.18, color: '#D98C4E', pop: true },
            { frac: 0.68, color: '#273552' },
          ]}
        />
        <BrandChip x={cx - 140} y={heroY - 70} t={t + 4} text="ICE + DESERT" color={PALETTE.sky} />
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 500], [cx, ground - 90, 320]]} veil={0.2 + v.phase * 0.04} />
      </g>
    );
  },

  libyastack: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarMap id={id} W={W} H={H} ground={ground} t={t} seed={231} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="edge" />;
    const stackProg = clamp(p * 1.3 + v.vIdx * 0.25);
    return (
      <g>
        <OceanPlane y={ground + 18} W={W} t={t} seed={232} dark />
        <IslandSlab x={cx} y={ground} w={360} surfaceColor={C.pavement} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          <Glow x={0} y={0} r={240} kind="warm" o={0.42} />
          {/* Recognizable Libya border outline */}
          <path
            d="M -110 -95 L -20 -98 L 40 -82 L 108 -74 L 112 72 L 26 98 L -22 76 L -92 86 L -116 14 L -94 -34 Z"
            fill="#143D40"
            stroke={C.grainGold}
            strokeWidth={5}
            strokeLinejoin="round"
          />
          {/* Tiny city towers stacking into Libya */}
          {Array.from({ length: 12 }).map((_, i) => {
            const col = i % 4;
            const row = Math.floor(i / 4);
            const drop = backOut(clamp((stackProg * 14 - i) / 2.2));
            const tx = -78 + col * 48;
            const ty = -42 + row * 48;
            return (
              <g key={i} transform={`translate(${tx} ${ty}) scale(${drop})`}>
                <rect x={-14} y={-22} width={28} height={32} rx={3} fill="#363357" stroke={INK} strokeWidth={3} />
                <rect x={-8} y={-14} width={16} height={6} fill={C.windowWarm} opacity={0.8} />
                <rect x={-8} y={-3} width={16} height={6} fill={C.windowCyan} opacity={0.75} />
              </g>
            );
          })}
          <BrandChip x={0} y={136} t={t + 4} text={v.vIdx === 1 ? 'EVERY CITY IN LIBYA' : 'LIBYA'} color={PALETTE.gold} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 460], [cx, ground - 90, 320]]} />
      </g>
    );
  },

  giantsfall: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarMap id={id} W={W} H={H} ground={ground} t={t} seed={241} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="pins" />;
    const deflate = clamp(0.25 + p * 0.65 + (v.vIdx % 2) * 0.15, 0.15, 0.9);
    const giants = [
      { x: -170, y: 10, d: 'M -65 -50 L 65 -65 L 82 22 L -10 56 L -74 28 Z', c: '#2D6B73' },
      { x: 0, y: -15, d: 'M -82 -44 L 84 -54 L 74 44 L -38 64 L -88 18 Z', c: '#2B856E' },
      { x: 170, y: 15, d: 'M -66 -46 L 62 -36 L 78 38 L -28 54 L -70 12 Z', c: '#357A8C' },
    ];
    return (
      <g>
        <OceanPlane y={ground + 16} W={W} t={t} seed={242} dark />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          {giants.map((g, i) => {
            const s = 1 - deflate * (0.65 + 0.08 * Math.sin(t / 7 + i));
            return (
              <g key={i} transform={`translate(${g.x} ${g.y})`}>
                <path d={g.d} fill="none" stroke="#4D7896" strokeWidth={2.5} strokeDasharray="7 6" opacity={0.45} />
                <g transform={`scale(${s})`}>
                  <path d={g.d} fill={g.c} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
                </g>
                <circle cx={0} cy={0} r={7} fill={C.windowWarm} stroke={INK} strokeWidth={2.5} />
              </g>
            );
          })}
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 500], [cx, ground - 90, 320]]} />
      </g>
    );
  },

  russiashrink: ({ t, p, W, H, ground, layer, id, sp }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarMap id={id} W={W} H={H} ground={ground} t={t} seed={251} />;
    if (layer === 'near') return <NearSparks W={W} H={H} t={t} seed={252} color="#CFE9FF" />;
    const fade = easeInOut(p);
    return (
      <g>
        <OceanPlane y={ground + 16} W={W} t={t} seed={253} dark />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          <Glow x={-120} y={0} r={220} kind="cool" o={0.35} />
          <path
            d="M -230 -62 L -110 -86 L 75 -78 L 235 -56 L 210 24 L 105 46 L -15 32 L -140 62 L -225 32 Z"
            fill="#2E6482"
            stroke={INK}
            strokeWidth={4}
            opacity={1 - fade * 0.85}
            transform={`scale(${1 - fade * 0.25})`}
          />
          {[[-175, -18], [-150, 14], [-115, -24], [-40, 12], [65, 18], [168, 22]].map(([px, py], i) => (
            <circle key={i} cx={px} cy={py} r={i < 3 ? 8 : 5} fill={C.windowWarm} stroke={INK} strokeWidth={2.5} />
          ))}
          <BrandChip x={0} y={110} t={t + 5} text="17M KM2 -> DOTS" color={PALETTE.sky} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.05} />
      </g>
    );
  },

  canadashrink: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarMap id={id} W={W} H={H} ground={ground} t={t} seed={261} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="pine" />;
    const fade = easeInOut(p);
    return (
      <g>
        <OceanPlane y={ground + 16} W={W} t={t} seed={262} dark />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          <path
            d="M -205 -44 L -115 -92 L -20 -68 L 45 -88 L 145 -52 L 190 12 L 105 56 L -120 62 L -195 22 Z"
            fill="#287B6C"
            stroke={INK}
            strokeWidth={4}
            opacity={1 - fade * 0.85}
          />
          {[[-155, 42], [-65, 46], [30, 44], [85, 36], [125, 28]].map(([px, py], i) => (
            <g key={i} transform={`translate(${px} ${py})`}>
              <circle r={12} fill={C.landRim} opacity={0.35} />
              <circle r={7} fill={C.windowWarm} stroke={INK} strokeWidth={2.5} />
            </g>
          ))}
          <BrandChip x={0} y={108} t={t + 5} text="BORDER ISLANDS" color={PALETTE.green} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.05} />
      </g>
    );
  },

  ausshrink: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarMap id={id} W={W} H={H} ground={ground} t={t} seed={271} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="waves" />;
    const fade = easeInOut(p);
    return (
      <g>
        <OceanPlane y={ground + 16} W={W} t={t} seed={272} />
        <g transform={`translate(${cx} ${heroY}) scale(${hs})`}>
          {/* Outback interior fading */}
          <path
            d="M -145 -45 L -40 -78 L 55 -54 L 118 -82 L 152 -10 L 128 74 L 38 82 L -35 48 L -136 58 Z"
            fill="#C76238"
            stroke={INK}
            strokeWidth={4}
            opacity={1 - fade * 0.88}
          />
          {/* Coastal cities staying lit */}
          {[[-128, 38], [134, 42], [142, 8], [132, -26], [42, 72]].map(([px, py], i) => (
            <circle key={i} cx={px} cy={py} r={8} fill={C.windowWarm} stroke={INK} strokeWidth={3} />
          ))}
          <BrandChip x={0} y={118} t={t + 5} text="COASTAL RIM" color={PALETTE.orange} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.05} />
      </g>
    );
  },

  mongoliashrink: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { cx, heroY } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FullSky id={id} W={W} H={H} top="#181F36" mid="#464566" bottom="#B0845F" horizon={ground} t={t} seed={281} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="grass" />;
    const shrink = easeInOut(p);
    return (
      <g>
        <OceanPlane y={ground + 14} W={W} t={t} seed={282} />
        {/* Vast steppe collapsing from edges */}
        <g opacity={1 - shrink * 0.85} transform={`translate(${cx} ${ground}) scale(${1 - shrink * 0.72} 1)`}>
          <path d={`M ${-W * 0.45} 0 Q ${-W * 0.2} -95 0 -30 Q ${W * 0.25} -85 ${W * 0.45} 0 Z`} fill="#4D7856" stroke={INK} strokeWidth={4} />
        </g>
        <IslandSlab x={cx} y={ground} w={210} surfaceColor="#486858" />
        <TownHouse x={cx} y={ground} w={84} h={108} t={t} seed={1} />
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 420], [cx, ground - 70, 300]]} veil={0.2 + v.phase * 0.05} />
      </g>
    );
  },

  densitymong: ({ t, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={291} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="edge" />;
    const s = 230 * hs;
    return (
      <g>
        <GroundPlane y={ground} fill="#121426" rim={C.waterPale} />
        <g transform={`translate(${cx} ${heroY}) scale(${backOut(clamp(t / 7))})`}>
          <Glow x={0} y={0} r={240} kind="cool" o={0.35} />
          <rect x={-s / 2} y={-s / 2} width={s} height={s} rx={12} fill="#0D192E" stroke={C.waterBlue} strokeWidth={4} />
          {[-s * 0.25, 0, s * 0.25].map((g, i) => (
            <React.Fragment key={i}>
              <line x1={g} y1={-s / 2} x2={g} y2={s / 2} stroke="#28527D" strokeWidth={2} />
              <line x1={-s / 2} y1={g} x2={s / 2} y2={g} stroke="#28527D" strokeWidth={2} />
            </React.Fragment>
          ))}
          {/* Just TWO lonely dots */}
          {[[-52, -36], [48, 42]].map(([dx, dy], i) => (
            <g key={i} transform={`translate(${dx} ${dy})`}>
              <circle r={18 + Math.sin(t / 9 + i) * 4} fill={C.grainGold} opacity={0.32} />
              <circle r={8} fill={C.grainGold} stroke={INK} strokeWidth={3} />
            </g>
          ))}
          <BrandChip x={0} y={s / 2 + 30} t={t + 4} text={v.vIdx === 1 ? 'MONGOLIA: 2 / KM2' : '2 PER KM2'} color={PALETTE.sky} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 460], [cx, ground - 90, 320]]} />
      </g>
    );
  },

  flipmap: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={301} />;
    if (layer === 'near') return <NearSparks W={W} H={H} t={t} seed={302} color={C.grainGold} />;
    const flip = Math.cos(easeInOut(p) * Math.PI);
    const flipped = flip < 0;
    return (
      <g>
        <GroundPlane y={ground} fill="#101528" rim={C.grainGold} />
        <WorldMapGraphic
          cx={cx}
          cy={heroY}
          scale={hs}
          t={t}
          flip={Math.max(0.12, Math.abs(flip))}
          collapse={flipped ? 0.85 : 0.05}
          chip={flipped ? 'DENSE CITIES' : 'LAND AREA'}
        />
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  singapore: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarNight id={id} W={W} H={H} ground={ground} t={t} seed={311} warm />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="waves" />;
    const iw = vert ? W * 0.82 : W * 0.64;
    return (
      <g>
        <OceanPlane y={ground + 18} W={W} t={t} seed={312} />
        <IslandSlab x={cx} y={ground} w={iw} surfaceColor={C.pavement} rimColor={C.landRim} />
        {/* Marina-style triple towers + skypark boat silhouette */}
        <CityCluster x={cx - iw * 0.2} y={ground} t={t} seed={41} count={6} maxH={270} scale={1} />
        <g transform={`translate(${cx + iw * 0.22} ${ground})`}>
          {[-42, 0, 42].map((tx, i) => (
            <rect key={i} x={tx - 15} y={-225} width={30} height={225} rx={4} fill="#313B5E" stroke={INK} strokeWidth={4} />
          ))}
          <path d="M -78 -232 L 78 -244 L 84 -222 L -74 -216 Z" fill={C.landGreen} stroke={INK} strokeWidth={4} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 150, 560]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  monaco: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FullSky id={id} W={W} H={H} top="#121E3D" mid="#3E3668" bottom="#EB956C" horizon={ground} t={t} seed={321} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="waves" />;
    const iw = vert ? W * 0.8 : W * 0.62;
    return (
      <g>
        <OceanPlane y={ground + 18} W={W} t={t} seed={322} />
        <IslandSlab x={cx} y={ground} w={iw} surfaceColor="#B59F88" rimColor="#FFF0D6" />
        {/* Stepped hillside cliff packed with pastel apartments */}
        <polygon points={`${cx - iw * 0.42},${ground} ${cx - iw * 0.14},${ground - 190} ${cx + iw * 0.38},${ground - 120} ${cx + iw * 0.42},${ground}`} fill="#5D5166" stroke={INK} strokeWidth={4} />
        {[-120, -45, 30, 105].map((ox, i) => (
          <TownHouse key={i} x={cx + ox} y={ground - (i === 1 ? 60 : i === 2 ? 40 : 0)} w={68} h={102} t={t} seed={i + 4} wallColor="#E3C7A6" roofColor="#C9644B" />
        ))}
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 120, 520]]} veil={0.2 + v.phase * 0.04} />
      </g>
    );
  },

  densitysing: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { cx, heroY, hs } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarStage id={id} W={W} H={H} ground={ground} t={t} seed={331} glowColor="#2B2114" />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="edge" />;
    const s = 230 * hs;
    const count = Math.round(8329 * easeOut(clamp(p * 1.4)));
    return (
      <g>
        <GroundPlane y={ground} fill="#141326" rim={C.grainGold} />
        <g transform={`translate(${cx} ${heroY}) scale(${backOut(clamp(t / 7))})`}>
          <Glow x={0} y={0} r={260} kind="warm" o={0.5} />
          <rect x={-s / 2} y={-s / 2} width={s} height={s} rx={12} fill="#1B1932" stroke={C.grainGold} strokeWidth={4} />
          {Array.from({ length: 100 }).map((_, i) => {
            const dx = -s * 0.42 + (i % 10) * (s * 0.092) + (rnd(9, i) - 0.5) * 8;
            const dy = -s * 0.42 + Math.floor(i / 10) * (s * 0.092) + (rnd(11, i) - 0.5) * 8;
            return <circle key={i} cx={dx} cy={dy} r={3.5 + Math.sin(t / 8 + i) * 1} fill={i % 3 === 0 ? C.windowCyan : C.grainGold} />;
          })}
          <BrandChip x={0} y={s / 2 + 30} t={t + 4} text={`${count.toLocaleString()} / KM2`} color={PALETTE.gold} />
        </g>
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, heroY, 480], [cx, ground - 90, 320]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },

  densegrid: ({ t, W, H, ground, layer, sp, id }) => {
    const { vert, cx } = layout(W, H, ground);
    const v = variantOf(id, sp);
    if (layer === 'far') return <FarNight id={id} W={W} H={H} ground={ground} t={t} seed={341} />;
    if (layer === 'near') return <NearCornerFrame W={W} H={H} ground={ground} t={t} kind="rooftops" />;
    const span = vert ? W * 0.85 : W * 0.82;
    return (
      <g>
        <GroundPlane y={ground} fill={C.asphalt} rim={C.windowCyan} />
        <CityCluster x={cx - span * 0.25} y={ground} t={t} seed={51} count={6} maxH={290} scale={1} />
        <CityCluster x={cx + span * 0.25} y={ground} t={t} seed={52} count={6} maxH={290} scale={1} />
        <StageAtmosphere id={id} t={t} W={W} ground={ground} lights={[[cx, ground - 160, 620]]} veil={0.22 + v.phase * 0.04} />
      </g>
    );
  },
};
