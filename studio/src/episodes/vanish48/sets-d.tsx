import React from 'react';
import { clamp, easeOut, rnd } from '../../engine/anim';
import { Glow, LightVeil, Dust } from '../../engine/light';
import { Rays, Stars, Moon, DuskSky, NightSky } from '../../engine/kit';
import { BrandLabel, PALETTE } from '../../brand';
import type { Registry } from './render';
import {
  VP, shotInfo, layoutOf, SkyRect, GroundBase, CitySkyline, WaterSheet,
  TreeCanopy, VineCluster, AnimalSilhouette, NearEdges, countText,
} from './sets-shared';

export const SETS_D: Registry['sets'] = {
  oceanmoon: ({ t, W, H, ground, layer, sp, id }) => {
    const { num, uid } = shotInfo(id, sp);
    const { vert, flankR } = layoutOf(W, H, ground);
    const moonR = num === 134 ? 175 : 152;

    if (layer === 'far') {
      return (
        <g>
          <NightSky id={`${uid}_ns`} x0={-1400} y0={-1500} w={W + 2800} h={H + 3000} horizonY={ground} />
          <Stars seed={501} x0={-900} y0={-1100} w={W + 1800} h={ground + 800} t={t} n={115} o={0.9} />
          <Rays x={vert ? W * 0.5 : flankR - 60} y={vert ? ground - 560 : ground - 380} t={t} o={0.18} color={VP.floodRim} />
        </g>
      );
    }
    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind="rooftops" t={t} />;
    }

    const mx = vert ? W * 0.52 : flankR - 60;
    const my = vert ? ground - 560 : ground - 360;

    return (
      <g>
        <CitySkyline y={ground} seed={504} fill="#14182E" h={240} lit={0} t={t} rim={VP.floodRim} />
        {/* Huge Ocean-Covered Moon looming in sky */}
        <g transform={`translate(${mx} ${my})`}>
          <Glow x={0} y={0} r={moonR * 1.9} kind="cool" o={0.68} />
          <circle cx={0} cy={0} r={moonR} fill="#1D4ED8" stroke={VP.ink} strokeWidth={5} />
          <path d={`M ${-moonR * 0.72} -24 Q ${-moonR * 0.2} ${-48 + Math.sin(t * 0.08) * 14} ${moonR * 0.3} -18 T ${moonR * 0.78} -24`} fill="none" stroke={VP.floodRim} strokeWidth={8} strokeLinecap="round" opacity={0.7} />
          <path d={`M ${-moonR * 0.65} 36 Q 0 ${14 - Math.cos(t * 0.07) * 12} ${moonR * 0.65} 38`} fill="none" stroke="#BAE6FD" strokeWidth={6} strokeLinecap="round" opacity={0.55} />
        </g>

        <GroundBase W={W} ground={ground} fill="#131930" rim={VP.floodRim} />
        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 210, 580], [mx, my, 460]]} o={0.34} />
        <Dust t={t} seed={509} x0={60} y0={160} w={W - 120} h={ground - 100} n={32} o={0.45} />
      </g>
    );
  },

  guesscards: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { num, uid } = shotInfo(id, sp);
    const { vert, flankL, flankR } = layoutOf(W, H, ground);
    const crossed = num === 8 || num === 110;
    const grid = num === 71;

    if (layer === 'far') {
      return (
        <g>
          <SkyRect uid={uid} stops={['#080614', '#14152E', '#1F2248']} W={W} H={H} />
          <Stars seed={511} x0={-900} y0={-1100} w={W + 1800} h={ground + 800} t={t} n={70} o={0.6} />
        </g>
      );
    }
    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind="stars" t={t} />;
    }

    const cards = [
      { title: 'TOWERS', x: vert ? W * 0.22 : flankL + 20, y: vert ? ground - 530 : ground - 250 },
      { title: 'BRIDGES', x: vert ? W * 0.52 : flankR - 140, y: vert ? ground - 530 : ground - 250 },
      { title: num === 110 ? 'US' : 'DAMS', x: vert ? W * 0.82 : flankR + 60, y: vert ? ground - 530 : ground - 250 },
    ];
    const xScale = clamp(p * 3);

    return (
      <g>
        {grid ? (
          <g transform={`translate(${vert ? W * 0.52 : flankR - 50} ${vert ? ground - 450 : ground - 220})`}>
            {[-120, 0, 120].map((gx, ci) =>
              [-70, 50].map((gy, ri) => {
                const hot = (ci === 0 && ri === 0) || (ci === 2 && ri === 1);
                return (
                  <rect
                    key={`${ci}-${ri}`}
                    x={gx - 42}
                    y={gy - 40}
                    width={84}
                    height={80}
                    rx={12}
                    fill={hot ? '#451A25' : '#132630'}
                    stroke={hot ? VP.amber : VP.cyan}
                    strokeWidth={3.5}
                    opacity={hot ? 0.65 + 0.35 * Math.sin(t * 0.25) : 0.85}
                  />
                );
              }),
            )}
          </g>
        ) : (
          cards.map((c, i) => (
            <g key={i} transform={`translate(${c.x} ${c.y + Math.sin(t * 0.08 + i) * 7})`}>
              <rect x={-82} y={-95} width={164} height={190} rx={16} fill="#161730" stroke={crossed ? VP.red : VP.gold} strokeWidth={4} />
              <BrandLabel x={0} y={-44} t={t + 10} text={c.title} size={26} color={PALETTE.cream} />
              <BrandLabel x={0} y={32} t={t + 10} text={crossed ? '' : '?'} size={54} color={PALETTE.gold} />
              {crossed ? (
                <g stroke={VP.red} strokeWidth={10} strokeLinecap="round" transform={`scale(${easeOut(xScale)})`}>
                  <line x1={-46} y1={-10} x2={46} y2={62} />
                  <line x1={46} y1={-10} x2={-46} y2={62} />
                </g>
              ) : null}
            </g>
          ))
        )}

        <GroundBase W={W} ground={ground} fill="#111326" rim={VP.gold} />
        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 210, 620]]} o={0.34} />
        <Dust t={t} seed={519} x0={60} y0={160} w={W - 120} h={ground - 100} n={26} o={0.42} />
      </g>
    );
  },

  countcal: ({ t, len, W, H, ground, layer, sp, id }) => {
    const { num, uid } = shotInfo(id, sp);
    const { vert, flankR } = layoutOf(W, H, ground);
    const millions = num === 126;
    const thirteenM = num === 139;
    const splitDays = num === 122;

    if (layer === 'far') {
      return (
        <g>
          <SkyRect uid={uid} stops={['#080614', '#161736', '#25264E']} W={W} H={H} />
          <Stars seed={521} x0={-900} y0={-1100} w={W + 1800} h={ground + 800} t={t} n={75} o={0.62} />
          <Rays x={W * 0.5} y={H * 0.14} t={t} o={0.12} color={VP.gold} />
        </g>
      );
    }
    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind="stars" t={t} />;
    }

    const cx = vert ? W * 0.52 : flankR - 60;
    const cy = vert ? ground - 520 : ground - 210;
    const topLabel = millions ? 'RECOVERY' : thirteenM ? 'GALLONS/DAY' : splitDays ? 'DAYS -> CENTURIES' : 'COUNTDOWN';
    const mainDigits = millions
      ? `${countText(t, len, 7)}M YRS`
      : thirteenM
        ? `${countText(t, len, 13)}M`
        : num === 12
          ? 'HRS -> MIL'
          : `${countText(t, len, 48)} HOURS`;

    return (
      <g>
        <g transform={`translate(${cx} ${cy + Math.sin(t * 0.06) * 5})`}>
          <Glow x={0} y={0} r={220} kind="warm" o={0.48} />
          <rect x={-175} y={-105} width={350} height={210} rx={22} fill="#141328" stroke={VP.gold} strokeWidth={4.5} />
          <line x1={-165} y1={8} x2={165} y2={8} stroke={VP.ink} strokeWidth={3.5} opacity={0.75} />
          {[-105, 0, 105].map((rx, i) => (
            <rect key={i} x={rx - 8} y={-120} width={16} height={30} rx={5} fill="#334155" stroke={VP.ink} strokeWidth={3} />
          ))}
          <BrandLabel x={0} y={-44} t={t + 10} text={topLabel} size={24} color={PALETTE.cream} />
          <BrandLabel x={0} y={48} t={t + 10} text={mainDigits} size={46} color={PALETTE.gold} />
        </g>

        <GroundBase W={W} ground={ground} fill="#121428" rim={VP.gold} />
        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 210, 560], [cx, cy, 400]]} o={0.34} />
        <Dust t={t} seed={529} x0={60} y0={160} w={W - 120} h={ground - 100} n={30} o={0.46} />
      </g>
    );
  },

  chimney: ({ t, W, H, ground, layer, sp, id }) => {
    const { num, uid } = shotInfo(id, sp);
    const { vert, flankL, flankR } = layoutOf(W, H, ground);
    const solo = num === 90;

    if (layer === 'far') {
      return (
        <g>
          <DuskSky id={`${uid}_ds`} x0={-1400} y0={-1500} w={W + 2800} h={H + 3000} horizonY={ground} />
          <Rays x={W * 0.78} y={H * 0.24} t={t} o={0.14} color={VP.dawnGold} />
        </g>
      );
    }
    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind="foliage" t={t} />;
    }

    const chX = vert ? W * 0.55 : flankR - 40;
    const chY = vert ? ground - 400 : ground;

    return (
      <g>
        <TreeCanopy x={flankL} y={ground} scale={1.15} t={t} seed={61} />
        <g transform={`translate(${chX} ${chY})`}>
          {/* Stone cellar rim + lone brick chimney */}
          <rect x={-130} y={-24} width={260} height={24} fill="#334155" stroke={VP.ink} strokeWidth={4} />
          {!solo ? (
            <polygon points="-120,-24 -25,-120 15,-24" fill="#3B2B2B" stroke={VP.ink} strokeWidth={3.5} opacity={0.75} />
          ) : null}
          <rect x={-34} y={-290} width={68} height={290} fill="#7C2D12" stroke={VP.ink} strokeWidth={4} />
          <rect x={-42} y={-308} width={84} height={22} fill="#5C220F" stroke={VP.ink} strokeWidth={3.5} />
        </g>

        <GroundBase W={W} ground={ground} fill="#193424" rim={VP.leafRim} />
        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 210, 560], [chX, chY - 140, 380]]} o={0.32} />
        <Dust t={t} seed={538} x0={60} y0={160} w={W - 120} h={ground - 100} n={28} o={0.44} />
      </g>
    );
  },

  subway: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { num, uid } = shotInfo(id, sp);
    const { vert, flankL, flankR } = layoutOf(W, H, ground);
    const london = num === 44;
    const splitStreet = num === 40;
    const trainCoast = num === 16;

    if (layer === 'far') {
      return <SkyRect uid={uid} stops={['#060916', '#101830', '#1D294D']} W={W} H={H} />;
    }
    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind="tiles" t={t} />;
    }

    const tx = vert ? W * 0.52 : flankR - 40;
    const ty = vert ? ground - 400 : ground;

    return (
      <g>
        {splitStreet ? (
          <g>
            <rect x={-1200} y={ground - 360} width={W + 2400} height={18} fill={VP.dawnGold} opacity={0.7} />
            <Glow x={W * 0.5} y={ground - 400} r={240} kind="warm" o={0.32} />
          </g>
        ) : null}

        <g transform={`translate(${tx} ${ty})`}>
          {london ? (
            <g transform="translate(0 -160)">
              <circle cx={0} cy={0} r={96} fill="#1E253E" stroke={VP.ink} strokeWidth={5} />
              <circle cx={0} cy={0} r={44} fill="none" stroke={VP.red} strokeWidth={14} />
              <rect x={-56} y={-12} width={112} height={24} rx={5} fill="#1D4ED8" stroke={VP.ink} strokeWidth={3} />
            </g>
          ) : (
            <g transform={`translate(${trainCoast ? (1 - easeOut(p)) * 110 : 0} 0)`}>
              <rect x={-165} y={-170} width={330} height={160} rx={22} fill="#334155" stroke={VP.ink} strokeWidth={4} />
              <rect x={-135} y={-140} width={76} height={58} rx={6} fill="#0F172A" stroke={VP.ink} strokeWidth={3} />
              <rect x={-35} y={-140} width={76} height={58} rx={6} fill="#0F172A" stroke={VP.ink} strokeWidth={3} />
              <circle cx={-130} cy={-44} r={11} fill={VP.dawnGold} />
              <Glow x={-140} y={-44} r={150} kind="warm" o={0.55} />
            </g>
          )}
        </g>

        <GroundBase W={W} ground={ground} fill="#151B30" rim={VP.floodRim} />
        <WaterSheet uid={uid} W={W} y={ground + 24} h={420} t={t} amp={4} />
        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 210, 560], [flankL, ground - 160, 320], [tx, ty - 110, 360]]} o={0.38} />
        <Dust t={t} seed={548} x0={60} y0={160} w={W - 120} h={ground - 100} n={26} o={0.4} />
      </g>
    );
  },

  lightsout: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { num, uid } = shotInfo(id, sp);
    const { vert, flankR } = layoutOf(W, H, ground);
    const cascade = num === 28;
    const glowing = num === 143;

    if (layer === 'far') {
      return (
        <g>
          <NightSky id={`${uid}_ns`} x0={-1400} y0={-1500} w={W + 2800} h={H + 3000} horizonY={ground} />
          <Stars seed={551} x0={-900} y0={-1100} w={W + 1800} h={ground + 800} t={t} n={100} o={0.85} />
        </g>
      );
    }
    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind="cables" t={t} />;
    }

    const gx = vert ? W * 0.52 : flankR - 60;
    const gy = vert ? ground - 450 : ground - 220;
    const nodes: [number, number][] = [[-130, -70], [0, -110], [130, -55], [-85, 45], [35, 25], [140, 70]];

    return (
      <g>
        <CitySkyline y={ground} seed={553} fill="#121528" h={240} lit={glowing ? 0.65 : 0.06} t={t} />
        <g transform={`translate(${gx} ${gy})`}>
          <rect x={-185} y={-145} width={370} height={290} rx={18} fill="#0F1326" stroke={VP.ink} strokeWidth={4} />
          {/* Transmission grid edges */}
          <path d="M -130 -70 L 0 -110 L 130 -55 L 140 70 L 35 25 L -85 45 Z M 0 -110 L 35 25" fill="none" stroke="#2D3759" strokeWidth={5} />
          {nodes.map(([nx, ny], i) => {
            const tripT = (i + 1) * 0.14;
            const alive = glowing || (!cascade && p < tripT) || (cascade && p < tripT * 0.85);
            const overload = cascade && Math.abs(p - tripT * 0.85) < 0.12;
            const col = overload ? VP.red : alive ? VP.gold : '#272D45';
            return (
              <g key={i} transform={`translate(${nx} ${ny})`}>
                {alive || overload ? <Glow x={0} y={0} r={75} kind={overload ? 'red' : 'warm'} o={0.65} /> : null}
                <circle cx={0} cy={0} r={16} fill={col} stroke={VP.ink} strokeWidth={3.5} />
              </g>
            );
          })}
        </g>

        <GroundBase W={W} ground={ground} fill="#111428" rim={glowing ? VP.gold : '#475569'} />
        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 210, 560], [gx, gy, 380]]} o={0.36} />
        <Dust t={t} seed={559} x0={60} y0={160} w={W - 120} h={ground - 100} n={26} o={0.4} />
      </g>
    );
  },

  weeds: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { num, uid } = shotInfo(id, sp);
    const { vert, flankR } = layoutOf(W, H, ground);
    const split = num === 76;
    const grow = easeOut(clamp(p * 1.25));

    if (layer === 'far') {
      return (
        <g>
          <DuskSky id={`${uid}_ds`} x0={-1400} y0={-1500} w={W + 2800} h={H + 3000} horizonY={ground} />
          <CitySkyline y={ground} seed={561} fill="#1C2434" h={210} lit={0} t={t} />
        </g>
      );
    }
    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind="foliage" t={t} />;
    }

    const wx = vert ? W * 0.52 : flankR - 40;
    const wy = vert ? ground - 380 : ground;

    return (
      <g>
        <GroundBase W={W} ground={ground} fill="#2B3144" rim={VP.leafRim} />
        <g transform={`translate(${wx} ${wy})`}>
          <polygon points={`-155,10 -15,-12 ${split ? -26 : 0},10`} fill="#475569" stroke={VP.ink} strokeWidth={4} />
          <polygon points={`15,10 155,10 ${split ? 32 : 10},-16`} fill="#525D78" stroke={VP.ink} strokeWidth={4} />
          {/* Sprouting weeds / dandelions */}
          <g transform={`scale(${0.65 + grow * 0.55})`}>
            <path d={`M 0 0 Q ${Math.sin(t * 0.06) * 10} -80 6 -150`} fill="none" stroke={VP.leafBright} strokeWidth={8} strokeLinecap="round" />
            <ellipse cx={-26} cy={-50} rx={26} ry={10} transform="rotate(-25 -26 -50)" fill={VP.leafMid} stroke={VP.ink} strokeWidth={3.5} />
            <ellipse cx={28} cy={-75} rx={26} ry={10} transform="rotate(28 28 -75)" fill={VP.leafBright} stroke={VP.ink} strokeWidth={3.5} />
            <circle cx={6} cy={-155} r={18} fill={VP.gold} stroke={VP.ink} strokeWidth={3.5} />
            <Glow x={6} y={-155} r={110} kind="warm" o={0.45} />
          </g>
          {!split
            ? [0, 1, 2, 3].map((si) => (
                <circle
                  key={si}
                  cx={-90 + ((t * 2.2 + si * 40) % 180)}
                  cy={-110 + Math.sin(t * 0.1 + si) * 24}
                  r={4.5}
                  fill={VP.cream}
                  opacity={0.75}
                />
              ))
            : null}
        </g>

        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 210, 560], [wx, wy - 90, 340]]} o={0.3} />
        <Dust t={t} seed={569} x0={60} y0={160} w={W - 120} h={ground - 100} n={28} o={0.45} />
      </g>
    );
  },

  deer: ({ t, W, H, ground, layer, sp, id }) => {
    const { num, uid } = shotInfo(id, sp);
    const { vert, flankL, flankR } = layoutOf(W, H, ground);
    const forestAvg = num === 123;

    if (layer === 'far') {
      return (
        <g>
          <SkyRect uid={uid} stops={['#121A3B', '#3E4870', '#E8A170']} W={W} H={H} />
          <Rays x={W * 0.78} y={H * 0.25} t={t} o={0.14} color={VP.dawnGold} />
          <CitySkyline y={ground} seed={571} fill="#252940" h={180} lit={0} t={t} />
        </g>
      );
    }
    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind="foliage" t={t} />;
    }

    const dx = vert ? W * 0.54 : flankR - 40;
    const dy = vert ? ground - 380 : ground;

    return (
      <g>
        <TreeCanopy x={flankL} y={ground} scale={forestAvg ? 1.2 : 0.9} t={t} seed={71} />
        <g transform={`translate(${dx} ${dy})`}>
          {forestAvg ? <VineCluster x={-120} y={-260} h={260} t={t} seed={73} /> : null}
          <AnimalSilhouette kind="stag" x={-45} y={0} scale={1.35} t={t} seed={1} />
          <AnimalSilhouette kind="deer" x={85} y={0} scale={1.1} flip t={t} seed={4} />
        </g>

        <GroundBase W={W} ground={ground} fill="#1E3626" rim={VP.leafRim} />
        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 210, 560], [dx, dy - 70, 360]]} o={0.3} />
        <Dust t={t} seed={578} x0={60} y0={160} w={W - 120} h={ground - 100} n={28} o={0.44} />
      </g>
    );
  },

  wolves: ({ t, W, H, ground, layer, sp, id }) => {
    const { num, uid } = shotInfo(id, sp);
    const { vert, flankL, flankR } = layoutOf(W, H, ground);
    const overlook = num === 59;

    if (layer === 'far') {
      return (
        <g>
          <NightSky id={`${uid}_ns`} x0={-1400} y0={-1500} w={W + 2800} h={H + 3000} horizonY={ground} />
          <Stars seed={581} x0={-900} y0={-1100} w={W + 1800} h={ground + 800} t={t} n={105} o={0.85} />
          <Moon x={vert ? W * 0.24 : W * 0.16} y={H * 0.22} r={44} />
          <CitySkyline y={ground} seed={582} fill="#152230" h={overlook ? 250 : 190} lit={0} t={t} />
        </g>
      );
    }
    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind="foliage" t={t} />;
    }

    const wx = vert ? W * 0.54 : flankR - 40;
    const wy = vert ? ground - 380 : ground;

    return (
      <g>
        <TreeCanopy x={flankL} y={ground} scale={1.15} t={t} seed={81} />
        <g transform={`translate(${wx} ${wy})`}>
          {overlook ? <rect x={-160} y={-26} width={320} height={26} fill="#334155" stroke={VP.ink} strokeWidth={4} /> : null}
          <AnimalSilhouette kind="wolf" x={-45} y={overlook ? -26 : 0} scale={1.25} t={t} seed={2} />
          <AnimalSilhouette kind="wolf" x={90} y={overlook ? -26 : 0} scale={1.1} flip t={t} seed={5} />
        </g>

        <GroundBase W={W} ground={ground} fill="#152724" rim={VP.leafRim} />
        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 210, 560], [wx, wy - 60, 360]]} o={0.35} />
        <Dust t={t} seed={589} x0={60} y0={160} w={W - 120} h={ground - 100} n={26} o={0.42} />
      </g>
    );
  },
};
