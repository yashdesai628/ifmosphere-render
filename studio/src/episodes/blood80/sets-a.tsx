import React from 'react';
import { rnd } from '../../engine/anim';
import { Glow, Cone } from '../../engine/light';
import { Rays } from '../../engine/kit';
import { BrandLabel, PALETTE } from '../../brand';
import type { SetProps } from './render';
import { ClueCardProp, DropletProp, ScissorsProp, ShieldProp } from './props';
import {
  BLOOD_PALETTE,
  DarkBackdrop,
  EdgeSilhouettes,
  LINE_DARK,
  SetAtmosphere,
  SetFloor,
  heroLayout,
  parseSetMeta,
} from './sets-shared';

/* ------------------------------------------------------------------ 1. blooddrop */
export const BlooddropSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const m = parseSetMeta(id, sp, 101);
  const { vert, hx, hy, hs, lx } = heroLayout(W, H, ground);
  const dropY = vert ? ground - 405 : ground - 275;
  const dropScale = hs * (vert ? 2.05 : 2.35);

  if (layer === 'far') {
    return (
      <g>
        <DarkBackdrop
          id={id}
          W={W}
          H={H}
          ground={ground}
          t={t}
          seed={m.seed}
          topColor="#080614"
          midColor="#130921"
          horizonColor="#2D0C24"
          starsN={90}
          bokehN={14}
        />
        <Glow x={hx} y={dropY} r={420} kind="red" o={0.34} />
      </g>
    );
  }

  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} color="#12050E" kind="cells" t={t} seed={m.seed} />;
  }

  // 80 orbiting gold clue cards across 3 tilted orbital rings around the giant crimson droplet
  const ringConfigs = [
    { n: 22, rx: 195 * hs, ry: 58 * hs, rot: -18, speed: 0.011 },
    { n: 28, rx: 252 * hs, ry: 78 * hs, rot: 14, speed: -0.0085 },
    { n: 30, rx: 310 * hs, ry: 98 * hs, rot: -4, speed: 0.0065 },
  ];

  const renderOrbitCards = (frontHalf: boolean) =>
    ringConfigs.map((rc, rIdx) => {
      const rad = (rc.rot * Math.PI) / 180;
      const cosR = Math.cos(rad);
      const sinR = Math.sin(rad);
      return Array.from({ length: rc.n }).map((_, i) => {
        const ang = t * rc.speed + (i / rc.n) * Math.PI * 2 + m.shotNum * 0.25 + rIdx * 0.9;
        const sinA = Math.sin(ang);
        const isFront = sinA >= 0;
        if (isFront !== frontHalf) return null;
        const ex = Math.cos(ang) * rc.rx;
        const ey = sinA * rc.ry;
        const px = hx + ex * cosR - ey * sinR;
        const py = dropY + ex * sinR + ey * cosR;
        const depthScale = 0.72 + 0.35 * ((sinA + 1) / 2);
        const tw = 0.68 + 0.32 * Math.sin(t / 12 + i * 1.3 + rIdx);
        return (
          <g key={`${rIdx}_${i}`} transform={`translate(${px.toFixed(1)} ${py.toFixed(1)}) scale(${depthScale.toFixed(2)})`} opacity={tw}>
            <rect
              x={-8}
              y={-5.5}
              width={16}
              height={11}
              rx={2.5}
              fill="#19142E"
              stroke={LINE_DARK}
              strokeWidth={2.8}
            />
            <rect x={-7} y={-4.5} width={14} height={9} rx={2} fill={BLOOD_PALETTE.gold} opacity={0.92} />
            <line x1={-4} y1={-1} x2={4} y2={-1} stroke="#19142E" strokeWidth={1.6} />
          </g>
        );
      });
    });

  return (
    <g>
      {/* Back tonal plane: vaulted dark molecular arches */}
      <path
        d={`M -400 ${ground} L -400 ${ground - 260} Q ${W * 0.22} ${ground - 360} ${W * 0.5} ${ground - 290} Q ${W * 0.78} ${ground - 220} ${W + 400} ${ground - 340} L ${W + 400} ${ground} Z`}
        fill="#160B22"
        opacity={0.7}
      />
      <Rays x={hx} y={dropY} t={t} color={m.light === 'cool' ? '#A8D8FF' : '#FFB8C6'} o={0.11} len={900} />

      {/* Left acoustic listening spire / clue beacon */}
      <g transform={`translate(${lx} ${ground})`}>
        <rect x={-36} y={-130} width={72} height={130} rx={12} fill="#18122B" stroke={LINE_DARK} strokeWidth={4} />
        <rect x={-22} y={-114} width={44} height={18} rx={4} fill="#251D42" stroke={PALETTE.gold} strokeWidth={2} />
        {[0, 1, 2].map((r) => {
          const phase = ((t * 0.025 + r * 0.33) % 1);
          return (
            <circle
              key={r}
              cx={0}
              cy={-152}
              r={18 + phase * 58}
              fill="none"
              stroke={PALETTE.gold}
              strokeWidth={2.5}
              opacity={(1 - phase) * 0.45}
            />
          );
        })}
        <circle cx={0} cy={-152} r={10} fill={PALETTE.gold} stroke={LINE_DARK} strokeWidth={3} />
      </g>

      {/* Back half of 80 orbiting clue cards */}
      <g>{renderOrbitCards(false)}</g>

      {/* Hero glowing translucent crimson droplet */}
      <g transform={`translate(${hx} ${dropY})`}>
        <Glow x={0} y={20} r={260 * hs} kind="red" o={0.58} />
        <DropletProp t={t} size={dropScale} glow={0.72} id={`${id}hero`} popIn={false} />
        {/* Translucent inner DNA/whisper flecks inside the giant drop */}
        {[0, 1, 2, 3, 4].map((k) => {
          const ang = t * 0.02 + k * 1.25;
          const dx = Math.sin(ang) * 34 * hs;
          const dy = 20 * hs + Math.cos(ang * 1.3) * 38 * hs;
          return <circle key={k} cx={dx} cy={dy} r={4.5 * hs} fill={PALETTE.gold} opacity={0.62} />;
        })}
      </g>

      {/* Front half of 80 orbiting clue cards + 3 hero clue card highlights */}
      <g>{renderOrbitCards(true)}</g>
      {[0, 1, 2].map((i) => {
        const a = t * 0.008 + i * 2.1 + m.shotNum * 0.4;
        const cx = hx + Math.cos(a) * (275 * hs);
        const cy = dropY + Math.sin(a) * (95 * hs);
        if (Math.sin(a) < -0.25) return null;
        return (
          <g key={`hc${i}`} transform={`translate(${cx} ${cy}) scale(${0.58 * hs})`}>
            <ClueCardProp t={t} n={i === 0 ? 80 : undefined} popIn={false} phase={i * 1.7} />
          </g>
        );
      })}

      {/* Ground plane & reflection */}
      <SetFloor ground={ground} fill="#140A1E" rim="#F0A8B8" W={W} />
      <ellipse cx={hx} cy={ground + 18} rx={155 * hs} ry={18} fill={BLOOD_PALETTE.crimson} opacity={0.28} />
      <SetAtmosphere
        id={id}
        t={t}
        W={W}
        ground={ground}
        seed={m.seed}
        lights={[
          [hx, dropY, 460],
          [W * 0.45, ground - 140, 340],
        ]}
        veil={m.veil}
      />
    </g>
  );
};

/* ------------------------------------------------------------------ 2. vessel */
export const VesselSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const m = parseSetMeta(id, sp, 202);
  const vert = H > W;
  const ceilingY = vert ? 675 : 248;
  const streamY = (ceilingY + ground) * 0.52;
  const speed = m.fast ? 4.2 : 2.3;

  if (layer === 'far') {
    return (
      <g>
        <DarkBackdrop
          id={id}
          W={W}
          H={H}
          ground={ground}
          t={t}
          seed={m.seed}
          topColor="#090512"
          midColor="#240715"
          horizonColor="#4A0E24"
          starsN={25}
          bokehN={16}
        />
        <Glow x={W * 0.5} y={streamY} r={520} kind="red" o={0.35} />
      </g>
    );
  }

  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} color="#18040D" kind="cells" t={t} seed={m.seed} />;
  }

  const spanW = W + 640;
  const cellCount = vert ? 10 : 15;
  const scrapCount = 14;

  return (
    <g>
      {/* Back tonal plane: curved inner endothelial wall ribs */}
      <path
        d={`M -400 ${ceilingY} Q ${W * 0.25} ${ceilingY + 46} ${W * 0.5} ${ceilingY + 18} Q ${W * 0.78} ${ceilingY - 10} ${W + 400} ${ceilingY + 34} L ${W + 400} ${ground} L -400 ${ground} Z`}
        fill="#32091B"
        opacity={0.72}
      />
      {[0.14, 0.38, 0.64, 0.86].map((rx, i) => (
        <path
          key={i}
          d={`M ${W * rx} ${ceilingY + 20} Q ${W * rx + 40} ${streamY} ${W * rx - 15} ${ground}`}
          fill="none"
          stroke="#57132D"
          strokeWidth={22}
          opacity={0.36}
        />
      ))}

      {/* Upper curved blood vessel arch (below top text safe area) */}
      <path
        d={`M -400 ${ceilingY - 120} L ${W + 400} ${ceilingY - 120} L ${W + 400} ${ceilingY + 28} Q ${W * 0.72} ${ceilingY - 18} ${W * 0.45} ${ceilingY + 22} Q ${W * 0.18} ${ceilingY + 52} -400 ${ceilingY + 14} Z`}
        fill="#4E0E26"
        stroke={LINE_DARK}
        strokeWidth={4}
      />
      <path
        d={`M -400 ${ceilingY + 14} Q ${W * 0.18} ${ceilingY + 52} ${W * 0.45} ${ceilingY + 22} Q ${W * 0.72} ${ceilingY - 18} ${W + 400} ${ceilingY + 28}`}
        fill="none"
        stroke="#C94C6A"
        strokeWidth={3.5}
        opacity={0.6}
      />

      {/* Luminous plasma stream ribbons */}
      {[0, 1, 2].map((s) => {
        const yy = streamY + (s - 1) * (vert ? 85 : 64);
        const wave = Math.sin(t / 18 + s * 1.6) * 18;
        return (
          <path
            key={s}
            d={`M -300 ${yy} Q ${W * 0.25} ${yy + wave} ${W * 0.55} ${yy - wave} T ${W + 300} ${yy + wave * 0.5}`}
            fill="none"
            stroke={s === 1 ? PALETTE.gold : '#FF8DA1'}
            strokeWidth={s === 1 ? 14 : 26}
            opacity={s === 1 ? 0.22 : 0.16}
            strokeLinecap="round"
          />
        );
      })}

      {/* Flowing red blood cells */}
      {Array.from({ length: cellCount }).map((_, i) => {
        const x = (((rnd(m.seed, i) * spanW + t * speed * (0.75 + rnd(m.seed + 3, i) * 0.55)) % spanW) - 320);
        const band = i % 2 === 0 ? -1 : 1;
        const y = streamY + band * (65 + rnd(m.seed + 1, i) * (vert ? 165 : 105)) + Math.sin(t / 20 + i) * 14;
        const sc = 0.65 + rnd(m.seed + 2, i) * 0.55;
        const rot = Math.sin(t / 26 + i * 2) * 28;
        return (
          <g key={`rbc${i}`} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${sc.toFixed(2)})`}>
            <ellipse cx={0} cy={0} rx={38} ry={24} fill="#BD1D3B" stroke={LINE_DARK} strokeWidth={4} />
            <ellipse cx={0} cy={2} rx={20} ry={10} fill="#700B22" opacity={0.78} />
            <path d="M -22 -10 Q -4 -17 16 -12" fill="none" stroke="#FF8CA0" strokeWidth={3} strokeLinecap="round" opacity={0.7} />
          </g>
        );
      })}

      {/* Flowing gold clue scraps ("carrying mail") */}
      {Array.from({ length: scrapCount }).map((_, i) => {
        const x = (((rnd(m.seed + 11, i) * spanW + t * speed * 1.15) % spanW) - 320);
        const y = streamY + (rnd(m.seed + 12, i) - 0.5) * (vert ? 320 : 210) + Math.cos(t / 15 + i * 1.4) * 16;
        const rot = (t * 0.9 + i * 37) % 360;
        return (
          <g key={`sc${i}`} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)})`}>
            <Glow x={0} y={0} r={34} kind="warm" o={0.35} />
            <rect x={-13} y={-8} width={26} height={16} rx={3} fill={PALETTE.gold} stroke={LINE_DARK} strokeWidth={3.2} />
            <line x1={-7} y1={-2} x2={7} y2={-2} stroke={LINE_DARK} strokeWidth={2} />
            <line x1={-7} y1={3} x2={3} y2={3} stroke={LINE_DARK} strokeWidth={2} />
          </g>
        );
      })}

      <SetFloor ground={ground} fill="#260816" rim="#F2A0B2" W={W} />
      <SetAtmosphere
        id={id}
        t={t}
        W={W}
        ground={ground}
        seed={m.seed}
        lights={[
          [W * 0.3, streamY, 450],
          [W * 0.72, streamY, 480],
        ]}
        veil={0.36}
      />
    </g>
  );
};

/* ------------------------------------------------------------------ 3. neuron */
export const NeuronSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const m = parseSetMeta(id, sp, 303);
  const { vert, hx, hy, hs, lx } = heroLayout(W, H, ground);
  const somaX = hx;
  const somaY = vert ? ground - 405 : ground - 285;
  const axonEndX = lx;
  const axonEndY = vert ? ground - 295 : ground - 235;
  const dimFactor = m.damage > 0.3 ? 1 - m.damage * 0.65 : m.shotNum >= 15 && m.shotNum <= 17 ? 0.45 : 0.92;

  if (layer === 'far') {
    return (
      <g>
        <DarkBackdrop
          id={id}
          W={W}
          H={H}
          ground={ground}
          t={t}
          seed={m.seed}
          topColor="#080614"
          midColor="#0C1128"
          horizonColor="#171E42"
          starsN={80}
        />
        {/* Faint distant brain / spinal column silhouette */}
        <g transform={`translate(${W * 0.84} ${ground - 260})`} opacity={0.18}>
          <ellipse cx={0} cy={-150} rx={86} ry={66} fill="#3B5B9C" />
          <rect x={-18} y={-90} width={36} height={360} rx={16} fill="#3B5B9C" />
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <rect key={k} x={-34} y={-60 + k * 52} width={68} height={14} rx={7} fill="#6CA8FF" opacity={0.5} />
          ))}
        </g>
      </g>
    );
  }

  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} color="#090B1A" kind="bulbs" t={t} seed={m.seed} />;
  }

  const dendrites = [
    `M ${somaX} ${somaY} Q ${somaX + 70 * hs} ${somaY - 95 * hs} ${somaX + 135 * hs} ${somaY - 140 * hs}`,
    `M ${somaX} ${somaY} Q ${somaX + 110 * hs} ${somaY - 25 * hs} ${somaX + 175 * hs} ${somaY - 45 * hs}`,
    `M ${somaX} ${somaY} Q ${somaX + 95 * hs} ${somaY + 70 * hs} ${somaX + 145 * hs} ${somaY + 130 * hs}`,
    `M ${somaX} ${somaY} Q ${somaX - 45 * hs} ${somaY - 110 * hs} ${somaX - 95 * hs} ${somaY - 155 * hs}`,
    `M ${somaX} ${somaY} Q ${somaX + 15 * hs} ${somaY + 115 * hs} ${somaX - 30 * hs} ${somaY + 165 * hs}`,
  ];

  // Long myelinated axon path arching high above Pip's head toward the left terminal
  const ctrlX = (somaX + axonEndX) * 0.5;
  const ctrlY = Math.min(somaY, axonEndY) - (vert ? 110 : 125);
  const axonPoint = (u: number) => {
    const mu = 1 - u;
    return {
      x: mu * mu * somaX + 2 * mu * u * ctrlX + u * u * axonEndX,
      y: mu * mu * somaY + 2 * mu * u * ctrlY + u * u * axonEndY,
    };
  };
  const axonD = `M ${somaX} ${somaY} Q ${ctrlX} ${ctrlY} ${axonEndX} ${axonEndY}`;

  return (
    <g>
      {/* Back tonal plane: distant soft neural mesh */}
      <g stroke="#1E2C58" strokeWidth={3} opacity={0.4} fill="none">
        <path d={`M -200 ${ground - 220} Q ${W * 0.35} ${ground - 310} ${W + 200} ${ground - 190}`} />
        <path d={`M -200 ${ground - 130} Q ${W * 0.6} ${ground - 240} ${W + 200} ${ground - 280}`} />
      </g>

      {/* Long axon under-stroke & cable */}
      <path d={axonD} fill="none" stroke={LINE_DARK} strokeWidth={18} strokeLinecap="round" />
      <path d={axonD} fill="none" stroke="#2D578F" strokeWidth={9} strokeLinecap="round" />

      {/* Myelin sheath segments along the axon */}
      {[0.18, 0.34, 0.5, 0.66, 0.82].map((u, idx) => {
        const pt = axonPoint(u);
        const ptNext = axonPoint(u + 0.04);
        const ang = (Math.atan2(ptNext.y - pt.y, ptNext.x - pt.x) * 180) / Math.PI;
        const dimSeg = idx >= 3 && dimFactor < 0.7;
        return (
          <g key={idx} transform={`translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)}) rotate(${ang.toFixed(1)})`}>
            <rect
              x={-34 * hs}
              y={-13 * hs}
              width={68 * hs}
              height={26 * hs}
              rx={12 * hs}
              fill={dimSeg ? '#222B4A' : '#2C5C94'}
              stroke={LINE_DARK}
              strokeWidth={3.8}
            />
            <line
              x1={-20 * hs}
              y1={-5 * hs}
              x2={20 * hs}
              y2={-5 * hs}
              stroke={PALETTE.sky}
              strokeWidth={2.5}
              opacity={dimSeg ? 0.25 : 0.75}
              strokeLinecap="round"
            />
          </g>
        );
      })}

      {/* Travelling action potential signal pulses along axon */}
      {[0, 0.33, 0.66].map((off, idx) => {
        const u = (t * 0.011 + off) % 1;
        const pt = axonPoint(u);
        const fade = u > 0.55 ? dimFactor : 1;
        const flick = fade < 0.7 ? 0.4 + 0.6 * Math.abs(Math.sin(t / 5 + idx)) : 1;
        return (
          <g key={`sig${idx}`} transform={`translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`} opacity={fade * flick}>
            <Glow x={0} y={0} r={42} kind={idx % 2 ? 'cool' : 'warm'} o={0.7} />
            <circle cx={0} cy={0} r={8.5 * hs} fill={idx % 2 ? PALETTE.cyan : PALETTE.gold} stroke={LINE_DARK} strokeWidth={2.8} />
          </g>
        );
      })}

      {/* Axon terminal end buds */}
      <g transform={`translate(${axonEndX} ${axonEndY})`}>
        {[-32, 0, 32].map((dy, i) => (
          <g key={i}>
            <path d={`M 0 0 Q -25 ${dy * 0.6} -50 ${dy}`} fill="none" stroke={LINE_DARK} strokeWidth={9} strokeLinecap="round" />
            <path d={`M 0 0 Q -25 ${dy * 0.6} -50 ${dy}`} fill="none" stroke="#3B72B3" strokeWidth={4} strokeLinecap="round" />
            <circle
              cx={-52}
              cy={dy}
              r={9}
              fill={dimFactor < 0.7 ? '#3B486B' : PALETTE.gold}
              stroke={LINE_DARK}
              strokeWidth={3.5}
              opacity={dimFactor}
            />
          </g>
        ))}
      </g>

      {/* Branching dendrites */}
      {dendrites.map((d, i) => (
        <g key={`den${i}`}>
          <path d={d} fill="none" stroke={LINE_DARK} strokeWidth={13} strokeLinecap="round" />
          <path d={d} fill="none" stroke="#3A6FB0" strokeWidth={6} strokeLinecap="round" />
        </g>
      ))}

      {/* Hero neuron soma */}
      <g transform={`translate(${somaX} ${somaY})`}>
        <Glow x={0} y={0} r={190 * hs} kind="cool" o={0.55} />
        <path
          d={`M 0 ${-64 * hs} C ${46 * hs} ${-62 * hs} ${74 * hs} ${-24 * hs} ${66 * hs} ${18 * hs} C ${58 * hs} ${56 * hs} ${24 * hs} ${74 * hs} ${-16 * hs} ${64 * hs} C ${-56 * hs} ${54 * hs} ${-76 * hs} ${12 * hs} ${-62 * hs} ${-28 * hs} C ${-48 * hs} ${-58 * hs} ${-26 * hs} ${-65 * hs} 0 ${-64 * hs} Z`}
          fill="#22457A"
          stroke={LINE_DARK}
          strokeWidth={4.2}
        />
        <circle
          cx={0}
          cy={0}
          r={(24 + 2.2 * Math.sin(t / 14)) * hs}
          fill={PALETTE.sky}
          stroke={LINE_DARK}
          strokeWidth={3.5}
          opacity={0.85}
        />
        <circle cx={-7 * hs} cy={-7 * hs} r={7 * hs} fill="#FFFFFF" opacity={0.65} />
      </g>

      <SetFloor ground={ground} fill="#0D1126" rim="#8EBFFF" W={W} />
      <SetAtmosphere
        id={id}
        t={t}
        W={W}
        ground={ground}
        seed={m.seed}
        lights={[
          [somaX, somaY, 440],
          [axonEndX, axonEndY, 300],
        ]}
        veil={m.veil}
      />
    </g>
  );
};

/* ------------------------------------------------------------------ 4. genefilm */
export const GenefilmSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const m = parseSetMeta(id, sp, 404);
  const { vert, hx, hs, lx } = heroLayout(W, H, ground);
  const stripY = vert ? ground - 430 : ground - 310;
  const deskY = ground;

  if (layer === 'far') {
    return (
      <g>
        <DarkBackdrop
          id={id}
          W={W}
          H={H}
          ground={ground}
          t={t}
          seed={m.seed}
          topColor="#080614"
          midColor="#110E25"
          horizonColor="#1E173C"
          starsN={45}
        />
        <Cone d={`M ${W * 0.15} -100 L ${W * 0.3} -100 L ${hx + 240} ${ground} L ${hx - 320} ${ground} Z`} o={0.14} />
      </g>
    );
  }

  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} color="#090713" kind="reels" t={t} seed={m.seed} />;
  }

  const frameW = 96;
  const scroll = (t * 1.9) % frameW;
  const numFrames = Math.ceil((W + 400) / frameW) + 2;

  return (
    <g>
      {/* Back tonal plane: dark studio structural uprights */}
      {[0.18, 0.48, 0.82].map((rx, i) => (
        <rect key={i} x={W * rx - 14} y={vert ? 660 : 230} width={28} height={ground - (vert ? 660 : 230)} fill="#15122C" opacity={0.6} />
      ))}

      {/* Moving DNA double-helix celluloid film strip running across upper-mid stage */}
      <g transform={`translate(0 ${stripY})`}>
        <rect x={-400} y={-56} width={W + 800} height={112} fill="#141129" stroke={LINE_DARK} strokeWidth={4} />
        {Array.from({ length: numFrames }).map((_, i) => {
          const fx = -200 + i * frameW - scroll;
          const isIntron = (i + Math.floor((t * 1.9) / frameW)) % 3 === 1;
          return (
            <g key={i} transform={`translate(${fx.toFixed(1)} 0)`}>
              {/* Sprocket holes top & bottom */}
              <rect x={10} y={-48} width={16} height={10} rx={2} fill="#080614" />
              <rect x={54} y={-48} width={16} height={10} rx={2} fill="#080614" />
              <rect x={10} y={38} width={16} height={10} rx={2} fill="#080614" />
              <rect x={54} y={38} width={16} height={10} rx={2} fill="#080614" />
              {/* Film frame cell */}
              <rect
                x={6}
                y={-32}
                width={82}
                height={64}
                rx={5}
                fill={isIntron ? '#2D2118' : '#152542'}
                stroke={isIntron ? PALETTE.gold : PALETTE.sky}
                strokeWidth={2.5}
              />
              {/* Mini helix inside each cell */}
              <path
                d="M 16 -16 Q 47 16 78 -16 M 16 16 Q 47 -16 78 16"
                fill="none"
                stroke={isIntron ? PALETTE.gold : PALETTE.sky}
                strokeWidth={3.2}
                strokeLinecap="round"
              />
            </g>
          );
        })}
      </g>

      {/* Luminous copied RNA ribbon peeling downward toward the editing desk */}
      <path
        d={`M ${hx - 140 * hs} ${stripY + 56} C ${hx - 110 * hs} ${stripY + 140} ${hx - 40 * hs} ${deskY - 190} ${hx + 160 * hs} ${deskY - 145}`}
        fill="none"
        stroke={LINE_DARK}
        strokeWidth={14}
        strokeLinecap="round"
      />
      <path
        d={`M ${hx - 140 * hs} ${stripY + 56} C ${hx - 110 * hs} ${stripY + 140} ${hx - 40 * hs} ${deskY - 190} ${hx + 160 * hs} ${deskY - 145}`}
        fill="none"
        stroke={PALETTE.gold}
        strokeWidth={6}
        strokeLinecap="round"
      />

      {/* Right editing desk & lightbox splicer */}
      <g transform={`translate(${hx} ${deskY}) scale(${hs})`}>
        <Glow x={0} y={-155} r={220} kind="warm" o={0.46} />
        <rect x={-160} y={-125} width={320} height={26} rx={6} fill="#252042" stroke={LINE_DARK} strokeWidth={4} />
        <rect x={-135} y={-99} width={22} height={99} fill="#191530" stroke={LINE_DARK} strokeWidth={3.8} />
        <rect x={113} y={-99} width={22} height={99} fill="#191530" stroke={LINE_DARK} strokeWidth={3.8} />
        {/* Glowing lightbox window */}
        <rect x={-95} y={-138} width={190} height={18} rx={4} fill={PALETTE.gold} opacity={0.85} stroke={LINE_DARK} strokeWidth={3} />
        {/* Editing scissors hovering and cutting intron junction */}
        <g transform="translate(-10 -195) rotate(-18)">
          <ScissorsProp t={t} popIn={false} />
        </g>
      </g>

      {/* Left stacked film canisters */}
      <g transform={`translate(${lx} ${ground})`}>
        <rect x={-48} y={-32} width={96} height={32} rx={6} fill="#1F2847" stroke={LINE_DARK} strokeWidth={3.8} />
        <rect x={-42} y={-62} width={84} height={30} rx={6} fill="#28355E" stroke={LINE_DARK} strokeWidth={3.8} />
        <circle cx={0} cy={-95} r={28} fill="#1B213D" stroke={LINE_DARK} strokeWidth={4} />
        <circle cx={0} cy={-95} r={10} fill={PALETTE.gold} />
      </g>

      <SetFloor ground={ground} fill="#131024" rim="#D5DCF0" W={W} />
      <SetAtmosphere
        id={id}
        t={t}
        W={W}
        ground={ground}
        seed={m.seed}
        lights={[
          [hx, ground - 170, 420],
          [W * 0.45, stripY, 380],
        ]}
        veil={m.veil}
      />
    </g>
  );
};

/* ------------------------------------------------------------------ 5. intronbin */
export const IntronbinSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const m = parseSetMeta(id, sp, 505);
  const { vert, hx, hs, lx } = heroLayout(W, H, ground);
  const binX = hx;

  if (layer === 'far') {
    return (
      <g>
        <DarkBackdrop
          id={id}
          W={W}
          H={H}
          ground={ground}
          t={t}
          seed={m.seed}
          topColor="#080614"
          midColor="#110C22"
          horizonColor="#1D1633"
          starsN={40}
        />
        <Glow x={binX} y={ground - 260} r={340} kind="warm" o={0.32} />
      </g>
    );
  }

  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} color="#090714" kind="reels" t={t} seed={m.seed} />;
  }

  const riseH = vert ? 410 : 320;

  return (
    <g>
      {/* Back tonal plane: studio wall dado & warm hanging worklamp */}
      <rect x={-400} y={ground - 260} width={W + 800} height={260} fill="#130E24" opacity={0.7} />
      <g transform={`translate(${binX} ${vert ? ground - 590 : 210})`}>
        <Cone d="M -24 0 L 24 0 L 260 540 L -260 540 Z" o={0.22} />
        <path d="M -38 0 L 38 0 L 26 -24 L -26 -24 Z" fill="#231D3D" stroke={LINE_DARK} strokeWidth={3.5} />
        <Glow x={0} y={6} r={95} kind="warm" o={0.6} />
      </g>

      {/* Cutting room floor bin & overflowing discarded intron scraps */}
      <g transform={`translate(${binX} ${ground}) scale(${hs})`}>
        <Glow x={0} y={-90} r={220} kind="warm" o={0.42} />
        {/* Discarded glowing film loops around base */}
        {[-125, -80, 95, 138].map((ox, i) => (
          <path
            key={`pile${i}`}
            d={`M ${ox - 28} -4 Q ${ox} ${-38 - (i % 2) * 14} ${ox + 30} -4`}
            fill="#282038"
            stroke={LINE_DARK}
            strokeWidth={3.5}
          />
        ))}
        {/* Overflowing ribbons poking out top of bin */}
        {[-48, -14, 24, 52].map((ox, i) => (
          <path
            key={`top${i}`}
            d={`M ${ox} -160 Q ${ox + (i % 2 ? 22 : -22)} -215 ${ox + (i % 2 ? -10 : 12)} -235`}
            fill="none"
            stroke={PALETTE.gold}
            strokeWidth={8}
            strokeLinecap="round"
            opacity={0.78}
          />
        ))}
        {/* Bin body with slotted ribs */}
        <polygon
          points="-92,-165 92,-165 72,0 -72,0"
          fill="#1B1933"
          stroke={LINE_DARK}
          strokeWidth={4.2}
          strokeLinejoin="round"
        />
        {[-44, 0, 44].map((rx, i) => (
          <line key={i} x1={rx} y1={-142} x2={rx * 0.78} y2={-18} stroke="#0B0918" strokeWidth={8} strokeLinecap="round" />
        ))}
        <rect x={-100} y={-174} width={200} height={16} rx={6} fill="#2A274A" stroke={LINE_DARK} strokeWidth={3.8} />
      </g>

      {/* Scraps rising and whispering gold upward */}
      {Array.from({ length: 9 }).map((_, i) => {
        const prog = ((t * 0.0055 + rnd(m.seed, i)) % 1);
        const rx = binX + (rnd(m.seed + 2, i) - 0.5) * 230 * hs + Math.sin(t / 14 + i * 1.4) * 22;
        const ry = ground - 165 * hs - prog * riseH;
        const fade = Math.sin(prog * Math.PI);
        const rot = Math.sin(t / 16 + i * 2) * 24;
        return (
          <g key={`up${i}`} transform={`translate(${rx.toFixed(1)} ${ry.toFixed(1)}) rotate(${rot.toFixed(1)})`} opacity={fade}>
            <Glow x={0} y={0} r={34} kind="warm" o={0.4} />
            <rect x={-15} y={-8} width={30} height={16} rx={3} fill={PALETTE.gold} stroke={LINE_DARK} strokeWidth={3} />
            <line x1={-9} y1={0} x2={9} y2={0} stroke={LINE_DARK} strokeWidth={2} />
          </g>
        );
      })}

      {/* Left whisper scrap on cutting room floor */}
      <g transform={`translate(${lx} ${ground})`}>
        <path d="M -36 -4 Q -10 -28 24 -8 Q 42 0 56 -14" fill="none" stroke={LINE_DARK} strokeWidth={10} strokeLinecap="round" />
        <path d="M -36 -4 Q -10 -28 24 -8 Q 42 0 56 -14" fill="none" stroke={PALETTE.gold} strokeWidth={4.5} strokeLinecap="round" />
      </g>

      <SetFloor ground={ground} fill="#141026" rim="#D5DCF0" W={W} />
      <SetAtmosphere
        id={id}
        t={t}
        W={W}
        ground={ground}
        seed={m.seed}
        lights={[
          [binX, ground - 230, 440],
          [W * 0.44, ground - 140, 260],
        ]}
        veil={m.veil}
      />
    </g>
  );
};

/* ------------------------------------------------------------------ 6. repeatloop */
export const RepeatloopSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const m = parseSetMeta(id, sp, 606);
  const { vert, hx, hs } = heroLayout(W, H, ground);
  const strandY = vert ? ground - 400 : ground - 275;
  const loopCenterX = vert ? W * 0.65 : W * 0.72;
  const pulse = 1 + 0.045 * Math.sin(t / 13);

  if (layer === 'far') {
    return (
      <g>
        <DarkBackdrop
          id={id}
          W={W}
          H={H}
          ground={ground}
          t={t}
          seed={m.seed}
          topColor="#080614"
          midColor="#0E132C"
          horizonColor="#192045"
          starsN={85}
        />
        <Glow x={loopCenterX} y={strandY} r={340} kind={m.alert ? 'red' : 'warm'} o={0.34} />
      </g>
    );
  }

  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} color="#0A0E22" kind="bulbs" t={t} seed={m.seed} />;
  }

  const loopW = 190 * hs;
  const leftJoin = loopCenterX - loopW;
  const rightJoin = loopCenterX + loopW * 0.9;

  return (
    <g>
      {/* Back tonal plane: faint genetic band bars */}
      {[0, 1, 2].map((b) => (
        <rect
          key={b}
          x={-200}
          y={strandY - 120 + b * 95}
          width={W + 400}
          height={16}
          fill="#1A244A"
          opacity={0.32}
        />
      ))}

      {/* Main horizontal sky-blue DNA duplex flanking left and right */}
      <g>
        {/* Top DNA strand arching up around the R-loop bubble */}
        <path
          d={`M -300 ${strandY - 18} L ${leftJoin} ${strandY - 18} Q ${loopCenterX} ${strandY - 150 * hs * pulse} ${rightJoin} ${strandY - 18} L ${W + 300} ${strandY - 18}`}
          fill="none"
          stroke={LINE_DARK}
          strokeWidth={14}
          strokeLinecap="round"
        />
        <path
          d={`M -300 ${strandY - 18} L ${leftJoin} ${strandY - 18} Q ${loopCenterX} ${strandY - 150 * hs * pulse} ${rightJoin} ${strandY - 18} L ${W + 300} ${strandY - 18}`}
          fill="none"
          stroke={PALETTE.sky}
          strokeWidth={6.5}
          strokeLinecap="round"
        />

        {/* Bottom DNA template strand */}
        <path
          d={`M -300 ${strandY + 18} L ${W + 300} ${strandY + 18}`}
          fill="none"
          stroke={LINE_DARK}
          strokeWidth={14}
        />
        <path
          d={`M -300 ${strandY + 18} L ${W + 300} ${strandY + 18}`}
          fill="none"
          stroke="#4E94E4"
          strokeWidth={6.5}
        />

        {/* Rungs outside the R-loop bubble */}
        {Array.from({ length: 18 }).map((_, i) => {
          const rx = -120 + i * 130;
          if (rx > leftJoin - 20 && rx < rightJoin + 20) return null;
          return <line key={i} x1={rx} y1={strandY - 15} x2={rx} y2={strandY + 15} stroke={PALETTE.sky} strokeWidth={4} opacity={0.55} />;
        })}
      </g>

      {/* Fused RNA strand looping back and locking onto DNA */}
      <g>
        <Glow x={loopCenterX} y={strandY + 20} r={195 * hs * pulse} kind="red" o={0.45} />
        <path
          d={`M ${rightJoin + 95 * hs} ${strandY + 125 * hs} C ${rightJoin + 40 * hs} ${strandY + 135 * hs} ${rightJoin - 15 * hs} ${strandY + 42} ${rightJoin - 25 * hs} ${strandY + 28} L ${leftJoin + 20 * hs} ${strandY + 28} C ${leftJoin - 45 * hs} ${strandY + 28} ${leftJoin - 40 * hs} ${strandY + 100 * hs} ${loopCenterX} ${strandY + 95 * hs}`}
          fill="none"
          stroke={LINE_DARK}
          strokeWidth={15}
          strokeLinecap="round"
        />
        <path
          d={`M ${rightJoin + 95 * hs} ${strandY + 125 * hs} C ${rightJoin + 40 * hs} ${strandY + 135 * hs} ${rightJoin - 15 * hs} ${strandY + 42} ${rightJoin - 25 * hs} ${strandY + 28} L ${leftJoin + 20 * hs} ${strandY + 28} C ${leftJoin - 45 * hs} ${strandY + 28} ${leftJoin - 40 * hs} ${strandY + 100 * hs} ${loopCenterX} ${strandY + 95 * hs}`}
          fill="none"
          stroke={BLOOD_PALETTE.crimsonBright}
          strokeWidth={7}
          strokeLinecap="round"
        />

        {/* Repeat blocks highlighted in gold pulsing sequentially along the fused knot */}
        {[0, 1, 2, 3, 4].map((b) => {
          const bx = leftJoin + 32 * hs + b * 60 * hs;
          const bPulse = 0.72 + 0.28 * Math.sin(t / 10 - b * 0.75);
          return (
            <g key={`rep${b}`} transform={`translate(${bx} ${strandY + 23})`} opacity={bPulse}>
              <rect
                x={-22 * hs}
                y={-15 * hs}
                width={44 * hs}
                height={30 * hs}
                rx={6}
                fill={PALETTE.gold}
                stroke={LINE_DARK}
                strokeWidth={3.8}
              />
              <line x1={-11 * hs} y1={-4 * hs} x2={11 * hs} y2={-4 * hs} stroke={LINE_DARK} strokeWidth={2.5} />
              <line x1={-11 * hs} y1={5 * hs} x2={11 * hs} y2={5 * hs} stroke={LINE_DARK} strokeWidth={2.5} />
            </g>
          );
        })}

        {/* Central knot ring glow */}
        <circle
          cx={hx - 40 * hs}
          cy={strandY + 23}
          r={34 * hs * pulse}
          fill="none"
          stroke={PALETTE.orange}
          strokeWidth={3.5}
          opacity={0.7}
        />
      </g>

      <SetFloor ground={ground} fill="#0E1228" rim="#94C5FF" W={W} />
      <SetAtmosphere
        id={id}
        t={t}
        W={W}
        ground={ground}
        seed={m.seed}
        lights={[
          [loopCenterX, strandY, 460],
          [W * 0.42, ground - 150, 290],
        ]}
        veil={m.veil}
      />
    </g>
  );
};

/* ------------------------------------------------------------------ 7. guardroom */
export const GuardroomSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const m = parseSetMeta(id, sp, 707);
  const { vert, hx, hs, lx } = heroLayout(W, H, ground);
  const isUnprotected = m.shotNum === 124 || m.damage > 0.45 || m.guard < 0.5;
  const gateLift = isUnprotected ? 75 + 10 * Math.sin(t / 12) : 0;

  if (layer === 'far') {
    return (
      <g>
        <DarkBackdrop
          id={id}
          W={W}
          H={H}
          ground={ground}
          t={t}
          seed={m.seed}
          topColor="#080614"
          midColor="#11102B"
          horizonColor="#1D1B44"
          starsN={36}
          rays={{ x: hx, y: ground - 340, color: isUnprotected ? '#FF9A7A' : '#A6D2FF', o: 0.1 }}
        />
      </g>
    );
  }

  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} color="#090818" kind="pillars" t={t} seed={m.seed} />;
  }

  const lampBlink = 0.5 + 0.5 * Math.sin(t / 8);

  return (
    <g>
      {/* Back tonal plane: dark armored guard vault arch */}
      <path
        d={`M ${hx - 240 * hs} ${ground} L ${hx - 240 * hs} ${ground - 330 * hs} Q ${hx} ${ground - 430 * hs} ${hx + 240 * hs} ${ground - 330 * hs} L ${hx + 240 * hs} ${ground} Z`}
        fill="#171735"
        stroke={LINE_DARK}
        strokeWidth={4}
      />

      {/* Guard post vault & containment gate over intron scraps */}
      <g transform={`translate(${hx} ${ground}) scale(${hs})`}>
        {/* Intron repeat scraps inside vault chamber */}
        {[-90, -45, 0, 45, 90].map((rx, i) => {
          const flare = isUnprotected ? Math.abs(Math.sin(t / 10 + i)) * 22 : 0;
          return (
            <rect
              key={`gs${i}`}
              x={rx - 18}
              y={-38 - flare}
              width={36}
              height={22}
              rx={5}
              fill={isUnprotected ? PALETTE.orange : PALETTE.gold}
              stroke={LINE_DARK}
              strokeWidth={3.5}
              opacity={isUnprotected ? 0.95 : 0.6}
            />
          );
        })}

        {/* Containment laser / steel guard gate keeping repeats down */}
        <g transform={`translate(0 ${-gateLift})`}>
          <rect x={-145} y={-155} width={290} height={18} rx={6} fill="#252E58" stroke={LINE_DARK} strokeWidth={4} />
          {[-110, -55, 0, 55, 110].map((bx, i) => (
            <line key={i} x1={bx} y1={-137} x2={bx} y2={-6} stroke="#36467A" strokeWidth={8} strokeLinecap="round" />
          ))}
          <line
            x1={-140}
            y1={-76}
            x2={140}
            y2={-76}
            stroke={isUnprotected ? PALETTE.red : PALETTE.cyan}
            strokeWidth={4}
            opacity={isUnprotected ? lampBlink : 0.8}
          />
        </g>

        {/* Protective shield cone & SFPQ shield emblem */}
        <Cone d="M -30 -255 L 30 -255 L 175 0 L -175 0 Z" o={isUnprotected ? 0.08 : 0.24} />
        <g transform={`translate(0 ${vert ? -285 : -275}) scale(1.38)`}>
          <ShieldProp t={t} label="SFPQ" damage={isUnprotected ? 0.75 : 0} popIn={false} />
        </g>
      </g>

      {/* Left secondary suspect terminal (TDP-43 / FUS dimmed) */}
      <g transform={`translate(${lx} ${ground})`}>
        <rect x={-42} y={-148} width={84} height={148} rx={10} fill="#181933" stroke={LINE_DARK} strokeWidth={4} />
        <rect x={-28} y={-130} width={56} height={42} rx={6} fill="#101226" stroke="#39446B" strokeWidth={2.5} />
        <circle cx={-12} cy={-66} r={6} fill={PALETTE.sky} opacity={0.35 + 0.25 * lampBlink} />
        <circle cx={12} cy={-66} r={6} fill={isUnprotected ? PALETTE.red : PALETTE.gold} opacity={lampBlink} />
        <BrandLabel x={0} y={-104} t={t} text="GUARD" size={14} color={PALETTE.sky} />
      </g>

      <SetFloor ground={ground} fill="#111026" rim="#A8C4FF" W={W} />
      <SetAtmosphere
        id={id}
        t={t}
        W={W}
        ground={ground}
        seed={m.seed}
        lights={[
          [hx, ground - 260, 440],
          [lx, ground - 110, 220],
        ]}
        veil={m.veil}
      />
    </g>
  );
};
