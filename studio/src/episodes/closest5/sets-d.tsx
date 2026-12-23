import React from 'react';
import { BrandChip, FONTS, GroundPlane, PALETTE } from '../../brand';
import { clamp, easeIn, easeInOut, lerp } from '../../engine/anim';
import { Bokeh, Haze, Rays, Shaft } from '../../engine/kit';
import { Dust, Glow, LightVeil } from '../../engine/light';
import { EarthProp, SunProp, ThermoProp } from './props';
import type { SetProps } from './render';
import {
  DeepSpaceFar,
  DiagramCard,
  GradientSky,
  INK,
  NearCornerSilhouettes,
  NearOrbitEdge,
  StageFloor,
  byLayer,
  layoutFor,
  shotMeta,
} from './sets-shared';

/** 25. Gravity set: Sun gravity pull arrows curving Earth's fall path. */
const GravitySet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, sp, id }) => {
  const L = layoutFor(W, H);
  const { seed } = shotMeta(id, sp);
  const sunX = L.vert ? 0.72 * W : 0.79 * W;
  const sunY = L.vert ? 0.44 * H : 0.42 * H;
  const earthX = L.vert ? 0.24 * W : 0.2 * W;
  const earthY = L.vert ? 0.46 * H : 0.38 * H;
  const pullShift = Math.sin(t / 10) * 8;

  return byLayer(
    layer,
    <DeepSpaceFar t={t} W={W} H={H} seed={seed} id={id} topCol="#060412" botCol="#141133" />,
    <g>
      {[120, 175, 235].map((r, i) => (
        <ellipse key={i} cx={sunX} cy={sunY} rx={r} ry={r * 0.65} fill="none" stroke="#362C66" strokeWidth={2.5} opacity={0.55} />
      ))}
      <path
        d={`M ${earthX} ${earthY - 120} Q ${L.cx} ${earthY - 40} ${sunX - 110} ${sunY + 120}`}
        fill="none"
        stroke={PALETTE.cyan}
        strokeWidth={4}
        strokeDasharray="10 8"
        strokeDashoffset={-t * 1.5}
      />
      {/* Gravity pull arrows */}
      {[-18, 0, 18].map((dy, i) => (
        <g key={i} transform={`translate(${pullShift} 0)`}>
          <line x1={earthX + 75} y1={earthY + dy} x2={sunX - 125} y2={sunY + dy * 0.6} stroke={PALETTE.orange} strokeWidth={5} strokeLinecap="round" />
          <polygon points={`${sunX - 112},${sunY + dy * 0.6} ${sunX - 134},${sunY + dy * 0.6 - 10} ${sunX - 134},${sunY + dy * 0.6 + 10}`} fill={PALETTE.orange} />
        </g>
      ))}
      <g transform={`translate(${sunX} ${sunY}) scale(${L.s})`}>
        <SunProp t={t} len={len} p={p} pp={{ size: 1.05 }} id={`${id}sn`} />
      </g>
      <g transform={`translate(${earthX} ${earthY}) scale(${0.86 * L.s})`}>
        <EarthProp t={t} len={len} p={p} pp={{ nightSide: 'right', label: 'GRAVITY PULL' }} id={`${id}er`} />
      </g>

      <StageFloor ground={ground} fill="#0E1326" rim="#67D4E8" />
      <Dust t={t} seed={seed + 3} x0={100} y0={160} w={W - 200} h={ground - 160} n={30} o={0.45} />
      <LightVeil id={`${id}lv`} lights={[[sunX, sunY, 300], [earthX, earthY, 240], [L.cx, ground - 150, 440]]} o={0.34} />
    </g>,
    <NearOrbitEdge W={W} H={H} ground={ground} t={t} color="#4A3E82" />,
  );
};

/** 26. Kepler set: dark astronomy study with equal swept areas A1 = A2 diagram. */
const KeplerSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, sp, id }) => {
  const L = layoutFor(W, H);
  const { seed } = shotMeta(id, sp);
  const cx = L.vert ? 0.5 * W : 0.78 * W;
  const cy = L.vert ? 0.44 * H : 0.44 * H;
  const rx = L.vert ? 265 : 205;
  const ry = L.vert ? 155 : 130;
  const fx = cx + rx * 0.45;
  const pulse = 0.5 + 0.2 * Math.sin(t / 12);

  return byLayer(
    layer,
    <DeepSpaceFar t={t} W={W} H={H} seed={seed} id={id} topCol="#070512" botCol="#151330" />,
    <g>
      <DiagramCard x={cx} y={cy} w={rx * 2 + 70} h={ry * 2 + 86} border="#C99E4E" fill="#13172E">
        <ellipse cx={0} cy={0} rx={rx} ry={ry} fill="none" stroke="#4D5F94" strokeWidth={3.5} />
        {/* Fast perihelion wide short wedge */}
        <path
          d={`M ${rx * 0.45} 0 L ${rx * 0.85} ${-ry * 0.52} A ${rx} ${ry} 0 0 1 ${rx * 0.85} ${ry * 0.52} Z`}
          fill={PALETTE.gold}
          opacity={pulse}
          stroke={PALETTE.gold}
          strokeWidth={2.5}
        />
        {/* Slow aphelion narrow long wedge */}
        <path
          d={`M ${rx * 0.45} 0 L ${-rx * 0.96} ${-ry * 0.22} A ${rx} ${ry} 0 0 0 ${-rx * 0.96} ${ry * 0.22} Z`}
          fill={PALETTE.cyan}
          opacity={pulse}
          stroke={PALETTE.cyan}
          strokeWidth={2.5}
        />
        <g transform={`translate(${rx * 0.45} 0) scale(0.42)`}>
          <SunProp t={t} len={len} p={p} pp={{ rays: false }} id={`${id}ks`} />
        </g>
        <text x={-rx * 0.52} y={-ry - 14} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={18} fill={PALETTE.cyan}>
          SLOW • A1
        </text>
        <text x={rx * 0.55} y={-ry - 14} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={18} fill={PALETTE.gold}>
          FAST • A2
        </text>
        <text x={0} y={ry + 28} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={20} fill={PALETTE.cream}>
          EQUAL AREAS (A1 = A2)
        </text>
      </DiagramCard>

      {!L.vert ? (
        <BrandChip x={0.18 * W} y={0.44 * H} t={t + 12} text="KEPLER'S 2ND LAW" color={PALETTE.gold} />
      ) : null}

      <StageFloor ground={ground} fill="#181A2E" rim="#D4AD63" />
      <Dust t={t} seed={seed + 5} x0={100} y0={160} w={W - 200} h={ground - 160} n={28} o={0.45} />
      <LightVeil id={`${id}lv`} lights={[[fx, cy, 320], [L.cx, ground - 150, 440]]} o={0.34} />
    </g>,
    <NearCornerSilhouettes W={W} H={H} ground={ground} fill="#090A14" rim="#947A46" />,
  );
};

/** 27. What if close set: Earth pulled far nearer huge blazing Sun with heat shimmer. */
const WhatifcloseSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, sp, id }) => {
  const L = layoutFor(W, H);
  const { seed } = shotMeta(id, sp);
  const sunX = L.vert ? 0.74 * W : 0.81 * W;
  const sunY = L.vert ? 0.45 * H : 0.44 * H;
  const earthX = L.vert ? 0.36 * W : 0.61 * W;
  const earthY = L.vert ? 0.45 * H : 0.35 * H;

  return byLayer(
    layer,
    <GradientSky id={id} W={W} H={H} horizonY={ground} stops={[['0%', '#0B0614'], ['60%', '#241226'], ['100%', '#421D2E']]} />,
    <g>
      <circle cx={sunX} cy={sunY} r={L.vert ? 320 : 390} fill="none" stroke="#4D293B" strokeWidth={3} strokeDasharray="8 8" />
      <g transform={`translate(${sunX} ${sunY}) scale(${L.s})`}>
        <Glow x={0} y={0} r={340} kind="warm" o={0.78} />
        <Rays x={0} y={0} t={t} len={720} n={14} o={0.22} color="#FFAD5C" />
        <SunProp t={t} len={len} p={p} pp={{ size: 2.15 }} id={`${id}sn`} />
      </g>
      <g transform={`translate(${earthX} ${earthY}) scale(${0.78 * L.s})`}>
        <EarthProp t={t} len={len} p={p} pp={{ frost: 0.05, nightSide: 'right', label: '2X CLOSER!' }} id={`${id}er`} />
      </g>
      {/* Wavy heat shimmer lines */}
      {[-36, 0, 36].map((dy, i) => {
        const wv = Math.sin(t / 4 + i * 1.4) * 10;
        return (
          <path
            key={i}
            d={`M ${earthX - 30} ${earthY + 75 + dy} Q ${earthX} ${earthY + 65 + dy + wv} ${earthX + 35} ${earthY + 75 + dy}`}
            fill="none"
            stroke={PALETTE.orange}
            strokeWidth={3}
            opacity={0.7}
          />
        );
      })}
      <g transform={`translate(${L.vert ? 0.16 * W : 0.16 * W} ${ground - 108 * L.s}) scale(${0.78 * L.s})`}>
        <ThermoProp t={t} len={len} p={p} pp={{ cold: false, level: 0.92, label: '4X LIGHT' }} id={`${id}th`} />
      </g>

      <StageFloor ground={ground} fill="#1F1529" rim="#FF8A3D" />
      <Dust t={t} seed={seed} x0={100} y0={160} w={W - 200} h={ground - 160} n={34} o={0.55} />
      <LightVeil id={`${id}lv`} lights={[[sunX, sunY, 380], [earthX, earthY, 220], [L.cx, ground - 150, 440]]} o={0.32} />
    </g>,
    <NearOrbitEdge W={W} H={H} ground={ground} t={t} color="#8C4832" />,
  );
};

/** 28. Melting set: ice cap melting into rippling ocean water with rising steam wisps. */
const MeltingSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, sp, id }) => {
  const L = layoutFor(W, H);
  const { seed } = shotMeta(id, sp);
  const sunX = L.vert ? 0.74 * W : 0.8 * W;
  const sunY = L.vert ? 0.38 * H : 0.31 * H;
  const iceX = L.vert ? 0.74 * W : 0.79 * W;
  const meltSink = easeInOut(p) * 20;

  return byLayer(
    layer,
    <GradientSky id={id} W={W} H={H} horizonY={ground} stops={[['0%', '#1B2D54'], ['58%', '#44709E'], ['100%', '#E8A46D']]} />,
    <g>
      <g transform={`translate(${sunX} ${sunY}) scale(${L.s})`}>
        <SunProp t={t} len={len} p={p} pp={{ size: 1.05 }} id={`${id}sn`} />
      </g>

      {/* Distant glacial ridge sinking slightly */}
      <path
        d={`M -350 ${ground} L 60 ${ground - 115 + meltSink} L 280 ${ground - 60 + meltSink} L 460 ${ground - 125 + meltSink} L 700 ${ground} Z`}
        fill="#CFE8FA"
        stroke={INK}
        strokeWidth={3.5}
      />

      {/* Melting iceberg + rising steam */}
      <g transform={`translate(${iceX} ${ground - 12 + meltSink * 0.4}) scale(${L.s})`}>
        <polygon points="-110,18 -72,-84 -10,-118 58,-72 108,18" fill="#EAF6FF" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <polygon points="-10,-118 58,-72 108,18 12,18" fill="#9ED2F5" opacity={0.65} />
        {[-44, 8, 48].map((sx, i) => {
          const rise = ((t * 1.4 + i * 24) % 70);
          return (
            <path
              key={i}
              d={`M ${sx} ${-40 - rise} Q ${sx + Math.sin(t / 8 + i) * 14} ${-68 - rise} ${sx} ${-92 - rise}`}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth={4}
              strokeLinecap="round"
              opacity={1 - rise / 70}
            />
          );
        })}
      </g>

      <GroundPlane y={ground} fill="#15547A" rim="#8BE2F5" />
      <path
        d={`M -200 ${ground + 45} Q ${W * 0.25} ${ground + 30 + Math.sin(t / 12) * 8} ${W * 0.5} ${ground + 45} T ${W + 200} ${ground + 45}`}
        fill="none"
        stroke="#8BE2F5"
        strokeWidth={3.5}
        opacity={0.5}
      />
      <Dust t={t} seed={seed} x0={100} y0={160} w={W - 200} h={ground - 160} n={26} o={0.45} />
      <LightVeil id={`${id}lv`} lights={[[sunX, sunY, 320], [iceX, ground - 60, 260], [L.cx, ground - 150, 440]]} o={0.22} />
    </g>,
    <NearCornerSilhouettes W={W} H={H} ground={ground} fill="#0D314B" rim="#5BB0D8" />,
  );
};

/** 29. No tilt set: upright Earth axis (0 deg) receiving even sunlight on both halves. */
const NotiltSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, sp, id }) => {
  const L = layoutFor(W, H);
  const { seed } = shotMeta(id, sp);
  const y = L.vert ? 0.44 * H : 0.42 * H;
  const ex = L.vert ? 0.52 * W : 0.78 * W;

  return byLayer(
    layer,
    <DeepSpaceFar t={t} W={W} H={H} seed={seed} id={id} />,
    <g>
      {[-90, -45, 0, 45, 90].map((dy, i) => (
        <line
          key={i}
          x1={-200}
          y1={y + dy}
          x2={ex - 90 * L.s}
          y2={y + dy}
          stroke={PALETTE.gold}
          strokeWidth={4}
          strokeDasharray="16 10"
          strokeDashoffset={-t * 1.4}
          opacity={0.55}
        />
      ))}
      <g transform={`translate(${ex} ${y}) scale(${1.32 * L.s})`}>
        <EarthProp t={t} len={len} p={p} pp={{ tilt: 0, uprightAxis: true, nightSide: 'right', frost: 0.25 }} id={`${id}er`} />
      </g>
      <BrandChip
        x={L.vert ? 0.48 * W : 0.19 * W}
        y={L.vert ? y - 165 : y}
        t={t + 12}
        text="0.0° LEAN • NO SEASONS"
        color={PALETTE.green}
      />

      <StageFloor ground={ground} fill="#10182E" rim="#77D4B8" />
      <Dust t={t} seed={seed + 6} x0={100} y0={160} w={W - 200} h={ground - 160} n={28} o={0.45} />
      <LightVeil id={`${id}lv`} lights={[[ex, y, 300], [L.cx, ground - 150, 440]]} o={0.34} />
    </g>,
    <NearOrbitEdge W={W} H={H} ground={ground} t={t} color="#34686B" />,
  );
};

/** 30. Evening set: golden summer evening Sun lingering long over town rooftops. */
const EveningSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, sp, id }) => {
  const L = layoutFor(W, H);
  const { seed } = shotMeta(id, sp);
  const sunX = L.vert ? 0.72 * W : 0.79 * W;
  const sunY = L.vert ? 0.45 * H : 0.45 * H;

  return byLayer(
    layer,
    <g>
      <GradientSky id={id} W={W} H={H} horizonY={ground} stops={[['0%', '#191A47'], ['48%', '#75335E'], ['85%', '#F28E4C'], ['100%', '#FFD27A']]} />
      <Haze y={ground - 70} h={240} o={0.36} />
      <Bokeh seed={seed} n={14} x0={100} y0={180} w={W - 200} h={ground - 200} t={t} o={0.25} />
    </g>,
    <g>
      <g transform={`translate(${sunX} ${sunY}) scale(${L.s})`}>
        <Glow x={0} y={0} r={260} kind="warm" o={0.7} />
        <Rays x={0} y={0} t={t} len={560} n={12} o={0.18} color="#FFE29E" />
        <SunProp t={t} len={len} p={p} pp={{ size: 1.25 }} id={`${id}sn`} />
      </g>
      <Shaft d={`M ${sunX} ${sunY} L ${sunX - 480} ${ground} L ${sunX - 180} ${ground} Z`} o={0.25} />

      {/* Warm dusk rooftop skyline */}
      <path
        d={`M -350 ${ground} L -140 ${ground - 130} L 40 ${ground - 80} L 220 ${ground - 165} L 420 ${ground - 90} L ${W * 0.62} ${ground - 140} L ${W * 0.78} ${ground - 85} L ${W + 300} ${ground - 150} L ${W + 300} ${ground} Z`}
        fill="#24163A"
        stroke="#FFB870"
        strokeWidth={3}
      />
      <BrandChip x={L.vert ? 0.28 * W : 0.18 * W} y={L.vert ? 0.41 * H : 0.38 * H} t={t + 12} text="JUNE EVENING • 21:30" color={PALETTE.orange} />

      <GroundPlane y={ground} fill="#1D1433" rim="#FFB15A" />
      <Dust t={t} seed={seed + 4} x0={100} y0={180} w={W - 200} h={ground - 180} n={34} o={0.55} />
      <LightVeil id={`${id}lv`} lights={[[sunX, sunY, 340], [L.cx, ground - 150, 440]]} o={0.24} />
    </g>,
    <NearCornerSilhouettes W={W} H={H} ground={ground} fill="#140D26" rim="#D98A4E" />,
  );
};

/** 31. Sun off set: black space, Sun disc switching off, Earth darkening, 7-day calendar strip. */
const SunoffSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, sp, id }) => {
  const L = layoutFor(W, H);
  const { seed } = shotMeta(id, sp);
  const off = easeIn(clamp(p / 0.45));
  const sunX = L.vert ? 0.72 * W : 0.79 * W;
  const sunY = L.vert ? 0.42 * H : 0.4 * H;
  const earthX = L.vert ? 0.26 * W : 0.18 * W;
  const earthY = L.vert ? 0.44 * H : 0.4 * H;
  const activeDays = Math.max(0, Math.round(lerp(7, 1, clamp(p / 0.7))));

  return byLayer(
    layer,
    <DeepSpaceFar t={t} W={W} H={H} seed={seed} id={id} topCol="#020206" botCol="#070812" />,
    <g>
      {/* Switching-off Sun */}
      <g transform={`translate(${sunX} ${sunY}) scale(${L.s})`}>
        <SunProp t={t} len={len} p={p} pp={{ size: 1.05, dim: off }} id={`${id}sn`} />
        <BrandChip x={0} y={102} t={t + 12} text={off > 0.6 ? 'SUN OFF' : 'SWITCHING OFF'} color={PALETTE.red} />
      </g>

      {/* Darkening frost-covered Earth */}
      <g transform={`translate(${earthX} ${earthY}) scale(${0.9 * L.s})`}>
        <EarthProp t={t} len={len} p={p} pp={{ frost: 0.4 + off * 0.55, nightSide: 'right', label: 'COOLING FAST' }} id={`${id}er`} />
      </g>

      {/* 7-day week calendar strip */}
      <DiagramCard x={L.cx} y={L.vert ? 0.53 * H : 0.32 * H} w={L.vert ? 450 : 470} h={92} border={PALETTE.red} fill="#0D1020">
        {Array.from({ length: 7 }).map((_, i) => {
          const lit = i < activeDays;
          const bx = (i - 3) * 58;
          return (
            <g key={i} transform={`translate(${bx} 0)`}>
              <rect x={-22} y={-24} width={44} height={48} rx={8} fill={lit ? '#222B4A' : '#090B14'} stroke={lit ? PALETTE.sky : '#2A304A'} strokeWidth={2.5} />
              <text x={0} y={8} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={18} fill={lit ? PALETTE.cream : PALETTE.red}>
                D{i + 1}
              </text>
            </g>
          );
        })}
      </DiagramCard>

      <StageFloor ground={ground} fill="#090C18" rim="#485B88" />
      <Dust t={t} seed={seed + 2} x0={100} y0={160} w={W - 200} h={ground - 160} n={20} o={0.35} />
      <LightVeil id={`${id}lv`} lights={[[sunX, sunY, lerp(280, 90, off)], [earthX, earthY, 200], [L.cx, ground - 150, 380]]} o={lerp(0.36, 0.62, off)} />
    </g>,
    <NearOrbitEdge W={W} H={H} ground={ground} t={t} color="#242B47" />,
  );
};

export const SETS_D = {
  gravity: GravitySet,
  kepler: KeplerSet,
  whatifclose: WhatifcloseSet,
  melting: MeltingSet,
  notilt: NotiltSet,
  evening: EveningSet,
  sunoff: SunoffSet,
};
