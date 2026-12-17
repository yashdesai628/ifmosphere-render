import React from 'react';
import { clamp, easeOut, rnd } from '../../engine/anim';
import { Glow, Cone } from '../../engine/light';
import { Rays } from '../../engine/kit';
import { BrandLabel, PALETTE } from '../../brand';
import type { SetProps } from './render';
import { ClueCardProp, DropletProp } from './props';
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

/* ------------------------------------------------------------------ 8. lab */
export const LabSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const m = parseSetMeta(id, sp, 808);
  const { vert, hx, hs, lx } = heroLayout(W, H, ground);
  const screenY = vert ? ground - 455 : ground - 325;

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
          midColor="#0D142B"
          horizonColor="#182246"
          starsN={65}
        />
        {/* Tall dark research lab window mullions */}
        {[0.16, 0.38, 0.62, 0.84].map((rx, i) => (
          <rect
            key={i}
            x={W * rx - 8}
            y={vert ? 640 : 220}
            width={16}
            height={ground - (vert ? 640 : 220)}
            fill="#0A0D1D"
            opacity={0.75}
          />
        ))}
      </g>
    );
  }

  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} color="#090C1B" kind="pillars" t={t} seed={m.seed} />;
  }

  return (
    <g>
      {/* Back tonal plane: lab wall backsplash & signature monitor panel */}
      <rect x={-300} y={ground - 210} width={W + 600} height={210} fill="#121833" opacity={0.72} />

      {/* Wall monitor displaying signature bars */}
      <g transform={`translate(${hx - 20 * hs} ${screenY}) scale(${hs})`}>
        <Glow x={0} y={0} r={190} kind="cool" o={0.38} />
        <rect x={-135} y={-76} width={270} height={152} rx={14} fill="#0F142B" stroke={LINE_DARK} strokeWidth={4.2} />
        <rect x={-118} y={-58} width={236} height={116} rx={8} fill="#0A0E1F" stroke="#2D4273" strokeWidth={2.5} />
        {/* Animated signature spectrum bars */}
        {Array.from({ length: 12 }).map((_, i) => {
          const bh = 22 + 52 * (0.5 + 0.5 * Math.sin(t / 12 + i * 0.65 + m.shotNum * 0.3));
          const isHigh = i % 3 === 1;
          return (
            <rect
              key={i}
              x={-102 + i * 18}
              y={44 - bh}
              width={11}
              height={bh}
              rx={3}
              fill={isHigh ? PALETTE.gold : PALETTE.sky}
              opacity={0.88}
            />
          );
        })}
      </g>

      {/* Main right lab bench: microscope, stem cell petri dishes, sample tubes */}
      <g transform={`translate(${hx} ${ground}) scale(${hs})`}>
        <rect x={-170} y={-116} width={340} height={22} rx={5} fill="#252D52" stroke={LINE_DARK} strokeWidth={4} />
        <rect x={-145} y={-94} width={24} height={94} fill="#171C36" stroke={LINE_DARK} strokeWidth={3.8} />
        <rect x={121} y={-94} width={24} height={94} fill="#171C36" stroke={LINE_DARK} strokeWidth={3.8} />

        {/* Microscope */}
        <g transform="translate(-85 -116)">
          <rect x={-26} y={-14} width={52} height={14} rx={4} fill="#36467A" stroke={LINE_DARK} strokeWidth={3.5} />
          <path d="M 10 -14 C 24 -42 20 -78 -4 -92" fill="none" stroke={LINE_DARK} strokeWidth={13} strokeLinecap="round" />
          <path d="M 10 -14 C 24 -42 20 -78 -4 -92" fill="none" stroke="#85A5DE" strokeWidth={6.5} strokeLinecap="round" />
          <rect x={-18} y={-104} width={16} height={46} rx={4} transform="rotate(-18 -10 -80)" fill="#C6D6F2" stroke={LINE_DARK} strokeWidth={3.5} />
          <Glow x={-12} y={-32} r={45} kind="cool" o={0.55} />
          <rect x={-28} y={-38} width={32} height={6} rx={2} fill={PALETTE.cyan} />
        </g>

        {/* Stem cell petri dish pair with gentle surface wave */}
        {[0, 1].map((d) => {
          const rWave = 8 + 4 * Math.sin(t / 11 + d * 2);
          return (
            <g key={`dish${d}`} transform={`translate(${12 + d * 54} -124)`}>
              <ellipse cx={0} cy={0} rx={22} ry={8} fill="#1C3A5E" stroke={LINE_DARK} strokeWidth={3.2} />
              <ellipse cx={0} cy={-2} rx={rWave} ry={3.2} fill="none" stroke={PALETTE.gold} strokeWidth={2} opacity={0.8} />
            </g>
          );
        })}

        {/* Sample tube rack with crimson & gold tubes */}
        <g transform="translate(115 -116)">
          <rect x={-32} y={-30} width={64} height={30} rx={4} fill="#1D2342" stroke={LINE_DARK} strokeWidth={3.5} />
          {[-18, 0, 18].map((tx, i) => (
            <g key={i} transform={`translate(${tx} 0)`}>
              <rect x={-5} y={-62} width={10} height={48} rx={5} fill="#D5E4FA" opacity={0.35} stroke={LINE_DARK} strokeWidth={2.5} />
              <rect
                x={-3.5}
                y={-40 + Math.sin(t / 14 + i) * 2}
                width={7}
                height={24}
                rx={3}
                fill={i === 1 ? PALETTE.gold : BLOOD_PALETTE.crimsonBright}
              />
            </g>
          ))}
        </g>
      </g>

      {/* Left auxiliary incubator / tube stand */}
      <g transform={`translate(${lx} ${ground})`}>
        <rect x={-40} y={-110} width={80} height={110} rx={10} fill="#171E3B" stroke={LINE_DARK} strokeWidth={4} />
        <rect x={-26} y={-92} width={52} height={36} rx={6} fill="#0E142B" stroke={PALETTE.sky} strokeWidth={2.2} />
        <circle cx={-12} cy={-36} r={5} fill={PALETTE.green} opacity={0.6 + 0.4 * Math.sin(t / 8)} />
        <circle cx={12} cy={-36} r={5} fill={PALETTE.gold} opacity={0.6 + 0.4 * Math.cos(t / 9)} />
      </g>

      <SetFloor ground={ground} fill="#0F142B" rim="#9EC8FF" W={W} />
      <SetAtmosphere
        id={id}
        t={t}
        W={W}
        ground={ground}
        seed={m.seed}
        lights={[
          [hx, ground - 160, 420],
          [hx - 20 * hs, screenY, 320],
        ]}
        veil={m.veil}
      />
    </g>
  );
};

/* ------------------------------------------------------------------ 9. signature */
export const SignatureSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const m = parseSetMeta(id, sp, 909);
  const vert = H > W;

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
          midColor="#110E28"
          horizonColor="#1E173D"
          starsN={85}
        />
        <Glow x={W * 0.34} y={vert ? ground - 450 : 390} r={340} kind="cool" o={0.28} />
        <Glow x={W * 0.72} y={vert ? ground - 450 : 390} r={340} kind="red" o={0.26} />
      </g>
    );
  }

  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} color="#090715" kind="pillars" t={t} seed={m.seed} />;
  }

  // 80 glowing clue cards arranged cleanly above Pip's zone & below top text safe slot
  const cols = vert ? 10 : 16;
  const rows = vert ? 8 : 5;
  const dx = vert ? 76 : 64;
  const dy = vert ? 42 : 46;
  const centerX = vert ? W * 0.5 : W * 0.61;
  const centerY = vert ? ground - 470 : 395;
  const gridW = (cols - 1) * dx;
  const gridH = (rows - 1) * dy;

  return (
    <g>
      {/* Back tonal plane: framing telemetry rail */}
      <rect
        x={centerX - gridW / 2 - 54}
        y={centerY - gridH / 2 - 42}
        width={gridW + 108}
        height={gridH + 84}
        rx={22}
        fill="#110E25"
        stroke={LINE_DARK}
        strokeWidth={4}
        opacity={0.78}
      />

      {/* Fast vs Slow dashed glowing divider */}
      <line
        x1={centerX}
        y1={centerY - gridH / 2 - 30}
        x2={centerX}
        y2={centerY + gridH / 2 + 30}
        stroke={PALETTE.cream}
        strokeWidth={3}
        strokeDasharray="10 10"
        opacity={0.48}
      />

      {/* 80 clue cards forming a rippling signature wave */}
      {Array.from({ length: 80 }).map((_, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const wave = Math.sin(t / 13 - col * 0.42 + row * 0.3 + m.shotNum * 0.25);
        const cx = centerX - gridW / 2 + col * dx;
        const cy = centerY - gridH / 2 + row * dy + wave * 6;
        const isFastSide = col >= cols / 2;
        const active = wave > -0.25;
        const fillCol = isFastSide
          ? wave > 0.25
            ? BLOOD_PALETTE.crimsonBright
            : PALETTE.orange
          : wave > 0.25
          ? BLOOD_PALETTE.goldBright
          : PALETTE.gold;
        const scale = 0.92 + 0.14 * wave;
        return (
          <g key={idx} transform={`translate(${cx.toFixed(1)} ${cy.toFixed(1)}) scale(${scale.toFixed(2)})`} opacity={active ? 0.96 : 0.42}>
            <rect
              x={-22}
              y={-13}
              width={44}
              height={26}
              rx={5}
              fill="#17142E"
              stroke={LINE_DARK}
              strokeWidth={3.4}
            />
            <rect
              x={-20}
              y={-11}
              width={40}
              height={22}
              rx={4}
              fill="#17142E"
              stroke={fillCol}
              strokeWidth={2}
            />
            <rect x={-14} y={-5} width={28} height={4} rx={2} fill={fillCol} />
            <rect x={-14} y={2} width={16} height={3.5} rx={1.5} fill={PALETTE.sky} opacity={0.75} />
          </g>
        );
      })}

      {/* Subtle fast / slow side chips outside Pip's center */}
      <BrandLabel x={centerX - gridW * 0.28} y={centerY + gridH / 2 + 64} t={t} text="SLOWER" size={20} color={PALETTE.gold} />
      <BrandLabel x={centerX + gridW * 0.28} y={centerY + gridH / 2 + 64} t={t} text="FASTER" size={20} color={PALETTE.orange} />

      <SetFloor ground={ground} fill="#120E24" rim="#D5DCF0" W={W} />
      <SetAtmosphere
        id={id}
        t={t}
        W={W}
        ground={ground}
        seed={m.seed}
        lights={[
          [centerX, centerY, 520],
          [W * 0.45, ground - 140, 320],
        ]}
        veil={m.veil}
      />
    </g>
  );
};

/* ------------------------------------------------------------------ 10. plasma */
export const PlasmaSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const m = parseSetMeta(id, sp, 1010);
  const { vert, hx, hs, lx } = heroLayout(W, H, ground);
  const tubeH = (vert ? 450 : 380) * hs;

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
          midColor="#191322"
          horizonColor="#302119"
          starsN={40}
          bokehN={14}
        />
        <Glow x={hx} y={ground - tubeH * 0.5} r={360} kind="warm" o={0.42} />
      </g>
    );
  }

  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} color="#16101B" kind="bulbs" t={t} seed={m.seed} />;
  }

  const fluidH = tubeH * 0.78;
  const meniscusWave = Math.sin(t / 15) * 6;

  return (
    <g>
      {/* Back tonal plane: gentle curved golden fluid aura waves */}
      <path
        d={`M -300 ${ground - 220} Q ${W * 0.3} ${ground - 310} ${W * 0.65} ${ground - 240} T ${W + 300} ${ground - 280} L ${W + 300} ${ground} L -300 ${ground} Z`}
        fill="#1E1622"
        opacity={0.7}
      />

      {/* Giant translucent plasma tube on right */}
      <g transform={`translate(${hx} ${ground}) scale(${hs})`}>
        <Glow x={0} y={-fluidH * 0.55} r={240} kind="warm" o={0.5} />
        {/* Tube stand base */}
        <rect x={-95} y={-24} width={190} height={24} rx={8} fill="#252038" stroke={LINE_DARK} strokeWidth={4} />
        {/* Glass cylinder body */}
        <rect
          x={-72}
          y={-tubeH / hs}
          width={144}
          height={tubeH / hs - 20}
          rx={24}
          fill="#261D2E"
          fillOpacity={0.42}
          stroke={LINE_DARK}
          strokeWidth={4.2}
        />
        {/* Golden translucent plasma column */}
        <path
          d={`M -66 ${-fluidH / hs + meniscusWave} Q 0 ${-fluidH / hs - meniscusWave} 66 ${-fluidH / hs + meniscusWave} L 66 -26 L -66 -26 Z`}
          fill={PALETTE.gold}
          opacity={0.34}
        />
        <path
          d={`M -66 ${-fluidH / hs + meniscusWave} Q 0 ${-fluidH / hs - meniscusWave} 66 ${-fluidH / hs + meniscusWave}`}
          fill="none"
          stroke="#FFF1BA"
          strokeWidth={4}
          opacity={0.85}
        />
        {/* Glass specular rim */}
        <line x1={-50} y1={-tubeH / hs + 26} x2={-50} y2={-42} stroke="#FFF5D6" strokeWidth={5} strokeLinecap="round" opacity={0.42} />

        {/* Tiny microRNA dots drifting upward inside plasma */}
        {Array.from({ length: 22 }).map((_, i) => {
          const prog = (t * 0.0065 + rnd(m.seed, i)) % 1;
          const dx = (rnd(m.seed + 1, i) - 0.5) * 105 + Math.sin(t / 14 + i) * 9;
          const dy = -38 - prog * (fluidH / hs - 48);
          const isCyan = i % 4 === 0;
          return (
            <circle
              key={`mr${i}`}
              cx={dx}
              cy={dy}
              r={3.5 + (i % 3) * 1.4}
              fill={isCyan ? PALETTE.cyan : BLOOD_PALETTE.goldBright}
              stroke={LINE_DARK}
              strokeWidth={1.8}
              opacity={0.6 + 0.4 * Math.sin(prog * Math.PI)}
            />
          );
        })}
      </g>

      {/* Orbiting microRNA clue cards outside tube */}
      <g transform={`translate(${hx - 140 * hs} ${ground - 260 * hs}) scale(${0.65 * hs})`}>
        <ClueCardProp t={t} popIn={false} phase={0.7} />
      </g>

      {/* Left paired micro-vials */}
      <g transform={`translate(${lx} ${ground})`}>
        <rect x={-38} y={-24} width={76} height={24} rx={5} fill="#221E38" stroke={LINE_DARK} strokeWidth={3.5} />
        {[-16, 16].map((vx, i) => (
          <g key={i} transform={`translate(${vx} 0)`}>
            <rect x={-10} y={-110} width={20} height={86} rx={10} fill="#261D2E" stroke={LINE_DARK} strokeWidth={3.5} />
            <rect x={-7} y={-76} width={14} height={48} rx={7} fill={PALETTE.gold} opacity={0.6} />
          </g>
        ))}
      </g>

      <SetFloor ground={ground} fill="#181222" rim="#FFE2A0" W={W} />
      <SetAtmosphere
        id={id}
        t={t}
        W={W}
        ground={ground}
        seed={m.seed}
        lights={[
          [hx, ground - 220, 460],
          [lx, ground - 80, 220],
        ]}
        veil={m.veil}
      />
    </g>
  );
};

/* ------------------------------------------------------------------ 11. splitlab */
export const SplitlabSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const m = parseSetMeta(id, sp, 1111);
  const vert = H > W;
  const topY = vert ? 660 : 238;
  const leftX = vert ? W * 0.23 : W * 0.19;
  const rightX = vert ? W * 0.77 : W * 0.81;
  const midY = vert ? ground - 415 : ground - 275;
  const sc = vert ? 0.82 : 1.0;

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
          midColor="#0E142B"
          horizonColor="#181D3A"
          starsN={55}
        />
        <Glow x={leftX} y={midY} r={280} kind="cool" o={0.35} />
        <Glow x={rightX} y={midY} r={280} kind="red" o={0.3} />
      </g>
    );
  }

  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} color="#090816" kind="pillars" t={t} seed={m.seed} />;
  }

  return (
    <g>
      {/* Back tonal panels: left cool dish zone vs right spinal tissue zone */}
      <rect x={-300} y={topY} width={W * 0.5 + 300} height={ground - topY} fill="#0D1630" opacity={0.65} />
      <rect x={W * 0.5} y={topY} width={W * 0.5 + 300} height={ground - topY} fill="#1E0E24" opacity={0.65} />
      <line x1={W * 0.5} y1={topY} x2={W * 0.5} y2={ground} stroke={PALETTE.gold} strokeWidth={3} strokeDasharray="10 10" opacity={0.45} />

      {/* Left: Petri dish cultured neurons */}
      <g transform={`translate(${leftX} ${midY}) scale(${sc})`}>
        <Glow x={0} y={0} r={175} kind="cool" o={0.45} />
        <circle cx={0} cy={0} r={118} fill="#11264A" stroke={LINE_DARK} strokeWidth={4.5} />
        <circle cx={0} cy={0} r={104} fill="#15325E" stroke={PALETTE.sky} strokeWidth={3} opacity={0.85} />
        {/* Stylized neurons inside petri dish */}
        {[0, 1, 2].map((n) => {
          const ang = n * 2.1 + 0.3;
          const nx = Math.cos(ang) * 38;
          const ny = Math.sin(ang) * 34;
          return (
            <g key={n}>
              <line x1={nx} y1={ny} x2={-nx * 0.6} y2={-ny * 0.6} stroke={PALETTE.cyan} strokeWidth={3.5} opacity={0.75} />
              <circle cx={nx} cy={ny} r={10} fill={PALETTE.gold} stroke={LINE_DARK} strokeWidth={3} />
            </g>
          );
        })}
        <BrandLabel x={0} y={148} t={t} text="DISH" size={22} color={PALETTE.sky} />
      </g>

      {/* Right: Spinal cord tissue cross-section */}
      <g transform={`translate(${rightX} ${midY}) scale(${sc})`}>
        <Glow x={0} y={0} r={175} kind="red" o={0.42} />
        <ellipse cx={0} cy={0} rx={124} ry={96} fill="#5C1933" stroke={LINE_DARK} strokeWidth={4.5} />
        <ellipse cx={0} cy={0} rx={110} ry={82} fill="#7B2344" stroke="#E06D8C" strokeWidth={2.5} opacity={0.85} />
        {/* Stylized butterfly grey-matter horn */}
        <path
          d="M -44 -36 Q -18 -14 0 -10 Q 18 -14 44 -36 Q 58 -10 38 14 Q 56 38 34 48 Q 14 22 0 18 Q -14 22 -34 48 Q -56 38 -38 14 Q -58 -10 -44 -36 Z"
          fill="#3E0E23"
          stroke={LINE_DARK}
          strokeWidth={3.5}
          strokeLinejoin="round"
        />
        <circle cx={-26} cy={8} r={6} fill={PALETTE.gold} />
        <circle cx={26} cy={8} r={6} fill={PALETTE.gold} />
        <BrandLabel x={0} y={148} t={t} text="TISSUE" size={22} color={BLOOD_PALETTE.crimsonBright} />
      </g>

      {/* Shared gold clues crossing centre along luminous arc */}
      <path
        d={`M ${leftX} ${midY - 25} Q ${W * 0.5} ${midY - (vert ? 165 : 135)} ${rightX} ${midY - 25}`}
        fill="none"
        stroke={PALETTE.gold}
        strokeWidth={3.5}
        strokeDasharray="8 8"
        opacity={0.45}
      />
      {[0, 0.25, 0.5, 0.75].map((off, i) => {
        const u = (t * 0.0075 + off) % 1;
        const mu = 1 - u;
        const cx = mu * mu * leftX + 2 * mu * u * (W * 0.5) + u * u * rightX;
        const cy = mu * mu * (midY - 25) + 2 * mu * u * (midY - (vert ? 165 : 135)) + u * u * (midY - 25);
        return (
          <g key={`sh${i}`} transform={`translate(${cx.toFixed(1)} ${cy.toFixed(1)}) scale(${0.44 * sc})`}>
            <ClueCardProp t={t} popIn={false} phase={i} />
          </g>
        );
      })}

      <SetFloor ground={ground} fill="#111026" rim="#D5DCF0" W={W} />
      <SetAtmosphere
        id={id}
        t={t}
        W={W}
        ground={ground}
        seed={m.seed}
        lights={[
          [leftX, midY, 340],
          [rightX, midY, 340],
        ]}
        veil={m.veil}
      />
    </g>
  );
};

/* ------------------------------------------------------------------ 12. clockroom */
export const ClockroomSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const m = parseSetMeta(id, sp, 1212);
  const { vert, hx, hs, lx } = heroLayout(W, H, ground);
  const clockY = vert ? ground - 405 : ground - 275;
  const r = (vert ? 150 : 172) * hs;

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
          midColor="#110E27"
          horizonColor="#21173C"
          starsN={75}
          rays={{ x: hx, y: clockY, color: '#FFE2B0', o: 0.1 }}
        />
      </g>
    );
  }

  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} color="#090714" kind="pillars" t={t} seed={m.seed} />;
  }

  const fastAngle = t * 3.1 + m.shotNum * 25;
  const slowAngle = t * 0.42 - 50 + m.shotNum * 12;
  const pendAngle = Math.sin(t / 15) * 14;

  return (
    <g>
      {/* Back tonal plane: dark clocktower arch */}
      <path
        d={`M ${hx - r * 1.45} ${ground} L ${hx - r * 1.45} ${clockY} A ${r * 1.45} ${r * 1.45} 0 0 1 ${hx + r * 1.45} ${clockY} L ${hx + r * 1.45} ${ground} Z`}
        fill="#15122C"
        stroke={LINE_DARK}
        strokeWidth={4}
      />

      {/* Giant dual-speed clock */}
      <g transform={`translate(${hx} ${clockY})`}>
        <Glow x={0} y={0} r={r * 1.6} kind={m.fast ? 'red' : 'warm'} o={0.44} />
        {/* Swinging pendulum behind bezel */}
        <g transform={`rotate(${pendAngle})`}>
          <line x1={0} y1={0} x2={0} y2={r + 75 * hs} stroke={LINE_DARK} strokeWidth={10} />
          <line x1={0} y1={0} x2={0} y2={r + 75 * hs} stroke={PALETTE.gold} strokeWidth={4} />
          <circle cx={0} cy={r + 75 * hs} r={18 * hs} fill={PALETTE.gold} stroke={LINE_DARK} strokeWidth={4} />
        </g>

        {/* Clock outer bezel & face */}
        <circle cx={0} cy={0} r={r} fill="#181533" stroke={LINE_DARK} strokeWidth={5} />
        <circle cx={0} cy={0} r={r - 12} fill="#110E24" stroke={PALETTE.gold} strokeWidth={3.2} opacity={0.9} />

        {/* 12 hour markers */}
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * 360;
          return (
            <line
              key={i}
              x1={0}
              y1={-(r - 22)}
              x2={0}
              y2={-(r - 36)}
              transform={`rotate(${a})`}
              stroke={i % 3 === 0 ? PALETTE.gold : PALETTE.cream}
              strokeWidth={i % 3 === 0 ? 4.5 : 2.5}
              strokeLinecap="round"
            />
          );
        })}

        {/* Slow gold hand */}
        <g transform={`rotate(${slowAngle})`}>
          <line x1={0} y1={14} x2={0} y2={-r * 0.56} stroke={LINE_DARK} strokeWidth={13} strokeLinecap="round" />
          <line x1={0} y1={14} x2={0} y2={-r * 0.56} stroke={PALETTE.gold} strokeWidth={7} strokeLinecap="round" />
        </g>

        {/* Fast crimson red hand */}
        <g transform={`rotate(${fastAngle})`}>
          <line x1={0} y1={22} x2={0} y2={-r * 0.78} stroke={LINE_DARK} strokeWidth={10} strokeLinecap="round" />
          <line x1={0} y1={22} x2={0} y2={-r * 0.78} stroke={BLOOD_PALETTE.crimsonBright} strokeWidth={5} strokeLinecap="round" />
        </g>

        <circle cx={0} cy={0} r={12 * hs} fill={PALETTE.cream} stroke={LINE_DARK} strokeWidth={4} />
      </g>

      {/* Drifting calendar pages */}
      {Array.from({ length: 5 }).map((_, i) => {
        const prog = (t * 0.0045 + rnd(m.seed, i)) % 1;
        const px = (i % 2 === 0 ? lx + 25 : hx - r * 1.15) + Math.sin(t / 14 + i * 1.8) * 28;
        const py = (vert ? ground - 500 : 280) + prog * (vert ? 450 : 520);
        const rot = Math.sin(t / 16 + i) * 22;
        return (
          <g key={`cal${i}`} transform={`translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${rot.toFixed(1)})`} opacity={Math.sin(prog * Math.PI) * 0.9}>
            <rect x={-18} y={-22} width={36} height={44} rx={4} fill={PALETTE.cream} stroke={LINE_DARK} strokeWidth={3.5} />
            <rect x={-18} y={-22} width={36} height={11} rx={3} fill={BLOOD_PALETTE.crimson} stroke={LINE_DARK} strokeWidth={3} />
            <line x1={-10} y1={2} x2={10} y2={2} stroke="#38304C" strokeWidth={3} />
            <line x1={-10} y1={11} x2={6} y2={11} stroke="#38304C" strokeWidth={3} />
          </g>
        );
      })}

      {/* Left calendar desk block */}
      <g transform={`translate(${lx} ${ground})`}>
        <rect x={-34} y={-54} width={68} height={54} rx={6} fill="#1C1936" stroke={LINE_DARK} strokeWidth={4} />
        <rect x={-26} y={-44} width={52} height={14} rx={3} fill={BLOOD_PALETTE.crimson} />
      </g>

      <SetFloor ground={ground} fill="#130F24" rim="#D5DCF0" W={W} />
      <SetAtmosphere
        id={id}
        t={t}
        W={W}
        ground={ground}
        seed={m.seed}
        lights={[
          [hx, clockY, 460],
          [W * 0.45, ground - 140, 280],
        ]}
        veil={m.veil}
      />
    </g>
  );
};

/* ------------------------------------------------------------------ 13. trial */
export const TrialSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const m = parseSetMeta(id, sp, 1313);
  const { vert, hx, hs, lx } = heroLayout(W, H, ground);
  const boardY = vert ? ground - 430 : ground - 310;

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
          midColor="#0E152C"
          horizonColor="#19254A"
          starsN={45}
        />
        <Cone d={`M ${hx - 180} -80 L ${hx + 180} -80 L ${hx + 280} ${ground} L ${hx - 280} ${ground} Z`} o={0.14} />
      </g>
    );
  }

  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} color="#090D1D" kind="pillars" t={t} seed={m.seed} />;
  }

  const prog = easeOut(clamp(t / 28));

  // Sleek geometric clinic chair + abstract cohort badge (no faces, no characters)
  const ChairToken: React.FC<{ x: number; y: number; accent: string; delay: number }> = ({ x, y, accent, delay }) => {
    const pulse = 0.65 + 0.35 * Math.sin(t / 12 + delay);
    return (
      <g transform={`translate(${x} ${y})`}>
        <rect x={-18} y={-56} width={36} height={34} rx={8} fill="#1E2B4F" stroke={LINE_DARK} strokeWidth={3.5} />
        <rect x={-22} y={-28} width={44} height={14} rx={5} fill="#2A3C6B" stroke={LINE_DARK} strokeWidth={3.5} />
        <line x1={-15} y1={-14} x2={-15} y2={0} stroke={LINE_DARK} strokeWidth={5} />
        <line x1={15} y1={-14} x2={15} y2={0} stroke={LINE_DARK} strokeWidth={5} />
        <circle cx={0} cy={-74} r={7} fill={accent} stroke={LINE_DARK} strokeWidth={2.5} opacity={pulse} />
      </g>
    );
  };

  return (
    <g>
      {/* Back tonal plane: clinic architectural wall band */}
      <rect x={-300} y={ground - 220} width={W + 600} height={220} fill="#121A36" opacity={0.68} />

      {/* Care planning board */}
      <g transform={`translate(${hx} ${boardY}) scale(${hs})`}>
        <Glow x={0} y={0} r={220} kind="cool" o={0.36} />
        <rect x={-155} y={-88} width={310} height={176} rx={16} fill="#101833" stroke={LINE_DARK} strokeWidth={4.2} />
        <rect x={-140} y={-72} width={280} height={144} rx={10} fill="#0A1024" stroke="#2F467A" strokeWidth={2.5} />
        {/* Two cohort pace curves */}
        <path
          d="M -115 44 Q -30 30 115 -42"
          fill="none"
          stroke={PALETTE.orange}
          strokeWidth={5}
          strokeLinecap="round"
          strokeDasharray={300}
          strokeDashoffset={300 * (1 - prog)}
        />
        <path
          d="M -115 44 Q -10 42 115 10"
          fill="none"
          stroke={PALETTE.sky}
          strokeWidth={5}
          strokeLinecap="round"
          strokeDasharray={300}
          strokeDashoffset={300 * (1 - prog)}
        />
        <BrandLabel x={-64} y={-44} t={t} text="PACE A" size={16} color={PALETTE.orange} />
        <BrandLabel x={64} y={-44} t={t} text="PACE B" size={16} color={PALETTE.sky} />
      </g>

      {/* Grouped abstract patient chairs by pace */}
      <g transform={`translate(${hx} ${ground}) scale(${hs})`}>
        {[-125, -75, -25].map((cx, i) => (
          <ChairToken key={`fa${i}`} x={cx} y={0} accent={PALETTE.orange} delay={i * 0.9} />
        ))}
        {[35, 85, 135].map((cx, i) => (
          <ChairToken key={`sl${i}`} x={cx} y={0} accent={PALETTE.sky} delay={i * 0.9 + 2} />
        ))}
      </g>

      {/* Left clinic data podium */}
      <g transform={`translate(${lx} ${ground})`}>
        <rect x={-32} y={-104} width={64} height={104} rx={8} fill="#182242" stroke={LINE_DARK} strokeWidth={4} />
        <rect x={-20} y={-88} width={40} height={26} rx={4} fill={PALETTE.gold} opacity={0.78} />
      </g>

      <SetFloor ground={ground} fill="#10162E" rim="#9EC8FF" W={W} />
      <SetAtmosphere
        id={id}
        t={t}
        W={W}
        ground={ground}
        seed={m.seed}
        lights={[
          [hx, boardY, 400],
          [hx, ground - 80, 320],
        ]}
        veil={m.veil}
      />
    </g>
  );
};

/* ------------------------------------------------------------------ 14. bigpic */
export const BigpicSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const m = parseSetMeta(id, sp, 1414);
  const { vert, hx, hs, lx } = heroLayout(W, H, ground);
  const centerY = vert ? ground - 405 : ground - 275;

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
          midColor="#0D122C"
          horizonColor="#1E2852"
          starsN={110}
          rays={{ x: hx, y: centerY, color: '#FFE4A8', o: 0.14 }}
        />
        {/* Curved Earth-night horizon glow arc */}
        <ellipse cx={W * 0.5} cy={ground + 680} rx={W * 0.95} ry={780} fill="#0B132B" stroke="#5EA4FF" strokeWidth={4} opacity={0.62} />
        {/* Abstract luminous vertical constellation aura (no face/body) */}
        <Glow x={W * 0.5} y={ground - 260} r={340} kind="cool" o={0.22} />
      </g>
    );
  }

  if (layer === 'near') {
    return <EdgeSilhouettes W={W} H={H} ground={ground} color="#080A18" kind="pillars" t={t} seed={m.seed} />;
  }

  const r = (vert ? 150 : 172) * hs;
  const handFast = t * 1.9;
  const handSlow = t * 0.35 - 35;

  return (
    <g>
      {/* Back tonal plane: cosmic starry constellation lines */}
      <g stroke="#293B70" strokeWidth={2.5} opacity={0.45}>
        <line x1={lx} y1={ground - 120} x2={hx} y2={centerY} />
        <line x1={hx} y1={centerY} x2={W + 200} y2={centerY - 120} />
      </g>

      {/* Combined blood drop, neuron arc, and clock halo */}
      <g transform={`translate(${hx} ${centerY})`}>
        <Rays x={0} y={0} t={t} color="#FFE2B0" o={0.14} len={760} />
        <Glow x={0} y={0} r={r * 1.65} kind="warm" o={0.45} />

        {/* Clock halo ring + twin hands */}
        <circle cx={0} cy={0} r={r} fill="none" stroke={LINE_DARK} strokeWidth={12} />
        <circle cx={0} cy={0} r={r} fill="none" stroke={PALETTE.gold} strokeWidth={4.5} opacity={0.85} />
        {Array.from({ length: 12 }).map((_, i) => (
          <circle
            key={`tk${i}`}
            cx={Math.cos((i / 12) * Math.PI * 2) * r}
            cy={Math.sin((i / 12) * Math.PI * 2) * r}
            r={5.5 * hs}
            fill={i % 3 === 0 ? PALETTE.gold : PALETTE.sky}
            stroke={LINE_DARK}
            strokeWidth={2.5}
          />
        ))}
        <line x1={0} y1={0} x2={0} y2={-r * 0.85} transform={`rotate(${handSlow})`} stroke={PALETTE.gold} strokeWidth={5} strokeLinecap="round" opacity={0.72} />
        <line x1={0} y1={0} x2={0} y2={-r * 0.92} transform={`rotate(${handFast})`} stroke={BLOOD_PALETTE.crimsonBright} strokeWidth={4} strokeLinecap="round" opacity={0.78} />

        {/* Branching neuron constellation curving around the upper-left arc */}
        <path
          d={`M ${-r * 0.85} ${-r * 0.35} Q ${-r * 0.45} ${-r * 0.95} ${r * 0.25} ${-r * 0.85}`}
          fill="none"
          stroke={PALETTE.sky}
          strokeWidth={5}
          strokeLinecap="round"
        />
        <circle cx={-r * 0.65} cy={-r * 0.68} r={14 * hs} fill={PALETTE.sky} stroke={LINE_DARK} strokeWidth={3.5} />
        <circle cx={r * 0.25} cy={-r * 0.85} r={8 * hs} fill={PALETTE.cyan} stroke={LINE_DARK} strokeWidth={3} />

        {/* Central luminous blood droplet */}
        <DropletProp t={t} size={1.25 * hs} glow={0.72} id={`${id}big`} popIn={false} />
      </g>

      {/* Left floating clue cards rising toward the cosmos */}
      <g transform={`translate(${lx} ${ground - 135}) scale(${0.72 * hs})`}>
        <ClueCardProp t={t} n={80} popIn={false} phase={0.4} />
      </g>

      <SetFloor ground={ground} fill="#0D1126" rim="#B8D4FF" W={W} />
      <SetAtmosphere
        id={id}
        t={t}
        W={W}
        ground={ground}
        seed={m.seed}
        lights={[
          [hx, centerY, 480],
          [W * 0.46, ground - 150, 320],
        ]}
        veil={m.veil}
      />
    </g>
  );
};
