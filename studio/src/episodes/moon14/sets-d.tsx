// Episode moon14 sets D (8 sets): shadow, kingtide, anchorage, myths, storm, whatif, binoculars, sunrise.
import React from 'react';
import type { SetProps } from './render';
import { PALETTE, FONTS } from '../../brand';
import { Glow, LightVeil, Dust, Cone } from '../../engine/light';
import { Rays } from '../../engine/kit';
import { clamp, easeInOut, easeOut, backOut, rnd } from '../../engine/anim';
import {
  INK, SNOW_BASE, SEA_LIGHT, SEA_FOAM,
  shotHash, SkyWash, FloorPlane, MoonOrb, EarthOrb, SnowMotes, RooftopRow, EdgeSilhouettes, OceanWaves, WorldCard,
} from './shared';

/** 26. shadow: Bright moonlit snowy clearing where the brilliant Moon casts a long soft slate-blue shadow across pale snow. */
const ShadowSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const vert = H > W;
  const h = shotHash(id);
  const mx = vert ? W * 0.74 : W * 0.78;
  const my = vert ? H * 0.37 : H * 0.32;
  if (layer === 'far') {
    return (
      <g>
        <SkyWash id={id} W={W} H={H} top="#081026" mid="#15264E" bottom="#2B467A" t={t} seed={701 + h} starCount={85} starOpacity={0.72} moonWash={{ x: mx, y: my, r: 540, o: 0.6 }} />
        <Rays x={mx} y={my} t={t} len={1700} n={16} o={0.18} color="#EAF2FF" />
      </g>
    );
  }
  if (layer === 'near') return <EdgeSilhouettes W={W} H={H} ground={ground} t={t} kind="pines" />;
  const shadowLen = (vert ? 320 : 480) * (0.9 + 0.1 * easeOut(clamp(p / 0.5)));
  return (
    <g>
      <path d={`M ${-W * 0.3} ${ground} Q ${W * 0.2} ${ground - 90} ${W * 0.58} ${ground - 55} T ${W * 1.4} ${ground - 80} L ${W * 1.4} ${ground} Z`} fill="#243866" stroke={INK} strokeWidth={3.5} />
      <MoonOrb x={mx} y={my} r={vert ? 132 : 162} t={t} id={id} glowScale={3.1} glowOpacity={0.76} />
      {/* Diagonal moonlight beam onto snow */}
      <Cone d={`M ${mx - 120} ${my + 80} L ${mx + 120} ${my + 80} L ${W * 0.65} ${ground + 120} L ${W * 0.12} ${ground + 120} Z`} o={0.22} />
      {/* Pale bright snowfield ground */}
      <FloorPlane W={W} H={H} ground={ground} fill="#A9BFE0" subFill="#7D96C0" rim="#FFFFFF" snow />
      {/* Long soft slate-blue moonlight shadows cast by fenceposts and Pip's area */}
      {[W * 0.18, W * 0.82].map((px, i) => (
        <g key={i}>
          <polygon points={`${px},${ground + 6} ${px - 170},${ground + 46} ${px - 140},${ground + 52} ${px + 12},${ground + 8}`} fill="#2E426E" opacity={0.42} />
          <rect x={px - 7} y={ground - 82} width={14} height={88} rx={4} fill="#314166" stroke={INK} strokeWidth={3.5} />
        </g>
      ))}
      {/* Long soft shadow stretching left from Pip's stance */}
      <polygon
        points={`${W * 0.56},${ground + 8} ${W * 0.56 - shadowLen},${ground + 76} ${W * 0.56 - shadowLen + 80},${ground + 96} ${W * 0.6},${ground + 14}`}
        fill="#2A3E6A"
        opacity={0.46}
      />
      {/* Sparkling moonlit snow glints */}
      {Array.from({ length: 16 }).map((_, i) => {
        const sx = W * (0.1 + rnd(704, i) * 0.8);
        const sy = ground + 18 + rnd(705, i) * (H - ground - 40);
        const tw = 0.35 + 0.65 * Math.sin(t / 7 + i * 2.3);
        return <circle key={i} cx={sx} cy={sy} r={3} fill="#FFFFFF" opacity={tw * 0.85} />;
      })}
      <LightVeil id={`${id}v`} lights={[[mx, my, 520], [W * 0.5, ground - 60, 520]]} o={0.26} />
      <SnowMotes t={t} seed={801 + h} x0={0} y0={100} w={W} h={ground} n={42} o={0.62} />
    </g>
  );
};

/** 27. kingtide: Moonlit harbour with surging high teal water lapping over stone steps, lifted boats, high tide gauge. */
const KingTideSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const vert = H > W;
  const h = shotHash(id);
  const mx = vert ? W * 0.66 : W * 0.7;
  const my = vert ? H * 0.39 : H * 0.35;
  if (layer === 'far') {
    return (
      <g>
        <SkyWash id={id} W={W} H={H} top="#060B18" mid="#0E213A" bottom="#1A3F57" t={t} seed={712 + h} starCount={85} starOpacity={0.75} moonWash={{ x: mx, y: my, r: 480, o: 0.52 }} />
        <Rays x={mx} y={my} t={t} len={1500} n={14} o={0.14} color="#C6EEF4" />
      </g>
    );
  }
  if (layer === 'near') return <EdgeSilhouettes W={W} H={H} ground={ground} t={t} kind="rocks" />;
  const surge = 54 * easeInOut(clamp(p / 0.8)) + 8 * Math.sin(t / 11);
  const waterY = ground - 16;
  const boatX = vert ? W * 0.72 : W * 0.76;
  const boatY = waterY - surge - 16 + Math.sin(t / 13) * 6;
  const boatTilt = Math.sin(t / 15) * 4.5;
  const gaugeX = vert ? W * 0.86 : W * 0.88;
  return (
    <g>
      {/* Distant harbour lighthouse & breakwater */}
      <g transform={`translate(${W * 0.16} ${waterY - 40})`}>
        <rect x={-16} y={-110} width={32} height={115} fill="#DCE4F0" stroke={INK} strokeWidth={3.5} />
        <rect x={-16} y={-85} width={32} height={22} fill="#C94545" />
        <Glow x={0} y={-118} r={90} kind="warm" o={0.55 + 0.25 * Math.sin(t / 10)} />
        <circle cx={0} cy={-118} r={9} fill={PALETTE.gold} />
      </g>
      <MoonOrb x={mx} y={my} r={vert ? 132 : 158} t={t} id={id} glowScale={2.7} glowOpacity={0.65} />
      {/* Lifted moored harbour boat bobbing high */}
      <g transform={`translate(${boatX} ${boatY}) rotate(${boatTilt})`}>
        <line x1={0} y1={-12} x2={0} y2={-95} stroke="#DCE4F0" strokeWidth={5} />
        <polygon points="0,-90 48,-36 0,-36" fill="#E8EEF8" stroke={INK} strokeWidth={3.5} opacity={0.85} />
        <path d="M -54 -12 L 58 -12 L 42 20 L -38 20 Z" fill="#C94B43" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <rect x={-26} y={-34} width={44} height={22} rx={5} fill="#F4EDE0" stroke={INK} strokeWidth={3.5} />
      </g>
      {/* Surging teal harbour water */}
      <OceanWaves W={W} H={H} waterY={waterY} t={t} moonX={mx} surge={surge} />
      {/* Stone harbour quay with submerged steps on the right edge */}
      <path
        d={`M ${-W * 0.4} ${ground} L ${W * 0.62} ${ground} L ${W * 0.62} ${ground + 26} L ${W * 0.66} ${ground + 26} L ${W * 0.66} ${ground + 52} L ${W * 0.7} ${ground + 52} L ${W * 0.7} ${H * 1.4} L ${-W * 0.4} ${H * 1.4} Z`}
        fill="#27364F"
        stroke={INK}
        strokeWidth={4}
      />
      <line x1={-W * 0.4} y1={ground} x2={W * 0.62} y2={ground} stroke={SEA_FOAM} strokeWidth={4} opacity={0.72} />
      {/* High-water tide gauge climbing into red KING TIDE zone */}
      <g transform={`translate(${gaugeX} ${ground - 40})`}>
        <rect x={-24} y={-205} width={48} height={255} rx={8} fill="#F4EDE0" stroke={INK} strokeWidth={4} />
        <rect x={-22} y={-198} width={44} height={58} fill="#D94B43" opacity={0.3} />
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={i} x1={-20} y1={-182 + i * 24} x2={i % 2 === 0 ? 12 : -2} y2={-182 + i * 24} stroke={i < 3 ? PALETTE.red : INK} strokeWidth={3.5} />
        ))}
        <rect x={-32} y={-24 - surge} width={64} height={82 + surge} fill={SEA_LIGHT} opacity={0.85} stroke={INK} strokeWidth={3} />
        <line x1={-34} y1={-24 - surge} x2={34} y2={-24 - surge} stroke={SEA_FOAM} strokeWidth={4} />
      </g>
      <LightVeil id={`${id}v`} lights={[[mx, my, 480], [W * 0.42, ground - 100, 460], [boatX, boatY, 280]]} o={0.3} />
      <Dust t={t} seed={812 + h} x0={0} y0={150} w={W} h={ground - 120} n={34} o={0.44} />
    </g>
  );
};

/** 28. anchorage: Cold Alaskan tidal coast, icy peaks, wide mudflats giving way to high water, glowing +3 FT range marker. */
const AnchorageSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const vert = H > W;
  const h = shotHash(id);
  const mx = vert ? W * 0.72 : W * 0.76;
  const my = vert ? H * 0.39 : H * 0.35;
  if (layer === 'far') {
    return (
      <g>
        <SkyWash id={id} W={W} H={H} top="#060D1E" mid="#102442" bottom="#21466B" t={t} seed={723 + h} starCount={95} starOpacity={0.8} moonWash={{ x: mx, y: my, r: 440, o: 0.48 }} />
        <Rays x={mx} y={my} t={t} len={1400} n={12} o={0.13} color="#CCF0FF" />
      </g>
    );
  }
  if (layer === 'near') return <EdgeSilhouettes W={W} H={H} ground={ground} t={t} kind="rocks" />;
  const surge = 78 * easeInOut(clamp(p / 0.85)) + 6 * Math.sin(t / 12);
  const postX = vert ? W * 0.78 : W * 0.8;
  return (
    <g>
      {/* Snow-capped Alaskan Chugach mountain range */}
      <path
        d={`M ${-W * 0.3} ${ground} L ${-W * 0.05} ${ground - 220} L ${W * 0.16} ${ground - 130} L ${W * 0.38} ${ground - 255} L ${W * 0.64} ${ground - 145} L ${W * 0.88} ${ground - 235} L ${W * 1.3} ${ground} Z`}
        fill="#162E4E"
        stroke={INK}
        strokeWidth={4}
      />
      {/* Snow caps on peaks */}
      <polygon points={`${W * 0.38},${ground - 255} ${W * 0.33},${ground - 190} ${W * 0.43},${ground - 195}`} fill={SNOW_BASE} opacity={0.72} />
      <polygon points={`${W * 0.88},${ground - 235} ${W * 0.83},${ground - 175} ${W * 0.93},${ground - 180}`} fill={SNOW_BASE} opacity={0.68} />
      <MoonOrb x={mx} y={my} r={vert ? 115 : 138} t={t} id={id} glowScale={2.5} glowOpacity={0.6} />
      {/* Wide cold tidal mudflat band + rising bore wave */}
      <rect x={-W * 0.4} y={ground - 36} width={W * 1.8} height={60} fill="#2B3447" stroke={INK} strokeWidth={3.5} />
      <OceanWaves W={W} H={H} waterY={ground + 8} t={t} moonX={mx} surge={surge} />
      {/* +3 FEET vertical measurement post */}
      <g transform={`translate(${postX} ${ground - 40})`}>
        <rect x={-12} y={-210} width={24} height={260} rx={6} fill="#364B6B" stroke={INK} strokeWidth={4} />
        <line x1={-36} y1={-40} x2={36} y2={-40} stroke={PALETTE.sky} strokeWidth={4} />
        <line x1={-36} y1={-148} x2={36} y2={-148} stroke={PALETTE.gold} strokeWidth={4} />
        <line x1={0} y1={-40} x2={0} y2={-148} stroke={PALETTE.gold} strokeWidth={4} strokeDasharray="8 6" />
        <WorldCard x={-96} y={-105} w={146} h={74} title="EXTRA" value="+3 FT" accent={PALETTE.gold} scale={backOut(clamp((p - 0.15) / 0.25))} />
      </g>
      <FloorPlane W={W} H={H} ground={ground} fill="#253652" subFill="#1A273D" rim="#C8E4F8" snow />
      <LightVeil id={`${id}v`} lights={[[mx, my, 460], [W * 0.45, ground - 100, 460], [postX, ground - 130, 320]]} o={0.3} />
      <SnowMotes t={t} seed={823 + h} x0={0} y0={120} w={W} h={ground} n={40} o={0.55} />
    </g>
  );
};

/** 29. myths: Calm observatory stage — serene Moon on left/right, crossed-out earthquake/volcano/disaster tiles. */
const MythsSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const vert = H > W;
  const h = shotHash(id);
  if (layer === 'far') {
    return (
      <g>
        <SkyWash id={id} W={W} H={H} top="#070614" mid="#10142C" bottom="#1C2347" t={t} seed={734 + h} starCount={80} starOpacity={0.62} />
        <Rays x={W * 0.24} y={H * 0.46} t={t} len={1300} n={12} o={0.09} color="#D2E2FF" />
      </g>
    );
  }
  if (layer === 'near') return <EdgeSilhouettes W={W} H={H} ground={ground} t={t} kind="stars" />;
  const cy = vert ? H * 0.49 : H * 0.46;
  const mx = vert ? W * 0.24 : W * 0.23;
  const tiles = [
    { x: vert ? W * 0.62 : W * 0.57, y: vert ? cy - 82 : cy, title: 'QUAKES' },
    { x: vert ? W * 0.8 : W * 0.78, y: vert ? cy + 82 : cy, title: 'DISASTERS' },
  ];
  return (
    <g>
      {/* Calm serene Moon */}
      <MoonOrb x={mx} y={cy} r={vert ? 105 : 132} t={t} id={id} glowScale={2.4} glowOpacity={0.58} />
      <text x={mx} y={cy + (vert ? 138 : 168)} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={PALETTE.cream} letterSpacing={2}>CALM MOON</text>
      {/* Crossed-out disaster myth tiles */}
      {tiles.map((tl, i) => {
        const pop = backOut(clamp((p - i * 0.12) / 0.22));
        const slash = easeOut(clamp((p - 0.25 - i * 0.14) / 0.25));
        const tw = vert ? 180 : 210;
        const th = vert ? 150 : 195;
        return (
          <g key={tl.title} transform={`translate(${tl.x} ${tl.y}) scale(${pop})`}>
            <rect x={-tw / 2} y={-th / 2} width={tw} height={th} rx={20} fill="#171C38" stroke={INK} strokeWidth={4} />
            {/* Icon inside tile */}
            {i === 0 ? (
              <polyline points="-58,8 -34,8 -22,-32 -6,34 12,-42 26,24 40,-6 58,-6" fill="none" stroke={PALETTE.orange} strokeWidth={5.5} strokeLinecap="round" strokeLinejoin="round" />
            ) : (
              <g>
                <polygon points="-48,34 -14,-34 14,-34 48,34" fill="#44324E" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
                <path d="M -12 -34 Q 0 -58 14 -34" fill="none" stroke={PALETTE.orange} strokeWidth={5} />
                <circle cx={-12} cy={-50} r={8} fill="#7B88A8" opacity={0.6} />
                <circle cx={14} cy={-56} r={10} fill="#7B88A8" opacity={0.5} />
              </g>
            )}
            <text y={th / 2 - 20} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.cream} letterSpacing={2}>{tl.title}</text>
            {/* Bold animated red cross-out X */}
            <g stroke={PALETTE.red} strokeWidth={11} strokeLinecap="round" opacity={slash}>
              <line x1={-tw * 0.36} y1={-th * 0.32} x2={-tw * 0.36 + tw * 0.72 * slash} y2={-th * 0.32 + th * 0.64 * slash} />
              <line x1={tw * 0.36} y1={-th * 0.32} x2={tw * 0.36 - tw * 0.72 * slash} y2={-th * 0.32 + th * 0.64 * slash} />
            </g>
          </g>
        );
      })}
      <FloorPlane W={W} H={H} ground={ground} fill="#161C36" subFill="#0E1226" rim="#A4B8E4" />
      <LightVeil id={`${id}v`} lights={[[mx, cy, 420], [W * 0.68, cy, 440], [W * 0.45, ground - 100, 440]]} o={0.32} />
      <Dust t={t} seed={834 + h} x0={0} y0={140} w={W} h={ground - 140} n={32} o={0.42} />
    </g>
  );
};

/** 30. storm: Brooding stormy coastal night, animated rain sheets, white-capped waves crashing over sea wall onto street. */
const StormSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const vert = H > W;
  const h = shotHash(id);
  const flash = (t % 73) > 68 && (t % 73) < 71 ? 0.25 : 0;
  if (layer === 'far') {
    return (
      <g>
        <SkyWash id={id} W={W} H={H} top="#090D18" mid="#1A2538" bottom="#2C3C52" t={t} seed={745 + h} starCount={15} starOpacity={0.25} />
        {flash > 0 ? <rect x={-W} y={-H} width={W * 3} height={H * 3} fill="#C8E4FF" opacity={flash} /> : null}
      </g>
    );
  }
  if (layer === 'near') {
    // Splashing rain/spray droplets at frame edges
    return (
      <g>
        <EdgeSilhouettes W={W} H={H} ground={ground} t={t} kind="rocks" />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const cyc = ((t * 2 + i * 17) % 40) / 40;
          const sx = i < 3 ? W * 0.08 + i * 24 : W * 0.88 + (i - 3) * 24;
          const sy = ground - Math.sin(cyc * Math.PI) * 110;
          return <circle key={i} cx={sx} cy={sy} r={5} fill={SEA_FOAM} opacity={0.65 * Math.sin(cyc * Math.PI)} />;
        })}
      </g>
    );
  }
  const surge = 42 * easeOut(clamp(p / 0.75)) + 14 * Math.sin(t / 9);
  const wallX = vert ? W * 0.62 : W * 0.66;
  return (
    <g>
      {/* Heavy brooding storm clouds */}
      <g fill="#192336" stroke={INK} strokeWidth={4} opacity={0.92}>
        {[0.15, 0.42, 0.72, 0.94].map((fx, i) => {
          const cx = W * fx + Math.sin(t / 35 + i) * 18;
          const cy = H * (vert ? 0.26 : 0.24) + (i % 2) * 28;
          return <ellipse key={i} cx={cx} cy={cy} rx={vert ? 160 : 230} ry={66} />;
        })}
      </g>
      {/* Crashing stormy sea waves behind sea wall */}
      <OceanWaves W={W} H={H} waterY={ground - 34} t={t * 1.6} moonX={W * 0.8} surge={surge} />
      {/* Wave spray cresting over sea wall */}
      {[0, 1, 2, 3, 4].map((i) => {
        const cyc = ((t * 1.7 + i * 13) % 42) / 42;
        const sx = wallX - cyc * 145;
        const sy = ground - 50 - Math.sin(cyc * Math.PI) * 95 + cyc * 45;
        return <circle key={i} cx={sx} cy={sy} r={8 + (1 - cyc) * 10} fill={SEA_FOAM} opacity={0.6 * Math.sin(cyc * Math.PI)} />;
      })}
      {/* Stone sea wall & flooded coastal street */}
      <rect x={-W * 0.4} y={ground} width={wallX + W * 0.4} height={H} fill="#243045" stroke={INK} strokeWidth={4} />
      <rect x={wallX - 24} y={ground - 68} width={34} height={84} rx={5} fill="#364663" stroke={INK} strokeWidth={4} />
      {/* Shallow water puddle creeping onto street */}
      <rect x={wallX - 420 * easeOut(clamp(p / 0.8))} y={ground + 2} width={440} height={18} rx={9} fill={SEA_LIGHT} opacity={0.78} />
      {/* Flickering coastal street lamp */}
      <g transform={`translate(${W * 0.18} ${ground})`}>
        <line x1={0} y1={0} x2={0} y2={-240} stroke="#2C384F" strokeWidth={10} />
        <line x1={0} y1={-240} x2={44} y2={-240} stroke="#2C384F" strokeWidth={8} />
        <Glow x={44} y={-232} r={140} kind="warm" o={0.48 + 0.1 * Math.sin(t / 5)} />
        <circle cx={44} cy={-232} r={10} fill="#FFE2A0" stroke={INK} strokeWidth={3} />
      </g>
      {/* Diagonal animated rain sheets */}
      <g stroke="#B8DCF0" strokeWidth={2.2} opacity={0.45}>
        {Array.from({ length: 42 }).map((_, i) => {
          const rx = ((rnd(748, i) * W * 1.3 - t * 9) % (W * 1.3) + W * 1.3) % (W * 1.3) - W * 0.15;
          const ry = ((rnd(749, i) * H + t * 26) % H);
          return <line key={i} x1={rx} y1={ry} x2={rx - 14} y2={ry + 36} />;
        })}
      </g>
      <LightVeil id={`${id}v`} lights={[[W * 0.2, ground - 180, 380], [W * 0.48, ground - 100, 440], [wallX, ground - 60, 340]]} o={0.34} />
    </g>
  );
};

/** 31. whatif: Space stage — Earth locked inside a tight permanent-perigee orbit ring + rapidly flipping monthly calendars. */
const WhatIfSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const vert = H > W;
  const h = shotHash(id);
  if (layer === 'far') {
    return (
      <g>
        <SkyWash id={id} W={W} H={H} top="#050410" mid="#0C0F29" bottom="#181F4A" t={t} seed={756 + h} starCount={140} starOpacity={0.92} />
        <Rays x={W * 0.52} y={H * 0.46} t={t} len={1500} n={14} o={0.11} color="#FFE4A8" />
      </g>
    );
  }
  if (layer === 'near') return <EdgeSilhouettes W={W} H={H} ground={ground} t={t} kind="orbit" />;
  const cx = vert ? W * 0.46 : W * 0.46;
  const cy = vert ? H * 0.49 : H * 0.47;
  const ringR = vert ? 165 : 195;
  const ang = t * 0.065;
  const mx = cx + Math.cos(ang) * ringR;
  const my = cy + Math.sin(ang) * ringR * 0.62;
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const mIdx = Math.floor(t / 10) % 12;
  const calX = vert ? W * 0.78 : W * 0.8;
  return (
    <g>
      {/* Tight golden permanent-perigee orbit ring */}
      <ellipse cx={cx} cy={cy} rx={ringR} ry={ringR * 0.62} fill="none" stroke={PALETTE.gold} strokeWidth={5} strokeDasharray="14 10" strokeDashoffset={-t * 1.6} />
      <EarthOrb x={cx} y={cy} r={vert ? 72 : 88} t={t} id={`${id}e`} bulge={0.65} />
      <MoonOrb x={mx} y={my} r={vert ? 46 : 56} t={t} id={`${id}m`} glowScale={2.4} glowOpacity={0.68} />
      {/* Rapidly flipping monthly calendar stack */}
      <g transform={`translate(${calX} ${cy}) scale(${backOut(clamp(p / 0.25))})`}>
        <rect x={-68} y={-80} width={136} height={160} rx={16} fill="#D4C7B4" stroke={INK} strokeWidth={4} transform="translate(8 8)" />
        <rect x={-68} y={-80} width={136} height={160} rx={16} fill="#F6EFE3" stroke={INK} strokeWidth={4} />
        <rect x={-68} y={-80} width={136} height={44} rx={12} fill="#C94B43" stroke={INK} strokeWidth={4} />
        <text y={-50} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={24} fill={PALETTE.cream} letterSpacing={2}>{months[mIdx]}</text>
        <MoonOrb x={0} y={20} r={34} t={t} id={`${id}cm`} glowScale={1.5} glowOpacity={0.4} outline={3} />
      </g>
      <FloorPlane W={W} H={H} ground={ground} fill="#111630" subFill="#0A0E21" rim={PALETTE.gold} />
      <LightVeil id={`${id}v`} lights={[[cx, cy, 420], [calX, cy, 320], [W * 0.45, ground - 100, 440]]} o={0.28} />
      <Dust t={t} seed={856 + h} x0={0} y0={120} w={W} h={ground - 120} n={38} o={0.46} />
    </g>
  );
};

/** 32. binoculars: Twin dark-outlined binocular viewport circles revealing zoomed-in high-detail lunar craters & maria. */
const BinocularsSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const vert = H > W;
  const h = shotHash(id);
  if (layer === 'far') {
    return (
      <SkyWash id={id} W={W} H={H} top="#060714" mid="#0E142D" bottom="#1A264D" t={t} seed={767 + h} starCount={110} starOpacity={0.85} />
    );
  }
  if (layer === 'near') return <EdgeSilhouettes W={W} H={H} ground={ground} t={t} kind="stars" />;
  const cy = vert ? H * 0.47 : H * 0.45;
  const r = vert ? 168 : 205;
  const dx = r * 0.84;
  const panX = Math.sin(t / 26) * 28;
  const panY = Math.cos(t / 32) * 16;
  const zoom = 1 + 0.08 * easeOut(clamp(p / 0.7));
  return (
    <g>
      <defs>
        <clipPath id={`${id}bino`}>
          <circle cx={W * 0.5 - dx} cy={cy} r={r} />
          <circle cx={W * 0.5 + dx} cy={cy} r={r} />
        </clipPath>
      </defs>
      {/* Subtle sky backdrop inside lenses */}
      <g clipPath={`url(#${id}bino)`}>
        <rect x={0} y={0} width={W} height={H} fill="#091026" />
        {/* Zoomed high-detail Moon surface */}
        <g transform={`translate(${W * 0.5 + panX} ${cy + panY}) scale(${zoom})`}>
          <MoonOrb x={0} y={0} r={vert ? 235 : 295} t={t} id={`${id}bm`} glowScale={2.2} glowOpacity={0.52} detail={1.3} />
        </g>
        {/* Subtle cyan optical glass sheen & reticle ticks */}
        <g stroke="#7EE4F0" strokeWidth={2} opacity={0.35}>
          <line x1={W * 0.5 - dx - 28} y1={cy} x2={W * 0.5 - dx + 28} y2={cy} />
          <line x1={W * 0.5 - dx} y1={cy - 28} x2={W * 0.5 - dx} y2={cy + 28} />
          <line x1={W * 0.5 + dx - 28} y1={cy} x2={W * 0.5 + dx + 28} y2={cy} />
          <line x1={W * 0.5 + dx} y1={cy - 28} x2={W * 0.5 + dx} y2={cy + 28} />
        </g>
      </g>
      {/* Crisp binocular housing rims */}
      <circle cx={W * 0.5 - dx} cy={cy} r={r} fill="none" stroke="#1E5263" strokeWidth={14} />
      <circle cx={W * 0.5 + dx} cy={cy} r={r} fill="none" stroke="#1E5263" strokeWidth={14} />
      <circle cx={W * 0.5 - dx} cy={cy} r={r + 7} fill="none" stroke={INK} strokeWidth={4.5} />
      <circle cx={W * 0.5 + dx} cy={cy} r={r + 7} fill="none" stroke={INK} strokeWidth={4.5} />
      <circle cx={W * 0.5 - dx} cy={cy} r={r - 7} fill="none" stroke={PALETTE.gold} strokeWidth={3} opacity={0.75} />
      <circle cx={W * 0.5 + dx} cy={cy} r={r - 7} fill="none" stroke={PALETTE.gold} strokeWidth={3} opacity={0.75} />
      <text x={W * 0.5} y={cy + r + 42} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={PALETTE.cyan} letterSpacing={3}>10x50 BINOCULARS</text>
      <FloorPlane W={W} H={H} ground={ground} fill="#141C36" subFill="#0C1124" rim="#7EE4F0" />
      <LightVeil id={`${id}v`} lights={[[W * 0.5, cy, r * 2.2], [W * 0.5, ground - 100, 440]]} o={0.34} />
      <Dust t={t} seed={867 + h} x0={0} y0={120} w={W} h={ground - 120} n={28} o={0.38} />
    </g>
  );
};

/** 33. sunrise: Dark winter morning, faint cold orange sliver barely peeking at horizon, frosty rooftops & late alarm clock. */
const SunriseSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const vert = H > W;
  const h = shotHash(id);
  const sunX = vert ? W * 0.68 : W * 0.72;
  const sunY = ground - 8 - 18 * easeOut(clamp(p / 0.85));
  if (layer === 'far') {
    return (
      <g>
        <SkyWash id={id} W={W} H={H} top="#07091A" mid="#131B3A" bottom="#382B4B" t={t} seed={778 + h} starCount={75} starOpacity={0.68} />
        <Glow x={sunX} y={ground} r={340} kind="warm" o={0.44} />
        <Rays x={sunX} y={sunY} t={t} len={1100} n={10} o={0.1} color="#FFAE6B" />
      </g>
    );
  }
  if (layer === 'near') return <EdgeSilhouettes W={W} H={H} ground={ground} t={t} kind="roofs" />;
  const clkX = vert ? W * 0.25 : W * 0.24;
  const clkY = vert ? H * 0.48 : H * 0.44;
  const ringVib = Math.sin(t * 2.2) * (p > 0.4 ? 3.5 : 0);
  const minAng = 30 + 35 * easeInOut(p);
  return (
    <g>
      {/* Barely peeking cold orange dawn sun sliver */}
      <circle cx={sunX} cy={sunY + 26} r={54} fill="#FF9854" stroke={INK} strokeWidth={4} />
      <RooftopRow W={W} ground={ground} seed={98 + (h % 5)} t={t} fill="#18203B" roofFill="#253257" snow warmWindows scale={vert ? 0.8 : 0.94} />
      {/* Floating retro bedside alarm clock showing late dark morning 08:05+ */}
      <g transform={`translate(${clkX} ${clkY}) rotate(${ringVib}) scale(${backOut(clamp(p / 0.24))})`}>
        <Glow x={0} y={0} r={175} kind="warm" o={0.34} />
        {/* Twin alarm bells */}
        <circle cx={-56} cy={-74} r={24} fill={PALETTE.gold} stroke={INK} strokeWidth={4} />
        <circle cx={56} cy={-74} r={24} fill={PALETTE.gold} stroke={INK} strokeWidth={4} />
        <rect x={-10} y={-96} width={20} height={24} rx={5} fill="#C94B43" stroke={INK} strokeWidth={3.5} />
        {/* Clock body */}
        <circle cx={0} cy={0} r={88} fill="#C94B43" stroke={INK} strokeWidth={4} />
        <circle cx={0} cy={0} r={74} fill="#F6EFE3" stroke={INK} strokeWidth={3.5} />
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1={0} y1={-66} x2={0} y2={i % 3 === 0 ? -52 : -58} stroke={INK} strokeWidth={i % 3 === 0 ? 4 : 2.5} transform={`rotate(${i * 30})`} />
        ))}
        {/* Hour hand at ~8 o'clock, minute hand drifting past :05 */}
        <line x1={0} y1={6} x2={0} y2={-38} stroke={INK} strokeWidth={6} strokeLinecap="round" transform="rotate(242)" />
        <line x1={0} y1={8} x2={0} y2={-54} stroke={PALETTE.orange} strokeWidth={4} strokeLinecap="round" transform={`rotate(${minAng})`} />
        <circle cx={0} cy={0} r={7} fill={PALETTE.gold} stroke={INK} strokeWidth={3} />
        <WorldCard x={0} y={118} w={190} h={60} title="08:06 AM" accent={PALETTE.orange} scale={0.92} />
      </g>
      <FloorPlane W={W} H={H} ground={ground} fill="#1E2847" subFill="#141B33" rim="#E6C2A8" snow />
      <LightVeil id={`${id}v`} lights={[[sunX, ground - 20, 420], [clkX, clkY, 340], [W * 0.48, ground - 100, 440]]} o={0.32} />
      <SnowMotes t={t} seed={878 + h} x0={0} y0={100} w={W} h={ground} n={40} o={0.55} />
    </g>
  );
};

export const SETS_D: Record<string, React.FC<SetProps>> = {
  shadow: ShadowSet,
  kingtide: KingTideSet,
  anchorage: AnchorageSet,
  myths: MythsSet,
  storm: StormSet,
  whatif: WhatIfSet,
  binoculars: BinocularsSet,
  sunrise: SunriseSet,
};
