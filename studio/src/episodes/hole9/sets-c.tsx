import React from 'react';
import type { SetProps } from './render';
import { GroundPlane, BrandChip, FONTS, PALETTE } from '../../brand';
import { clamp, lerp, easeInOut, rnd } from '../../engine/anim';
import { Glow, LightVeil, Dust, Cone } from '../../engine/light';
import { DuskSky, Stars } from '../../engine/kit';
import {
  INK, C, geo, SpaceFar, ModuleFar, BlueprintFar, ModuleMidFrame, StationModel, AirPlume, NearEdges,
} from './sets-common';

/** S25: No panic — calm station bay with floating silver foil coffee pouch. */
const NoPanicSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} calm windowEarth />;
  if (layer === 'mid') {
    const floatY = Math.sin(t / 14) * 14;
    const tilt = Math.sin(t / 18) * 9;
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} calm veil={0.22} lights={[[cx, heroY, 540]]} />
        <g transform={`translate(${cx} ${heroY + floatY}) rotate(${tilt})`}>
          <Glow x={0} y={0} r={140} kind="cool" o={0.35} />
          <polygon points="-44,-62 44,-62 56,58 -56,58" fill="#D8E0F0" stroke={INK} strokeWidth={4} />
          <rect x={-34} y={-24} width={68} height={42} rx={8} fill="#7B4C32" stroke={INK} strokeWidth={3} />
          <path d="M 10 -62 L 26 -98 L 46 -104" fill="none" stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
          <text y={4} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={14} fill={C.cream}>
            COFFEE
          </text>
        </g>
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="cables" seed={25} />;
};

/** S26: Huge inside — 1-point perspective tunnel of receding station racks. */
const HugeInsideSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} calm />;
  if (layer === 'mid') {
    const pulse = 0.7 + 0.3 * Math.sin(t / 10);
    return (
      <g>
        {/* Receding concentric module corridor frames */}
        {[1.0, 0.76, 0.56, 0.4, 0.27].map((s, i) => {
          const w = W * 0.84 * s;
          const h = (ground - 120) * s;
          const y = heroY - h * 0.42;
          return (
            <g key={i}>
              <rect
                x={cx - w / 2}
                y={y}
                width={w}
                height={h}
                rx={18 * s}
                fill={i % 2 === 0 ? '#1C223B' : '#252C4B'}
                stroke={INK}
                strokeWidth={4}
              />
              <line x1={cx - w * 0.38} y1={y + 12} x2={cx + w * 0.38} y2={y + 12} stroke={C.sky} strokeWidth={4 * s} opacity={0.6 * pulse} />
            </g>
          );
        })}
        <Glow x={cx} y={heroY} r={240} kind="cool" o={0.55} />
        <GroundPlane y={ground} fill="#181D33" rim="#8CA8DE" />
        <LightVeil id={`${id}_veil`} lights={[[cx, heroY, 540]]} o={0.28} />
        <Dust t={t} seed={26} x0={100} y0={150} w={W - 200} h={ground - 150} n={34} o={0.45} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="handrails" />;
};

/** S27: Thousand m3 — luminous isometric cube around miniature station. */
const ThousandM3Set: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="navy" />;
  if (layer === 'mid') {
    const s = vert ? 165 : 205;
    const pulse = 0.75 + 0.25 * Math.sin(t / 10);
    return (
      <g>
        <g transform={`translate(${cx} ${heroY})`}>
          <Glow x={0} y={0} r={280} kind="cool" o={0.45} />
          {/* Isometric cube backdrop face */}
          <polygon points={`0,${-s} ${s},${-s * 0.5} ${s},${s * 0.5} 0,${s} ${-s},${s * 0.5} ${-s},${-s * 0.5}`} fill="#19284A" fillOpacity={0.45} stroke={C.cyan} strokeWidth={4} />
          <StationModel cx={0} cy={12} scale={vert ? 0.55 : 0.72} t={t} solar={false} />
          {/* Front wireframe edges */}
          <path d={`M ${-s} ${-s * 0.5} L 0 0 L ${s} ${-s * 0.5} M 0 0 L 0 ${s}`} fill="none" stroke="#8CE4FF" strokeWidth={4} opacity={pulse} />
          <BrandChip x={0} y={s + 36} t={t} text="1,000 M³ VOLUME" color={PALETTE.cyan} />
        </g>
        <GroundPlane y={ground} fill="#11162B" rim="#7AD0F2" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={27} />;
};

/** S28: Air tonnes — balance scale weighing glowing air cloud vs 1.2 tonnes weight. */
const AirTonnesSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="amber" />;
  if (layer === 'mid') {
    const tilt = Math.sin(t / 15) * 4.5;
    const arm = vert ? 180 : 250;
    return (
      <g>
        <Cone d={`M ${cx - 260} ${heroY - 300} L ${cx + 260} ${heroY - 300} L ${cx + 480} ${ground} L ${cx - 480} ${ground} Z`} o={0.14} />
        <g transform={`translate(${cx} ${heroY + 35})`}>
          {/* Fulcrum stand */}
          <polygon points="-26,120 0,-90 26,120" fill="#637091" stroke={INK} strokeWidth={4} />
          <rect x={-90} y={114} width={180} height={24} rx={8} fill="#363D5A" stroke={INK} strokeWidth={4} />
          {/* Beam */}
          <g transform={`translate(0 -90) rotate(${tilt})`}>
            <rect x={-arm} y={-8} width={arm * 2} height={16} rx={8} fill="#A7B5D4" stroke={INK} strokeWidth={4} />
            {/* Left pan: Air cloud */}
            <g transform={`translate(${-arm} 76) rotate(${-tilt})`}>
              <line x1={0} y1={-76} x2={-48} y2={0} stroke="#8D9BB8" strokeWidth={3} />
              <line x1={0} y1={-76} x2={48} y2={0} stroke="#8D9BB8" strokeWidth={3} />
              <path d="M -54 0 L 54 0 L 40 20 L -40 20 Z" fill="#8C99B8" stroke={INK} strokeWidth={3.5} />
              <circle cx={-16} cy={-26} r={24} fill="#A2E4FF" stroke={INK} strokeWidth={3.5} />
              <circle cx={14} cy={-30} r={28} fill="#C6F0FF" stroke={INK} strokeWidth={3.5} />
              <Glow x={0} y={-24} r={80} kind="cool" o={0.45} />
            </g>
            {/* Right pan: 1.2 t iron weight */}
            <g transform={`translate(${arm} 76) rotate(${-tilt})`}>
              <line x1={0} y1={-76} x2={-48} y2={0} stroke="#8D9BB8" strokeWidth={3} />
              <line x1={0} y1={-76} x2={48} y2={0} stroke="#8D9BB8" strokeWidth={3} />
              <path d="M -54 0 L 54 0 L 40 20 L -40 20 Z" fill="#8C99B8" stroke={INK} strokeWidth={3.5} />
              <polygon points="-32,-48 32,-48 42,0 -42,0" fill={C.gold} stroke={INK} strokeWidth={4} />
              <text y={-14} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={20} fill={INK}>
                1.2 t
              </text>
            </g>
          </g>
        </g>
        <GroundPlane y={ground} fill="#14182E" rim="#D9B664" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={28} />;
};

/** S29: Air escape — air particles streaming toward breach hole. */
const AirEscapeSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} />;
  if (layer === 'mid') {
    const hx = vert ? W * 0.86 : W * 0.84;
    const hy = vert ? heroY : ground - 260;
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} racks={false} veil={0.28} lights={[[hx, hy, 560]]} />
        <circle cx={hx} cy={hy} r={22} fill="#05040B" stroke={C.cyan} strokeWidth={4} />
        <Glow x={hx} y={hy} r={160} kind="cool" o={0.62} />
        {Array.from({ length: 24 }).map((_, i) => {
          const ph = (t * 0.045 + rnd(29, i)) % 1;
          const px = lerp(W * 0.08, hx - 14, easeInOut(ph));
          const py = lerp(hy + (rnd(30, i) - 0.5) * 320, hy, ph);
          return <circle key={i} cx={px} cy={py} r={4 + (i % 3) * 2} fill="#B8ECFF" opacity={0.85 * (1 - ph * 0.3)} />;
        })}
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="streaks" seed={29} />;
};

/** S30: Tiny door — minuscule glowing doorway inside colossal dark bulkhead wall. */
const TinyDoorSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="navy" />;
  if (layer === 'mid') {
    const pulse = 0.72 + 0.28 * Math.sin(t / 6);
    return (
      <g>
        <rect x={cx - 420} y={heroY - 220} width={840} height={ground - (heroY - 220)} fill="#1B2038" stroke={INK} strokeWidth={4} />
        <Glow x={cx} y={heroY + 10} r={180} kind="cool" o={0.55 * pulse} />
        <rect x={cx - 12} y={heroY - 12} width={24} height={42} rx={12} fill="#9EE8FF" stroke={INK} strokeWidth={3.5} />
        <GroundPlane y={ground} fill="#12162A" rim="#8CA8DE" />
        <LightVeil id={`${id}_veil`} lights={[[cx, heroY + 10, 420]]} o={0.44} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="frame" />;
};

/** S31: Sonic door — air jet blasting with crisp Mach shock rings. */
const SonicDoorSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <SpaceFar t={t} id={id} W={W} H={H} seed={31} earth="none" />;
  if (layer === 'mid') {
    const hx = vert ? cx - 160 : W * 0.24;
    return (
      <g>
        <rect x={-400} y={heroY - 220} width={hx + 400} height={ground - (heroY - 220)} fill="#2E3552" stroke={INK} strokeWidth={4} />
        <circle cx={hx} cy={heroY - 20} r={20} fill="#05040B" stroke="#85E0FF" strokeWidth={4} />
        <AirPlume x={hx + 8} y={heroY - 20} angle={0} len={vert ? 540 : 1080} spread={135} t={t} mach />
        <GroundPlane y={ground} fill="#11152B" rim="#7AD0F2" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="streaks" seed={31} />;
};

/** S32: Jet compare — passenger jet silhouette vs supersonic station leak jet. */
const JetCompareSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') {
    return (
      <g>
        <DuskSky id={`${id}_sky`} x0={-1400} y0={-1500} w={4800} h={4500} horizonY={ground} />
        <Stars seed={32} x0={-900} y0={-1200} w={3720} h={1800} t={t} n={75} o={0.65} />
      </g>
    );
  }
  if (layer === 'mid') {
    const jetX = cx + Math.sin(t / 16) * 24;
    const yTop = heroY - 95;
    const yBot = heroY + 65;
    return (
      <g>
        {/* Passenger jet above */}
        <g transform={`translate(${jetX} ${yTop}) scale(${vert ? 0.85 : 1.05})`}>
          <path d="M -110 8 L 80 8 Q 120 8 134 -2 Q 112 -18 76 -16 L -85 -16 L -120 -46 L -134 -46 L -110 -12 Z" fill="#E6EEFA" stroke={INK} strokeWidth={4} />
          <polygon points="-24,-4 16,-4 -20,32 -42,32" fill="#B5C4DE" stroke={INK} strokeWidth={3.5} />
          <BrandChip x={0} y={-56} t={t} text="JET CRUISE ~900 KM/H" color={PALETTE.sky} />
        </g>
        {/* Supersonic air jet below */}
        <g transform={`translate(${cx - (vert ? 160 : 240)} ${yBot})`}>
          <circle cx={0} cy={0} r={14} fill="#05040B" stroke={C.gold} strokeWidth={4} />
          <AirPlume x={8} y={0} angle={0} len={vert ? 380 : 600} spread={56} t={t} mach />
          <BrandChip x={vert ? 190 : 280} y={54} t={t} text="AIR LEAK ~1,235 KM/H" color={PALETTE.gold} />
        </g>
        <GroundPlane y={ground} fill="#18122E" rim="#FFB15A" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="stars" seed={32} />;
};

/** S33: Minuscule — vast curved hull plate with single pinpoint glowing leak. */
const MinusculeSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <SpaceFar t={t} id={id} W={W} H={H} seed={33} earth="none" />;
  if (layer === 'mid') {
    return (
      <g>
        <rect x={-300} y={heroY - 220} width={W + 600} height={ground - (heroY - 220)} fill="#252B46" stroke={INK} strokeWidth={4} />
        {[-0.25, 0, 0.25].map((dx, i) => (
          <line key={i} x1={cx + dx * W} y1={heroY - 220} x2={cx + dx * W} y2={ground} stroke={INK} strokeWidth={3.5} />
        ))}
        <Glow x={cx} y={heroY - 10} r={150} kind="cool" o={0.55} />
        <circle cx={cx} cy={heroY - 10} r={6} fill="#05040B" stroke="#9EEAFF" strokeWidth={3} />
        <GroundPlane y={ground} fill="#13172D" rim="#8CA8DE" />
        <LightVeil id={`${id}_veil`} lights={[[cx, heroY - 10, 360]]} o={0.44} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="rivets" />;
};

/** S34: Area flow — circular aperture diagram with smooth animated flow arrows. */
const AreaFlowSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="navy" />;
  if (layer === 'mid') {
    return (
      <g>
        <g transform={`translate(${cx} ${heroY})`}>
          <Glow x={0} y={0} r={220} kind="cool" o={0.45} />
          <circle cx={0} cy={0} r={126} fill="#142244" stroke={C.cyan} strokeWidth={5} />
          <line x1={0} y1={0} x2={122} y2={0} stroke={C.gold} strokeWidth={4} />
          <text x={58} y={-12} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={26} fill={C.gold}>
            r
          </text>
          {/* Flowing arrows passing through area */}
          {[-68, 0, 68].map((dy, i) => {
            const px = ((t * 4 + i * 70) % 240) - 120;
            return (
              <path
                key={i}
                d={`M ${px - 24} ${dy} L ${px + 20} ${dy} L ${px + 8} ${dy - 10} M ${px + 20} ${dy} L ${px + 8} ${dy + 10}`}
                stroke="#C6F0FF"
                strokeWidth={4}
                strokeLinecap="round"
                fill="none"
              />
            );
          })}
          <BrandChip x={0} y={160} t={t} text="AREA = PI × R²" color={PALETTE.cyan} />
        </g>
        <GroundPlane y={ground} fill="#11162B" rim="#7AD0F2" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={34} />;
};

/** S35: Area evil — expanding crimson circle swallowing alarm clock. */
const AreaEvilSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="red" />;
  if (layer === 'mid') {
    const rad = lerp(52, 162, easeInOut(clamp(t / 35)));
    return (
      <g>
        <g transform={`translate(${cx} ${heroY})`}>
          <Glow x={0} y={0} r={240} kind="red" o={0.55} />
          <circle cx={0} cy={0} r={rad} fill="#360C1A" fillOpacity={0.85} stroke={C.alarm} strokeWidth={6} />
          {/* Clock caught inside expanding hole */}
          <circle cx={0} cy={0} r={54} fill="#141326" stroke={C.gold} strokeWidth={4} />
          <line x1={0} y1={0} x2={0} y2={-34} stroke={C.gold} strokeWidth={4} strokeLinecap="round" />
          <line x1={0} y1={0} x2={24} y2={14} stroke={C.alarm} strokeWidth={4} strokeLinecap="round" />
        </g>
        <GroundPlane y={ground} fill="#1D1122" rim="#FF6A7A" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="embers" seed={35} />;
};

/** S36 / Short S5: Width squared — small square vs huge 5x5 / 10x10 area square. */
const WidthSquaredSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="navy" />;
  if (layer === 'mid') {
    const cell = vert ? 32 : 40;
    const bigX = cx + 125 * spread;
    const litCount = Math.floor(lerp(1, 25, clamp(t / 28)));
    return (
      <g>
        {/* 1x1 small square */}
        <g transform={`translate(${cx - 210 * spread} ${heroY})`}>
          <Glow x={0} y={0} r={90} kind="cool" o={0.45} />
          <rect x={-cell / 2} y={-cell / 2} width={cell} height={cell} rx={4} fill={C.cyan} stroke={INK} strokeWidth={4} />
          <BrandChip x={0} y={96} t={t} text="1× WIDTH" color={PALETTE.cyan} />
        </g>
        {/* 5x5 = 25x squared grid */}
        <g transform={`translate(${bigX} ${heroY})`}>
          <Glow x={0} y={0} r={220} kind="warm" o={0.4} />
          {Array.from({ length: 25 }).map((_, idx) => {
            const r = Math.floor(idx / 5);
            const c = idx % 5;
            const x = (c - 2.5) * cell;
            const y = (r - 2.5) * cell;
            const lit = idx <= litCount;
            return (
              <rect
                key={idx}
                x={x}
                y={y}
                width={cell - 2}
                height={cell - 2}
                rx={3}
                fill={lit ? C.gold : '#232844'}
                stroke={INK}
                strokeWidth={2.5}
              />
            );
          })}
          <BrandChip x={0} y={cell * 2.5 + 42} t={t} text="SQUARED = 25× / 100×" color={PALETTE.gold} />
        </g>
        <GroundPlane y={ground} fill="#11162B" rim="#8CA8DE" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={36} />;
};

export const SETS_C = {
  nopanic: NoPanicSet,
  hugeinside: HugeInsideSet,
  thousandm3: ThousandM3Set,
  airtonnes: AirTonnesSet,
  airescape: AirEscapeSet,
  tinydoor: TinyDoorSet,
  sonicdoor: SonicDoorSet,
  jetcompare: JetCompareSet,
  minuscule: MinusculeSet,
  areaflow: AreaFlowSet,
  areaevil: AreaEvilSet,
  widthsquared: WidthSquaredSet,
};
