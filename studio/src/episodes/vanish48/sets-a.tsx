import React from 'react';
import { clamp, easeOut, kf } from '../../engine/anim';
import { Glow, LightVeil, Dust, Cone } from '../../engine/light';
import { Rays, Stars, Moon, DuskSky, NightSky } from '../../engine/kit';
import { BrandLabel, PALETTE } from '../../brand';
import type { Registry } from './render';
import {
  VP, shotInfo, layoutOf, SkyRect, GroundBase, CitySkyline, WaterSheet,
  TreeCanopy, VineCluster, AnimalSilhouette, GaugeBar, Embers, NearEdges, countText,
} from './sets-shared';

const BicycleSvg: React.FC<{ x: number; y: number; scale?: number; rusted?: boolean }> = ({
  x, y, scale = 1, rusted = false,
}) => {
  const frameCol = rusted ? VP.rustMid : '#E69F3E';
  const rimCol = rusted ? VP.rustDark : '#CBD5E1';
  return (
    <g transform={`translate(${x} ${y}) rotate(-11) scale(${scale})`}>
      <ellipse cx={0} cy={8} rx={72} ry={9} fill="#000" opacity={0.35} />
      <circle cx={-44} cy={-32} r={28} fill="none" stroke={VP.ink} strokeWidth={8} />
      <circle cx={-44} cy={-32} r={28} fill="none" stroke={rimCol} strokeWidth={3.5} />
      <circle cx={44} cy={-32} r={28} fill="none" stroke={VP.ink} strokeWidth={8} />
      <circle cx={44} cy={-32} r={28} fill="none" stroke={rimCol} strokeWidth={3.5} />
      <path d="M -44 -32 L -12 -64 L 30 -64 L 0 -32 Z M 30 -64 L 44 -32 M -12 -64 L -18 -76 M 24 -76 L 38 -74" fill="none" stroke={VP.ink} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M -44 -32 L -12 -64 L 30 -64 L 0 -32 Z M 30 -64 L 44 -32 M -12 -64 L -18 -76 M 24 -76 L 38 -74" fill="none" stroke={frameCol} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
      <rect x={-26} y={-78} width={18} height={6} rx={3} fill={VP.ink} />
    </g>
  );
};

export const SETS_A: Registry['sets'] = {
  emptyhero: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { num, uid, str, bool } = shotInfo(id, sp);
    const { vert, s, flankL, flankR } = layoutOf(W, H, ground);
    const reclaimed = num === 129 || str('variant') === 'reclaimed';
    const litTonight = num >= 137 || bool('lit');
    const morning = num === 24 || str('time') === 'morning';
    const cleanPlaza = num === 6;

    if (layer === 'far') {
      const stops: [string, string, string] = morning
        ? ['#151E3F', '#39487A', '#F3AF62']
        : reclaimed
          ? ['#0E1E2B', '#1C4440', '#4A7C59']
          : ['#080614', '#161C3B', litTonight ? '#352A54' : '#7D5141'];
      return (
        <g>
          <SkyRect uid={uid} stops={stops} W={W} H={H} />
          <Stars seed={17} x0={-900} y0={-1000} w={W + 1800} h={ground + 900} t={t} n={95} o={morning ? 0.25 : 0.78} />
          {!litTonight ? <Rays x={W * 0.72} y={ground - 180} t={t} o={0.1} color={VP.dawnGold} /> : null}
          <CitySkyline
            y={ground - 18}
            seed={101}
            fill={reclaimed ? '#152A26' : '#101224'}
            h={vert ? 260 : 300}
            lit={litTonight ? 0.55 : 0}
            t={t}
            rim={morning ? VP.dawnGold : '#465480'}
          />
        </g>
      );
    }

    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind={reclaimed ? 'foliage' : 'rooftops'} t={t} />;
    }

    const bikeX = vert ? 0.84 * W : 0.81 * W;
    const grateX = vert ? 0.72 * W : 0.72 * W;
    const poleX = vert ? 0.89 * W : 0.88 * W;
    const mistY = Math.sin(t * 0.09) * 7;
    const ripple = 18 + Math.sin(t * 0.14) * 5;
    const streetFill = reclaimed ? '#1B3427' : '#1D2034';

    return (
      <g>
        <CitySkyline
          y={ground}
          seed={204}
          fill={reclaimed ? '#1A2D28' : '#16182C'}
          h={vert ? 320 : 360}
          lit={litTonight ? 0.68 : 0}
          t={t}
          rim={litTonight ? VP.dawnGold : '#6B779E'}
        />
        {reclaimed ? (
          <>
            <TreeCanopy x={flankL} y={ground} scale={1.1 * s} t={t} seed={3} />
            <VineCluster x={flankR - 40} y={ground - 280} h={280} t={t} seed={4} />
          </>
        ) : null}

        {/* Streetlamp on right flank */}
        <g transform={`translate(${poleX} ${ground})`}>
          <path d="M 0 0 L 0 -390 Q 0 -425 -42 -425 L -64 -425" fill="none" stroke={VP.ink} strokeWidth={12} strokeLinecap="round" />
          <path d="M 0 0 L 0 -390 Q 0 -425 -42 -425 L -64 -425" fill="none" stroke="#3E4663" strokeWidth={6} strokeLinecap="round" />
          <rect x={-82} y={-432} width={34} height={14} rx={5} fill="#252A42" stroke={VP.ink} strokeWidth={3} />
          {litTonight || num === 2 ? (
            <>
              <circle cx={-66} cy={-416} r={9} fill={VP.dawnGold} opacity={num === 2 ? 0.4 + 0.5 * Math.sin(t * 0.6) : 0.95} />
              <Cone d="M -82 -412 L -50 -412 L 30 0 L -160 0 Z" o={num === 2 ? 0.14 : 0.25} />
              <Glow x={-66} y={-416} r={190} kind="warm" o={num === 2 ? 0.35 : 0.62} />
            </>
          ) : null}
        </g>

        {/* Left flank silent bench or traffic signal */}
        <g transform={`translate(${flankL} ${ground})`}>
          <rect x={-48} y={-44} width={96} height={12} rx={4} fill="#363B54" stroke={VP.ink} strokeWidth={3.5} />
          <rect x={-42} y={-32} width={10} height={32} fill="#262A3E" stroke={VP.ink} strokeWidth={3} />
          <rect x={32} y={-32} width={10} height={32} fill="#262A3E" stroke={VP.ink} strokeWidth={3} />
          {morning ? (
            <g transform="translate(36 -250)">
              <line x1={0} y1={250} x2={0} y2={0} stroke={VP.ink} strokeWidth={8} />
              <rect x={-16} y={-20} width={32} height={74} rx={8} fill="#1E2034" stroke={VP.ink} strokeWidth={3.5} />
              <circle cx={0} cy={17} r={8} fill={VP.amber} opacity={Math.sin(t * 0.35) > 0 ? 0.95 : 0.25} />
            </g>
          ) : null}
        </g>

        {/* Ground street + pale rim + lane markings */}
        <GroundBase W={W} ground={ground} fill={streetFill} rim={reclaimed ? VP.leafRim : VP.dawnGold} rimOpacity={0.62} />
        <g opacity={0.42}>
          {[-0.05, 0.12, 0.3, 0.48, 0.66, 0.84, 1.02].map((fx, i) => (
            <rect key={i} x={fx * W} y={ground + 52} width={78} height={10} rx={3} fill={VP.cream} />
          ))}
        </g>

        {/* Subway grate with water welling and rising mist (Frame 0 essential!) */}
        <g transform={`translate(${grateX} ${ground + 18})`}>
          <Glow x={0} y={-20} r={140} kind="cool" o={cleanPlaza ? 0.22 : 0.52} />
          <ellipse cx={0} cy={6} rx={74 + ripple * 0.4} ry={16} fill={VP.floodMid} opacity={0.78} stroke={VP.floodRim} strokeWidth={2.5} />
          <rect x={-52} y={-6} width={104} height={22} rx={4} fill="#1E2438" stroke={VP.ink} strokeWidth={3.5} />
          {[-36, -18, 0, 18, 36].map((gx, i) => (
            <line key={i} x1={gx} y1={-4} x2={gx} y2={14} stroke="#0B0C18" strokeWidth={5} />
          ))}
          {/* Rising water droplets / mist plumes */}
          {[0, 1, 2, 3, 4].map((bi) => {
            const lift = ((t * 1.4 + bi * 22) % 90);
            const alpha = Math.sin((lift / 90) * Math.PI);
            return (
              <circle
                key={bi}
                cx={-28 + bi * 14 + Math.sin(t * 0.1 + bi) * 5}
                cy={-8 - lift + mistY * 0.3}
                r={5 + (bi % 2) * 3}
                fill={VP.floodBright}
                opacity={0.75 * alpha}
              />
            );
          })}
        </g>

        {/* Abandoned bicycle */}
        <BicycleSvg x={bikeX} y={ground + 8} scale={s} rusted={reclaimed} />

        {/* Subtle warning pulse if S138/S144 */}
        {num === 138 || num === 144 ? (
          <Glow x={W * 0.5} y={ground - 200} r={240} kind="red" o={0.18 + 0.12 * Math.sin(t * 0.25)} />
        ) : null}

        <LightVeil
          id={`${uid}_veil`}
          lights={[[W * 0.5, ground - 220, 620], [bikeX, ground - 80, 420], [grateX, ground, 340]]}
          o={0.34}
        />
        <Dust t={t} seed={21} x0={40} y0={160} w={W - 80} h={ground - 100} n={34} o={0.48} />
      </g>
    );
  },

  darkcity: ({ t, W, H, ground, layer, sp, id }) => {
    const { num, uid } = shotInfo(id, sp);
    const { vert, flankL, flankR } = layoutOf(W, H, ground);
    const hasFire = num === 5 || num === 29;
    const wetStreet = num === 45;
    const deadEmpty = num === 105;
    const warmLit = num === 136 || num === 141;
    const cracks = num === 96;

    if (layer === 'far') {
      return (
        <g>
          <NightSky id={`${uid}_ns`} x0={-1400} y0={-1500} w={W + 2800} h={H + 3000} horizonY={ground} />
          <Stars seed={33} x0={-900} y0={-1100} w={W + 1800} h={ground + 900} t={t} n={120} o={0.88} />
          {!warmLit ? <Moon x={vert ? W * 0.78 : W * 0.82} y={vert ? H * 0.28 : H * 0.22} r={44} bloom={0.85} /> : null}
          <CitySkyline y={ground} seed={309} fill="#0D1126" h={vert ? 300 : 340} lit={warmLit ? 0.5 : hasFire ? 0.04 : 0} t={t} />
        </g>
      );
    }

    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind="rooftops" t={t} />;
    }

    const fireX = vert ? 0.24 * W : 0.16 * W;
    const fireY = ground - (vert ? 260 : 190);
    return (
      <g>
        <CitySkyline
          y={ground}
          seed={411}
          fill={deadEmpty ? '#0B0C18' : '#171B34'}
          h={vert ? 360 : 410}
          lit={warmLit ? 0.75 : num === 5 ? 0.08 : 0}
          t={t}
          rim={warmLit ? VP.dawnGold : '#3E4C7A'}
        />
        {cracks ? (
          <g stroke={VP.amber} strokeWidth={3} fill="none" opacity={0.6 + 0.3 * Math.sin(t * 0.12)}>
            <path d={`M ${flankR - 40} ${ground - 310} L ${flankR - 15} ${ground - 220} L ${flankR - 35} ${ground - 130}`} />
            <path d={`M ${flankL + 20} ${ground - 260} L ${flankL + 45} ${ground - 180} L ${flankL + 25} ${ground - 90}`} />
          </g>
        ) : null}
        {hasFire ? (
          <g>
            <Glow x={fireX} y={fireY} r={220} kind="warm" o={0.75 + 0.15 * Math.sin(t * 0.3)} />
            <path
              d={`M ${fireX - 24} ${fireY + 20} Q ${fireX - 8} ${fireY - 36 - Math.sin(t * 0.35) * 12} ${fireX + 4} ${fireY + 4} Q ${fireX + 18} ${fireY - 28 + Math.cos(t * 0.3) * 10} ${fireX + 26} ${fireY + 20} Z`}
              fill={VP.amber}
              stroke={VP.ink}
              strokeWidth={3}
            />
            <Embers t={t} x0={fireX - 60} y0={fireY - 160} w={120} h={170} n={18} />
          </g>
        ) : null}
        {num === 23 ? (
          <circle cx={flankR} cy={ground - 350} r={7} fill={VP.red} opacity={Math.sin(t * 0.25) > 0 ? 1 : 0.2} />
        ) : null}
        <GroundBase W={W} ground={ground} fill={wetStreet ? '#10224A' : '#131628'} rim={wetStreet ? VP.floodRim : '#52608C'} />
        {wetStreet ? <WaterSheet uid={uid} W={W} y={ground + 24} h={500} t={t} amp={5} /> : null}
        <LightVeil
          id={`${uid}_veil`}
          lights={[[W * 0.5, ground - 210, 560], [hasFire ? fireX : flankR, fireY, 380]]}
          o={deadEmpty ? 0.52 : 0.36}
        />
        <Dust t={t} seed={49} x0={60} y0={180} w={W - 120} h={ground - 120} n={30} o={0.4} />
      </g>
    );
  },

  subwayflood: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { num, uid } = shotInfo(id, sp);
    const { vert, flankL, flankR } = layoutOf(W, H, ground);
    const caveIn = num === 95;
    const heldBack = num === 142;
    const highLevel = num === 4 || num === 42 || num === 95;

    if (layer === 'far') {
      return (
        <g>
          <SkyRect uid={uid} stops={['#060814', '#0F162B', '#182442']} W={W} H={H} />
          {/* Receding tunnel arch rings */}
          {[1.0, 0.78, 0.58].map((k, i) => (
            <ellipse
              key={i}
              cx={W * 0.5}
              cy={ground - 60}
              rx={W * 0.48 * k}
              ry={(vert ? 680 : 460) * k}
              fill="none"
              stroke="#242E4C"
              strokeWidth={18 * k}
              opacity={0.48}
            />
          ))}
        </g>
      );
    }

    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind="tiles" t={t} tint="#0D101E" />;
    }

    const baseLevel = highLevel ? ground - 115 : ground - 45;
    const waterY = heldBack ? ground - 18 : baseLevel - easeOut(clamp(p)) * 38;
    const gaugeX = vert ? 0.82 * W : 0.84 * W;
    const gaugeY = vert ? ground - 440 : ground - 120;

    return (
      <g>
        {/* Subway tiled wall plane */}
        <rect x={-1200} y={ground - (vert ? 680 : 430)} width={W + 2400} height={vert ? 720 : 470} fill="#1B2238" stroke={VP.ink} strokeWidth={4} />
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1={-800} y1={ground - i * 48} x2={W + 800} y2={ground - i * 48} stroke="#2A3554" strokeWidth={2.5} opacity={0.55} />
        ))}
        {/* Yellow platform edge line */}
        <rect x={-1200} y={ground - 26} width={W + 2400} height={14} fill={VP.gold} opacity={0.78} />

        {/* Cave-in ceiling breach on S95 */}
        {caveIn ? (
          <g>
            <polygon points={`${flankR - 140},${ground - 460} ${flankR + 120},${ground - 460} ${flankR + 190},${ground} ${flankR - 220},${ground}`} fill="#38BDF8" opacity={0.14} />
            <Rays x={flankR} y={ground - 480} t={t} o={0.22} color="#BAE6FD" />
          </g>
        ) : null}

        {/* Flickering fluorescent tunnel fixture */}
        <g transform={`translate(${flankL + 80} ${ground - (vert ? 520 : 350)})`}>
          <rect x={-95} y={-10} width={190} height={18} rx={5} fill="#252E4A" stroke={VP.ink} strokeWidth={3.5} />
          <rect x={-82} y={2} width={164} height={8} fill={num === 41 ? VP.red : '#BAE6FD'} opacity={0.45 + 0.45 * Math.sin(t * 0.42)} />
          <Glow x={0} y={8} r={210} kind={num === 41 ? 'red' : 'cool'} o={0.45} />
        </g>

        {/* Tunnel support columns on flanks */}
        {[flankL - 30, flankR + 30].map((cx, i) => (
          <rect key={i} x={cx - 18} y={ground - (vert ? 640 : 410)} width={36} height={vert ? 660 : 430} fill="#2B3452" stroke={VP.ink} strokeWidth={4} />
        ))}

        {/* Held-back pipe barrier for S142 */}
        {heldBack ? (
          <g transform={`translate(${flankR - 50} ${ground})`}>
            <rect x={-38} y={-240} width={76} height={240} rx={12} fill="#334155" stroke={VP.ink} strokeWidth={4} />
            <circle cx={0} cy={-160} r={24} fill={VP.cyan} stroke={VP.ink} strokeWidth={3.5} />
            <Glow x={0} y={-160} r={140} kind="cool" o={0.65} />
          </g>
        ) : null}

        <GaugeBar
          x={gaugeX}
          y={gaugeY}
          w={48}
          h={220}
          fillRatio={heldBack ? 0.25 : 0.35 + easeOut(clamp(p)) * 0.55}
          color={num === 41 ? VP.red : VP.floodBright}
          label={num <= 4 || num === 42 ? '48H FLOOD' : 'LEVEL'}
          t={t}
        />

        <GroundBase W={W} ground={ground} fill="#14182B" rim={VP.concreteRim} />
        <WaterSheet uid={uid} W={W} y={waterY} h={750} t={t} amp={8} />
        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 220, 560], [gaugeX, gaugeY - 100, 340]]} o={0.42} />
        <Dust t={t} seed={63} x0={60} y0={160} w={W - 120} h={ground - 100} n={26} o={0.45} />
      </g>
    );
  },

  pumps: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { num, uid } = shotInfo(id, sp);
    const { vert, flankL, flankR } = layoutOf(W, H, ground);
    const stopped = num === 36;
    const reactorFeed = num === 67;
    const spin = stopped ? 0 : t * 7.5;

    if (layer === 'far') {
      return (
        <g>
          <SkyRect uid={uid} stops={['#090C1C', '#141B36', '#1D294D']} W={W} H={H} />
          {/* Distant arched pipe header */}
          <rect x={-1200} y={ground - 460} width={W + 2400} height={46} fill="#18203D" stroke={VP.ink} strokeWidth={3.5} />
          <rect x={-1200} y={ground - 330} width={W + 2400} height={34} fill="#141B34" stroke={VP.ink} strokeWidth={3.5} />
        </g>
      );
    }

    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind="rails" t={t} tint="#0D1122" />;
    }

    const pumpCols = vert ? [flankL, flankR] : [0.13 * W, 0.83 * W];
    const meterText = num === 38 || num === 140 ? `${countText(t, 45, 13)}M GAL` : num === 39 ? `${countText(t, 45, 800)} PUMPS` : stopped ? '0 GAL/S' : 'ACTIVE';

    return (
      <g>
        {/* Overhead industrial blue water manifold */}
        <rect x={-1200} y={ground - (vert ? 640 : 420)} width={W + 2400} height={44} fill={stopped ? '#334155' : VP.floodMid} stroke={VP.ink} strokeWidth={4} />
        {reactorFeed ? (
          <rect x={-1200} y={ground - (vert ? 590 : 370)} width={W + 2400} height={14} fill={VP.gold} stroke={VP.ink} strokeWidth={2.5} />
        ) : null}

        {/* Twin Hero Pump Units on flanks */}
        {pumpCols.map((px, idx) => (
          <g key={idx} transform={`translate(${px} ${ground})`}>
            <rect x={-12} y={-(vert ? 620 : 400)} width={24} height={vert ? 400 : 200} fill="#364266" stroke={VP.ink} strokeWidth={3.5} />
            <rect x={-72} y={-230} width={144} height={230} rx={16} fill="#252E4A" stroke={VP.ink} strokeWidth={4} />
            <circle cx={0} cy={-130} r={46} fill="#14192E" stroke={VP.ink} strokeWidth={4} />
            <g transform={`translate(0 -130) rotate(${spin * (idx === 0 ? 1 : -1)})`}>
              {[0, 60, 120].map((deg) => (
                <line key={deg} x1={-32} y1={0} x2={32} y2={0} transform={`rotate(${deg})`} stroke={stopped ? '#475569' : VP.cyan} strokeWidth={6} strokeLinecap="round" />
              ))}
            </g>
            <circle cx={0} cy={-44} r={10} fill={stopped ? VP.red : VP.leafBright} stroke={VP.ink} strokeWidth={3} />
            <Glow x={0} y={-130} r={170} kind={stopped ? 'red' : 'cool'} o={stopped ? 0.35 : 0.52} />
          </g>
        ))}

        {/* Readout sign in safe upper visual area */}
        <g transform={`translate(${vert ? W * 0.5 : flankR} ${vert ? ground - 520 : ground - 310})`}>
          <rect x={-120} y={-36} width={240} height={68} rx={14} fill="#111326" stroke={stopped ? VP.red : VP.cyan} strokeWidth={3.5} />
          <BrandLabel x={0} y={10} t={t + 10} text={meterText} size={30} color={stopped ? PALETTE.red : PALETTE.cyan} />
        </g>

        <GroundBase W={W} ground={ground} fill="#192038" rim={VP.concreteRim} />
        <WaterSheet uid={uid} W={W} y={stopped ? ground - 26 + easeOut(p) * 6 : ground + 34} h={500} t={t} amp={stopped ? 7 : 3} />
        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 210, 560], [pumpCols[0], ground - 130, 340], [pumpCols[1], ground - 130, 340]]} o={0.38} />
        <Dust t={t} seed={77} x0={60} y0={160} w={W - 120} h={ground - 100} n={32} o={0.45} />
      </g>
    );
  },

  powerplant: ({ t, W, H, ground, layer, sp, id }) => {
    const { num, uid } = shotInfo(id, sp);
    const { vert, flankL, flankR } = layoutOf(W, H, ground);
    const backup = num === 68;
    const tripRatio = clamp((t % 60) / 30);

    if (layer === 'far') {
      return (
        <g>
          <DuskSky id={`${uid}_ds`} x0={-1400} y0={-1500} w={W + 2800} h={H + 3000} horizonY={ground} />
          <Stars seed={91} x0={-900} y0={-1100} w={W + 1800} h={ground * 0.6 + 800} t={t} n={60} o={0.45} />
        </g>
      );
    }

    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind="cables" t={t} />;
    }

    const towerX = vert ? 0.68 * W : 0.80 * W;
    const switchX = vert ? 0.24 * W : 0.14 * W;

    return (
      <g>
        {/* Distant power pylon silhouettes */}
        {[0.25 * W, 0.52 * W, 0.72 * W].map((px, i) => (
          <path key={i} d={`M ${px - 24} ${ground} L ${px - 6} ${ground - 220} L ${px + 6} ${ground - 220} L ${px + 24} ${ground} M ${px - 36} ${ground - 180} H ${px + 36}`} fill="none" stroke="#241C3A" strokeWidth={4} />
        ))}

        {/* Cooling towers or Backup generator */}
        {backup ? (
          <g transform={`translate(${towerX} ${ground})`}>
            <rect x={-120} y={-150} width={240} height={150} rx={12} fill="#363B52" stroke={VP.ink} strokeWidth={4} />
            <rect x={-45} y={-220} width={28} height={70} fill="#252838" stroke={VP.ink} strokeWidth={3.5} />
            <GaugeBar x={70} y={-20} w={34} h={105} fillRatio={0.75 - ((t * 0.006) % 0.55)} color={VP.amber} t={t} />
            <Glow x={-31} y={-225} r={130} kind="warm" o={0.55} />
          </g>
        ) : (
          [towerX - 110, towerX + 85].map((tx, idx) => (
            <g key={idx} transform={`translate(${tx} ${ground})`}>
              <path d="M -88 0 Q -54 -140 -62 -290 L 62 -290 Q 54 -140 88 0 Z" fill="#3B3D58" stroke={VP.ink} strokeWidth={4} />
              <ellipse cx={0} cy={-290} rx={62} ry={11} fill="#202236" stroke={VP.ink} strokeWidth={3.5} />
              <circle cx={Math.sin(t * 0.05 + idx) * 14} cy={-345 - ((t * 0.8 + idx * 30) % 70)} r={34} fill="#CBD5E1" opacity={0.18} />
            </g>
          ))
        )}

        {/* Tripped switchgear cabinet on left flank */}
        <g transform={`translate(${switchX} ${ground})`}>
          <rect x={-64} y={-220} width={128} height={220} rx={10} fill="#242942" stroke={VP.ink} strokeWidth={4} />
          {[-34, 0, 34].map((bx, bi) => {
            const tripped = bi === 0 || (bi === 1 && tripRatio > 0.4) || (bi === 2 && tripRatio > 0.75);
            return (
              <g key={bi} transform={`translate(${bx} -135)`}>
                <rect x={-10} y={-32} width={20} height={64} rx={4} fill="#111322" stroke={VP.ink} strokeWidth={3} />
                <circle cx={0} cy={tripped ? 18 : -18} r={7} fill={tripped ? VP.red : VP.leafBright} />
              </g>
            );
          })}
          <Glow x={0} y={-135} r={160} kind="red" o={0.4 + 0.25 * Math.sin(t * 0.3)} />
        </g>

        <GroundBase W={W} ground={ground} fill="#211C34" rim="#E09472" />
        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 200, 560], [switchX, ground - 135, 320], [towerX, ground - 160, 400]]} o={0.35} />
        <Dust t={t} seed={95} x0={50} y0={160} w={W - 100} h={ground - 100} n={28} o={0.42} />
      </g>
    );
  },

  dam: ({ t, W, H, ground, layer, sp, id }) => {
    const { num, uid } = shotInfo(id, sp);
    const { vert, flankL, flankR } = layoutOf(W, H, ground);
    const clogged = num === 80;
    const breaking = num === 101;
    const turbineCutaway = num === 32;

    if (layer === 'far') {
      return (
        <g>
          <DuskSky id={`${uid}_ds`} x0={-1400} y0={-1500} w={W + 2800} h={H + 3000} horizonY={ground} />
          <Stars seed={108} x0={-900} y0={-1100} w={W + 1800} h={ground * 0.55 + 800} t={t} n={75} o={0.6} />
          <polygon points={`-1000,${ground} -300,${ground - 480} ${W * 0.38},${ground - 180} ${W * 0.68},${ground - 220} ${W + 400},${ground - 490} ${W + 1000},${ground}`} fill="#1F1D36" stroke={VP.ink} strokeWidth={4} />
        </g>
      );
    }

    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind="rubble" t={t} tint="#141322" />;
    }

    const damY = vert ? ground - 520 : ground - 340;
    const turbX = vert ? 0.52 * W : 0.78 * W;
    const turbY = vert ? ground - 400 : ground - 180;

    return (
      <g>
        {/* Monumental concrete arch dam wall */}
        <path
          d={`M -400 ${damY} Q ${W * 0.5} ${damY + 55} ${W + 400} ${damY} L ${W + 400} ${ground + 30} L -400 ${ground + 30} Z`}
          fill="#434A63"
          stroke={VP.ink}
          strokeWidth={4}
        />
        <path d={`M -400 ${damY} Q ${W * 0.5} ${damY + 55} ${W + 400} ${damY}`} fill="none" stroke={VP.concreteRim} strokeWidth={4} opacity={0.7} />

        {/* Spillways or bursting cracks */}
        {[flankL + 50, flankR - 60].map((sx, idx) => (
          <g key={idx}>
            <rect x={sx - 36} y={damY + 34} width={72} height={ground - damY} fill={clogged ? '#1E3A2F' : VP.floodMid} stroke={VP.ink} strokeWidth={3.5} opacity={clogged ? 0.65 : 0.88} />
            {clogged ? <TreeCanopy x={sx} y={damY + 42} scale={0.45} t={t} seed={idx + 2} trunkH={20} /> : null}
          </g>
        ))}

        {breaking ? (
          <g stroke={VP.floodBright} strokeWidth={7} fill="none" strokeLinecap="round">
            <path d={`M ${W * 0.68} ${damY + 40} L ${W * 0.72} ${damY + 140} L ${W * 0.69} ${ground}`} stroke={VP.ink} strokeWidth={13} />
            <path d={`M ${W * 0.68} ${damY + 40} L ${W * 0.72} ${damY + 140} L ${W * 0.69} ${ground}`} />
          </g>
        ) : null}

        {/* Spinning hydro turbine medallion */}
        <g transform={`translate(${turbX} ${turbY})`}>
          <Glow x={0} y={0} r={turbineCutaway ? 200 : 140} kind="cool" o={0.55} />
          <circle cx={0} cy={0} r={turbineCutaway ? 88 : 66} fill="#141E36" stroke={VP.ink} strokeWidth={4} />
          <g transform={`rotate(${clogged ? 15 : (t * 6) % 360})`}>
            {[0, 45, 90, 135].map((d) => (
              <rect key={d} x={-8} y={-(turbineCutaway ? 68 : 48)} width={16} height={turbineCutaway ? 136 : 96} rx={5} transform={`rotate(${d})`} fill={VP.cyan} stroke={VP.ink} strokeWidth={3} />
            ))}
          </g>
          <circle cx={0} cy={0} r={18} fill={VP.gold} stroke={VP.ink} strokeWidth={3.5} />
        </g>

        <GroundBase W={W} ground={ground} fill="#142954" rim={VP.floodRim} />
        <WaterSheet uid={uid} W={W} y={ground - 12} h={550} t={t} amp={breaking ? 14 : 6} />
        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 210, 580], [turbX, turbY, 340]]} o={0.34} />
        <Dust t={t} seed={114} x0={60} y0={160} w={W - 120} h={ground - 100} n={26} o={0.4} />
      </g>
    );
  },

  plane: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { num, uid } = shotInfo(id, sp);
    const { vert, heroX, flankR } = layoutOf(W, H, ground);
    const fuelEmpty = num === 18;
    const planeX = vert ? W * 0.5 : heroX;
    const planeY = (vert ? ground - 520 : ground - 310) + Math.sin(t * 0.06) * 14 + (fuelEmpty ? p * 34 : 0);
    const bank = fuelEmpty ? 9 : -4 + Math.sin(t * 0.05) * 2.5;

    if (layer === 'far') {
      return (
        <g>
          <NightSky id={`${uid}_ns`} x0={-1400} y0={-1500} w={W + 2800} h={H + 3000} horizonY={ground} />
          <Stars seed={121} x0={-900} y0={-1100} w={W + 1800} h={ground + 800} t={t} n={110} o={0.85} />
          <Rays x={W * 0.2} y={H * 0.15} t={t} o={0.12} color="#93C5FD" />
        </g>
      );
    }

    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind="stars" t={t} />;
    }

    return (
      <g>
        {/* Distant cloud layer */}
        <g fill="#2A355C" opacity={0.55}>
          {[-0.1, 0.15, 0.45, 0.72, 0.95].map((fx, i) => (
            <ellipse key={i} cx={fx * W} cy={ground - 20} rx={260} ry={68} />
          ))}
        </g>

        {/* Airliner silhouette */}
        <g transform={`translate(${planeX} ${planeY}) rotate(${bank})`}>
          <Glow x={0} y={0} r={190} kind={fuelEmpty ? 'red' : 'cool'} o={0.4} />
          {/* Contrails */}
          {!fuelEmpty ? (
            <path d="M -90 12 L -520 12 M -70 28 L -480 28" stroke="#E2E8F0" strokeWidth={5} opacity={0.35} strokeDasharray="16 12" />
          ) : null}
          {/* Fuselage + wings + tail */}
          <path d="M -115 10 L -145 -38 L -112 -38 L -75 2 L 95 -4 Q 142 0 152 14 Q 138 26 95 26 L -90 24 Z" fill="#475569" stroke={VP.ink} strokeWidth={4} strokeLinejoin="round" />
          <polygon points="-20,16 -58,72 -18,72 34,18" fill="#334155" stroke={VP.ink} strokeWidth={4} strokeLinejoin="round" />
          <circle cx={108} cy={8} r={5} fill={fuelEmpty ? VP.red : VP.cyan} />
          <circle cx={-128} cy={-36} r={5} fill={VP.red} opacity={Math.sin(t * 0.4) > 0 ? 1 : 0.2} />
        </g>

        <GaugeBar
          x={flankR}
          y={vert ? ground - 360 : ground - 80}
          w={44}
          h={180}
          fillRatio={fuelEmpty ? Math.max(0.04, 0.28 - p * 0.24) : 0.78 - p * 0.1}
          color={fuelEmpty ? VP.red : VP.leafBright}
          label={fuelEmpty ? 'FUEL 0%' : 'AUTO ON'}
          t={t}
        />

        <GroundBase W={W} ground={ground} fill="#1E2747" rim="#93C5FD" rimOpacity={0.55} />
        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 220, 560], [planeX, planeY, 360]]} o={0.34} />
        <Dust t={t} seed={131} x0={60} y0={160} w={W - 120} h={ground - 100} n={24} o={0.42} />
      </g>
    );
  },

  ship: ({ t, W, H, ground, layer, sp, id }) => {
    const { uid } = shotInfo(id, sp);
    const { vert, heroX } = layoutOf(W, H, ground);
    const shipX = vert ? W * 0.55 : heroX;
    const bobY = Math.sin(t * 0.07) * 7;
    const listDeg = 2.5 + Math.sin(t * 0.05) * 1.8;

    if (layer === 'far') {
      return (
        <g>
          <NightSky id={`${uid}_ns`} x0={-1400} y0={-1500} w={W + 2800} h={H + 3000} horizonY={ground} />
          <Stars seed={144} x0={-900} y0={-1100} w={W + 1800} h={ground + 800} t={t} n={115} o={0.88} />
          <Moon x={vert ? W * 0.22 : W * 0.18} y={vert ? H * 0.24 : H * 0.22} r={46} />
        </g>
      );
    }

    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind="waves" t={t} />;
    }

    return (
      <g>
        {/* Drifting Cargo Ship */}
        <g transform={`translate(${shipX} ${ground + bobY}) rotate(${listDeg})`}>
          <Glow x={-120} y={-140} r={140} kind="red" o={0.38} />
          {/* Hull */}
          <polygon points="-240,18 -265,-42 230,-42 268,-64 245,18" fill="#1F2937" stroke={VP.ink} strokeWidth={4} />
          <rect x={-225} y={-6} width={455} height={18} fill="#7F1D1D" stroke={VP.ink} strokeWidth={3} />
          {/* Dark Wheelhouse Bridge */}
          <rect x={-205} y={-140} width={76} height={98} fill="#2B3448" stroke={VP.ink} strokeWidth={4} />
          <rect x={-190} y={-124} width={46} height={18} fill="#0F172A" stroke={VP.ink} strokeWidth={3} />
          {/* Mast + Blinking Beacon */}
          <line x1={-165} y1={-140} x2={-165} y2={-210} stroke={VP.ink} strokeWidth={6} />
          <circle cx={-165} cy={-214} r={7} fill={VP.red} opacity={Math.sin(t * 0.3) > 0 ? 1 : 0.25} />
          {/* Stacked Containers */}
          {[
            [-95, -82, '#B45309'], [-20, -82, '#1D4ED8'], [55, -82, '#15803D'], [130, -82, '#991B1B'],
            [-60, -118, '#0369A1'], [15, -118, '#C2410C'], [90, -118, '#374151'],
          ].map(([cx, cy, col], i) => (
            <rect key={i} x={cx as number} y={cy as number} width={68} height={36} rx={3} fill={col as string} stroke={VP.ink} strokeWidth={3.5} />
          ))}
        </g>

        <GroundBase W={W} ground={ground} fill={VP.floodDeep} rim={VP.floodRim} />
        <WaterSheet uid={uid} W={W} y={ground - 4} h={550} t={t} amp={10} />
        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 210, 580], [shipX, ground - 90, 380]]} o={0.38} />
        <Dust t={t} seed={149} x0={60} y0={160} w={W - 120} h={ground - 100} n={24} o={0.38} />
      </g>
    );
  },

  street: ({ t, W, H, ground, layer, sp, id }) => {
    const { num, uid } = shotInfo(id, sp);
    const { vert, flankL, flankR } = layoutOf(W, H, ground);
    const crashed = num === 15;
    const sewerOverflow = num === 43;
    const rats = num === 56;
    const corroded = num === 91;

    if (layer === 'far') {
      return (
        <g>
          <DuskSky id={`${uid}_ds`} x0={-1400} y0={-1500} w={W + 2800} h={H + 3000} horizonY={ground} />
          <Stars seed={155} x0={-900} y0={-1100} w={W + 1800} h={ground * 0.6 + 800} t={t} n={55} o={0.45} />
          <CitySkyline y={ground} seed={156} fill="#1E1A36" h={vert ? 260 : 280} lit={num === 13 ? 0.35 : 0} t={t} />
        </g>
      );
    }

    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind={corroded ? 'foliage' : 'rooftops'} t={t} />;
    }

    const carX = vert ? 0.80 * W : 0.78 * W;
    const carBody = corroded ? VP.rustMid : '#3B82F6';

    return (
      <g>
        {/* Left flank post / trash bins / hydrant */}
        <g transform={`translate(${flankL} ${ground})`}>
          {rats ? (
            <>
              <rect x={-48} y={-52} width={44} height={52} rx={6} transform="rotate(-70 -24 -12)" fill="#475569" stroke={VP.ink} strokeWidth={4} />
              <AnimalSilhouette kind="rat" x={42} y={0} scale={1.1} t={t} seed={2} />
              <AnimalSilhouette kind="rat" x={88} y={0} scale={0.95} flip t={t} seed={7} />
            </>
          ) : (
            <>
              <line x1={0} y1={0} x2={0} y2={-280} stroke={VP.ink} strokeWidth={10} transform={crashed ? 'rotate(12)' : undefined} />
              <rect x={-18} y={-300} width={36} height={82} rx={8} fill="#1E2336" stroke={VP.ink} strokeWidth={3.5} transform={crashed ? 'rotate(12 0 0)' : undefined} />
              <circle cx={0} cy={-240} r={9} fill={num === 13 ? VP.leafBright : VP.amber} opacity={crashed ? (Math.sin(t * 0.3) > 0 ? 1 : 0.2) : 0.9} />
            </>
          )}
        </g>

        {/* Hero Car on right flank */}
        <g transform={`translate(${carX} ${ground}) rotate(${crashed ? -10 : 0})`}>
          <ellipse cx={0} cy={6} rx={125} ry={12} fill="#000" opacity={0.4} />
          <path d="M -115 -14 L -105 -52 L -56 -56 L -28 -96 L 52 -96 L 86 -54 L 118 -48 L 122 -14 Z" fill={carBody} stroke={VP.ink} strokeWidth={4} strokeLinejoin="round" />
          <polygon points="-44,-54 -22,-86 44,-86 72,-54" fill="#0F172A" stroke={VP.ink} strokeWidth={3.5} />
          {num === 13 ? (
            <path d="M -10 -54 L -48 -32 L -48 -6 L -10 -14 Z" fill="#1D4ED8" stroke={VP.ink} strokeWidth={3} />
          ) : null}
          <circle cx={-72} cy={-12} r={corroded ? 16 : 22} fill="#11131F" stroke={VP.ink} strokeWidth={4} />
          <circle cx={72} cy={-12} r={corroded ? 16 : 22} fill="#11131F" stroke={VP.ink} strokeWidth={4} />
          {num === 13 || crashed ? (
            <>
              <circle cx={-114} cy={-32} r={8} fill={crashed ? VP.amber : VP.dawnGold} opacity={crashed ? (Math.sin(t * 0.35) > 0 ? 1 : 0.15) : 0.9} />
              <Glow x={-125} y={-32} r={140} kind="warm" o={0.45} />
            </>
          ) : null}
          {corroded ? <VineCluster x={10} y={-90} h={90} t={t} seed={9} /> : null}
        </g>

        <GroundBase W={W} ground={ground} fill="#1E2136" rim={VP.concreteRim} />
        {sewerOverflow ? <WaterSheet uid={uid} W={W} y={ground + 16} h={450} t={t} amp={6} /> : null}
        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 210, 560], [carX, ground - 60, 340]]} o={0.35} />
        <Dust t={t} seed={162} x0={60} y0={160} w={W - 120} h={ground - 100} n={28} o={0.42} />
      </g>
    );
  },
};
