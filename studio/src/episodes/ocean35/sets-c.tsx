import React from 'react';
import { PALETTE, FONTS, BrandChip } from '../../brand';
import { clamp, lerp, easeInOut, easeOut, rnd } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { Stars, Rays } from '../../engine/kit';
import type { SetProps } from './render';
import {
  OUTLINE, SW, OPAL, shotTag, heroBox, GradientSky, SpaceFar,
  MidAtmosphere, ShoreGround, NearEdges, MoonGlobe, WaterColumn,
  DepthRuler, PanelCard,
} from './scenery';

const EuropaGlobe: React.FC<{ id: string; x: number; y: number; r: number; t: number; cutaway?: boolean }> = ({
  id, x, y, r, t, cutaway = false,
}) => {
  const pulse = 0.72 + 0.28 * Math.sin(t / 9);
  return (
    <g transform={`translate(${x} ${y})`}>
      <Glow x={0} y={0} r={r * 1.65} kind="cool" o={0.55} />
      <defs>
        <clipPath id={`${id}euclip`}>
          <circle cx={0} cy={0} r={r} />
        </clipPath>
        <radialGradient id={`${id}eugrad`} cx="34%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#F5F8FC" />
          <stop offset="55%" stopColor="#D6E4F0" />
          <stop offset="100%" stopColor="#7C98B8" />
        </radialGradient>
      </defs>
      <circle cx={0} cy={0} r={r} fill={`url(#${id}eugrad)`} />
      <g clipPath={`url(#${id}euclip)`}>
        {/* Tectonic reddish-brown lineae and cyan ocean cracks */}
        <g fill="none" strokeLinecap="round">
          <path d={`M ${-r * 0.9} ${-r * 0.25} Q ${-r * 0.2} ${-r * 0.05} ${r * 0.95} ${-r * 0.35}`} stroke="#A15C4D" strokeWidth={7} />
          <path d={`M ${-r * 0.8} ${r * 0.32} Q ${r * 0.1} ${-r * 0.1} ${r * 0.85} ${r * 0.28}`} stroke="#A15C4D" strokeWidth={6} />
          <path d={`M ${-r * 0.4} ${-r * 0.85} L ${r * 0.12} ${r * 0.85}`} stroke="#5CE1FF" strokeWidth={4} opacity={pulse} />
          <path d={`M ${-r * 0.75} ${r * 0.05} L ${r * 0.72} ${r * 0.08}`} stroke="#5CE1FF" strokeWidth={3.5} opacity={pulse} />
        </g>
        {cutaway ? (
          <path
            d={`M 0 0 L ${r} -${r * 0.35} A ${r} ${r} 0 0 1 ${r * 0.4} ${r} Z`}
            fill={OPAL.oceanMid}
            stroke={OPAL.icePale}
            strokeWidth={5}
          />
        ) : null}
        <path
          d={`M ${r * 0.2} ${-r * 1.05} A ${r * 1.05} ${r * 1.05} 0 0 1 ${-r * 0.85} ${r * 0.88} A ${r * 1.12} ${r * 1.12} 0 0 0 ${r * 0.2} ${-r * 1.05} Z`}
          fill="#060A1A"
          opacity={0.32}
        />
      </g>
      <circle cx={0} cy={0} r={r} fill="none" stroke={OUTLINE} strokeWidth={SW} />
    </g>
  );
};

export const LifeSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const tag = shotTag(id);
  const dim = tag === 'S94' || tag === 'S96' ? 0.65 : 1;
  const lx = vert ? 0.56 * W : 0.72 * W;
  const ly = vert ? 0.43 * H : 0.46 * H;

  if (layer === 'far') {
    return (
      <g>
        <GradientSky id={`${id}lfsky`} top="#05132E" mid="#09214A" bot="#040D22" y1={ground} />
        <Rays x={lx} y={-140} t={t} color="#5CE1FF" o={0.14 * dim} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="bubbles" />;
  }
  return (
    <g>
      {/* Abstract translucent bioluminescent medusa/tendril silhouettes (no faces) */}
      {[
        [-95, -20, 1],
        [45, -75, 0.8],
        [95, 55, 0.65],
      ].map(([dx, dy, sc], i) => {
        const bob = Math.sin(t / 14 + i * 2) * 14;
        return (
          <g key={i} transform={`translate(${lx + dx} ${ly + dy + bob}) scale(${sc * dim})`} opacity={0.85 * dim}>
            <Glow x={0} y={0} r={115} kind="cool" o={0.48} />
            <path
              d="M -42 0 C -42 -48 42 -48 42 0 Z"
              fill={OPAL.oceanFoam}
              opacity={0.78}
              stroke={OUTLINE}
              strokeWidth={3.5}
            />
            {[-22, 0, 22].map((tx, j) => (
              <path
                key={j}
                d={`M ${tx} 0 Q ${tx + Math.sin(t / 8 + j) * 14} 38 ${tx} 76`}
                fill="none"
                stroke={PALETTE.cyan}
                strokeWidth={4}
                strokeLinecap="round"
              />
            ))}
          </g>
        );
      })}
      <ShoreGround W={W} ground={ground} fill="#0B1936" rim={OPAL.oceanFoam} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 440]]} veil={0.26} dustSeed={431} />
    </g>
  );
};

export const MicrobesSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const mx = vert ? 0.56 * W : 0.72 * W;
  const my = vert ? 0.43 * H : 0.47 * H;
  const vr = vert ? 165 : 195;

  if (layer === 'far') {
    return <SpaceFar t={t} id={id} seed={241} tint="#0E2E5E" rays={{ x: mx, y: my, color: '#5CE1FF', o: 0.14 }} />;
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="bubbles" />;
  }
  return (
    <g>
      <g transform={`translate(${mx} ${my})`}>
        <Glow x={0} y={0} r={vr * 1.5} kind="cool" o={0.5} />
        <circle cx={0} cy={0} r={vr} fill="#0B2852" stroke={OUTLINE} strokeWidth={SW} />
        <circle cx={0} cy={0} r={vr - 12} fill="none" stroke={OPAL.oceanFoam} strokeWidth={3} opacity={0.45} />
        {/* Clean geometric microbial rods & rings (no faces) */}
        {Array.from({ length: 9 }).map((_, i) => {
          const ang = (i / 9) * Math.PI * 2 + t * 0.015;
          const dist = 42 + (i % 3) * 40;
          const cx = Math.cos(ang) * dist;
          const cy = Math.sin(ang) * dist;
          const rot = i * 40 + t * 0.6;
          return i % 2 === 0 ? (
            <rect
              key={i}
              x={-22}
              y={-9}
              width={44}
              height={18}
              rx={9}
              transform={`translate(${cx} ${cy}) rotate(${rot})`}
              fill={PALETTE.green}
              stroke={OUTLINE}
              strokeWidth={3}
            />
          ) : (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={14}
              fill="none"
              stroke={PALETTE.cyan}
              strokeWidth={6}
            />
          );
        })}
      </g>
      <ShoreGround W={W} ground={ground} fill="#0C1C3D" rim={PALETTE.cyan} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 450]]} veil={0.22} dustSeed={443} />
    </g>
  );
};

export const PlanktonSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const tag = shotTag(id);
  const dim = tag === 'S89' ? 0.55 : 1;
  const px = vert ? 0.56 * W : 0.72 * W;
  const py = vert ? 0.44 * H : 0.48 * H;
  const ceilY = vert ? 0.28 * H : 0.24 * H;

  if (layer === 'far') {
    return (
      <g>
        <GradientSky id={`${id}plsky`} top="#0D2C59" mid="#081C3E" bot="#040D22" y1={ground} />
        <Rays x={px} y={ceilY - 40} t={t} color="#9BE7FF" o={0.18 * dim} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="bubbles" />;
  }
  return (
    <g>
      <rect x={-400} y={-200} width={W + 800} height={ceilY + 200} fill={OPAL.iceCyan} stroke={OUTLINE} strokeWidth={SW} opacity={0.82} />
      {/* Geometric diamond/star diatom plankton shapes */}
      {[
        [-115, -35, 34],
        [0, -60, 40],
        [105, -20, 30],
        [-50, 45, 36],
        [75, 55, 32],
      ].map(([dx, dy, sz], i) => {
        const rot = t * (0.4 + i * 0.1);
        const bob = Math.sin(t / 12 + i) * 10;
        return (
          <g key={i} transform={`translate(${px + dx} ${py + dy + bob}) rotate(${rot})`} opacity={0.88 * dim}>
            <Glow x={0} y={0} r={sz * 1.8} kind="cool" o={0.45 * dim} />
            <polygon
              points={`0,${-sz} ${sz * 0.42},0 0,${sz} ${-sz * 0.42},0`}
              fill={PALETTE.green}
              stroke={OUTLINE}
              strokeWidth={3}
            />
            <polygon
              points={`${-sz},0 0,${sz * 0.42} ${sz},0 0,${-sz * 0.42}`}
              fill={PALETTE.cyan}
              opacity={0.75}
              stroke={OUTLINE}
              strokeWidth={3}
            />
          </g>
        );
      })}
      <ShoreGround W={W} ground={ground} fill="#08142E" rim={OPAL.oceanFoam} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 450]]} veil={0.26} dustSeed={457} />
    </g>
  );
};

export const DarkSeaSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const tag = shotTag(id);
  const dx = vert ? 0.56 * W : 0.72 * W;
  const dy = vert ? 0.45 * H : 0.52 * H;

  if (layer === 'far') {
    return <GradientSky id={`${id}dssky`} top="#02050E" mid="#040B1D" bot="#081736" y1={ground} />;
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="rocks" color="#050A18" rim="#1F3663" />;
  }
  return (
    <g>
      {/* Slowly sinking marine snow flakes */}
      {Array.from({ length: 24 }).map((_, i) => {
        const sx = (rnd(51, i) * 0.8 + 0.1) * W;
        const sy = ((t * (0.9 + rnd(52, i) * 0.8) + i * 55) % (ground - 80)) + 40;
        return <circle key={i} cx={sx} cy={sy} r={2.2 + rnd(53, i) * 3} fill={OPAL.icePale} opacity={0.42} />;
      })}
      {/* Tiny surviving deep microbe sparks */}
      {[-65, 20, 85].map((ox, i) => (
        <g key={i} transform={`translate(${dx + ox} ${dy + (tag === 'S91' ? 80 : 20)})`}>
          <Glow x={0} y={0} r={55} kind="cool" o={0.55 + 0.2 * Math.sin(t / 10 + i)} />
          <circle cx={0} cy={0} r={8} fill={PALETTE.cyan} stroke={OUTLINE} strokeWidth={2.5} />
        </g>
      ))}
      <ShoreGround W={W} ground={ground} fill="#071024" rim="#25427A" />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 420]]} veil={0.34} dustSeed={463} />
    </g>
  );
};

export const VentsSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert } = heroBox(W, H);
  const vx = vert ? 0.56 * W : 0.72 * W;
  const vy = vert ? 0.52 * H : ground;

  if (layer === 'far') {
    return (
      <g>
        <GradientSky id={`${id}vsky`} top="#030714" mid="#071229" bot="#0F2042" y1={ground} />
        <Glow x={vx} y={vy - 60} r={320} kind="warm" o={0.32} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="rocks" color="#0C1021" rim={PALETTE.orange} />;
  }
  return (
    <g>
      {/* Towering black-smoker hydrothermal vent chimneys */}
      {[
        [-85, 195, 58],
        [0, 260, 76],
        [90, 170, 52],
      ].map(([dx, h, w], i) => (
        <g key={i} transform={`translate(${vx + dx} ${vy})`}>
          <Glow x={0} y={-h} r={115} kind="warm" o={0.5} />
          <polygon
            points={`${-w / 2},0 ${-w * 0.28},${-h} ${w * 0.28},${-h} ${w / 2},0`}
            fill="#1D2236"
            stroke={OUTLINE}
            strokeWidth={SW}
            strokeLinejoin="round"
          />
          <ellipse cx={0} cy={-h} rx={w * 0.26} ry={8} fill={PALETTE.orange} stroke={OUTLINE} strokeWidth={3} />
          {[0, 1, 2, 3].map((k) => {
            const rise = ((t * 2.2 + k * 42 + i * 20) % 160);
            return (
              <circle
                key={k}
                cx={Math.sin(t / 10 + k + i) * 14}
                cy={-h - 14 - rise}
                r={12 + (rise / 160) * 20}
                fill={k % 2 ? '#3A4B6E' : PALETTE.gold}
                opacity={0.52 * (1 - rise / 160)}
              />
            );
          })}
        </g>
      ))}
      <ShoreGround W={W} ground={ground} fill="#10182E" rim={PALETTE.orange} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[vx, vy - 180, 440]]} veil={0.26} dustSeed={479} />
    </g>
  );
};

export const EuropaSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const tag = shotTag(id);
  const er = vert ? 158 : 204;
  const ex = hx;
  const ey = vert ? 0.42 * H : 0.46 * H;

  if (layer === 'far') {
    return (
      <SpaceFar
        t={t}
        id={id}
        seed={257}
        tint="#182C54"
        rays={{ x: ex, y: ey, color: '#9BE7FF', o: 0.14 }}
      />
    );
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="ice" />;
  }
  return (
    <g>
      <EuropaGlobe id={`${id}eu`} x={ex} y={ey} r={er} t={t} cutaway={tag === 'S99' || tag === 'S108'} />
      {tag === 'S124' || tag === 'S142' ? (
        <BrandChip x={ex} y={ey + er + 44} t={t} text="EUROPA: 2-3X EARTH OCEANS" color={PALETTE.gold} />
      ) : null}
      <ShoreGround W={W} ground={ground} fill="#182644" rim={OPAL.icePale} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[ex, ey, er * 2.4]]} veil={0.22} dustSeed={491} />
    </g>
  );
};

export const EuropaDeepSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const tag = shotTag(id);
  const cx = vert ? 0.52 * W : 0.68 * W;
  const topY = vert ? 0.31 * H : 0.27 * H;
  const botY = vert ? 0.58 * H : ground - 20;

  if (layer === 'far') {
    return <GradientSky id={`${id}edsky`} top="#06122E" mid="#0E2A60" bot="#16428A" y1={ground} />;
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="ice" />;
  }
  return (
    <g>
      <WaterColumn id={`${id}edw`} x={cx - 170} y={topY + 42} w={340} h={botY - topY - 42} t={t} seed={67} />
      <rect x={cx - 175} y={topY} width={350} height={46} rx={8} fill={OPAL.iceCyan} stroke={OUTLINE} strokeWidth={SW} />
      <DepthRuler x={cx + 195} y0={topY + 42} y1={botY} t={t} maxKm={150} color={PALETTE.cyan} />
      {tag === 'S101' ? (
        <BrandChip x={cx} y={topY - 26} t={t} text="2-3X EARTH'S WATER" color={PALETTE.gold} />
      ) : null}
      <ShoreGround W={W} ground={ground} fill="#122140" rim={OPAL.icePale} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 450]]} veil={0.22} dustSeed={503} />
    </g>
  );
};

export const CompareSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const cx = vert ? 0.56 * W : 0.72 * W;
  const baseY = vert ? 0.56 * H : ground - 40;
  const maxH = vert ? 330 : 380;
  const prog = easeOut(clamp(t / 20));
  const moonH = (35 / 150) * maxH * prog;
  const euroH = maxH * prog;

  if (layer === 'far') {
    return <SpaceFar t={t} id={id} seed={269} tint="#13224C" rays={{ x: cx, y: baseY - 180, color: '#5CE1FF', o: 0.14 }} />;
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="rocks" color="#11162B" rim={PALETTE.cyan} />;
  }
  return (
    <g>
      <PanelCard x={cx} y={baseY - maxH * 0.48} w={vert ? 410 : 460} h={maxH + 115} t={t} accent={PALETTE.cyan}>
        {/* Moon 35 KM bar vs Europa 150 KM bar */}
        <rect
          x={-130}
          y={maxH * 0.42 - moonH}
          width={95}
          height={Math.max(8, moonH)}
          rx={8}
          fill={OPAL.oceanBright}
          stroke={OUTLINE}
          strokeWidth={SW}
        />
        <rect
          x={35}
          y={maxH * 0.42 - euroH}
          width={95}
          height={Math.max(8, euroH)}
          rx={8}
          fill={PALETTE.gold}
          stroke={OUTLINE}
          strokeWidth={SW}
        />
        <text x={-82} y={maxH * 0.42 + 34} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={PALETTE.cream}>
          MOON 35KM
        </text>
        <text x={82} y={maxH * 0.42 + 34} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={22} fill={PALETTE.gold}>
          EUROPA 150KM
        </text>
      </PanelCard>
      <ShoreGround W={W} ground={ground} fill="#141E3A" rim={PALETTE.cyan} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 460]]} veil={0.22} dustSeed={509} />
    </g>
  );
};

export const EuropaShellSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const sx = vert ? 0.56 * W : 0.72 * W;
  const sy = vert ? 0.43 * H : 0.48 * H;

  if (layer === 'far') {
    return <SpaceFar t={t} id={id} seed={277} tint="#153566" rays={{ x: sx, y: sy, color: '#B8F2FF', o: 0.14 }} />;
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="ice" />;
  }
  return (
    <g>
      <g transform={`translate(${sx} ${sy})`}>
        <Glow x={0} y={-40} r={240} kind="cool" o={0.5} />
        <rect x={-200} y={-105} width={400} height={115} rx={14} fill={OPAL.icePale} stroke={OUTLINE} strokeWidth={SW} />
        <rect x={-200} y={10} width={400} height={135} rx={14} fill={OPAL.oceanMid} stroke={OUTLINE} strokeWidth={SW} />
        <polyline points="-160,-65 -40,-20 55,-70 165,-30" fill="none" stroke="#8C594A" strokeWidth={5} />
        <BrandChip x={0} y={-136} t={t} text="15-25 KM ICE SHELL" color={PALETTE.cyan} />
      </g>
      <ShoreGround W={W} ground={ground} fill="#172A4D" rim={OPAL.icePale} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 450]]} veil={0.22} dustSeed={521} />
    </g>
  );
};

export const JupiterSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const jx = vert ? 0.72 * W : 0.79 * W;
  const jy = vert ? 0.41 * H : 0.45 * H;
  const jr = vert ? 160 : 210;
  const ex = jx - jr - (vert ? 85 : 120);
  const ey = jy + 40;
  const pulse = 0.65 + 0.35 * Math.sin(t / 7);

  if (layer === 'far') {
    return <SpaceFar t={t} id={id} seed={283} tint="#3D2418" rays={{ x: jx, y: jy, color: '#FFD466', o: 0.13 }} />;
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="rocks" color="#1B1526" rim={PALETTE.orange} />;
  }
  return (
    <g>
      <g transform={`translate(${jx} ${jy})`}>
        <Glow x={0} y={0} r={jr * 1.5} kind="warm" o={0.45} />
        <defs>
          <clipPath id={`${id}jclip`}>
            <circle cx={0} cy={0} r={jr} />
          </clipPath>
        </defs>
        <circle cx={0} cy={0} r={jr} fill="#D9A77A" />
        <g clipPath={`url(#${id}jclip)`}>
          <rect x={-jr} y={-jr * 0.6} width={jr * 2} height={jr * 0.22} fill="#B86B4B" />
          <rect x={-jr} y={-jr * 0.15} width={jr * 2} height={jr * 0.24} fill="#F2DEC4" />
          <rect x={-jr} y={jr * 0.25} width={jr * 2} height={jr * 0.22} fill="#A3533C" />
          <ellipse cx={-jr * 0.28} cy={jr * 0.32} rx={jr * 0.22} ry={jr * 0.12} fill="#C74B38" stroke={OUTLINE} strokeWidth={3} />
        </g>
        <circle cx={0} cy={0} r={jr} fill="none" stroke={OUTLINE} strokeWidth={SW} />
      </g>
      {/* Europa being kneaded warm */}
      <g>
        <Glow x={ex} y={ey} r={95} kind="warm" o={0.6 * pulse} />
        <EuropaGlobe id={`${id}jeu`} x={ex} y={ey} r={vert ? 40 : 48} t={t} />
        <BrandChip x={ex} y={ey + 80} t={t} text="TIDAL HEAT" color={PALETTE.orange} />
      </g>
      <ShoreGround W={W} ground={ground} fill="#1E1B33" rim={PALETTE.orange} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 480], [ex, ey, 220]]} veil={0.22} dustSeed={541} />
    </g>
  );
};

export const EscapeSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const tag = shotTag(id);
  const mx = vert ? 0.56 * W : 0.72 * W;
  const my = vert ? 0.44 * H : 0.48 * H;
  const mr = vert ? 142 : 178;

  if (layer === 'far') {
    return <SpaceFar t={t} id={id} seed={293} tint="#132954" rays={{ x: mx, y: my, color: '#9BE7FF', o: 0.13 }} />;
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="steam" />;
  }
  return (
    <g>
      <MoonGlobe id={`${id}esm`} x={mx} y={my} r={mr} t={t} variant="blue" />
      <circle cx={mx} cy={my} r={mr + 46} fill="none" stroke={PALETTE.gold} strokeWidth={3} strokeDasharray="14 12" opacity={0.6} />
      {Array.from({ length: 14 }).map((_, i) => {
        const prog = ((t * 0.03 + i * 0.071) % 1);
        const a = (i / 14) * Math.PI * 2;
        const d = mr + prog * 175;
        return (
          <circle
            key={i}
            cx={mx + Math.cos(a) * d}
            cy={my + Math.sin(a) * d}
            r={6 + prog * 5}
            fill={OPAL.icePale}
            opacity={0.85 * (1 - prog)}
          />
        );
      })}
      {tag === 'S112' ? (
        <BrandChip x={mx} y={my + mr + 55} t={t} text="ESCAPE < 2.4 KM/S" color={PALETTE.gold} />
      ) : null}
      <ShoreGround W={W} ground={ground} fill="#18213D" rim={OPAL.oceanFoam} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 460]]} veil={0.22} dustSeed={547} />
    </g>
  );
};

export const SplitSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const mx = vert ? 0.56 * W : 0.72 * W;
  const my = vert ? 0.43 * H : 0.46 * H;
  const sep = easeOut(clamp((t - 6) / 18)) * 88;

  if (layer === 'far') {
    return (
      <SpaceFar
        t={t}
        id={id}
        seed={307}
        tint="#281F4D"
        sun={{ x: vert ? 0.20 * W : 0.18 * W, y: vert ? 0.34 * H : 0.27 * H, r: 52 }}
        rays={{ x: mx, y: my, color: '#FFD466', o: 0.18 }}
      />
    );
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="bubbles" />;
  }
  return (
    <g>
      <g transform={`translate(${mx} ${my})`}>
        <Glow x={0} y={0} r={220} kind="warm" o={0.48} />
        {/* H2O molecule splitting under UV photon beam (zero faces) */}
        <line x1={-150} y1={-130} x2={0} y2={0} stroke={PALETTE.gold} strokeWidth={6} strokeDasharray="16 10" />
        <line x1={0} y1={0} x2={-85 - sep} y2={55 - sep * 0.4} stroke={PALETTE.cream} strokeWidth={6} opacity={1 - sep / 110} />
        <line x1={0} y1={0} x2={85 + sep} y2={55 - sep * 0.4} stroke={PALETTE.cream} strokeWidth={6} opacity={1 - sep / 110} />
        <circle cx={0} cy={0} r={48} fill="#EB5E55" stroke={OUTLINE} strokeWidth={SW} />
        <text x={0} y={11} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={32} fill={PALETTE.cream}>
          O
        </text>
        <g transform={`translate(${-85 - sep} ${55 - sep * 0.4})`}>
          <circle cx={0} cy={0} r={30} fill={PALETTE.cyan} stroke={OUTLINE} strokeWidth={SW} />
          <text x={0} y={9} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={24} fill={OUTLINE}>
            H
          </text>
        </g>
        <g transform={`translate(${85 + sep} ${55 - sep * 0.4})`}>
          <circle cx={0} cy={0} r={30} fill={PALETTE.cyan} stroke={OUTLINE} strokeWidth={SW} />
          <text x={0} y={9} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={24} fill={OUTLINE}>
            H
          </text>
        </g>
      </g>
      <ShoreGround W={W} ground={ground} fill="#181933" rim={PALETTE.gold} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 450]]} veil={0.22} dustSeed={557} />
    </g>
  );
};

export const HydrogenSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const mx = vert ? 0.56 * W : 0.72 * W;
  const my = vert ? 0.47 * H : 0.52 * H;

  if (layer === 'far') {
    return <SpaceFar t={t} id={id} seed={317} tint="#102C5C" />;
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="bubbles" />;
  }
  return (
    <g>
      <MoonGlobe id={`${id}hm`} x={mx} y={my} r={vert ? 120 : 148} t={t} variant="blue" />
      {Array.from({ length: 10 }).map((_, i) => {
        const prog = ((t * 0.045 + i * 0.1) % 1);
        const ax = mx - 110 + i * 26;
        const ay = my - 130 - prog * 220;
        return (
          <g key={i} transform={`translate(${ax} ${ay})`} opacity={1 - prog}>
            <line x1={0} y1={0} x2={0} y2={48} stroke={PALETTE.cyan} strokeWidth={4} />
            <circle cx={0} cy={0} r={16} fill={PALETTE.cyan} stroke={OUTLINE} strokeWidth={3} />
            <text x={0} y={6} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={16} fill={OUTLINE}>
              H
            </text>
          </g>
        );
      })}
      <ShoreGround W={W} ground={ground} fill="#16213F" rim={PALETTE.cyan} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 450]]} veil={0.22} dustSeed={569} />
    </g>
  );
};

export const OxygenSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const mx = vert ? 0.56 * W : 0.72 * W;
  const my = vert ? 0.45 * H : 0.49 * H;
  const mr = vert ? 125 : 155;

  if (layer === 'far') {
    return <SpaceFar t={t} id={id} seed={331} tint="#1E204A" rays={{ x: mx, y: my, color: '#FFB84D', o: 0.12 }} />;
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="rocks" color="#14182D" rim={PALETTE.orange} />;
  }
  return (
    <g>
      <MoonGlobe id={`${id}om`} x={mx} y={my} r={mr} t={t} variant="blue" />
      <circle cx={mx} cy={my} r={mr + 48} fill="none" stroke={PALETTE.orange} strokeWidth={3} strokeDasharray="10 12" opacity={0.55} />
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2 + t * 0.015;
        const rOrbit = mr + 34 + Math.sin(t / 12 + i) * 10;
        const ox = mx + Math.cos(a) * rOrbit;
        const oy = my + Math.sin(a) * rOrbit;
        return (
          <g key={i} transform={`translate(${ox} ${oy})`}>
            <circle cx={0} cy={0} r={18} fill={PALETTE.orange} stroke={OUTLINE} strokeWidth={3} />
            <text x={0} y={6} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={16} fill={OUTLINE}>
              O
            </text>
          </g>
        );
      })}
      <ShoreGround W={W} ground={ground} fill="#18203B" rim={PALETTE.orange} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 450]]} veil={0.22} dustSeed={577} />
    </g>
  );
};

export const PolarTrapSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const px = vert ? 0.56 * W : 0.72 * W;
  const py = vert ? 0.46 * H : ground - 45;

  if (layer === 'far') {
    return (
      <g>
        <SpaceFar t={t} id={id} seed={347} tint="#0D1B3B" />
        {/* Grazing horizontal sunlight passing strictly above crater rim */}
        <line x1={-400} y1={py - 115} x2={W + 400} y2={py - 115} stroke="#FFE2B0" strokeWidth={12} opacity={0.28} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="ice" />;
  }
  return (
    <g>
      <g transform={`translate(${px} ${py})`}>
        <Glow x={0} y={20} r={220} kind="cool" o={0.45} />
        <path
          d="M -230 -85 L -145 48 L 145 48 L 230 -85 L 270 75 L -270 75 Z"
          fill="#2E354D"
          stroke={OUTLINE}
          strokeWidth={SW}
          strokeLinejoin="round"
        />
        {/* Permanent shadow pit & glowing trapped polar ice lens */}
        <polygon points="-145,48 -175,-20 175,-20 145,48" fill="#070C1D" />
        <polygon
          points="-135,44 -115,12 115,12 135,44"
          fill={OPAL.icePale}
          stroke={OUTLINE}
          strokeWidth={3.5}
        />
        <BrandChip x={0} y={-125} t={t} text="PERMANENT SHADOW ICE" color={PALETTE.cyan} />
      </g>
      <ShoreGround W={W} ground={ground} fill="#252C42" rim={OPAL.icePale} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 440]]} veil={0.24} dustSeed={587} />
    </g>
  );
};

export const ThinningSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const tx = vert ? 0.56 * W : 0.72 * W;
  const ty = vert ? 0.43 * H : 0.48 * H;
  const prog = easeInOut(clamp(t / 24));
  const iceThick = lerp(50, 155, prog);

  if (layer === 'far') {
    return <SpaceFar t={t} id={id} seed={359} tint="#122B54" rays={{ x: tx, y: ty, color: '#B8F2FF', o: 0.13 }} />;
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="ice" />;
  }
  return (
    <g>
      <g transform={`translate(${tx} ${ty})`}>
        <Glow x={0} y={0} r={240} kind="cool" o={0.44} />
        <rect x={-195} y={-125} width={390} height={250} rx={16} fill={OPAL.deepBlue} stroke={OUTLINE} strokeWidth={SW} />
        <rect x={-195} y={-125} width={390} height={iceThick} rx={12} fill={OPAL.iceCyan} stroke={OUTLINE} strokeWidth={SW} />
        <BrandChip x={0} y={-158} t={t} text="ICE THICKENS OVER AGES" color={PALETTE.cyan} />
      </g>
      <ShoreGround W={W} ground={ground} fill="#182747" rim={OPAL.icePale} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 450]]} veil={0.24} dustSeed={599} />
    </g>
  );
};

export const FrozenShellSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const mx = vert ? 0.56 * W : 0.72 * W;
  const my = vert ? 0.42 * H : 0.46 * H;
  const mr = vert ? 156 : 204;

  if (layer === 'far') {
    return <SpaceFar t={t} id={id} seed={373} tint="#10254A" rays={{ x: mx, y: my, color: '#DCF8FF', o: 0.14 }} />;
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="ice" />;
  }
  return (
    <g>
      <MoonGlobe id={`${id}fsm`} x={mx} y={my} r={mr} t={t} variant="frozen" cracks={2} />
      <circle cx={mx} cy={my} r={mr * 0.55} fill="none" stroke={OPAL.oceanBright} strokeWidth={5} opacity={0.38} strokeDasharray="12 10" />
      <ShoreGround W={W} ground={ground} fill="#1C2D4F" rim={OPAL.icePale} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[mx, my, mr * 2.4]]} veil={0.22} dustSeed={607} />
    </g>
  );
};

export const AnimalTeaserSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const ax = vert ? 0.56 * W : 0.72 * W;
  const ay = vert ? 0.41 * H : 0.41 * H;
  const drop = Math.sin(t / 14) * 12;

  if (layer === 'far') {
    return (
      <g>
        <GradientSky id={`${id}atsky`} top="#0A0D24" mid="#1D2C5C" bot="#D18456" y1={ground} />
        <Stars seed={389} x0={-800} y0={-800} w={3400} h={1400} t={t} n={85} o={0.75} />
        <Rays x={ax} y={ay - 120} t={t} color="#FFE2B0" o={0.14} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="clouds" color="#DCE6FF" />;
  }
  return (
    <g>
      {/* Curved Earth horizon rim below */}
      <path
        d={`M -400 ${ground + 40} Q ${0.5 * W} ${ground - 95} ${W + 400} ${ground + 40} L ${W + 400} ${ground + 300} L -400 ${ground + 300} Z`}
        fill="#163F7A"
        stroke={OUTLINE}
        strokeWidth={SW}
      />
      {/* Planet-scale streamlined leviathan silhouette falling downward (strictly NO face, NO eyes) */}
      <g transform={`translate(${ax} ${ay + drop}) rotate(18)`}>
        <Glow x={0} y={0} r={260} kind="warm" o={0.34} />
        {[-120, -40, 60].map((lx, i) => (
          <line key={i} x1={lx} y1={-175} x2={lx} y2={-95} stroke="#FFFFFF" strokeWidth={4} opacity={0.45} strokeDasharray="18 14" />
        ))}
        <path
          d="M -185 -45 C -125 -105 70 -105 155 -28 C 205 12 200 68 135 82 C 50 98 -85 75 -155 25 L -230 62 L -208 4 L -240 -36 Z"
          fill="#151526"
          stroke={OUTLINE}
          strokeWidth={SW}
          strokeLinejoin="round"
        />
        <path
          d="M -125 -42 C -50 -78 75 -75 138 -25"
          fill="none"
          stroke="#FFE2B0"
          strokeWidth={5}
          strokeLinecap="round"
          opacity={0.55}
        />
      </g>
      <ShoreGround W={W} ground={ground} fill="#1E2C4D" rim={PALETTE.gold} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 480]]} veil={0.2} dustSeed={619} />
    </g>
  );
};

export const SETS_C = {
  life: LifeSet,
  microbes: MicrobesSet,
  plankton: PlanktonSet,
  darksea: DarkSeaSet,
  vents: VentsSet,
  europa: EuropaSet,
  europadeep: EuropaDeepSet,
  compare: CompareSet,
  europashell: EuropaShellSet,
  jupiter: JupiterSet,
  escape: EscapeSet,
  split: SplitSet,
  hydrogen: HydrogenSet,
  oxygen: OxygenSet,
  polartrap: PolarTrapSet,
  thinning: ThinningSet,
  frozenshell: FrozenShellSet,
  animalteaser: AnimalTeaserSet,
};
