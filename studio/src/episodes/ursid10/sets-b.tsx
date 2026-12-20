import React from 'react';
import { clamp, lerp, easeOut, rnd } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { GroundPlane, PALETTE, FONTS } from '../../brand';
import type { SetProps } from './render';
import {
  INK,
  hashId,
  isShot,
  spBool,
  spNum,
  heroLayout,
  DeepSkyFar,
  CometNucleus,
  EarthGlobe,
  JupiterGlobe,
  SpaceEdgeDust,
  VeilAndDust,
} from './sets-kit';

/** 9. comet: Comet 8P/Tuttle bilobed icy nucleus, dust & ion tails, elliptical 13.6 yr orbit around Sun. */
export const CometSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const seed = hashId(id);
  const { vert, hxR, hyR, hxL, hyL } = heroLayout(W, H, ground);
  const cx = vert ? 0.54 * W : 0.68 * W;
  const cy = vert ? 0.41 * H : 0.36 * H;
  const sunX = vert ? 0.16 * W : 0.15 * W;
  const sunY = vert ? 0.36 * H : 0.34 * H;
  const orbRx = vert ? 0.42 * W : 0.36 * W;
  const orbRy = vert ? 0.08 * H : 0.12 * H;

  if (layer === 'far') {
    return (
      <DeepSkyFar
        id={id}
        t={t}
        W={W}
        H={H}
        ground={ground}
        seed={seed}
        topColor="#050511"
        midColor="#0A0F24"
        horizonColor="#131C3A"
        starCount={135}
        starOpacity={0.9}
        rays={{ x: sunX, y: sunY, color: '#FFD685', o: 0.14 }}
      />
    );
  }

  if (layer === 'mid') {
    const loopPos = (t * 0.015) % (Math.PI * 2);
    const orbCx = (sunX + cx) * 0.52;
    const orbCy = (sunY + cy) * 0.54;
    const dotX = orbCx + Math.cos(loopPos) * orbRx;
    const dotY = orbCy + Math.sin(loopPos) * orbRy;

    return (
      <g>
        {/* Distant Sun focus + elliptical 13.6-year orbital loop */}
        <g>
          <Glow x={sunX} y={sunY} r={120} kind="warm" o={0.78} />
          <circle cx={sunX} cy={sunY} r={24} fill="#FFE28A" stroke={INK} strokeWidth={3.5} />
          <ellipse
            cx={orbCx}
            cy={orbCy}
            rx={orbRx}
            ry={orbRy}
            transform={`rotate(-8 ${orbCx} ${orbCy})`}
            fill="none"
            stroke="#5998D8"
            strokeWidth={3}
            strokeDasharray="12 10"
            opacity={0.55}
          />
          <circle cx={dotX} cy={dotY} r={6} fill="#7EEFFF" opacity={0.85} />
          <text x={orbCx} y={orbCy + orbRy + 32} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.sky} letterSpacing={2}>
            13.6 YR ORBIT · 8P/TUTTLE
          </text>
        </g>

        {/* Hero two-lobed icy Comet 8P/Tuttle */}
        <CometNucleus uid={`${id}cm`} x={cx} y={cy} scale={vert ? 1.05 : 1.25} t={t} angle={-16} />

        {/* Subtle space reference floor plane */}
        <GroundPlane y={ground} fill="#111732" rim="#7AA6EB" />
        <VeilAndDust id={id} lights={[[cx, cy, 520], [sunX, sunY, 400]]} veil={0.34} t={t} W={W} H={H} seed={seed + 13} dustCount={36} dustOpacity={0.55} />
      </g>
    );
  }

  return <SpaceEdgeDust W={W} H={H} t={t} seed={seed + 29} color="#90E6FF" />;
};

/** 10. dusttrail: Curved ribbon of glowing comet dust grains, bunched old trails, Earth approaching. */
export const DustTrailSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const seed = hashId(id);
  const { vert } = heroLayout(W, H, ground);
  const bunched = spBool(sp, 'bunched', isShot(id, 'S81', 'S82', 'S135'));
  const yMid = vert ? 0.41 * H : 0.37 * H;
  const pathD = `M ${-0.08 * W} ${yMid + 45} Q ${0.42 * W} ${yMid - 125} ${1.08 * W} ${yMid + 20}`;
  const earthX = vert ? 0.78 * W : 0.83 * W;
  const earthY = yMid - 24;

  if (layer === 'far') {
    return (
      <DeepSkyFar
        id={id}
        t={t}
        W={W}
        H={H}
        ground={ground}
        seed={seed}
        topColor="#060612"
        midColor="#0B1128"
        horizonColor="#151E3E"
        starCount={140}
        starOpacity={0.88}
      />
    );
  }

  if (layer === 'mid') {
    return (
      <g>
        {/* Multiple overlapping historical dust ribbons */}
        <path d={pathD} fill="none" stroke="#4D7EC7" strokeWidth={52} opacity={0.14} strokeLinecap="round" />
        <path d={`M ${-0.08 * W} ${yMid + 65} Q ${0.45 * W} ${yMid - 95} ${1.08 * W} ${yMid + 45}`} fill="none" stroke="#F2B33D" strokeWidth={18} opacity={0.22} />
        <path d={pathD} fill="none" stroke="#FFE196" strokeWidth={4} strokeDasharray="14 14" opacity={0.55} />

        {/* Flowing dust crumbs & bunched packets */}
        {Array.from({ length: bunched ? 44 : 28 }).map((_, i) => {
          const clusterOffset = bunched ? Math.floor(i / 6) * 0.035 : 0;
          const u = (((t * 0.0022 + i / (bunched ? 44 : 28) + clusterOffset) % 1) + 1) % 1;
          const x = lerp(-0.04 * W, 1.04 * W, u);
          const qy = (1 - u) * (1 - u) * (yMid + 45) + 2 * (1 - u) * u * (yMid - 125) + u * u * (yMid + 20);
          const spread = (rnd(seed + 4, i) - 0.5) * (bunched ? 22 : 42);
          const r = 2.5 + rnd(seed + 5, i) * 4.5;
          return (
            <g key={i} transform={`translate(${x} ${qy + spread})`}>
              <circle r={r} fill={i % 3 === 0 ? '#8CEBFF' : '#FFD875'} stroke={INK} strokeWidth={1.6} opacity={0.85} />
            </g>
          );
        })}

        {bunched ? (
          <text x={vert ? 0.36 * W : 0.34 * W} y={yMid - 92} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.gold} letterSpacing={2.5}>
            OLD BUNCHED TRAILS
          </text>
        ) : null}

        {/* Earth approaching on the right */}
        <EarthGlobe uid={`${id}de`} x={earthX} y={earthY} r={vert ? 54 : 64} t={t} />

        <GroundPlane y={ground} fill="#10152E" rim="#8CA8EA" />
        <VeilAndDust id={id} lights={[[0.46 * W, yMid - 40, 560], [earthX, earthY, 340]]} veil={0.34} t={t} W={W} H={H} seed={seed + 19} dustCount={36} dustOpacity={0.55} />
      </g>
    );
  }

  return <SpaceEdgeDust W={W} H={H} t={t} seed={seed + 37} color="#FFD882" />;
};

/** 11. earthcross: Earth globe ploughing through narrow dust ribbon, streaks burning in atmosphere. */
export const EarthCrossSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const seed = hashId(id);
  const { vert } = heroLayout(W, H, ground);
  const miss = spBool(sp, 'missRibbon', isShot(id, 'S87'));
  const cx = vert ? 0.56 * W : 0.64 * W;
  const cy = vert ? 0.41 * H : 0.38 * H;
  const r = vert ? 102 : 118;
  const ribX = miss ? cx - r * 1.45 : cx - r * 0.28;

  if (layer === 'far') {
    return (
      <DeepSkyFar
        id={id}
        t={t}
        W={W}
        H={H}
        ground={ground}
        seed={seed}
        topColor="#050612"
        midColor="#0A112A"
        horizonColor="#131E42"
        starCount={135}
        starOpacity={0.9}
      />
    );
  }

  if (layer === 'mid') {
    const glide = Math.sin(t / 28) * 10;
    return (
      <g>
        {/* Earth's curved orbital path */}
        <path
          d={`M ${-0.1 * W} ${cy + 140} Q ${cx} ${cy - 40} ${1.1 * W} ${cy - 80}`}
          fill="none"
          stroke="#4A8FE0"
          strokeWidth={4}
          strokeDasharray="12 10"
          opacity={0.45}
        />

        {/* Narrow tilted gold dust ribbon */}
        <g transform={`translate(${ribX} ${cy}) rotate(24)`}>
          <rect x={-26} y={-480} width={52} height={960} fill="#F2B33D" opacity={0.18} />
          <rect x={-8} y={-480} width={16} height={960} fill="#FFE196" opacity={0.42} />
          {Array.from({ length: 18 }).map((_, i) => {
            const yy = ((((t * 2.2 + i * 52) % 800) + 800) % 800) - 400;
            const xx = (rnd(seed + 2, i) - 0.5) * 32;
            return <circle key={i} cx={xx} cy={yy} r={3.2} fill="#FFF2BA" stroke={INK} strokeWidth={1.5} />;
          })}
        </g>

        <EarthGlobe uid={`${id}ec`} x={cx + glide} y={cy} r={r} t={t} />

        {/* Atmospheric impact sparks where ribbon meets Earth's upper atmosphere */}
        {!miss ? (
          <g transform={`translate(${cx + glide - r * 0.42} ${cy - r * 0.72})`}>
            {[0, 1, 2, 3].map((i) => {
              const u = (((t * 0.08 + i * 0.25) % 1) + 1) % 1;
              return (
                <g key={i} opacity={1 - u}>
                  <line x1={-12 + i * 16} y1={-28 + u * 26} x2={-4 + i * 16} y2={-8 + u * 26} stroke="#FFD875" strokeWidth={4} strokeLinecap="round" />
                  <Glow x={-4 + i * 16} y={-8 + u * 26} r={18} kind="warm" o={0.65 * (1 - u)} />
                </g>
              );
            })}
          </g>
        ) : (
          <text x={ribX - 24} y={cy - 135} textAnchor="end" fontFamily={FONTS.ui} fontSize={19} fill={PALETTE.orange} letterSpacing={2}>
            DENSE RIBBON MISSED
          </text>
        )}

        <GroundPlane y={ground} fill="#0F152C" rim="#72C6FF" />
        <VeilAndDust id={id} lights={[[cx, cy, 480], [ribX, cy, 340]]} veil={0.34} t={t} W={W} H={H} seed={seed + 23} dustCount={32} dustOpacity={0.5} />
      </g>
    );
  }

  return <SpaceEdgeDust W={W} H={H} t={t} seed={seed + 41} color="#8AE4FF" />;
};

/** 12. aphelion: Elongated comet orbit; tiny dormant comet at far right end, Earth meeting old dust near Sun left. */
export const AphelionSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const seed = hashId(id);
  const { vert } = heroLayout(W, H, ground);
  const cy = vert ? 0.41 * H : 0.37 * H;
  const sunX = vert ? 0.2 * W : 0.24 * W;
  const ellCx = vert ? 0.54 * W : 0.55 * W;
  const ellRx = vert ? 0.38 * W : 0.36 * W;
  const ellRy = vert ? 0.08 * H : 0.13 * H;
  const aphX = ellCx + ellRx;

  if (layer === 'far') {
    return (
      <DeepSkyFar
        id={id}
        t={t}
        W={W}
        H={H}
        ground={ground}
        seed={seed}
        topColor="#050512"
        midColor="#0A0F24"
        horizonColor="#121A38"
        starCount={135}
        starOpacity={0.9}
        rays={{ x: sunX, y: cy, color: '#FFD882', o: 0.15 }}
      />
    );
  }

  if (layer === 'mid') {
    const earthA = t * 0.04;
    const earthR = vert ? 58 : 74;
    const ex = sunX + Math.cos(earthA) * earthR;
    const ey = cy + Math.sin(earthA) * earthR * 0.72;
    const pulse = 0.6 + 0.4 * Math.sin(t / 12);

    return (
      <g>
        {/* Elongated comet ellipse */}
        <ellipse cx={ellCx} cy={cy} rx={ellRx} ry={ellRy} fill="none" stroke="#587FC4" strokeWidth={3} strokeDasharray="10 10" opacity={0.62} />
        {/* Old glowing dust concentrated near inner Sun end */}
        {Array.from({ length: 16 }).map((_, i) => {
          const a = -0.8 + (i / 15) * 1.6 + Math.sin(t / 35 + i) * 0.06;
          const dx = ellCx - Math.cos(a) * ellRx;
          const dy = cy + Math.sin(a) * ellRy;
          return <circle key={i} cx={dx} cy={dy} r={3.2} fill="#FFD875" opacity={0.75} />;
        })}

        {/* Warm Sun + Earth orbit inside left focus */}
        <Glow x={sunX} y={cy} r={105} kind="warm" o={0.8} />
        <circle cx={sunX} cy={cy} r={22} fill="#FFE28A" stroke={INK} strokeWidth={3.5} />
        <ellipse cx={sunX} cy={cy} rx={earthR} ry={earthR * 0.72} fill="none" stroke="#5BC0FF" strokeWidth={2.5} opacity={0.7} />
        <circle cx={ex} cy={ey} r={11} fill="#368AE2" stroke={INK} strokeWidth={2.5} />
        <text x={sunX} y={cy + earthR + 30} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.gold} letterSpacing={2}>
          EARTH + OLD DUST
        </text>

        {/* Cold tiny dormant Comet at far-right Aphelion */}
        <g transform={`translate(${aphX} ${cy})`}>
          <Glow x={0} y={0} r={42} kind="cool" o={0.28 * pulse} />
          <path d="M -12 -4 C -12 -11 -3 -13 1 -8 C 5 -12 14 -7 12 1 C 13 9 4 12 -1 8 C -7 13 -14 6 -12 -4 Z" fill="#467E94" stroke={INK} strokeWidth={3} />
          <text x={-16} y={-26} textAnchor="end" fontFamily={FONTS.ui} fontSize={19} fill={PALETTE.sky} letterSpacing={2}>
            COMET FAR AWAY (DORMANT)
          </text>
        </g>

        <GroundPlane y={ground} fill="#0E1328" rim="#7B9BE0" />
        <VeilAndDust id={id} lights={[[sunX, cy, 420], [aphX, cy, 280]]} veil={0.34} t={t} W={W} H={H} seed={seed + 17} dustCount={30} dustOpacity={0.48} />
      </g>
    );
  }

  return <SpaceEdgeDust W={W} H={H} t={t} seed={seed + 31} color="#7DA8F0" />;
};

/** 13. resonance: Giant banded Jupiter herding dust grains in rhythmic 7:6 orbital resonance loops. */
export const ResonanceSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const seed = hashId(id);
  const { vert, hxR, hyR } = heroLayout(W, H, ground);
  const jx = vert ? 0.68 * W : 0.77 * W;
  const jy = vert ? 0.42 * H : 0.38 * H;
  const sunX = vert ? 0.16 * W : 0.16 * W;
  const sunY = vert ? 0.41 * H : 0.37 * H;
  const loopCx = (sunX + jx) * 0.5;
  const loopCy = jy;
  const rx = vert ? 0.25 * W : 0.27 * W;
  const ry = vert ? 0.08 * H : 0.13 * H;

  if (layer === 'far') {
    return (
      <DeepSkyFar
        id={id}
        t={t}
        W={W}
        H={H}
        ground={ground}
        seed={seed}
        topColor="#060613"
        midColor="#0E122B"
        horizonColor="#1A1E42"
        starCount={130}
        starOpacity={0.88}
      />
    );
  }

  if (layer === 'mid') {
    return (
      <g>
        {/* Distant Sun + rhythmic 7:6 interlocking orbital loops */}
        <Glow x={sunX} y={sunY} r={85} kind="warm" o={0.68} />
        <circle cx={sunX} cy={sunY} r={18} fill="#FFE28A" stroke={INK} strokeWidth={3} />

        {[0, 1, 2].map((k) => (
          <ellipse
            key={k}
            cx={loopCx}
            cy={loopCy}
            rx={rx}
            ry={ry}
            transform={`rotate(${(k - 1) * 10} ${loopCx} ${loopCy})`}
            fill="none"
            stroke={k === 1 ? PALETTE.gold : '#5D98E8'}
            strokeWidth={2.5}
            strokeDasharray="10 8"
            opacity={0.5}
          />
        ))}

        {/* Bunched dust packet trapped in 7:6 resonance */}
        {Array.from({ length: 12 }).map((_, i) => {
          const u = t * 0.032 + i * 0.06;
          const dx = loopCx + Math.cos(u) * rx * 0.88 + Math.sin(i * 2.1) * 10;
          const dy = loopCy + Math.sin(u) * ry * 0.88 + Math.cos(i * 1.7) * 8;
          return <circle key={i} cx={dx} cy={dy} r={4.2} fill="#FFD875" stroke={INK} strokeWidth={1.6} />;
        })}

        <text x={loopCx} y={loopCy - ry - 26} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={PALETTE.gold} letterSpacing={2.5}>
          7 : 6 RESONANCE
        </text>

        <JupiterGlobe uid={`${id}jup`} x={jx} y={jy} r={vert ? 88 : 108} t={t} />
        <GroundPlane y={ground} fill="#10142C" rim="#FFCC8A" />
        <VeilAndDust id={id} lights={[[jx, jy, 480], [loopCx, loopCy, 420]]} veil={0.34} t={t} W={W} H={H} seed={seed + 23} dustCount={32} dustOpacity={0.5} />
      </g>
    );
  }

  return <SpaceEdgeDust W={W} H={H} t={t} seed={seed + 41} color="#FFD28E" />;
};

/** 14. northonly: Tilted Earth globe, circumpolar radiant above north pole, greyed south blocked by horizon. */
export const NorthOnlySet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const seed = hashId(id);
  const { vert } = heroLayout(W, H, ground);
  const southFocus = spBool(sp, 'south', isShot(id, 'S92', 'S93'));
  const cx = vert ? 0.56 * W : 0.68 * W;
  const cy = vert ? 0.43 * H : 0.42 * H;
  const r = vert ? 115 : 132;
  const poleX = cx - Math.sin((23.5 * Math.PI) / 180) * (r + 88);
  const poleY = cy - Math.cos((23.5 * Math.PI) / 180) * (r + 88);

  if (layer === 'far') {
    return (
      <DeepSkyFar
        id={id}
        t={t}
        W={W}
        H={H}
        ground={ground}
        seed={seed}
        topColor="#050612"
        midColor="#0B132E"
        horizonColor="#16234B"
        starCount={135}
        starOpacity={0.88}
      />
    );
  }

  if (layer === 'mid') {
    const orbAngle = t * 0.04;
    const radDotX = poleX + Math.cos(orbAngle) * 58;
    const radDotY = poleY + Math.sin(orbAngle) * 20;
    return (
      <g>
        <EarthGlobe uid={`${id}no`} x={cx} y={cy} r={r} t={t} tilt={23.5} southDim />

        {/* Circumpolar radiant halo spinning above North Pole */}
        <g>
          <ellipse cx={poleX} cy={poleY} rx={58} ry={20} transform={`rotate(23.5 ${poleX} ${poleY})`} fill="none" stroke={PALETTE.gold} strokeWidth={2.5} strokeDasharray="6 6" opacity={0.8} />
          <Glow x={radDotX} y={radDotY} r={34} kind="warm" o={0.7} />
          <circle cx={radDotX} cy={radDotY} r={7.5} fill={PALETTE.gold} stroke={INK} strokeWidth={2.5} />
          <text x={poleX} y={poleY - 34} textAnchor="middle" fontFamily={FONTS.ui} fontSize={19} fill={PALETTE.gold} letterSpacing={2}>
            NORTH: NEVER SETS
          </text>
        </g>

        {/* Tangent horizon blocking line across southern half */}
        <g transform={`translate(${cx} ${cy}) rotate(23.5)`}>
          <line x1={-r * 1.45} y1={0} x2={r * 1.45} y2={0} stroke={southFocus ? PALETTE.red : '#9BB4EC'} strokeWidth={3} strokeDasharray="10 8" />
          <text x={0} y={r + 36} textAnchor="middle" fontFamily={FONTS.ui} fontSize={19} fill={southFocus ? PALETTE.red : PALETTE.sky} letterSpacing={2}>
            SOUTH: BELOW HORIZON
          </text>
        </g>

        <GroundPlane y={ground} fill="#0E1328" rim="#82B0FF" />
        <VeilAndDust id={id} lights={[[cx, cy - 30, 520], [poleX, poleY, 320]]} veil={0.34} t={t} W={W} H={H} seed={seed + 19} dustCount={30} dustOpacity={0.5} />
      </g>
    );
  }

  return <SpaceEdgeDust W={W} H={H} t={t} seed={seed + 37} color="#7AC6FF" />;
};

/** 15. speed: Comet grain burning into atmosphere layers at 33 km/s with plasma shock wake and speed lines. */
export const SpeedSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const seed = hashId(id);
  const { vert } = heroLayout(W, H, ground);
  const snowAnalogy = spBool(sp, 'snow', isShot(id, 'S45'));
  const hx = vert ? 0.68 * W : 0.72 * W;
  const hy = vert ? 0.43 * H : 0.4 * H;
  const jitter = Math.sin(t * 0.85) * 3.5;

  if (layer === 'far') {
    return (
      <DeepSkyFar
        id={id}
        t={t}
        W={W}
        H={H}
        ground={ground}
        seed={seed}
        topColor="#050612"
        midColor="#111C42"
        horizonColor="#26427C"
        starCount={110}
        starOpacity={0.82}
      />
    );
  }

  if (layer === 'mid') {
    return (
      <g>
        {/* Curved upper-atmosphere strata bands */}
        <path
          d={`M -200 ${ground - 90} Q ${0.5 * W} ${ground - 190} ${W + 200} ${ground - 90} L ${W + 200} ${ground + 40} L -200 ${ground + 40} Z`}
          fill="#1C3466"
          opacity={0.72}
        />
        <path d={`M -200 ${ground - 90} Q ${0.5 * W} ${ground - 190} ${W + 200} ${ground - 90}`} fill="none" stroke="#6AC8FF" strokeWidth={4} opacity={0.7} />
        <text x={vert ? 0.24 * W : 0.16 * W} y={ground - 115} fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.cyan} letterSpacing={2.2}>
          ATMOSPHERE · ~90 KM
        </text>

        {/* Diagonal speed streaks (or snow analogy streaks on S45) */}
        {Array.from({ length: 18 }).map((_, i) => {
          const u = (((t * 0.055 + rnd(seed + 2, i)) % 1) + 1) % 1;
          const sx = lerp(-0.1 * W, 1.1 * W, u);
          const sy = (0.24 + rnd(seed + 3, i) * 0.34) * H + u * 160;
          const len = snowAnalogy ? 70 : 125;
          return (
            <line
              key={i}
              x1={sx}
              y1={sy}
              x2={sx - len}
              y2={sy - len * 0.35}
              stroke={snowAnalogy ? '#E6EEFF' : '#FFE08A'}
              strokeWidth={snowAnalogy ? 3 : 2.5}
              opacity={0.38}
              strokeLinecap="round"
            />
          );
        })}

        {/* Hero blazing comet grain slamming at 33 km/s */}
        <g transform={`translate(${hx + jitter} ${hy + jitter * 0.5}) rotate(22)`}>
          <Glow x={0} y={0} r={140} kind="warm" o={0.82} />
          {/* Plasma shock bow */}
          <path d="M -20 -44 Q 44 0 -20 44" fill="none" stroke="#FFF2B8" strokeWidth={6} strokeLinecap="round" opacity={0.85} />
          {/* Long fiery tail */}
          <path d="M -460 0 Q -200 -18 0 -16 L 14 0 L 0 16 Q -200 18 -460 0 Z" fill="#FF9A3C" stroke={INK} strokeWidth={3.5} opacity={0.88} />
          <path d="M -320 0 Q -120 -9 0 -8 L 10 0 L 0 8 Q -120 9 -320 0 Z" fill="#FFF4C2" />
          {/* Craggy micrometeoroid grain */}
          <polygon points="-14,-11 6,-13 15,-2 8,12 -12,9" fill="#5A4D66" stroke={INK} strokeWidth={3.5} />
        </g>

        <GroundPlane y={ground} fill="#121B36" rim="#75D2FF" />
        <VeilAndDust id={id} lights={[[hx, hy, 540]]} veil={0.32} t={t} W={W} H={H} seed={seed + 29} dustCount={38} dustOpacity={0.62} />
      </g>
    );
  }

  return <SpaceEdgeDust W={W} H={H} t={t} seed={seed + 43} color="#FFE08A" />;
};

/** 16. filament: Thin extra dust filament crossing Earth orbit, question mark uncertainty glow, model chart. */
export const FilamentSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const seed = hashId(id);
  const { vert, hxR, hyR } = heroLayout(W, H, ground);
  const cy = vert ? 0.41 * H : 0.37 * H;
  const waveShift = Math.sin(t / 18) * 6;
  const pulse = 0.65 + 0.35 * Math.sin(t / 9);
  const barRatio = lerp(0.1, 0.32, easeOut(clamp(p / 0.7)));

  if (layer === 'far') {
    return (
      <DeepSkyFar
        id={id}
        t={t}
        W={W}
        H={H}
        ground={ground}
        seed={seed}
        topColor="#060715"
        midColor="#0D132B"
        horizonColor="#182246"
        starCount={125}
        starOpacity={0.86}
      />
    );
  }

  if (layer === 'mid') {
    return (
      <g>
        {/* Main orbital stream + thin wavy uncertain extra filament */}
        <path
          d={`M ${-0.06 * W} ${cy + 50} Q ${0.38 * W} ${cy - 70} ${0.86 * W} ${cy + 30}`}
          fill="none"
          stroke="#4F7EC9"
          strokeWidth={22}
          opacity={0.22}
        />
        <path
          d={`M ${-0.06 * W} ${cy + 25} Q ${0.38 * W} ${cy - 100 + waveShift} ${0.86 * W} ${cy - 5}`}
          fill="none"
          stroke={PALETTE.gold}
          strokeWidth={4}
          strokeDasharray="8 10"
          opacity={0.85}
        />
        {/* Earth path crossing point */}
        <circle cx={vert ? 0.32 * W : 0.36 * W} cy={cy - 48} r={14} fill="#368AE2" stroke={INK} strokeWidth={3.5} />
        <Glow x={vert ? 0.32 * W : 0.36 * W} y={cy - 48} r={45} kind="cool" o={0.5} />

        {/* Forecast Model Chart Card */}
        <g transform={`translate(${hxR} ${vert ? hyR + 30 : hyR}) scale(${vert ? 0.88 : 0.96})`}>
          <Glow x={0} y={0} r={140} kind="cool" o={0.32} />
          <rect x={-145} y={-82} width={290} height={164} rx={18} fill="#12162E" stroke={INK} strokeWidth={4} />
          <rect x={-141} y={-78} width={282} height={156} rx={14} fill="none" stroke="#6AC8FF" strokeWidth={2.5} opacity={0.8} />
          <text x={-120} y={-48} fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.sky} letterSpacing={2}>
            MODEL FORECAST
          </text>
          {/* Rate bar below 20 */}
          <rect x={-120} y={-16} width={240} height={28} rx={8} fill="#1D2546" stroke={INK} strokeWidth={2.5} />
          <rect x={-118} y={-14} width={236 * barRatio} height={24} rx={6} fill={PALETTE.gold} />
          <text x={0} y={48} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={28} fill={PALETTE.gold}>
            {'< 20 / HR'}
          </text>
          {/* Pulsing uncertainty badge */}
          <g transform="translate(115 -54)">
            <circle r={18} fill={PALETTE.orange} stroke={INK} strokeWidth={3} opacity={pulse} />
            <text y={8} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={24} fill={PALETTE.cream}>
              ?
            </text>
          </g>
        </g>

        <GroundPlane y={ground} fill="#0F142B" rim="#79B4FF" />
        <VeilAndDust id={id} lights={[[hxR, hyR, 480], [0.36 * W, cy - 40, 380]]} veil={0.34} t={t} W={W} H={H} seed={seed + 27} dustCount={32} dustOpacity={0.5} />
      </g>
    );
  }

  return <SpaceEdgeDust W={W} H={H} t={t} seed={seed + 43} color="#72C8FF" />;
};
