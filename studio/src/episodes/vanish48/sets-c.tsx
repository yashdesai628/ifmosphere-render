import React from 'react';
import { clamp, easeOut, rnd } from '../../engine/anim';
import { Glow, LightVeil, Dust } from '../../engine/light';
import { Rays, Stars, Moon, DuskSky, NightSky } from '../../engine/kit';
import { BrandLabel, PALETTE, SpaceBackdrop } from '../../brand';
import type { Registry } from './render';
import {
  VP, shotInfo, layoutOf, SkyRect, GroundBase, CitySkyline, WaterSheet,
  TreeCanopy, VineCluster, AnimalSilhouette, NearEdges,
} from './sets-shared';

export const SETS_C: Registry['sets'] = {
  bridge: ({ t, W, H, ground, layer, sp, id }) => {
    const { num, uid } = shotInfo(id, sp);
    const { vert, flankL, flankR } = layoutOf(W, H, ground);
    const rusted = num === 92;
    const collapsed = num === 102;

    if (layer === 'far') {
      return (
        <g>
          <DuskSky id={`${uid}_ds`} x0={-1400} y0={-1500} w={W + 2800} h={H + 3000} horizonY={ground} />
          <Stars seed={401} x0={-900} y0={-1100} w={W + 1800} h={ground * 0.55 + 800} t={t} n={65} o={0.55} />
          <CitySkyline y={ground} seed={403} fill="#1E1D34" h={200} lit={0} t={t} />
        </g>
      );
    }
    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind="waves" t={t} />;
    }

    const bx = vert ? 0.52 * W : flankR - 60;
    const by = vert ? ground - 420 : ground;
    const trussCol = rusted || collapsed ? VP.rustMid : '#475569';
    const sway = Math.sin(t * 0.08) * 9;

    return (
      <g>
        {collapsed ? <TreeCanopy x={flankL} y={ground} scale={1.1} t={t} seed={41} /> : null}
        <g transform={`translate(${bx} ${by}) rotate(${collapsed ? 14 : 0})`}>
          {/* Bridge Piers & Steel Truss Arch */}
          <rect x={-180} y={-130} width={44} height={135} fill="#334155" stroke={VP.ink} strokeWidth={4} />
          <rect x={136} y={-130} width={44} height={135} fill="#334155" stroke={VP.ink} strokeWidth={4} />
          <path d="M -210 -120 Q 0 -290 210 -120" fill="none" stroke={VP.ink} strokeWidth={16} />
          <path d="M -210 -120 Q 0 -290 210 -120" fill="none" stroke={trussCol} strokeWidth={9} />
          <rect x={-230} y={-135} width={460} height={22} fill={trussCol} stroke={VP.ink} strokeWidth={4} />
          {[-110, -40, 30, 100].map((sx, i) => (
            <line key={i} x1={sx} y1={-135} x2={sx + (rusted && i === 2 ? sway : 0)} y2={-205 + Math.abs(sx) * 0.32} stroke={VP.ink} strokeWidth={4} />
          ))}
          {rusted ? <Glow x={0} y={-165} r={190} kind="warm" o={0.32} /> : null}
        </g>

        <GroundBase W={W} ground={ground} fill={VP.floodDeep} rim={VP.floodRim} />
        <WaterSheet uid={uid} W={W} y={ground - 12} h={520} t={t} amp={collapsed ? 11 : 7} />
        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 210, 560], [bx, by - 140, 380]]} o={0.34} />
        <Dust t={t} seed={408} x0={60} y0={160} w={W - 120} h={ground - 100} n={26} o={0.4} />
      </g>
    );
  },

  skyscraper: ({ t, W, H, ground, layer, sp, id }) => {
    const { num, uid } = shotInfo(id, sp);
    const { vert, flankL, flankR } = layoutOf(W, H, ground);
    const birds = num === 57;
    const corrode = num === 93;
    const falling = num === 97;

    if (layer === 'far') {
      return (
        <g>
          <NightSky id={`${uid}_ns`} x0={-1400} y0={-1500} w={W + 2800} h={H + 3000} horizonY={ground} />
          <Stars seed={411} x0={-900} y0={-1100} w={W + 1800} h={ground + 800} t={t} n={100} o={0.82} />
          <CitySkyline y={ground} seed={412} fill="#14182E" h={vert ? 320 : 360} lit={0} t={t} rim="#4C5B8A" />
        </g>
      );
    }
    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind={falling ? 'foliage' : 'rooftops'} t={t} />;
    }

    const tx = vert ? 0.54 * W : flankR - 40;
    const ty = vert ? ground - 380 : ground;

    return (
      <g>
        <g transform={`translate(${tx} ${ty})`}>
          <rect x={-95} y={-410} width={190} height={410} fill={corrode ? '#2A283B' : '#26314D'} stroke={VP.ink} strokeWidth={4} />
          {falling ? (
            <g transform="translate(20 -340) rotate(14)">
              <rect x={-75} y={-110} width={150} height={110} fill="#363B52" stroke={VP.ink} strokeWidth={4} />
            </g>
          ) : (
            <polygon points="-75,-410 0,-468 75,-410" fill="#3B496B" stroke={VP.ink} strokeWidth={4} />
          )}
          {/* Glass / Steel Grid */}
          {[-340, -270, -200, -130, -60].map((wy, r) =>
            [-54, 0, 54].map((wx, c) => (
              <rect
                key={`${r}-${c}`}
                x={wx - 16}
                y={wy}
                width={32}
                height={40}
                fill={corrode && (r + c) % 2 === 0 ? VP.rustMid : '#111629'}
                stroke={corrode ? VP.rustRim : VP.ink}
                strokeWidth={2.5}
              />
            )),
          )}
          {falling ? <VineCluster x={-60} y={-320} h={320} t={t} seed={42} /> : null}
          {birds ? (
            <>
              <AnimalSilhouette kind="bird" x={-120} y={-430} scale={0.85} t={t} seed={1} />
              <AnimalSilhouette kind="bird" x={110} y={-455} scale={0.75} flip t={t} seed={3} />
              <AnimalSilhouette kind="bird" x={-30} y={-495} scale={0.7} t={t} seed={5} />
            </>
          ) : null}
        </g>

        <TreeCanopy x={flankL} y={ground} scale={falling ? 1.1 : 0.6} t={t} seed={43} />
        <GroundBase W={W} ground={ground} fill="#16192C" rim={VP.concreteRim} />
        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 210, 560], [tx, ty - 220, 420]]} o={0.36} />
        <Dust t={t} seed={419} x0={60} y0={160} w={W - 120} h={ground - 100} n={28} o={0.44} />
      </g>
    );
  },

  rust: ({ t, W, H, ground, layer, sp, id }) => {
    const { num, uid } = shotInfo(id, sp);
    const { vert, flankL, flankR } = layoutOf(W, H, ground);
    const statue = num === 107;
    const ruins = num === 106;

    if (layer === 'far') {
      return (
        <g>
          <SkyRect uid={uid} stops={['#0B0917', '#201829', '#4A2B26']} W={W} H={H} />
          <Stars seed={421} x0={-900} y0={-1100} w={W + 1800} h={ground * 0.55 + 800} t={t} n={60} o={0.5} />
        </g>
      );
    }
    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind="rubble" t={t} tint="#1A1218" />;
    }

    const rx = vert ? 0.52 * W : flankR - 40;
    const ry = vert ? ground - 400 : ground;

    return (
      <g>
        {statue ? (
          <g transform={`translate(${rx} ${ry})`}>
            <Glow x={0} y={-240} r={190} kind="cool" o={0.45} />
            {/* Pedestal */}
            <rect x={-72} y={-110} width={144} height={110} fill="#475569" stroke={VP.ink} strokeWidth={4} />
            {/* Verdigris Bronze Statue Silhouette (robed figure holding torch aloft, NO face) */}
            <path d="M -32 -110 L -22 -240 L -14 -275 Q 0 -295 14 -275 L 24 -240 L 36 -110 Z" fill={VP.bronze} stroke={VP.ink} strokeWidth={4} />
            <path d="M 16 -242 L 42 -315" stroke={VP.ink} strokeWidth={12} strokeLinecap="round" />
            <path d="M 16 -242 L 42 -315" stroke={VP.bronze} strokeWidth={6} strokeLinecap="round" />
            <circle cx={45} cy={-328} r={12} fill={VP.gold} stroke={VP.ink} strokeWidth={3} />
            {/* Rusted collapsing beam beside it */}
            <rect x={-190} y={-40} width={110} height={24} transform="rotate(24 -130 -25)" fill={VP.rustMid} stroke={VP.ink} strokeWidth={4} />
          </g>
        ) : (
          <g transform={`translate(${rx} ${ry})`}>
            {/* Cracked concrete & bursting orange rusted rebar */}
            <polygon points="-140,0 -110,-220 20,-240 45,-120 130,0" fill="#475569" stroke={VP.ink} strokeWidth={4} />
            {[-180, -140, -100].map((ryOff, i) => (
              <path key={i} d={`M -20 ${ryOff} Q 45 ${ryOff - 14} 115 ${ryOff + 18}`} fill="none" stroke={VP.rustBright} strokeWidth={7} strokeLinecap="round" />
            ))}
            {ruins ? <VineCluster x={-70} y={-200} h={200} t={t} seed={46} /> : null}
          </g>
        )}

        <TreeCanopy x={flankL} y={ground} scale={ruins ? 1.05 : 0.7} t={t} seed={47} />
        <GroundBase W={W} ground={ground} fill="#251A1C" rim={VP.rustRim} />
        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 210, 560], [rx, ry - 160, 380]]} o={0.36} />
        <Dust t={t} seed={429} x0={60} y0={160} w={W - 120} h={ground - 100} n={30} o={0.46} />
      </g>
    );
  },

  pyramid: ({ t, W, H, ground, layer, sp, id }) => {
    const { uid } = shotInfo(id, sp);
    const { vert, flankL, flankR } = layoutOf(W, H, ground);

    if (layer === 'far') {
      return (
        <g>
          <SkyRect uid={uid} stops={['#0B0D22', '#2E2347', '#C97C4B']} W={W} H={H} />
          <Stars seed={431} x0={-900} y0={-1100} w={W + 1800} h={ground * 0.6 + 800} t={t} n={85} o={0.68} />
          <Rays x={W * 0.76} y={ground - 160} t={t} o={0.14} color={VP.dawnGold} />
        </g>
      );
    }
    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind="sand" t={t} tint="#47301C" />;
    }

    const px = vert ? 0.54 * W : flankR - 60;
    const py = vert ? ground - 400 : ground;

    return (
      <g>
        {/* Crumbled rusted tower stump on left flank */}
        <g transform={`translate(${flankL + 20} ${ground})`}>
          <polygon points="-44,0 -38,-145 -8,-122 22,-160 44,0" fill={VP.rustDark} stroke={VP.ink} strokeWidth={4} />
        </g>

        {/* Monumental Great Pyramid */}
        <g transform={`translate(${px} ${py})`}>
          <Glow x={0} y={-140} r={240} kind="warm" o={0.45} />
          <polygon points="0,-290 -240,0 50,0" fill={VP.sandLight} stroke={VP.ink} strokeWidth={4} strokeLinejoin="round" />
          <polygon points="0,-290 50,0 240,0" fill={VP.sandDark} stroke={VP.ink} strokeWidth={4} strokeLinejoin="round" />
          {[-210, -140, -70].map((sy, i) => (
            <line key={i} x1={sy * 0.72} y1={sy} x2={-sy * 0.72} y2={sy} stroke={VP.ink} strokeWidth={2.5} opacity={0.32} />
          ))}
        </g>

        <GroundBase W={W} ground={ground} fill="#6E4E2E" rim={VP.dawnGold} />
        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 210, 560], [px, py - 140, 420]]} o={0.32} />
        <Dust t={t} seed={439} x0={60} y0={160} w={W - 120} h={ground - 100} n={34} o={0.5} />
      </g>
    );
  },

  plastic: ({ t, W, H, ground, layer, sp, id }) => {
    const { num, uid } = shotInfo(id, sp);
    const { vert, flankL, flankR } = layoutOf(W, H, ground);
    const glass = num === 108;
    const micro = num === 112;
    const forestTop = num === 130;

    if (layer === 'far') {
      return (
        <g>
          <SkyRect uid={uid} stops={['#0B0D1E', '#1F2038', '#3B2C28']} W={W} H={H} />
          {forestTop ? <TreeCanopy x={flankL} y={ground} scale={1.1} t={t} seed={51} /> : null}
        </g>
      );
    }
    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind="rubble" t={t} tint="#181214" />;
    }

    const sx = vert ? 0.52 * W : flankR - 40;
    const sy = vert ? ground - 400 : ground;

    return (
      <g>
        <GroundBase W={W} ground={ground} fill="#2A1D1B" rim={forestTop ? VP.leafRim : VP.sandMid} />
        {/* Stratified Soil Cutaway */}
        <g transform={`translate(${sx} ${sy})`}>
          <rect x={-190} y={-230} width={380} height={230} rx={14} fill="#261917" stroke={VP.ink} strokeWidth={4} />
          <rect x={-186} y={-226} width={372} height={70} fill="#3F2D27" />
          <rect x={-186} y={-156} width={372} height={75} fill="#2F211E" />
          <rect x={-186} y={-81} width={372} height={77} fill="#1E1619" />
          {/* Embedded Eternal Plastic Bottle or Glass/Microplastics */}
          <g transform={`translate(0 -95) rotate(${-18 + Math.sin(t * 0.06) * 3})`}>
            <Glow x={0} y={0} r={140} kind="cool" o={0.52} />
            {glass ? (
              <rect x={-26} y={-44} width={52} height={88} rx={10} fill="#86EFAC" fillOpacity={0.58} stroke={VP.ink} strokeWidth={4} />
            ) : (
              <g>
                <rect x={-12} y={-56} width={24} height={14} rx={3} fill="#2563EB" stroke={VP.ink} strokeWidth={3} />
                <path d="M -10 -42 L -26 -18 L -26 44 Q -26 54 -14 54 L 14 54 Q 26 54 26 44 L 26 -18 L 10 -42 Z" fill="#67E8F9" fillOpacity={0.62} stroke={VP.ink} strokeWidth={4} />
              </g>
            )}
          </g>
          {micro
            ? Array.from({ length: 14 }).map((_, i) => (
                <circle
                  key={i}
                  cx={-140 + rnd(44, i) * 280}
                  cy={-190 + rnd(45, i) * 165}
                  r={4 + (i % 3) * 2}
                  fill={i % 2 === 0 ? VP.cyan : VP.red}
                  opacity={0.7 + 0.3 * Math.sin(t * 0.2 + i)}
                />
              ))
            : null}
        </g>

        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 210, 560], [sx, sy - 110, 380]]} o={0.34} />
        <Dust t={t} seed={449} x0={60} y0={160} w={W - 120} h={ground - 100} n={26} o={0.42} />
      </g>
    );
  },

  satellite: ({ t, W, H, ground, layer, sp, id }) => {
    const { num, uid } = shotInfo(id, sp);
    const { vert, flankR } = layoutOf(W, H, ground);
    const wideOrbit = num === 117;

    if (layer === 'far') {
      return <SpaceBackdrop t={t} seed={451} sun={{ x: vert ? W * 0.2 : W * 0.14, y: H * 0.22, r: 42 }} groundY={ground} groundFill="#14294A" />;
    }
    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind="stars" t={t} />;
    }

    const cx = vert ? W * 0.52 : flankR - 60;
    const cy = vert ? ground - 560 : ground - 250;
    const orbitR = wideOrbit ? 210 : 175;
    const ang = (t * 0.025) % (Math.PI * 2);
    const sx = cx + Math.cos(ang) * orbitR;
    const sy = cy + Math.sin(ang) * (orbitR * 0.42);

    return (
      <g>
        {/* Earth sphere + glowing GEO orbit ring */}
        <g transform={`translate(${cx} ${cy})`}>
          <ellipse cx={0} cy={0} rx={orbitR} ry={orbitR * 0.42} fill="none" stroke={VP.cyan} strokeWidth={3.5} strokeDasharray="10 8" opacity={0.68} />
          <Glow x={0} y={0} r={140} kind="cool" o={0.45} />
          <circle cx={0} cy={0} r={76} fill="#144587" stroke={VP.ink} strokeWidth={4} />
          <path d="M -38 -28 Q -12 -46 18 -26 Q 34 0 12 24 Q -24 22 -38 -28 Z" fill="#2E8B57" stroke={VP.ink} strokeWidth={2.5} />
        </g>

        {/* Orbiting Solar-Winged Satellite */}
        <g transform={`translate(${sx} ${sy}) rotate(${(ang * 180) / Math.PI * 0.25})`}>
          <Glow x={0} y={0} r={90} kind="warm" o={0.55} />
          <rect x={-72} y={-14} width={48} height={28} rx={3} fill="#1D4ED8" stroke={VP.ink} strokeWidth={3.5} />
          <rect x={24} y={-14} width={48} height={28} rx={3} fill="#1D4ED8" stroke={VP.ink} strokeWidth={3.5} />
          <rect x={-22} y={-18} width={44} height={36} rx={6} fill={VP.gold} stroke={VP.ink} strokeWidth={3.5} />
          <circle cx={0} cy={-26} r={5} fill={VP.cyan} />
        </g>

        <GroundBase W={W} ground={ground} fill="#0F172A" rim={VP.cyan} rimOpacity={0.55} />
        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 210, 580], [cx, cy, 420]]} o={0.32} />
        <Dust t={t} seed={458} x0={60} y0={160} w={W - 120} h={ground - 100} n={24} o={0.42} />
      </g>
    );
  },

  moonfoot: ({ t, W, H, ground, layer, sp, id }) => {
    const { uid } = shotInfo(id, sp);
    const { vert, flankL, flankR } = layoutOf(W, H, ground);

    if (layer === 'far') {
      return <SpaceBackdrop t={t} seed={461} groundY={ground} groundFill="#4A4E5E" />;
    }
    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind="rubble" t={t} tint="#282B36" />;
    }

    const earthX = vert ? flankL + 40 : flankL + 30;
    const earthY = vert ? ground - 600 : ground - 370;
    const flagX = vert ? flankR - 40 : flankR - 20;

    return (
      <g>
        {/* Earthrise in black space sky */}
        <g transform={`translate(${earthX} ${earthY})`}>
          <Glow x={0} y={0} r={140} kind="cool" o={0.55} />
          <circle cx={0} cy={0} r={56} fill="#1E4DB7" stroke={VP.ink} strokeWidth={4} />
          <path d="M -22 -24 Q 8 -34 26 -10 Q 14 22 -18 16 Z" fill="#3A9A5E" />
        </g>

        {/* Lunar Flag + Eternal Bootprints */}
        <g transform={`translate(${flagX} ${ground})`}>
          <line x1={0} y1={0} x2={0} y2={-190} stroke="#CBD5E1" strokeWidth={6} />
          <rect x={0} y={-190} width={92} height={56} fill="#E2E8F0" stroke={VP.ink} strokeWidth={3.5} />
          <rect x={0} y={-190} width={38} height={30} fill="#1E3A8A" />
        </g>

        <GroundBase W={W} ground={ground} fill="#5C6073" rim="#E2E8F0" />
        {/* Sculpted crisp bootprints in regolith */}
        {[0.72, 0.82].map((fx, i) => (
          <g key={i} transform={`translate(${fx * W} ${ground + 45 + i * 24}) rotate(-8)`}>
            <ellipse cx={0} cy={0} rx={38} ry={16} fill="#363948" stroke={VP.ink} strokeWidth={3.5} />
            {[-18, -6, 6, 18].map((rx, ri) => (
              <line key={ri} x1={rx} y1={-10} x2={rx} y2={10} stroke="#1F222E" strokeWidth={4} />
            ))}
          </g>
        ))}

        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 210, 580], [earthX, earthY, 300], [flagX, ground - 60, 320]]} o={0.34} />
        <Dust t={t} seed={469} x0={60} y0={160} w={W - 120} h={ground - 100} n={20} o={0.35} />
      </g>
    );
  },

  earthspace: ({ t, W, H, ground, layer, sp, id }) => {
    const { num, uid } = shotInfo(id, sp);
    const { vert, flankR } = layoutOf(W, H, ground);
    const dark1800 = num === 30;
    const greenEarth = num === 103 || num === 104;
    const co2 = num === 113;

    if (layer === 'far') {
      return <SpaceBackdrop t={t} seed={471} sun={{ x: vert ? W * 0.18 : W * 0.12, y: H * 0.22, r: 46 }} groundY={ground} groundFill="#11162B" />;
    }
    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind="stars" t={t} />;
    }

    const ex = vert ? W * 0.52 : flankR - 60;
    const ey = vert ? ground - 570 : ground - 240;

    return (
      <g>
        <g transform={`translate(${ex} ${ey})`}>
          <Glow x={0} y={0} r={240} kind={co2 ? 'warm' : 'cool'} o={dark1800 ? 0.25 : 0.62} />
          {co2 ? (
            <circle cx={0} cy={0} r={168 + Math.sin(t * 0.08) * 6} fill="none" stroke={VP.amber} strokeWidth={10} opacity={0.42} strokeDasharray="18 12" />
          ) : null}
          <circle cx={0} cy={0} r={136} fill={dark1800 ? '#0E1B3A' : '#16488F'} stroke={VP.ink} strokeWidth={4.5} />
          <path
            d="M -76 -48 Q -24 -90 36 -54 Q 68 -10 40 46 Q -18 76 -66 36 Q -94 -8 -76 -48 Z"
            fill={dark1800 ? '#162836' : greenEarth ? '#38B268' : '#266B48'}
            stroke={VP.ink}
            strokeWidth={3.5}
          />
          <path
            d={`M ${-56 + ((t * 0.4) % 30)} -22 H ${26 + ((t * 0.4) % 30)} M ${-36 - ((t * 0.3) % 24)} 40 H ${42 - ((t * 0.3) % 24)}`}
            stroke="#EAF4FF"
            strokeWidth={9}
            strokeLinecap="round"
            opacity={dark1800 ? 0.14 : 0.42}
          />
        </g>

        <GroundBase W={W} ground={ground} fill="#0D1226" rim={VP.cyan} rimOpacity={0.5} />
        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 210, 580], [ex, ey, 420]]} o={0.34} />
        <Dust t={t} seed={479} x0={60} y0={160} w={W - 120} h={ground - 100} n={24} o={0.4} />
      </g>
    );
  },

  verdict: ({ t, W, H, ground, layer, sp, id }) => {
    const { num, uid } = shotInfo(id, sp);
    const { vert, flankR } = layoutOf(W, H, ground);
    const tilt = num >= 131 ? -11 : Math.sin(t * 0.05) * 6;

    if (layer === 'far') {
      return (
        <g>
          <SkyRect uid={uid} stops={['#080614', '#131630', '#1E2448']} W={W} H={H} />
          <Stars seed={481} x0={-900} y0={-1100} w={W + 1800} h={ground + 800} t={t} n={80} o={0.7} />
          <Rays x={W * 0.5} y={H * 0.12} t={t} o={0.14} color={VP.dawnGold} />
        </g>
      );
    }
    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind="stars" t={t} />;
    }

    const sx = vert ? W * 0.52 : flankR - 60;
    const sy = vert ? ground - 460 : ground;

    return (
      <g>
        {/* Cosmic Balance Scales: thriving Earth vs fading city ruins */}
        <g transform={`translate(${sx} ${sy})`}>
          <Glow x={0} y={-220} r={220} kind="warm" o={0.4} />
          <rect x={-16} y={-260} width={32} height={260} fill="#3B425E" stroke={VP.ink} strokeWidth={4} />
          <rect x={-80} y={-24} width={160} height={24} rx={8} fill="#4E5675" stroke={VP.ink} strokeWidth={4} />
          <g transform={`translate(0 -245) rotate(${tilt})`}>
            <line x1={-150} y1={0} x2={150} y2={0} stroke={VP.gold} strokeWidth={10} strokeLinecap="round" />
            {/* Left Pan: Green Earth */}
            <g transform={`translate(-150 0) rotate(${-tilt})`}>
              <line x1={0} y1={0} x2={0} y2={78} stroke={VP.ink} strokeWidth={4} />
              <circle cx={0} cy={46} r={34} fill="#16488F" stroke={VP.ink} strokeWidth={4} />
              <path d="M -16 32 Q 4 22 18 44 Q 0 64 -16 54 Z" fill="#38B268" />
              <path d="M -52 78 L 52 78 L 36 96 L -36 96 Z" fill={VP.gold} stroke={VP.ink} strokeWidth={3.5} />
            </g>
            {/* Right Pan: Fading Skyline */}
            <g transform={`translate(150 0) rotate(${-tilt})`}>
              <line x1={0} y1={0} x2={0} y2={78} stroke={VP.ink} strokeWidth={4} />
              <rect x={-26} y={28} width={18} height={50} fill="#475569" stroke={VP.ink} strokeWidth={3} />
              <rect x={-4} y={40} width={18} height={38} fill="#334155" stroke={VP.ink} strokeWidth={3} />
              <rect x={16} y={50} width={14} height={28} fill="#64748B" stroke={VP.ink} strokeWidth={3} />
              <path d="M -52 78 L 52 78 L 36 96 L -36 96 Z" fill={VP.gold} stroke={VP.ink} strokeWidth={3.5} />
            </g>
          </g>
        </g>

        <GroundBase W={W} ground={ground} fill="#121428" rim={VP.gold} />
        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 210, 580], [sx, sy - 180, 380]]} o={0.35} />
        <Dust t={t} seed={489} x0={60} y0={160} w={W - 120} h={ground - 100} n={32} o={0.48} />
      </g>
    );
  },
};
