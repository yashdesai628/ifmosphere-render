import React from 'react';
import { clamp, easeOut, rnd } from '../../engine/anim';
import { Glow, LightVeil, Dust } from '../../engine/light';
import { Rays, Stars, Moon, DuskSky, NightSky, Shaft } from '../../engine/kit';
import { BrandLabel, PALETTE } from '../../brand';
import type { Registry } from './render';
import {
  VP, shotInfo, layoutOf, SkyRect, GroundBase, CitySkyline,
  TreeCanopy, VineCluster, AnimalSilhouette, GaugeBar, RainDrops, Embers, NearEdges,
} from './sets-shared';

export const SETS_B: Registry['sets'] = {
  house: ({ t, W, H, ground, layer, sp, id }) => {
    const { num, uid } = shotInfo(id, sp);
    const { vert, flankL, flankR } = layoutOf(W, H, ground);
    const solar = num === 34;
    const garden = num === 77;
    const rainInside = num === 82;
    const mould = num === 83;
    const sagging = num === 89;

    if (layer === 'far') {
      return (
        <g>
          <DuskSky id={`${uid}_ds`} x0={-1400} y0={-1500} w={W + 2800} h={H + 3000} horizonY={ground} />
          <Stars seed={201} x0={-900} y0={-1100} w={W + 1800} h={ground * 0.6 + 800} t={t} n={60} o={0.5} />
          <TreeCanopy x={flankL} y={ground} scale={1.1} t={t} seed={5} />
        </g>
      );
    }
    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind="fence" t={t} tint="#1A192D" />;
    }

    const hx = vert ? 0.55 * W : 0.78 * W;
    const hy = vert ? ground - 410 : ground;
    const sagTilt = sagging ? 5.5 : 0;

    return (
      <g>
        <g transform={`translate(${hx} ${hy})`}>
          {/* Suburban House Silhouette + Walls */}
          <g transform={`rotate(${sagTilt})`}>
            <rect x={-160} y={-210} width={320} height={210} fill={mould ? '#2E3A36' : '#3C4159'} stroke={VP.ink} strokeWidth={4} />
            <polygon
              points={sagging ? '-190,-210 0,-305 190,-200' : '-190,-210 0,-330 190,-210'}
              fill={solar ? '#1E293B' : '#262A40'}
              stroke={VP.ink}
              strokeWidth={4}
              strokeLinejoin="round"
            />
            {solar ? (
              <g>
                <polygon points="-110,-230 -15,-305 110,-305 15,-230" fill="#1D4ED8" stroke={VP.ink} strokeWidth={3.5} />
                <GaugeBar x={205} y={-10} w={36} h={130} fillRatio={0.85} color={VP.leafBright} label="FULL" t={t} />
              </g>
            ) : null}

            {/* Door (ajar with warm kettle/screen glow on S14) */}
            <rect x={-36} y={-125} width={72} height={125} fill={num === 14 ? VP.amber : '#101222'} stroke={VP.ink} strokeWidth={4} />
            {num === 14 ? (
              <>
                <polygon points="-36,-125 18,-115 18,-10 -36,0" fill="#3B252E" stroke={VP.ink} strokeWidth={3.5} />
                <Glow x={0} y={-65} r={190} kind="warm" o={0.62} />
              </>
            ) : null}

            {/* Windows */}
            {[-108, 108].map((wx, wi) => (
              <g key={wi} transform={`translate(${wx} -130)`}>
                <rect x={-30} y={-32} width={60} height={64} fill={rainInside ? '#0A0D1C' : num === 14 ? '#FBBF24' : '#1A2038'} stroke={VP.ink} strokeWidth={3.5} />
                {rainInside ? <path d="M -26 -24 L 8 10 L -14 28" stroke={VP.floodBright} strokeWidth={3} fill="none" /> : null}
              </g>
            ))}

            {mould ? (
              <g fill="#1E462F" opacity={0.7}>
                <circle cx={-95} cy={-40} r={34} />
                <circle cx={85} cy={-70} r={40} />
                <circle cx={20} cy={-175} r={28} />
              </g>
            ) : null}
          </g>

          {garden ? (
            <>
              <VineCluster x={-120} y={-230} h={230} t={t} seed={8} />
              <VineCluster x={115} y={-210} h={210} t={t} seed={12} />
              <TreeCanopy x={-210} y={0} scale={0.75} t={t} seed={15} />
            </>
          ) : null}
        </g>

        <GroundBase W={W} ground={ground} fill={garden || mould ? '#193524' : '#22263C'} rim={garden ? VP.leafRim : VP.concreteRim} />
        {rainInside ? <RainDrops t={t} x0={0} y0={0} w={W} h={ground} n={42} /> : null}
        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 210, 560], [hx, hy - 120, 380]]} o={0.34} />
        <Dust t={t} seed={207} x0={60} y0={160} w={W - 120} h={ground - 100} n={26} o={0.4} />
      </g>
    );
  },

  roof: ({ t, W, H, ground, layer, sp, id }) => {
    const { num, uid } = shotInfo(id, sp);
    const { vert, heroX } = layoutOf(W, H, ground);
    const hole = num >= 86;

    if (layer === 'far') {
      return (
        <g>
          <SkyRect uid={uid} stops={['#0B1024', '#1E294A', '#3D4C73']} W={W} H={H} />
          <Stars seed={211} x0={-900} y0={-1100} w={W + 1800} h={ground * 0.55 + 800} t={t} n={55} o={0.45} />
        </g>
      );
    }
    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind="tiles" t={t} tint="#18192C" />;
    }

    const rx = vert ? 0.52 * W : heroX;
    const ry = vert ? ground - 460 : ground;

    return (
      <g>
        <g transform={`translate(${rx} ${ry})`}>
          {/* Attic / House cutaway frame */}
          <rect x={-190} y={-200} width={380} height={200} fill="#212338" stroke={VP.ink} strokeWidth={4} />
          {/* Sagging roof ridge & rafters */}
          <path d="M -225 -190 Q 0 -305 225 -190 L 200 -175 Q 0 -275 -200 -175 Z" fill="#3B2B2B" stroke={VP.ink} strokeWidth={4} />
          {[-120, -40, 40, 120].map((bx, i) => (
            <line key={i} x1={bx} y1={-240 + Math.abs(bx) * 0.35} x2={bx * 1.1} y2={-190} stroke="#5B3A29" strokeWidth={8} />
          ))}
          {/* Gap / Hole in roof */}
          {hole ? (
            <>
              <ellipse cx={20} cy={-245} rx={58} ry={22} fill="#0B1024" stroke={VP.ink} strokeWidth={3.5} />
              <Shaft d="M -20 -245 L 55 -245 L 140 0 L -80 0 Z" o={0.28} />
            </>
          ) : null}
          {/* Water pool rotting attic floor */}
          <ellipse cx={15} cy={-12} rx={110} ry={16} fill={VP.floodMid} opacity={0.8} stroke={VP.floodRim} strokeWidth={2.5} />
        </g>

        <GroundBase W={W} ground={ground} fill="#1B2136" rim={VP.concreteRim} />
        <RainDrops t={t} x0={rx - 140} y0={0} w={280} h={ground} n={num === 84 ? 14 : 38} />
        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 210, 560], [rx, ry - 140, 360]]} o={0.38} />
        <Dust t={t} seed={218} x0={60} y0={160} w={W - 120} h={ground - 100} n={24} o={0.4} />
      </g>
    );
  },

  roadcrack: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { num, uid } = shotInfo(id, sp);
    const { vert, flankL, flankR } = layoutOf(W, H, ground);
    const frost = num === 46;
    const widen = easeOut(clamp(p));

    if (layer === 'far') {
      return (
        <g>
          <SkyRect uid={uid} stops={frost ? ['#0A152C', '#1D3354', '#5A7B9E'] : ['#11152C', '#29304F', '#6B5A6E']} W={W} H={H} />
          <CitySkyline y={ground} seed={225} fill="#1B2036" h={vert ? 200 : 210} lit={0} t={t} />
        </g>
      );
    }
    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind="rubble" t={t} />;
    }

    const slabX = vert ? 0.52 * W : flankR - 40;
    return (
      <g>
        {num === 74 ? (
          <path d={`M ${flankL - 60} ${ground} L ${flankL + 110} ${ground - 25} M ${flankL} ${ground} L ${flankL} ${ground - 55}`} stroke={VP.rustMid} strokeWidth={10} strokeLinecap="round" />
        ) : null}

        <GroundBase W={W} ground={ground} fill={frost ? '#2B3A55' : '#25293D'} rim={frost ? '#BAE6FD' : VP.concreteRim} />

        {/* Buckled / tilted pavement chunks & spreading cracks */}
        <g transform={`translate(${slabX} ${ground})`}>
          <polygon points={`-150,20 -10,${-28 - widen * 14} 20,20`} fill="#3E4560" stroke={VP.ink} strokeWidth={4} />
          <polygon points={`15,20 35,${-34 - widen * 18} 165,20`} fill="#4E5675" stroke={VP.ink} strokeWidth={4} />
          <path d={`M -10 -12 L 5 80 L -25 140 M 35 -14 L 55 90`} stroke={VP.ink} strokeWidth={6} fill="none" strokeLinecap="round" />
          {num === 74 ? <VineCluster x={10} y={-85} h={90} t={t} seed={21} /> : null}
        </g>

        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 210, 560], [slabX, ground - 20, 360]]} o={0.32} />
        <Dust t={t} seed={229} x0={60} y0={160} w={W - 120} h={ground - 100} n={32} o={0.45} />
      </g>
    );
  },

  forestcity: ({ t, W, H, ground, layer, sp, id }) => {
    const { num, uid } = shotInfo(id, sp);
    const { vert, flankL, flankR } = layoutOf(W, H, ground);
    const chernobyl = num === 58;
    const angkor = num === 100;
    const vibrant = num >= 121;

    if (layer === 'far') {
      return (
        <g>
          <SkyRect
            uid={uid}
            stops={vibrant ? ['#0D2622', '#1C5447', '#75BA83'] : ['#0B1726', '#1B3A3B', '#487A5C']}
            W={W}
            H={H}
          />
          <Rays x={W * 0.74} y={H * 0.2} t={t} o={0.16} color={VP.dawnGold} />
          <CitySkyline y={ground} seed={244} fill="#18332C" h={vert ? 320 : 350} lit={0} t={t} rim={VP.leafRim} />
        </g>
      );
    }
    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind="foliage" t={t} />;
    }

    const towerX = vert ? 0.52 * W : flankR - 40;
    const towerY = vert ? ground - 400 : ground;

    return (
      <g>
        {/* Overgrown skyline towers */}
        <g transform={`translate(${towerX} ${towerY})`}>
          <rect x={-110} y={-340} width={110} height={340} fill={angkor ? '#4A4E59' : '#2C3449'} stroke={VP.ink} strokeWidth={4} />
          <rect x={16} y={-270} width={96} height={270} fill={angkor ? '#3F434F' : '#242B3E'} stroke={VP.ink} strokeWidth={4} />
          <VineCluster x={-65} y={-330} h={330} t={t} seed={31} />
          <VineCluster x={55} y={-260} h={260} t={t} seed={32} />
          <TreeCanopy x={-20} y={-290} scale={0.75} t={t} seed={33} trunkH={40} />
        </g>

        {chernobyl ? (
          <g transform={`translate(${flankL + 50} ${ground - 190})`} opacity={0.75}>
            <circle cx={0} cy={0} r={95} fill="none" stroke={VP.rustMid} strokeWidth={6} />
            <circle cx={0} cy={0} r={62} fill="none" stroke={VP.ink} strokeWidth={3} />
            <line x1={0} y1={0} x2={-40} y2={190} stroke={VP.ink} strokeWidth={6} />
            <line x1={0} y1={0} x2={40} y2={190} stroke={VP.ink} strokeWidth={6} />
          </g>
        ) : null}

        <TreeCanopy x={flankL} y={ground} scale={1.15} t={t} seed={34} />
        <TreeCanopy x={flankR + 70} y={ground} scale={1.25} t={t} seed={35} />
        {vibrant ? (
          <>
            <AnimalSilhouette kind="bird" x={W * 0.35} y={ground - 390} scale={0.7} t={t} seed={1} />
            <AnimalSilhouette kind="bird" x={W * 0.65} y={ground - 430} scale={0.65} t={t} seed={4} />
          </>
        ) : null}

        <GroundBase W={W} ground={ground} fill="#183926" rim={VP.leafRim} />
        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 220, 620], [towerX, towerY - 170, 420]]} o={0.28} />
        <Dust t={t} seed={248} x0={60} y0={160} w={W - 120} h={ground - 100} n={34} o={0.5} />
      </g>
    );
  },

  animals: ({ t, W, H, ground, layer, sp, id }) => {
    const { num, uid } = shotInfo(id, sp);
    const { vert, flankL, flankR } = layoutOf(W, H, ground);
    const cats = num === 51;
    const extinct = num >= 124;

    if (layer === 'far') {
      return (
        <g>
          <SkyRect
            uid={uid}
            stops={cats ? ['#090C20', '#162145', '#344572'] : ['#11152E', '#29395C', '#74877A']}
            W={W}
            H={H}
          />
          <Stars seed={251} x0={-900} y0={-1100} w={W + 1800} h={ground + 800} t={t} n={85} o={cats ? 0.8 : 0.45} />
          {cats ? <Moon x={flankR} y={H * 0.22} r={42} /> : <CitySkyline y={ground} seed={253} fill="#1A2633" h={170} lit={0} t={t} />}
        </g>
      );
    }
    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind="foliage" t={t} />;
    }

    const ax = vert ? W * 0.52 : flankR - 40;
    const ay = vert ? ground - 380 : ground;

    return (
      <g>
        <TreeCanopy x={flankL} y={ground} scale={1.1} t={t} seed={40} />
        {cats ? (
          <g transform={`translate(${ax} ${ay})`}>
            <rect x={-160} y={-68} width={320} height={68} fill="#2A2E45" stroke={VP.ink} strokeWidth={4} />
            <AnimalSilhouette kind="cat" x={-60} y={-68} scale={1.35} t={t} seed={1} />
            <AnimalSilhouette kind="cat" x={65} y={-68} scale={1.2} flip t={t} seed={3} />
          </g>
        ) : (
          <g>
            <AnimalSilhouette
              kind="stag"
              x={ax - 30}
              y={ay}
              scale={1.35}
              t={t}
              seed={5}
              opacity={extinct ? 0.32 + 0.15 * Math.sin(t * 0.1) : 1}
              fill={extinct ? '#38BDF8' : '#151424'}
            />
            <AnimalSilhouette
              kind="deer"
              x={ax + 90}
              y={ay}
              scale={1.1}
              flip
              t={t}
              seed={6}
              opacity={extinct ? 0.28 : 1}
              fill={extinct ? '#38BDF8' : '#151424'}
            />
            {extinct ? <Glow x={ax + 20} y={ay - 70} r={170} kind="cool" o={0.45} /> : null}
          </g>
        )}

        <GroundBase W={W} ground={ground} fill="#183124" rim={VP.leafRim} />
        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 210, 560], [ax, ay - 60, 360]]} o={0.32} />
        <Dust t={t} seed={259} x0={60} y0={160} w={W - 120} h={ground - 100} n={26} o={0.44} />
      </g>
    );
  },

  pets: ({ t, W, H, ground, layer, sp, id }) => {
    const { num, uid } = shotInfo(id, sp);
    const { vert, flankR } = layoutOf(W, H, ground);
    const ajar = num === 50;

    if (layer === 'far') {
      return <SkyRect uid={uid} stops={['#0B0D1D', '#191D38', '#262B4D']} W={W} H={H} />;
    }
    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind="rooftops" t={t} tint="#111021" />;
    }

    const dx = vert ? W * 0.54 : flankR - 40;
    const dy = vert ? ground - 400 : ground;

    return (
      <g>
        {/* Interior hallway back wall */}
        <rect x={-1200} y={ground - 700} width={W + 2400} height={700} fill="#1D203A" />
        {/* Heavy shut (or ajar) front door */}
        <g transform={`translate(${dx} ${dy})`}>
          <rect x={-95} y={-320} width={190} height={320} fill={ajar ? '#1E3A5F' : '#111324'} stroke={VP.ink} strokeWidth={5} />
          {!ajar ? (
            <rect x={-82} y={-308} width={164} height={304} fill="#362834" stroke={VP.ink} strokeWidth={4} />
          ) : (
            <polygon points="-82,-308 18,-295 18,0 -82,0" fill="#362834" stroke={VP.ink} strokeWidth={4} />
          )}
          <circle cx={60} cy={-150} r={9} fill={VP.gold} stroke={VP.ink} strokeWidth={2.5} />
          {/* Crack of light under door */}
          <rect x={-84} y={-5} width={168} height={8} fill={VP.dawnGold} opacity={0.65} />
          <Glow x={0} y={-80} r={190} kind={ajar ? 'cool' : 'warm'} o={0.35} />

          {/* Calm pet silhouettes (NO faces!) */}
          <AnimalSilhouette kind="dog" x={-125} y={0} scale={1.45} t={t} seed={1} />
          {!ajar ? <AnimalSilhouette kind="cat" x={-55} y={0} scale={1.3} t={t} seed={2} /> : null}
        </g>

        <GroundBase W={W} ground={ground} fill="#252136" rim={VP.dawnGold} rimOpacity={0.5} />
        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 210, 540], [dx - 40, dy - 100, 360]]} o={0.42} />
        <Dust t={t} seed={268} x0={60} y0={160} w={W - 120} h={ground - 100} n={22} o={0.38} />
      </g>
    );
  },

  nuclear: ({ t, W, H, ground, layer, sp, id }) => {
    const { num, uid } = shotInfo(id, sp);
    const { vert, flankL, flankR } = layoutOf(W, H, ground);
    const tension = num === 62;
    const scram = num === 63;
    const mist = num >= 70;
    const rodDrop = clamp((t % 55) / 24);

    if (layer === 'far') {
      return (
        <g>
          <DuskSky id={`${uid}_ds`} x0={-1400} y0={-1500} w={W + 2800} h={H + 3000} horizonY={ground} red={tension ? 0.55 : 0} />
          <Stars seed={271} x0={-900} y0={-1100} w={W + 1800} h={ground * 0.6 + 800} t={t} n={70} o={0.65} />
        </g>
      );
    }
    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind="fence" t={t} />;
    }

    const domeX = vert ? 0.56 * W : flankR - 40;
    const domeY = vert ? ground - 410 : ground;

    return (
      <g>
        {/* Cooling tower silhouette on left flank */}
        <g transform={`translate(${flankL + 20} ${ground})`}>
          <path d="M -78 0 Q -48 -140 -54 -270 L 54 -270 Q 48 -140 78 0 Z" fill="#2A2D45" stroke={VP.ink} strokeWidth={4} />
          <circle cx={Math.sin(t * 0.05) * 12} cy={-320 - ((t * 0.7) % 60)} r={34} fill="#E2E8F0" opacity={0.18} />
        </g>

        {/* Reactor Dome + SCRAM cutaway */}
        <g transform={`translate(${domeX} ${domeY})`}>
          <Glow x={0} y={-160} r={220} kind={tension ? 'red' : mist ? 'warm' : 'cool'} o={0.55} />
          <path d="M -135 0 L -135 -180 A 135 135 0 0 1 135 -180 L 135 0 Z" fill="#3B425E" stroke={VP.ink} strokeWidth={4} />
          {scram ? (
            <g>
              <rect x={-56} y={-210} width={112} height={150} rx={12} fill="#0F172A" stroke={VP.cyan} strokeWidth={3.5} />
              {[-28, 0, 28].map((rx, i) => (
                <rect key={i} x={rx - 6} y={-200 + easeOut(rodDrop) * 65} width={12} height={68} rx={3} fill={VP.leafBright} stroke={VP.ink} strokeWidth={2.5} />
              ))}
              <BrandLabel x={0} y={-24} t={t + 10} text="SCRAM" size={22} color={PALETTE.green} />
            </g>
          ) : null}
        </g>

        {mist ? (
          <ellipse cx={W * 0.5} cy={ground - 12} rx={W * 0.45} ry={40} fill="#84DB96" opacity={0.18 + 0.08 * Math.sin(t * 0.08)} />
        ) : null}

        <GroundBase W={W} ground={ground} fill="#1E2438" rim={mist ? VP.leafRim : VP.concreteRim} />
        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 210, 560], [domeX, domeY - 140, 380]]} o={0.35} />
        <Dust t={t} seed={279} x0={60} y0={160} w={W - 120} h={ground - 100} n={28} o={0.44} />
      </g>
    );
  },

  coolingpond: ({ t, p, W, H, ground, layer, sp, id }) => {
    const { num, uid } = shotInfo(id, sp);
    const { vert, flankR } = layoutOf(W, H, ground);
    const boiling = num === 69;
    const warm = num === 66 || boiling;
    const rodMove = num === 64 ? easeOut(clamp(p * 1.4)) : 1;

    if (layer === 'far') {
      return <SkyRect uid={uid} stops={['#090D1F', '#141B38', '#1F2C52']} W={W} H={H} />;
    }
    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind="rails" t={t} />;
    }

    const poolX = vert ? W * 0.5 : flankR - 60;
    const poolY = vert ? ground - 400 : ground;
    const waterTop = boiling ? -90 : num === 66 ? -155 : -190;

    return (
      <g>
        {/* Spent fuel pool tank cutaway */}
        <g transform={`translate(${poolX} ${poolY})`}>
          <rect x={-190} y={-230} width={380} height={230} fill="#0F172A" stroke={VP.ink} strokeWidth={4} />
          <rect x={-182} y={waterTop} width={364} height={-waterTop} fill={boiling ? '#991B1B' : '#0284C7'} opacity={0.62} />
          <line x1={-182} y1={waterTop} x2={182} y2={waterTop} stroke={boiling ? VP.amber : VP.floodRim} strokeWidth={4} />
          {/* Fuel rod racks + descending control rods */}
          {[-110, -55, 0, 55, 110].map((fx, i) => (
            <g key={i}>
              <rect x={fx - 12} y={-135} width={24} height={125} fill={warm ? VP.amber : VP.cyan} stroke={VP.ink} strokeWidth={3} opacity={0.85} />
              <rect x={fx - 7} y={-235 + rodMove * 100} width={14} height={70} fill="#475569" stroke={VP.ink} strokeWidth={2.5} />
            </g>
          ))}
          {/* Steam plumes rising */}
          {[0, 1, 2, 3].map((si) => {
            const sy = waterTop - 16 - ((t * 1.6 + si * 28) % 120);
            return <circle key={si} cx={-75 + si * 50 + Math.sin(t * 0.08 + si) * 14} cy={sy} r={22 + (si % 2) * 8} fill="#E2E8F0" opacity={warm ? 0.36 : 0.16} />;
          })}
          <Glow x={0} y={-110} r={220} kind={boiling ? 'red' : 'cool'} o={0.55} />
        </g>

        <GroundBase W={W} ground={ground} fill="#182038" rim={VP.concreteRim} />
        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 210, 560], [poolX, poolY - 120, 380]]} o={0.36} />
        <Dust t={t} seed={289} x0={60} y0={160} w={W - 120} h={ground - 100} n={24} o={0.4} />
      </g>
    );
  },

  fire: ({ t, W, H, ground, layer, sp, id }) => {
    const { num, uid } = shotInfo(id, sp);
    const { vert, flankL, flankR } = layoutOf(W, H, ground);
    const lightning = num === 35;
    const rainStop = num === 79;

    if (layer === 'far') {
      return (
        <g>
          <NightSky id={`${uid}_ns`} x0={-1400} y0={-1500} w={W + 2800} h={H + 3000} horizonY={ground} />
          <Stars seed={291} x0={-900} y0={-1100} w={W + 1800} h={ground * 0.6 + 800} t={t} n={85} o={rainStop ? 0.25 : 0.72} />
          {lightning && Math.sin(t * 0.45) > 0.55 ? (
            <path d={`M ${flankL + 120} -80 L ${flankL + 60} 180 L ${flankL + 130} 210 L ${flankL + 40} ${ground - 160}`} fill="none" stroke="#E0F2FE" strokeWidth={8} strokeLinecap="round" />
          ) : null}
        </g>
      );
    }
    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind="rooftops" t={t} />;
    }

    const fx = vert ? 0.52 * W : flankR - 40;
    const fy = vert ? ground - 400 : ground;

    return (
      <g>
        <CitySkyline y={ground} seed={295} fill="#141326" h={vert ? 260 : 280} lit={0} t={t} />
        <g transform={`translate(${fx} ${fy})`}>
          <rect x={-130} y={-240} width={260} height={240} fill="#1D1B30" stroke={VP.ink} strokeWidth={4} />
          <Glow x={0} y={-130} r={240} kind="warm" o={rainStop ? 0.35 : 0.78} />
          <rect x={-52} y={-165} width={104} height={74} fill={rainStop ? '#431407' : VP.amber} stroke={VP.ink} strokeWidth={3.5} />
          {!rainStop ? (
            <path
              d={`M -44 -92 Q -22 ${-162 - Math.sin(t * 0.35) * 16} 0 -108 Q 22 ${-155 + Math.cos(t * 0.4) * 14} 44 -92 Z`}
              fill={VP.gold}
              stroke={VP.ink}
              strokeWidth={3}
            />
          ) : null}
          <Embers t={t} x0={-90} y0={-290} w={180} h={200} n={rainStop ? 12 : 34} />
        </g>

        {rainStop ? <RainDrops t={t} x0={0} y0={0} w={W} h={ground} n={44} /> : null}
        <GroundBase W={W} ground={ground} fill="#161426" rim={rainStop ? VP.floodRim : VP.amber} />
        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 210, 560], [fx, fy - 120, 380]]} o={0.36} />
        <Dust t={t} seed={299} x0={60} y0={160} w={W - 120} h={ground - 100} n={24} o={0.4} />
      </g>
    );
  },

  farm: ({ t, W, H, ground, layer, sp, id }) => {
    const { num, uid } = shotInfo(id, sp);
    const { vert, flankL, flankR } = layoutOf(W, H, ground);
    const locked = num === 52;
    const chickens = num === 53;
    const scrub = num === 78;

    if (layer === 'far') {
      return (
        <g>
          <DuskSky id={`${uid}_ds`} x0={-1400} y0={-1500} w={W + 2800} h={H + 3000} horizonY={ground} />
          <Stars seed={305} x0={-900} y0={-1100} w={W + 1800} h={ground * 0.6 + 800} t={t} n={55} o={0.48} />
        </g>
      );
    }
    if (layer === 'near') {
      return <NearEdges W={W} H={H} ground={ground} kind="fence" t={t} tint="#281C22" />;
    }

    const bx = vert ? 0.54 * W : flankR - 40;
    const by = vert ? ground - 410 : ground;

    return (
      <g>
        {/* Classic Gambrel Barn */}
        <g transform={`translate(${bx} ${by}) rotate(${scrub ? 4 : 0})`}>
          <polygon points="-140,0 -140,-165 -95,-235 0,-275 95,-235 140,-165 140,0" fill={scrub ? '#4B2825' : '#7F2323'} stroke={VP.ink} strokeWidth={4} strokeLinejoin="round" />
          <rect x={-48} y={-115} width={96} height={115} fill="#1D1724" stroke={VP.ink} strokeWidth={4} />
          {!chickens && !scrub ? (
            <>
              <AnimalSilhouette kind="cow" x={-165} y={0} scale={1.15} t={t} seed={1} />
              {locked ? <AnimalSilhouette kind="pig" x={155} y={0} scale={1.1} flip t={t} seed={2} /> : null}
            </>
          ) : null}
          {chickens ? (
            <>
              <AnimalSilhouette kind="chicken" x={-175} y={0} scale={1.2} t={t} seed={3} />
              <AnimalSilhouette kind="chicken" x={-115} y={0} scale={1.15} flip t={t} seed={4} />
              <AnimalSilhouette kind="chicken" x={125} y={0} scale={1.25} t={t} seed={5} />
              <AnimalSilhouette kind="chicken" x={180} y={0} scale={1.1} flip t={t} seed={6} />
            </>
          ) : null}
          {scrub ? <TreeCanopy x={-130} y={0} scale={0.85} t={t} seed={11} /> : null}
        </g>

        {locked ? (
          <g transform={`translate(${flankL} ${ground})`}>
            <rect x={-60} y={-110} width={120} height={110} fill="none" stroke={VP.ink} strokeWidth={6} />
            <rect x={-14} y={-72} width={28} height={32} rx={5} fill={VP.gold} stroke={VP.ink} strokeWidth={3.5} />
          </g>
        ) : null}

        <GroundBase W={W} ground={ground} fill={scrub ? '#1E3C24' : '#263423'} rim={VP.leafRim} />
        <LightVeil id={`${uid}_veil`} lights={[[W * 0.5, ground - 210, 560], [bx, by - 110, 380]]} o={0.32} />
        <Dust t={t} seed={310} x0={60} y0={160} w={W - 120} h={ground - 100} n={28} o={0.44} />
      </g>
    );
  },
};
