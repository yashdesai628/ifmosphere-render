import React from 'react';
import type { SetProps } from './render';
import { GroundPlane, BrandChip, FONTS, PALETTE } from '../../brand';
import { clamp, lerp, easeInOut, easeOut, backOut } from '../../engine/anim';
import { Glow, LightVeil, Dust, Cone } from '../../engine/light';
import { Rays } from '../../engine/kit';
import {
  INK, C, geo, SpaceFar, ModuleFar, BlueprintFar, ModuleMidFrame, StationModel, AirPlume, NearEdges,
} from './sets-common';

/** S1 / Short S1 / Short S12: Frame 0 Hero — Pip aboard station module, air jetting past him, Earth window. */
const StationHoleSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') {
    return <SpaceFar t={t} id={id} W={W} H={H} seed={101} earth="right" sun={{ x: vert ? W * 0.2 : W * 0.16, y: vert ? H * 0.22 : H * 0.18 }} alert={0.25} />;
  }
  if (layer === 'mid') {
    const winX = vert ? cx - 40 : W * 0.52;
    const winY = vert ? heroY - 30 : H * 0.43;
    const winW = vert ? 390 : 480;
    const winH = vert ? 230 : 250;
    const holeX = vert ? W * 0.88 : W * 0.84;
    const holeY = vert ? heroY + 20 : ground - 260;
    const pulse = 0.55 + 0.45 * Math.sin(t / 5);

    return (
      <g>
        <defs>
          <clipPath id={`${id}_eview`}>
            <rect x={winX - winW / 2} y={winY - winH / 2} width={winW} height={winH} rx={32} />
          </clipPath>
        </defs>
        {/* Back bulkhead frame around window */}
        <rect x={-400} y={-400} width={W + 800} height={ground + 400} fill="#181C33" opacity={0.82} />
        {/* Cutout Earth window revealing far layer + station solar wing outside */}
        <g clipPath={`url(#${id}_eview)`}>
          <rect x={winX - winW / 2} y={winY - winH / 2} width={winW} height={winH} fill="#091129" />
          <circle cx={winX + 55} cy={winY + winH * 0.88} r={winH * 0.98} fill={C.earthSea} stroke="#7DD4FF" strokeWidth={5} />
          <path d={`M ${winX - 110} ${winY + 34} Q ${winX} ${winY - 14} ${winX + 140} ${winY + 36}`} fill="none" stroke="#FFF" strokeWidth={10} opacity={0.32} />
          {/* Exterior solar array visible outside window */}
          <g transform={`translate(${winX - 95} ${winY - 38}) rotate(-18)`}>
            <rect x={-54} y={-14} width={108} height={28} rx={4} fill={C.solarTop} stroke={INK} strokeWidth={3.5} />
            <line x1={-50} y1={0} x2={50} y2={0} stroke={C.solarGrid} strokeWidth={2} />
          </g>
        </g>
        <rect x={winX - winW / 2} y={winY - winH / 2} width={winW} height={winH} rx={32} fill="none" stroke="#363D5E" strokeWidth={16} />
        <rect x={winX - winW / 2} y={winY - winH / 2} width={winW} height={winH} rx={32} fill="none" stroke={INK} strokeWidth={4} />
        <Glow x={winX} y={winY} r={340} kind="cool" o={0.38} />

        {/* Left module equipment console */}
        <g transform={`translate(${vert ? 120 : W * 0.13} ${ground - 250})`}>
          <rect x={-74} y={0} width={148} height={250} rx={10} fill="#252A44" stroke={INK} strokeWidth={4} />
          <rect x={-56} y={20} width={112} height={64} rx={6} fill="#0F1426" stroke={INK} strokeWidth={3} />
          <circle cx={-34} cy={42} r={6} fill={C.alarm} opacity={pulse} />
          <rect x={-16} y={36} width={54} height={12} rx={3} fill={C.cyan} opacity={0.65} />
        </g>

        {/* Right bulkhead wall & glowing puncture hole with air jet blowing left past Pip */}
        <rect x={holeX - 18} y={-300} width={450} height={ground + 300} fill="#2B314E" stroke={INK} strokeWidth={4} />
        <circle cx={holeX} cy={holeY} r={22} fill="#05040B" stroke="#7AD8FF" strokeWidth={4} />
        <Glow x={holeX} y={holeY} r={140} kind="red" o={0.48 * pulse} />
        <AirPlume x={holeX - 10} y={holeY} angle={176} len={vert ? 720 : 1280} spread={vert ? 110 : 135} t={t} mach />

        {/* Overhead alert beacon */}
        <circle cx={holeX - 44} cy={ground - 470} r={11} fill={C.alarm} stroke={INK} strokeWidth={3} opacity={pulse} />
        <Glow x={holeX - 44} y={ground - 470} r={160} kind="red" o={0.5 * pulse} />

        <GroundPlane y={ground} fill="#1D2238" rim="#9FB7E8" />
        <LightVeil id={`${id}_veil`} lights={[[winX, winY, 440], [holeX - 240, holeY, 520]]} o={0.28} />
        <Dust t={t} seed={11} x0={60} y0={Math.max(120, ground - 600)} w={W - 120} h={580} n={38} o={0.55} />
      </g>
    );
  }
  return (
    <g>
      <NearEdges W={W} H={H} t={t} kind="frame" />
      <NearEdges W={W} H={H} t={t} kind="sparks" seed={102} />
    </g>
  );
};

/** S2: Aboard at night — dim module interior, sleeping bunks, starry porthole. */
const AboardNightSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} windowEarth calm />;
  if (layer === 'mid') {
    const vert = H > W;
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} racks={false} veil={0.38} lights={[[W * 0.56, H * 0.42, 420]]} />
        {/* Strapped night sleeping berth pods */}
        {[vert ? 0.16 : 0.18, vert ? 0.84 : 0.82].map((bx, i) => (
          <g key={i} transform={`translate(${bx * W} ${ground - 220})`}>
            <rect x={-52} y={-140} width={104} height={260} rx={16} fill="#253052" stroke={INK} strokeWidth={4} />
            <rect x={-38} y={-118} width={76} height={54} rx={10} fill="#35436B" stroke={INK} strokeWidth={3} />
            <line x1={-48} y1={-30} x2={48} y2={-30} stroke="#F2B33D" strokeWidth={5} />
            <line x1={-48} y1={45} x2={48} y2={45} stroke="#F2B33D" strokeWidth={5} />
            <circle cx={0} cy={-165} r={8} fill="#FFE2A3" stroke={INK} strokeWidth={2.5} />
            <Glow x={0} y={-165} r={80} kind="warm" o={0.35} />
          </g>
        ))}
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="cables" seed={2} />;
};

/** S3 / Short S2: Air jet bursting through hull toward outer space. */
const AirJetSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} />;
  if (layer === 'mid') {
    const wallX = vert ? W * 0.72 : W * 0.66;
    const holeY = vert ? heroY : ground - 260;
    return (
      <g>
        {/* Exterior space gap on right side of cutaway */}
        <rect x={wallX} y={-400} width={W} height={ground + 400} fill="#070512" />
        <ModuleMidFrame t={t} id={id} W={wallX} H={H} ground={ground} racks={false} veil={0.26} lights={[[wallX - 60, holeY, 560]]} />
        {/* Cutaway thick hull wall */}
        <rect x={wallX - 24} y={-300} width={44} height={ground + 300} fill="#8E9BB8" stroke={INK} strokeWidth={4} />
        {/* Glowing breach & jet blasting out into space */}
        <circle cx={wallX + 6} cy={holeY} r={24} fill="#05040B" stroke="#80DCFF" strokeWidth={4} />
        <AirPlume x={wallX + 12} y={holeY} angle={0} len={vert ? 320 : 620} spread={125} t={t} mach />
        {/* Curving intake air streamlines from interior toward hole */}
        {[-160, -80, 0, 80, 160].map((dy, i) => {
          const ph = (t * 0.06 + i * 0.2) % 1;
          const sx = lerp(wallX - 420, wallX - 20, ph);
          const sy = holeY + dy * (1 - ph * 0.85);
          return (
            <path
              key={i}
              d={`M ${sx - 45} ${sy} Q ${sx} ${sy * 0.99} ${sx + 35} ${lerp(sy, holeY, 0.2)}`}
              stroke="#BCE9FF"
              strokeWidth={3.5}
              strokeLinecap="round"
              fill="none"
              opacity={0.75 * (1 - Math.abs(ph - 0.5))}
            />
          );
        })}
        <GroundPlane y={ground} fill="#181D32" rim="#A5B8E6" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="streaks" seed={3} />;
};

/** S4 / Short S3: Sonic jet with Mach shock cone from hull. */
const SonicJetSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <SpaceFar t={t} id={id} W={W} H={H} seed={4} earth="bottom" />;
  if (layer === 'mid') {
    const hx = vert ? cx - 180 : W * 0.28;
    return (
      <g>
        {/* Curved station hull surface */}
        <path d={`M -400 ${heroY - 260} Q ${hx + 40} ${heroY - 220} ${hx + 20} ${ground} L -400 ${ground} Z`} fill="#313754" stroke={INK} strokeWidth={4} />
        <path d={`M -400 ${heroY - 220} Q ${hx - 10} ${heroY - 190} ${hx - 20} ${ground}`} fill="none" stroke="#8F9CBA" strokeWidth={4} />
        <circle cx={hx + 16} cy={heroY - 40} r={22} fill="#06040D" stroke="#8AE2FF" strokeWidth={4} />
        <AirPlume x={hx + 24} y={heroY - 40} angle={-4} len={vert ? 540 : 1080} spread={145} t={t} mach />
        <BrandChip x={hx + (vert ? 260 : 520)} y={heroY - 155} t={t} text="MACH 1.0  ~1,235 KM/H" color={PALETTE.cyan} />
        <GroundPlane y={ground} fill="#11152B" rim="#7594D4" />
        <Dust t={t} seed={44} x0={100} y0={200} w={W - 200} h={ground - 200} n={30} o={0.45} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="streaks" seed={404} />;
};

/** S5: No explosion — intact sunlit station floating calmly, tiny hiss only. */
const NoExplosionSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <SpaceFar t={t} id={id} W={W} H={H} seed={5} earth="crescent" sun={{ x: W * 0.16, y: H * 0.18 }} />;
  if (layer === 'mid') {
    return (
      <g>
        <StationModel cx={cx} cy={heroY - 20} scale={vert ? 0.92 : 1.15} t={t} ventAt="right" />
        <BrandChip x={cx} y={heroY + (vert ? 165 : 175)} t={t} text="NO FIREBALL · TINY LEAK ONLY" color={PALETTE.sky} />
        <GroundPlane y={ground} fill="#11152B" rim="#7A9AD6" />
        <Dust t={t} seed={51} x0={80} y0={200} w={W - 160} h={550} n={24} o={0.4} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="stars" seed={5} />;
};

/** S6: Hiss close — macro hull panel with tiny hole, faint wisps and sound rings. */
const HissCloseSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="navy" />;
  if (layer === 'mid') {
    const ph = (t * 0.04) % 1;
    return (
      <g>
        <rect x={cx - 340} y={heroY - 190} width={680} height={360} rx={24} fill="#2A304A" stroke={INK} strokeWidth={4} />
        <line x1={cx - 340} y1={heroY} x2={cx + 340} y2={heroY} stroke={INK} strokeWidth={4} />
        <line x1={cx} y1={heroY - 190} x2={cx} y2={heroY + 170} stroke={INK} strokeWidth={4} />
        {/* Tiny pinhole */}
        <circle cx={cx + 30} cy={heroY - 22} r={7} fill="#05040B" stroke="#85DEFF" strokeWidth={3} />
        <Glow x={cx + 30} y={heroY - 22} r={110} kind="cool" o={0.5} />
        {/* Acoustic hiss ripples */}
        {[0, 1, 2].map((i) => {
          const r = 18 + ((ph + i * 0.33) % 1) * 120;
          return <circle key={i} cx={cx + 30} cy={heroY - 22} r={r} fill="none" stroke="#8AE2FF" strokeWidth={3} opacity={1 - r / 140} />;
        })}
        {/* Whisper thin curling air wisp */}
        <path
          d={`M ${cx + 36} ${heroY - 24} Q ${cx + 110} ${heroY - 60 + Math.sin(t / 7) * 14} ${cx + 210} ${heroY - 90}`}
          fill="none"
          stroke="#DFF5FF"
          strokeWidth={3.5}
          strokeLinecap="round"
          opacity={0.75}
        />
        <Cone d={`M ${cx - 80} ${heroY - 260} L ${cx + 140} ${heroY - 260} L ${cx + 260} ${ground} L ${cx - 260} ${ground} Z`} o={0.14} />
        <GroundPlane y={ground} fill="#161A2E" rim="#8CA4DB" />
        <LightVeil id={`${id}_veil`} lights={[[cx + 30, heroY - 22, 460]]} o={0.35} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="rivets" />;
};

/** S7: One question — giant glowing gold question mark over station silhouette. */
const OneQuestionSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="amber" />;
  if (layer === 'mid') {
    const pop = backOut(clamp(t / 9));
    return (
      <g>
        <Rays x={cx} y={heroY - 20} t={t} len={900} n={12} o={0.12} color="#FFD77A" />
        <StationModel cx={cx} cy={heroY + 55} scale={vert ? 0.72 : 0.95} t={t} />
        <g transform={`translate(${cx} ${heroY - 45}) scale(${pop})`}>
          <Glow x={0} y={0} r={220} kind="warm" o={0.55} />
          <circle cx={0} cy={0} r={116} fill="#141328" fillOpacity={0.85} stroke={C.gold} strokeWidth={6} strokeDasharray="24 14" transform={`rotate(${t * 0.7})`} />
          <text y={44} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={140} fill={C.gold} stroke={INK} strokeWidth={8} paintOrder="stroke">
            ?
          </text>
        </g>
        <GroundPlane y={ground} fill="#13162B" rim="#D9B664" />
        <Dust t={t} seed={7} x0={100} y0={200} w={W - 200} h={600} n={30} o={0.5} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={7} />;
};

/** S8: Hole width — precision vernier calipers measuring glowing hole. */
const HoleWidthSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="navy" />;
  if (layer === 'mid') {
    const gap = lerp(170, 56, easeInOut(clamp(t / 24)));
    return (
      <g>
        <rect x={cx - 320 * spread} y={heroY - 170} width={640 * spread} height={330} rx={22} fill="#21263E" stroke={INK} strokeWidth={4} />
        <Glow x={cx} y={heroY} r={160} kind="cool" o={0.55} />
        <circle cx={cx} cy={heroY} r={54} fill="#06040D" stroke="#7AD8FF" strokeWidth={5} />
        {/* Caliper jaws closing onto hole */}
        <path d={`M ${cx - gap - 110} ${heroY - 110} L ${cx - gap} ${heroY - 110} L ${cx - gap} ${heroY + 38} L ${cx - gap - 22} ${heroY + 60} L ${cx - gap - 110} ${heroY - 40} Z`} fill="#B9C4DA" stroke={INK} strokeWidth={4} />
        <path d={`M ${cx + gap + 110} ${heroY - 110} L ${cx + gap} ${heroY - 110} L ${cx + gap} ${heroY + 38} L ${cx + gap + 22} ${heroY + 60} L ${cx + gap + 110} ${heroY - 40} Z`} fill="#B9C4DA" stroke={INK} strokeWidth={4} />
        <rect x={cx - 240} y={heroY - 118} width={480} height={24} rx={5} fill="#8D9AB5" stroke={INK} strokeWidth={3.5} />
        <BrandChip x={cx} y={heroY + 118} t={t} text="HOLE WIDTH = ?" color={PALETTE.gold} />
        <GroundPlane y={ground} fill="#14182D" rim="#8CA6DC" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="rivets" />;
};

/** S9: MM days — calm calendar pages beside tiny 2 mm pinhole icon. */
const MmDaysSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="green" />;
  if (layer === 'mid') {
    const dayNum = Math.round(lerp(1, 16, easeOut(clamp(t / 34))));
    const sway = Math.sin(t / 12) * 3;
    return (
      <g>
        {/* Tiny 2mm hole card on left */}
        <g transform={`translate(${cx - 190 * spread} ${heroY})`}>
          <rect x={-110} y={-110} width={220} height={220} rx={24} fill="#1E233B" stroke={INK} strokeWidth={4} />
          <Glow x={0} y={-10} r={85} kind="cool" o={0.5} />
          <circle cx={0} cy={-10} r={10} fill="#05040B" stroke={C.cyan} strokeWidth={4} />
          <text y={68} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={32} fill={C.cyan}>
            2 MM
          </text>
        </g>
        {/* Flip calendar on right */}
        <g transform={`translate(${cx + 190 * spread} ${heroY + sway})`}>
          <rect x={-115} y={-120} width={230} height={240} rx={20} fill="#E9EFFA" stroke={INK} strokeWidth={4} />
          <rect x={-115} y={-120} width={230} height={54} rx={18} fill={C.sky} stroke={INK} strokeWidth={4} />
          <text y={-82} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={26} fill={INK}>
            DAYS
          </text>
          <text y={52} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={106} fill={INK}>
            {dayNum}
          </text>
        </g>
        <GroundPlane y={ground} fill="#12182C" rim="#6FE5B5" />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={9} />;
};

/** S10: CM steal — calendar pages tearing away fast into larger glowing hole. */
const CmStealSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="red" />;
  if (layer === 'mid') {
    return (
      <g>
        {/* Larger angry orange-red cm hole on right */}
        <g transform={`translate(${cx + 210 * spread} ${heroY})`}>
          <Glow x={0} y={0} r={190} kind="red" o={0.6} />
          <circle cx={0} cy={0} r={46} fill="#06040D" stroke={C.alarm} strokeWidth={5} />
        </g>
        {/* Calendar pages ripping toward hole */}
        {[0, 1, 2, 3].map((i) => {
          const ph = ((t * 0.045 + i * 0.25) % 1);
          const px = lerp(cx - 210 * spread, cx + 190 * spread, easeInOut(ph));
          const py = heroY + Math.sin(ph * Math.PI * 2 + i) * 35;
          const sc = lerp(1, 0.35, ph);
          return (
            <g key={i} transform={`translate(${px} ${py}) rotate(${ph * 180}) scale(${sc})`} opacity={1 - ph * 0.7}>
              <rect x={-64} y={-80} width={128} height={160} rx={12} fill="#E9EFFA" stroke={INK} strokeWidth={4} />
              <rect x={-64} y={-80} width={128} height={34} rx={10} fill={C.alarm} stroke={INK} strokeWidth={4} />
            </g>
          );
        })}
        <GroundPlane y={ground} fill="#1B1325" rim="#FF7688" />
        <LightVeil id={`${id}_veil`} lights={[[cx + 210 * spread, heroY, 460]]} o={0.3} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="papers" seed={10} />;
};

/** S11 / Short S6: Fist-sized hole glowing and roaring. */
const FistHoleSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY } = geo(W, H, ground);
  if (layer === 'far') return <ModuleFar t={t} id={id} W={W} H={H} alert />;
  if (layer === 'mid') {
    const hx = vert ? cx + 60 : W * 0.7;
    const hy = vert ? heroY : ground - 260;
    return (
      <g>
        <ModuleMidFrame t={t} id={id} W={W} H={H} ground={ground} alert racks={false} veil={0.34} lights={[[hx, hy, 540]]} />
        <rect x={hx - 170} y={hy - 170} width={340} height={340} rx={26} fill="#2B223B" stroke={INK} strokeWidth={4} />
        <Glow x={hx} y={hy} r={220} kind="red" o={0.62} />
        {/* 10cm fist-sized jagged breach */}
        <polygon
          points={`${hx - 62},${hy - 18} ${hx - 24},${hy - 64} ${hx + 34},${hy - 56} ${hx + 66},${hy + 6} ${hx + 36},${hy + 62} ${hx - 32},${hy + 58} ${hx - 66},${hy + 12}`}
          fill="#05040B"
          stroke="#FF5E6C"
          strokeWidth={5}
        />
        <AirPlume x={hx} y={hy} angle={175} len={vert ? 460 : 760} spread={130} t={t} alarm mach />
        <BrandChip x={hx} y={hy + 132} t={t} text="10 CM (FIST SIZE)" color={PALETTE.orange} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="streaks" seed={11} />;
};

/** S12 / Short S9 / Short S10: Guess cards — 3 mystery cards with hidden minute numbers. */
const GuessCardsSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, cx, heroY, spread } = geo(W, H, ground);
  if (layer === 'far') return <BlueprintFar t={t} id={id} W={W} H={H} mood="amber" />;
  if (layer === 'mid') {
    const cards = [
      { dx: -250 * spread, title: 'OPTION A', col: C.cyan },
      { dx: 0, title: 'OPTION B', col: C.gold },
      { dx: 250 * spread, title: 'OPTION C', col: C.alarm },
    ];
    return (
      <g>
        <Cone d={`M ${cx - 480} ${heroY - 360} L ${cx + 480} ${heroY - 360} L ${cx + 620} ${ground} L ${cx - 620} ${ground} Z`} o={0.14} />
        {cards.map((c, i) => {
          const pop = backOut(clamp((t - i * 3) / 8));
          const bob = Math.sin(t / 12 + i * 1.8) * 8;
          const cw = vert ? 164 : 210;
          const ch = vert ? 220 : 270;
          return (
            <g key={i} transform={`translate(${cx + c.dx} ${heroY + bob}) scale(${pop})`}>
              <Glow x={0} y={0} r={160} kind={i === 2 ? 'red' : i === 1 ? 'warm' : 'cool'} o={0.35} />
              <rect x={-cw / 2} y={-ch / 2} width={cw} height={ch} rx={20} fill="#14182E" stroke={INK} strokeWidth={4} />
              <rect x={-cw / 2 + 8} y={-ch / 2 + 8} width={cw - 16} height={ch - 16} rx={14} fill="none" stroke={c.col} strokeWidth={3} />
              <text y={-ch * 0.25} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={C.cream} letterSpacing={2}>
                {c.title}
              </text>
              <text y={28} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={92} fill={c.col}>
                ?
              </text>
              <text y={ch * 0.34} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={C.cream} opacity={0.75}>
                MIN
              </text>
            </g>
          );
        })}
        <GroundPlane y={ground} fill="#13162B" rim="#D9B664" />
        <Dust t={t} seed={12} x0={80} y0={200} w={W - 160} h={600} n={28} o={0.45} />
      </g>
    );
  }
  return <NearEdges W={W} H={H} t={t} kind="sparks" seed={12} />;
};

export const SETS_A = {
  stationhole: StationHoleSet,
  aboardnight: AboardNightSet,
  airjet: AirJetSet,
  sonicjet: SonicJetSet,
  noexplosion: NoExplosionSet,
  hissclose: HissCloseSet,
  onequestion: OneQuestionSet,
  holewidth: HoleWidthSet,
  mmdays: MmDaysSet,
  cmsteal: CmStealSet,
  fisthole: FistHoleSet,
  guesscards: GuessCardsSet,
};
