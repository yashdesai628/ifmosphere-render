import React from 'react';
import { clamp, lerp, easeInOut, easeOut, rnd } from '../../engine/anim';
import { NightSky, Stars } from '../../engine/kit';
import type { SetProps } from './render';
import {
  H39,
  shotSeed,
  shotVariant,
  beatPulse,
  frameMetrics,
  HeartVector,
  PulseRings,
  EcgTrace,
  HazeBand,
  PlumFarBackdrop,
  StageGround,
  MidAtmosphere,
  NearFraming,
  Glow,
  Cone,
  Rays,
  BrandChip,
} from './motif';
import { FONTS, PALETTE } from '../../brand';

export const CellsSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const { vert, u, cx, cy } = frameMetrics(W, H);
  const v = shotVariant(sp, id, 4);
  const pulse = beatPulse(t, 36);

  if (layer === 'far') {
    return (
      <g>
        <PlumFarBackdrop id={id} t={t} W={W} H={H} rayColor={v === 2 ? H39.cyan : H39.gold} rayO={0.09} rings={true} />
        <HazeBand id={`h39_${id}_chz`} W={W} y={cy} h={280 * u} color="#341242" o={0.28} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearFraming id={id} t={t} W={W} H={H} ground={ground} kind="organic" accent={H39.cyan} />;
  }

  const bob = (ph: number) => Math.sin(t / 18 + ph) * 9 * u;
  const nervePos: [number, number] = [cx - 215 * u, cy - 55 * u + bob(0)];
  const immunePos: [number, number] = [cx + 215 * u, cy - 55 * u + bob(2.1)];
  const fibroPos: [number, number] = [cx, cy - 175 * u + bob(4.2)];
  const heartPos: [number, number] = [cx, cy + 25 * u];
  const sigU = (((t * 0.03) % 1) + 1) % 1;

  return (
    <g>
      {/* Plane 1: Extracellular matrix soft backdrop arches */}
      <g opacity={0.45}>
        <ellipse cx={cx} cy={cy - 40 * u} rx={360 * u} ry={240 * u} fill={H39.plumFar} stroke={H39.plumLight} strokeWidth={3} />
        <path
          d={`M ${nervePos[0]} ${nervePos[1]} Q ${cx - 80 * u} ${cy + 20 * u} ${heartPos[0]} ${heartPos[1]}`}
          fill="none"
          stroke={H39.gold}
          strokeWidth={3.5}
          strokeDasharray="10 10"
          strokeDashoffset={-t * 2}
        />
        <path
          d={`M ${immunePos[0]} ${immunePos[1]} Q ${cx + 80 * u} ${cy + 20 * u} ${heartPos[0]} ${heartPos[1]}`}
          fill="none"
          stroke={H39.cyan}
          strokeWidth={3.5}
          strokeDasharray="10 10"
          strokeDashoffset={-t * 2}
        />
        <path
          d={`M ${fibroPos[0]} ${fibroPos[1]} L ${heartPos[0]} ${heartPos[1]}`}
          fill="none"
          stroke={H39.heartHi}
          strokeWidth={3.5}
          strokeDasharray="10 10"
          strokeDashoffset={-t * 2}
        />
      </g>

      {/* Plane 2: Central friendly heart + 3 friendly cell blobs (NO FACES) */}
      <HeartVector x={heartPos[0]} y={heartPos[1]} scale={0.85 * u} sx={1 + pulse * 0.08} sy={1 - pulse * 0.06} glow={true} />

      {/* 1. Nerve cell (branched gold soma + traveling signal spark) */}
      <g transform={`translate(${nervePos[0]} ${nervePos[1]}) scale(${(v === 1 ? 1.15 : 0.96) * u})`}>
        {v === 1 ? <Glow x={0} y={0} r={145} kind="warm" o={0.7} /> : null}
        {[-140, -75, -15, 55, 130].map((deg, i) => {
          const rad = (deg * Math.PI) / 180;
          const bx = Math.cos(rad) * 78;
          const by = Math.sin(rad) * 78 + Math.sin(t / 15 + i) * 5;
          return (
            <g key={i}>
              <path d={`M 0 0 Q ${bx * 0.5} ${by * 0.85} ${bx} ${by}`} fill="none" stroke={H39.ink} strokeWidth={13} strokeLinecap="round" />
              <path d={`M 0 0 Q ${bx * 0.5} ${by * 0.85} ${bx} ${by}`} fill="none" stroke={H39.gold} strokeWidth={6} strokeLinecap="round" />
              <circle cx={bx} cy={by} r={7} fill={H39.cream} stroke={H39.ink} strokeWidth={3} />
            </g>
          );
        })}
        <circle r={42} fill={H39.gold} stroke={H39.ink} strokeWidth={4} />
        <circle cx={-8} cy={-8} r={16} fill="#FFE8A8" opacity={0.75} />
        <circle
          cx={lerp(0, (heartPos[0] - nervePos[0]) / u, sigU)}
          cy={lerp(0, (heartPos[1] - nervePos[1]) / u, sigU)}
          r={7}
          fill={H39.cream}
          stroke={H39.ink}
          strokeWidth={2.5}
        />
      </g>

      {/* 2. Immune cell (round cyan defender blob + shield aura) */}
      <g transform={`translate(${immunePos[0]} ${immunePos[1]}) scale(${(v === 2 ? 1.15 : 0.96) * u})`}>
        {v === 2 ? <Glow x={0} y={0} r={145} kind="cool" o={0.72} /> : null}
        <circle r={66 + pulse * 8} fill="none" stroke={H39.cyan} strokeWidth={3} strokeDasharray="14 10" opacity={0.68} />
        <path
          d="M 0 -52 C 30 -54 52 -34 54 0 C 56 32 32 54 0 52 C -32 54 -56 30 -52 0 C -54 -34 -28 -50 0 -52 Z"
          fill={H39.cyan}
          stroke={H39.ink}
          strokeWidth={4}
        />
        <circle cx={-10} cy={-10} r={18} fill="#B8F7FA" opacity={0.65} />
        <circle cx={18} cy={14} r={8} fill="#1E7B8C" opacity={0.55} />
        <circle cx={-16} cy={22} r={6} fill="#1E7B8C" opacity={0.55} />
      </g>

      {/* 3. Fibroblast (spindle scar-maker cell + scaffold ribbons) */}
      <g transform={`translate(${fibroPos[0]} ${fibroPos[1]}) scale(${(v === 3 ? 1.15 : 0.96) * u})`}>
        {v === 3 ? <Glow x={0} y={0} r={145} kind="red" o={0.65} /> : null}
        <path
          d="M -118 0 C -64 -38 64 -38 118 0 C 64 38 -64 38 -118 0 Z"
          fill={H39.heartHi}
          stroke={H39.ink}
          strokeWidth={4}
        />
        <ellipse cx={0} cy={0} rx={36} ry={16} fill={H39.heartDeep} opacity={0.55} />
        <path d="M -84 -4 Q 0 -22 84 -4" fill="none" stroke={H39.heartRim} strokeWidth={3.5} strokeLinecap="round" opacity={0.85} />
      </g>

      {/* Plane 3: Ground stage */}
      <StageGround W={W} ground={ground} rim={H39.cyan} />
      <MidAtmosphere
        id={id}
        t={t}
        W={W}
        H={H}
        lights={[
          [cx, cy - 30 * u, 500 * u],
          [W * 0.48, ground - 140 * u, 410 * u],
        ]}
        veil={0.42}
      />
    </g>
  );
};

export const LifeSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const { vert, u, cx, cy } = frameMetrics(W, H);
  const v = shotVariant(sp, id, 4);
  const pulse = beatPulse(t, 36);
  const skyHorizon = vert ? cy + 160 * u : ground - 110 * u;

  if (layer === 'far') {
    const seed = shotSeed(id);
    return (
      <g>
        <PlumFarBackdrop id={id} t={t} W={W} H={H} topColor="#0A0414" botColor="#26102F" rayColor={H39.orange} rayO={0.07} rings={false} />
        {/* Distant city silhouette */}
        <path
          d={`M -400 ${skyHorizon} ${Array.from({ length: 24 })
            .map((_, i) => {
              const bx = -400 + i * 120;
              const bh = 40 + rnd(seed + 1, i) * 145;
              return `L ${bx} ${skyHorizon - bh} L ${bx + 120} ${skyHorizon - bh}`;
            })
            .join(' ')} L ${W + 600} ${skyHorizon} Z`}
          fill="#1B0A24"
        />
        {Array.from({ length: 34 }).map((_, i) => (
          <rect
            key={i}
            x={-150 + rnd(seed + 4, i) * (W + 300)}
            y={skyHorizon - 18 - rnd(seed + 5, i) * 120}
            width={7}
            height={9}
            fill={i % 3 === 0 ? H39.gold : H39.orange}
            opacity={0.35 + 0.35 * Math.sin(t / 15 + i)}
          />
        ))}
        <HazeBand id={`h39_${id}_smog`} W={W} y={skyHorizon - 45} h={160} color={v === 3 ? '#9A3832' : '#4E2042'} o={v === 3 ? 0.52 : 0.3} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearFraming id={id} t={t} W={W} H={H} ground={ground} kind="console" accent={H39.orange} />;
  }

  const shelfY = vert ? cy + 95 * u : cy + 60 * u;
  const shelfW = (vert ? 640 : 760) * u;
  const cupX = cx - shelfW * 0.28;
  const phoneX = cx;
  const hazeX = cx + shelfW * 0.28;

  return (
    <g>
      {/* Plane 1: Cafe / street balcony frame + warm streetlamp */}
      <g transform={`translate(${vert ? W * 0.14 : W * 0.13} ${ground}) scale(${u})`}>
        <line x1={0} y1={0} x2={0} y2={-380} stroke={H39.ink} strokeWidth={12} />
        <line x1={0} y1={0} x2={0} y2={-380} stroke={H39.plumLight} strokeWidth={4} />
        <path d="M 0 -380 Q 45 -415 88 -385" fill="none" stroke={H39.ink} strokeWidth={10} strokeLinecap="round" />
        <circle cx={88} cy={-378} r={14} fill="#FFE2A0" stroke={H39.ink} strokeWidth={3} />
        <Cone d="M 65 -372 L 110 -372 L 260 40 L -110 40 Z" o={0.18} />
        <Glow x={88} y={-378} r={140} kind="warm" o={0.55} />
      </g>

      {/* Plane 2: Floating lifestyle shelf with coffee, phone, city haze icon */}
      <g transform={`translate(${cx} ${shelfY})`}>
        <rect x={-shelfW / 2} y={0} width={shelfW} height={24 * u} rx={8 * u} fill="#2D1234" stroke={H39.ink} strokeWidth={4} />
        <line x1={-shelfW / 2 + 12 * u} y1={3 * u} x2={shelfW / 2 - 12 * u} y2={3 * u} stroke={H39.cream} strokeWidth={3} opacity={0.55} />
      </g>

      {/* Coffee cup */}
      <g transform={`translate(${cupX} ${shelfY - 4 * u}) scale(${(v === 1 ? 1.18 : 0.96) * u})`}>
        {v === 1 ? <Glow x={0} y={-50} r={130} kind="warm" o={0.65} /> : null}
        {[-18, 0, 18].map((sx2, i) => {
          const drift = Math.sin(t / 12 + i * 1.4) * 9;
          return (
            <path
              key={i}
              d={`M ${sx2} -92 Q ${sx2 + drift} -122 ${sx2 - drift * 0.6} -152`}
              fill="none"
              stroke={H39.cream}
              strokeWidth={4}
              strokeLinecap="round"
              opacity={0.58}
            />
          );
        })}
        <path d="M 38 -62 C 66 -62 66 -22 36 -22" fill="none" stroke={H39.ink} strokeWidth={10} strokeLinecap="round" />
        <path d="M 38 -62 C 66 -62 66 -22 36 -22" fill="none" stroke={H39.cream} strokeWidth={4} strokeLinecap="round" />
        <path d="M -38 -80 L 38 -80 L 30 0 L -30 0 Z" fill={H39.cream} stroke={H39.ink} strokeWidth={4} strokeLinejoin="round" />
        <polygon points="-35,-50 35,-50 33,-22 -33,-22" fill={H39.heartDeep} />
      </g>

      {/* Phone */}
      <g transform={`translate(${phoneX} ${shelfY - 4 * u}) scale(${(v === 2 ? 1.18 : 0.96) * u})`}>
        {v === 2 ? <Glow x={0} y={-76} r={140} kind="cool" o={0.7} /> : null}
        <rect x={-46} y={-152} width={92} height={152} rx={14} fill="#261230" stroke={H39.ink} strokeWidth={4} />
        <rect x={-36} y={-136} width={72} height={118} rx={8} fill="#14081D" stroke={H39.cyan} strokeWidth={2.5} />
        <EcgTrace x0={-30} x1={30} y={-78} t={t} amp={20} beatW={60} color={H39.cyan} o={0.9} />
        <circle cx={0} cy={-10} r={5} fill={H39.plumBorder} />
      </g>

      {/* Air haze / habit badge + tiny heart link */}
      <g transform={`translate(${hazeX} ${shelfY - 4 * u}) scale(${(v === 3 ? 1.18 : 0.96) * u})`}>
        {v === 3 ? <Glow x={0} y={-68} r={130} kind="red" o={0.65} /> : null}
        <path
          d={`M -56 -32 C -56 -56 -34 -68 -14 -60 C -4 -82 32 -80 38 -54 C 58 -54 64 -24 44 -16 L -44 -16 C -60 -16 -56 -24 -56 -32 Z`}
          fill="#4A2148"
          stroke={H39.ink}
          strokeWidth={4}
        />
        <HeartVector x={0} y={-112 - pulse * 4} scale={0.34} fill={H39.orange} glow={false} />
      </g>

      {/* Plane 3: Ground stage */}
      <StageGround W={W} ground={ground} fill={H39.groundAlt} rim={H39.orange} />
      <MidAtmosphere
        id={id}
        t={t}
        W={W}
        H={H}
        lights={[
          [cx, shelfY - 70 * u, 490 * u],
          [W * 0.48, ground - 140 * u, 420 * u],
        ]}
        veil={0.42}
      />
    </g>
  );
};

export const RiskSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { vert, u, cx, cy } = frameMetrics(W, H);
  const v = shotVariant(sp, id, 4);
  const pulse = beatPulse(t, 32);

  if (layer === 'far') {
    return (
      <g>
        <PlumFarBackdrop id={id} t={t} W={W} H={H} rayColor={H39.red} rayO={0.09} rings={false} />
        <HazeBand id={`h39_${id}_rkhz`} W={W} y={cy} h={240 * u} color="#5B1328" o={0.35} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearFraming id={id} t={t} W={W} H={H} ground={ground} kind="console" accent={H39.red} />;
  }

  const x0 = cx - (vert ? 310 : 390) * u;
  const x1 = cx + (vert ? 290 : 370) * u;
  const trackY = cy + 68 * u;
  const ecgY = cy - 64 * u;
  const progX = lerp(x0, x1, easeInOut(clamp(p * 1.15)));

  return (
    <g>
      {/* Plane 1: Monitoring timeline grid panel */}
      <rect
        x={x0 - 50 * u}
        y={ecgY - 110 * u}
        width={x1 - x0 + 100 * u}
        height={240 * u}
        rx={20 * u}
        fill="#1A071E"
        stroke={H39.ink}
        strokeWidth={4}
        opacity={0.82}
      />

      {/* Plane 2: ECG line flattening/spiking + 5-year timeline + warning heart */}
      <EcgTrace x0={x0} x1={x1} y={ecgY} t={t} amp={44 * u} color={v === 1 ? H39.gold : H39.red} irreg={0.55} />
      {v === 2 ? <EcgTrace x0={x0} x1={x1} y={ecgY + 46 * u} t={t + 10} amp={24 * u} color={H39.cyan} o={0.5} /> : null}

      {/* Timeline axis */}
      <line x1={x0} y1={trackY} x2={x1} y2={trackY} stroke={H39.ink} strokeWidth={12 * u} strokeLinecap="round" />
      <line x1={x0} y1={trackY} x2={x1} y2={trackY} stroke={H39.plumBorder} strokeWidth={5 * u} strokeLinecap="round" />
      <line x1={x0} y1={trackY} x2={progX} y2={trackY} stroke={H39.gold} strokeWidth={5 * u} strokeLinecap="round" />

      {[1, 2, 3, 4, 5].map((yr, i) => {
        const mx = lerp(x0, x1 - 60 * u, i / 4);
        const lit = progX >= mx - 6;
        return (
          <g key={yr} transform={`translate(${mx} ${trackY})`}>
            <circle r={11 * u} fill={yr === 5 ? H39.red : lit ? H39.gold : H39.plumMid} stroke={H39.ink} strokeWidth={3} />
            <text y={34 * u} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20 * u} fill={yr === 5 ? PALETTE.red : PALETTE.cream}>
              {`YR ${yr}`}
            </text>
          </g>
        );
      })}

      {/* Early whisper spark at YR 1-2 */}
      {v === 1 ? (
        <g transform={`translate(${lerp(x0, x1 - 60 * u, 0.25)} ${ecgY})`}>
          <Glow x={0} y={0} r={65 * u} kind="warm" o={0.7} />
          <circle r={10 * u} fill={H39.gold} stroke={H39.ink} strokeWidth={3} />
        </g>
      ) : null}

      {/* Warning heart at Year 5 */}
      <g transform={`translate(${x1 - 24 * u} ${cy - 45 * u})`}>
        {v === 3 ? <Cone d={`M -28 -160 L 28 -160 L 85 110 L -85 110 Z`} o={0.22} /> : null}
        <PulseRings x={0} y={0} t={t} rMin={40 * u} rMax={150 * u} n={3} period={48} color={H39.red} o={0.45} />
        <HeartVector scale={(0.82 + 0.1 * pulse) * u} fill={H39.red} glow={true} />
      </g>

      {/* Plane 3: Ground stage */}
      <StageGround W={W} ground={ground} rim={H39.red} />
      <MidAtmosphere
        id={id}
        t={t}
        W={W}
        H={H}
        lights={[
          [cx, cy, 480 * u],
          [W * 0.48, ground - 140 * u, 420 * u],
        ]}
        veil={0.44}
      />
    </g>
  );
};

export const ScanSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const { vert, u, cx, cy } = frameMetrics(W, H);
  const v = shotVariant(sp, id, 4);
  const pulse = beatPulse(t, 36);

  if (layer === 'far') {
    return (
      <g>
        <PlumFarBackdrop id={id} t={t} W={W} H={H} rayColor={H39.cyan} rayO={0.09} rings={false} />
        {/* Clinical frosted wall panels */}
        <g opacity={0.32}>
          {[-2, -1, 0, 1, 2].map((i) => (
            <rect key={i} x={cx + i * 240 * u - 90 * u} y={-200} width={180 * u} height={ground + 200} fill={H39.plumMid} stroke={H39.cyan} strokeWidth={1.5} />
          ))}
        </g>
      </g>
    );
  }
  if (layer === 'near') {
    return <NearFraming id={id} t={t} W={W} H={H} ground={ground} kind="console" accent={H39.cyan} />;
  }

  const mriX = cx - (vert ? 120 : 140) * u;
  const monX = cx + (vert ? 175 : 210) * u;
  const scanY = cy - 12 * u;
  const sweepY = Math.sin(t / 12) * 58 * u;

  return (
    <g>
      {/* Plane 1: Hospital bay back console & swaying conduit cables */}
      <path
        d={`M ${mriX - 180 * u} ${scanY - 160 * u} Q ${mriX} ${scanY - 210 * u + Math.sin(t / 24) * 8} ${monX + 90 * u} ${scanY - 150 * u}`}
        fill="none"
        stroke={H39.ink}
        strokeWidth={9}
      />
      <path
        d={`M ${mriX - 180 * u} ${scanY - 160 * u} Q ${mriX} ${scanY - 210 * u + Math.sin(t / 24) * 8} ${monX + 90 * u} ${scanY - 150 * u}`}
        fill="none"
        stroke={H39.plumBorder}
        strokeWidth={3.5}
      />

      {/* Plane 2: MRI Tunnel Ring */}
      <g transform={`translate(${mriX} ${scanY})`}>
        <Glow x={0} y={0} r={240 * u} kind="cool" o={0.4} />
        {/* Outer gantry shell */}
        <circle r={168 * u} fill="#2E1838" stroke={H39.ink} strokeWidth={4.5} />
        <circle r={156 * u} fill="none" stroke={H39.cream} strokeWidth={3} opacity={0.55} />
        {/* Inner bore */}
        <circle r={96 * u} fill="#110516" stroke={H39.ink} strokeWidth={4} />
        <circle r={104 * u} fill="none" stroke={H39.cyan} strokeWidth={4} strokeDasharray="36 22" transform={`rotate(${t * 2.2})`} />

        {/* Heart inside bore + scan sweep line */}
        <HeartVector scale={0.52 * u} sx={1 + pulse * 0.09} sy={1 - pulse * 0.06} glow={true} />
        <line x1={-82 * u} y1={sweepY} x2={82 * u} y2={sweepY} stroke={H39.cyan} strokeWidth={3.5} opacity={0.8} />

        {/* Base cradle */}
        <rect x={-120 * u} y={142 * u} width={240 * u} height={36 * u} rx={10 * u} fill="#22102B" stroke={H39.ink} strokeWidth={4} />
      </g>

      {/* Monitor Panel ("ONE NUMBER" / "2/3 HIDDEN") */}
      <g transform={`translate(${monX} ${scanY})`}>
        <Glow x={0} y={0} r={200 * u} kind={v === 1 ? 'red' : 'warm'} o={0.34} />
        <rect x={-125 * u} y={-135 * u} width={250 * u} height={270 * u} rx={18 * u} fill="#1C0922" stroke={H39.ink} strokeWidth={4} />
        <rect x={-111 * u} y={-121 * u} width={222 * u} height={242 * u} rx={12 * u} fill="#120518" stroke={H39.cyan} strokeWidth={2.5} />

        <text y={-76 * u} textAnchor="middle" fontFamily={FONTS.ui} fontSize={19 * u} fill={PALETTE.cyan}>
          {v === 1 ? 'COVERAGE' : 'EJECTION FRAC'}
        </text>
        <text y={-12 * u} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={54 * u} fill={PALETTE.gold}>
          {v === 1 ? '1 / 3' : '58%'}
        </text>
        <text y={26 * u} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18 * u} fill={v === 1 ? PALETTE.red : PALETTE.cream}>
          {v === 1 ? '2/3 HIDDEN' : 'ONE NUMBER'}
        </text>

        {/* Simplified gauge bar */}
        <rect x={-86 * u} y={54 * u} width={172 * u} height={26 * u} rx={8 * u} fill="#261030" stroke={H39.ink} strokeWidth={3} />
        <rect x={-82 * u} y={58 * u} width={(v === 1 ? 56 : 98) * u} height={18 * u} rx={5 * u} fill={v === 1 ? H39.gold : H39.cyan} />

        {/* Status LED */}
        <circle cx={88 * u} cy={-96 * u} r={6 * u} fill={H39.green} opacity={0.45 + 0.55 * (Math.sin(t / 8) * 0.5 + 0.5)} />
      </g>

      {/* Plane 3: Ground stage */}
      <StageGround W={W} ground={ground} rim={H39.cyan} gridColor={H39.cyan} />
      <MidAtmosphere
        id={id}
        t={t}
        W={W}
        H={H}
        lights={[
          [mriX, scanY, 380 * u],
          [monX, scanY, 340 * u],
          [W * 0.48, ground - 140 * u, 410 * u],
        ]}
        veil={0.42}
      />
    </g>
  );
};

export const FutureSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const { vert, u, cx, cy } = frameMetrics(W, H);
  const v = shotVariant(sp, id, 4);
  const pulse = beatPulse(t, 36);
  const doorX = vert ? W * 0.7 : W * 0.78;
  const screenX = vert ? W * 0.36 : W * 0.46;

  if (layer === 'far') {
    return (
      <g>
        <defs>
          <linearGradient id={`h39_${id}_futbg`} x1="0" y1={-300} x2="0" y2={ground} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#120618" />
            <stop offset="60%" stopColor="#2E1132" />
            <stop offset="100%" stopColor="#5C2444" />
          </linearGradient>
        </defs>
        <rect x={-1400} y={-1500} width={W + 2800} height={H + 3000} fill={`url(#h39_${id}_futbg)`} />
        <Rays x={doorX} y={cy - 40 * u} t={t} len={Math.max(W, H) * 1.2} n={14} o={0.14} color="#FFE2B0" />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearFraming id={id} t={t} W={W} H={H} ground={ground} kind="arch" accent={H39.gold} />;
  }

  const doorTop = vert ? cy - 200 * u : 260;
  const doorW = (vert ? 190 : 230) * u;

  return (
    <g>
      {/* Plane 1: Radiant doorway of light */}
      <g transform={`translate(${doorX} 0)`}>
        <Glow x={0} y={(doorTop + ground) / 2} r={340 * u} kind="warm" o={0.62} />
        <path
          d={`M ${-doorW / 2} ${ground} L ${-doorW / 2} ${doorTop + doorW / 2} A ${doorW / 2} ${doorW / 2} 0 0 1 ${doorW / 2} ${doorTop + doorW / 2} L ${doorW / 2} ${ground} Z`}
          fill="#FFE8B8"
          stroke={H39.ink}
          strokeWidth={4}
        />
        <path
          d={`M ${-doorW * 0.35} ${ground} L ${-doorW * 0.35} ${doorTop + doorW * 0.5} A ${doorW * 0.35} ${doorW * 0.35} 0 0 1 ${doorW * 0.35} ${doorTop + doorW * 0.5} L ${doorW * 0.35} ${ground} Z`}
          fill="#FFF8E6"
          opacity={0.9}
        />
        <Cone d={`M ${-doorW * 0.48} ${ground} L ${doorW * 0.48} ${ground} L ${doorW * 1.4} ${ground + 450} L ${-doorW * 1.4} ${ground + 450} Z`} o={0.28} />
      </g>

      {/* Plane 2: Bright panoramic scan screen with heart movie + early-warning flag */}
      <g transform={`translate(${screenX} ${cy})`}>
        <Glow x={0} y={0} r={280 * u} kind="cool" o={0.34} />
        <rect x={-195 * u} y={-145 * u} width={390 * u} height={275 * u} rx={18 * u} fill="#1E0B26" stroke={H39.ink} strokeWidth={4} />
        <rect x={-181 * u} y={-131 * u} width={362 * u} height={247 * u} rx={12 * u} fill="#14071B" stroke={v === 2 ? H39.gold : H39.cyan} strokeWidth={2.5} />

        <EcgTrace x0={-160 * u} x1={160 * u} y={28 * u} t={t} amp={30 * u} color={H39.cyan} o={0.75} />
        <HeartVector
          x={-36 * u}
          y={-12 * u}
          scale={0.72 * u}
          sx={1 + pulse * 0.1}
          sy={1 - pulse * 0.06}
          twistPhase={t / 14}
          glow={true}
          opacity={v === 2 ? 0.65 : 1}
        />

        {/* Early-warning pennant flag */}
        <g transform={`translate(${102 * u} ${-16 * u})`}>
          <line x1={0} y1={52 * u} x2={0} y2={-62 * u} stroke={H39.cream} strokeWidth={4.5} strokeLinecap="round" />
          <path
            d={`M 2 -60 L ${58 + Math.sin(t / 10) * 6} -42 L 2 -20 Z`}
            fill={v === 2 ? H39.orange : H39.gold}
            stroke={H39.ink}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
        </g>

        {/* Variant 1: floating molecular rings (drug targets) */}
        {v === 1 ? (
          <g transform={`translate(${125 * u} ${-125 * u}) rotate(${t * 0.5})`}>
            <polygon points="0,-24 21,-12 21,12 0,24 -21,12 -21,-12" fill="#2A1238" stroke={H39.gold} strokeWidth={3.5} />
            <circle cx={0} cy={0} r={7} fill={H39.cyan} />
          </g>
        ) : null}

        <BrandChip x={0} y={88 * u} t={t + 6} text={v === 2 ? 'FUTURE SCREEN' : 'EARLY FLAG'} color={PALETTE.gold} />
      </g>

      {/* Plane 3: Ground stage */}
      <StageGround W={W} ground={ground} fill="#240D28" rim="#FFD28A" gridColor={H39.gold} />
      <MidAtmosphere
        id={id}
        t={t}
        W={W}
        H={H}
        lights={[
          [doorX, cy, 480 * u],
          [screenX, cy, 400 * u],
          [W * 0.48, ground - 140 * u, 420 * u],
        ]}
        veil={0.34}
        dust={42}
      />
    </g>
  );
};

// 12 constellation star coordinates forming a giant heart across the night sky
const STAR_HEART: [number, number][] = [
  [0, -48], [-38, -82], [-84, -64], [-102, -16], [-80, 32], [-40, 68], [0, 102],
  [40, 68], [80, 32], [102, -16], [84, -64], [38, -82],
];

export const BigPicSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const { vert, u, cx, cy } = frameMetrics(W, H);
  const v = shotVariant(sp, id, 3);
  const pulse = beatPulse(t, 40);
  const horizonY = vert ? cy + 205 * u : ground - 40;

  if (layer === 'far') {
    return (
      <g>
        <NightSky id={`h39_${id}_ns`} x0={-1400} y0={-1500} w={W + 2800} h={H + 3000} horizonY={horizonY} />
        <Stars seed={shotSeed(id) + 19} x0={-900} y0={-1200} w={W + 1800} h={horizonY + 1200} t={t} n={135} o={0.9} />
        <Rays x={cx} y={cy - 40 * u} t={t} len={Math.max(W, H) * 1.1} n={10} o={0.08} color="#9AC4FF" />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearFraming id={id} t={t} W={W} H={H} ground={ground} kind="stars" accent={H39.sky} />;
  }

  const sc = (vert ? 1.8 : 1.9) * u;
  const earthR = Math.max(W, H) * 1.45;
  const earthCy = ground + earthR - (vert ? 60 : 75) * u;

  return (
    <g>
      {/* Plane 1: Curved Earth night limb + city lights */}
      <g>
        <Glow x={cx} y={ground - 30 * u} r={420 * u} kind="cool" o={0.35} />
        <circle cx={cx} cy={earthCy} r={earthR} fill="#192444" stroke={H39.sky} strokeWidth={4.5} />
        {Array.from({ length: 24 }).map((_, i) => {
          const ang = -Math.PI / 2 + (i - 12) * 0.032;
          const lx = cx + Math.cos(ang) * (earthR - 28 * u);
          const ly = earthCy + Math.sin(ang) * (earthR - 28 * u);
          if (ly > ground) return null;
          return <circle key={i} cx={lx} cy={ly} r={2.5 * u} fill={H39.gold} opacity={0.65} />;
        })}
      </g>

      {/* Plane 2: Giant Heart Constellation + Celestial ECG arc */}
      <g transform={`translate(${cx} ${cy - 28 * u})`}>
        <Glow x={0} y={0} r={300 * u} kind="warm" o={0.32 + 0.2 * pulse} />
        {/* Constellation links */}
        <polygon
          points={STAR_HEART.map(([sx2, sy2]) => `${(sx2 * sc).toFixed(1)},${(sy2 * sc).toFixed(1)}`).join(' ')}
          fill="none"
          stroke={H39.sky}
          strokeWidth={2.5}
          opacity={0.72}
        />
        <line x1={0} y1={-48 * sc} x2={0} y2={102 * sc} stroke={H39.sky} strokeWidth={1.8} opacity={0.4} strokeDasharray="8 8" />

        {STAR_HEART.map(([sx2, sy2], i) => {
          const tw = 0.72 + 0.28 * Math.sin(t / 10 + i * 1.3);
          const px = sx2 * sc;
          const py = sy2 * sc;
          return (
            <g key={i}>
              <Glow x={px} y={py} r={22 * u} kind="warm" o={0.55 * tw} />
              <circle cx={px} cy={py} r={(i % 3 === 0 ? 7.5 : 5.5) * u} fill={i % 2 === 0 ? H39.gold : H39.cream} stroke={H39.ink} strokeWidth={2} />
            </g>
          );
        })}

        {/* Variant 1: twin falling space-catcher comet streaks */}
        {v === 1 ? (
          [-1, 1].map((side, idx) => {
            const cu = (((t * 0.018 + idx * 0.45) % 1) + 1) % 1;
            const mx = lerp(160 * u, 300 * u, cu) + side * 40 * u;
            const my = lerp(-160 * u, -20 * u, cu);
            return (
              <g key={idx}>
                <line x1={mx - 48 * u} y1={my - 48 * u} x2={mx} y2={my} stroke={H39.gold} strokeWidth={4} strokeLinecap="round" opacity={0.85} />
                <circle cx={mx} cy={my} r={7 * u} fill={H39.cream} />
              </g>
            );
          })
        ) : null}
      </g>

      <EcgTrace x0={-60} x1={W + 60} y={vert ? cy + 165 * u : cy + 145 * u} t={t} amp={44 * u} color={H39.gold} o={0.82} />

      {/* Plane 3: Ground stage */}
      <StageGround W={W} ground={ground} fill="#140C24" rim="#D5DCF0" gridColor={H39.sky} />
      <MidAtmosphere
        id={id}
        t={t}
        W={W}
        H={H}
        lights={[
          [cx, cy - 20 * u, 520 * u],
          [W * 0.48, ground - 140 * u, 420 * u],
        ]}
        veil={0.36}
      />
    </g>
  );
};
