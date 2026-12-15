import React from 'react';
import { clamp, lerp, easeOut, rnd } from '../../engine/anim';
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
  BrandChip,
} from './motif';
import { FONTS, PALETTE } from '../../brand';

export const HeartVoidSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { vert, u, cx, cy } = frameMetrics(W, H);
  const v = shotVariant(sp, id, 4);
  const pulse = beatPulse(t, 36, (shotSeed(id) % 10) * 2);

  if (layer === 'far') {
    return (
      <g>
        <PlumFarBackdrop
          id={id}
          t={t}
          W={W}
          H={H}
          rayColor={v === 1 ? H39.cyan : H39.heartHi}
          rayO={v === 3 ? 0.13 : 0.09}
          rings={true}
        />
        <HazeBand id={`h39_${id}_hz`} W={W} y={ground - 40} h={240} color={v === 1 ? '#1F2C4C' : '#58163A'} o={0.32} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearFraming id={id} t={t} W={W} H={H} ground={ground} kind="arch" accent={v === 1 ? H39.cyan : H39.heartHi} />;
  }

  const twistRot = Math.sin(t / 20) * 5.5 + pulse * (v === 0 ? 7 : 3);
  const sx = 1 + pulse * 0.085;
  const sy = 1 - pulse * 0.055;
  const hs = (vert ? 1.8 : 1.95) * u;
  const ecgY = vert ? cy + 205 * u : ground - 115 * u;

  return (
    <g>
      {/* Plane 1: Architectural dark plum chamber arches */}
      <g opacity={0.55}>
        <ellipse cx={cx} cy={cy} rx={360 * u} ry={290 * u} fill={H39.plumFar} stroke={H39.plumLight} strokeWidth={3} />
        <ellipse cx={cx} cy={cy} rx={270 * u} ry={220 * u} fill="none" stroke={H39.plumBorder} strokeWidth={2} strokeDasharray="10 14" />
      </g>

      {/* Plane 2: Hero beating heart, ECG wave, and variant overlays */}
      <Glow x={cx} y={cy} r={340 * u} kind={v === 1 ? 'cool' : 'red'} o={0.45 + 0.35 * pulse} />
      {v === 1 ? (
        <g transform={`translate(${cx} ${cy}) rotate(${t * 0.35})`} opacity={0.65}>
          <circle r={245 * u} fill="none" stroke={H39.cyan} strokeWidth={2.5} strokeDasharray="18 14" />
          <circle r={195 * u} fill="none" stroke={H39.gold} strokeWidth={2} strokeDasharray="6 12" />
        </g>
      ) : null}
      {v === 3 ? (
        <g transform={`translate(${cx} ${cy}) rotate(${-t * 0.25})`}>
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i / 12) * Math.PI * 2;
            const r = 230 * u;
            return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r * 0.84} r={4 + (i % 3)} fill={H39.gold} opacity={0.7} />;
          })}
        </g>
      ) : null}

      <HeartVector
        x={cx}
        y={cy - 10 * u}
        scale={hs}
        rot={twistRot}
        sx={sx}
        sy={sy}
        twistPhase={v === 0 || v === 2 ? t / 15 : undefined}
        glow={true}
      />

      {v === 0 ? (
        <g transform={`translate(${cx} ${cy - 10 * u}) scale(${u})`} opacity={0.85}>
          <path
            d="M -220 -45 A 225 140 0 0 1 180 -135"
            fill="none"
            stroke={H39.gold}
            strokeWidth={6}
            strokeDasharray="16 12"
            strokeDashoffset={-t * 2.5}
            strokeLinecap="round"
          />
          <polygon points="184,-146 204,-128 174,-120" fill={H39.gold} stroke={H39.ink} strokeWidth={3} />
          <path
            d="M 220 45 A 225 140 0 0 1 -180 135"
            fill="none"
            stroke={H39.cyan}
            strokeWidth={6}
            strokeDasharray="16 12"
            strokeDashoffset={-t * 2.5}
            strokeLinecap="round"
          />
          <polygon points="-184,146 -204,128 -174,120" fill={H39.cyan} stroke={H39.ink} strokeWidth={3} />
        </g>
      ) : null}

      <EcgTrace
        x0={-80}
        x1={W + 80}
        y={ecgY}
        t={t}
        amp={54 * u}
        color={v === 1 ? H39.cyan : H39.gold}
        o={0.86}
      />
      {v === 2 ? (
        <EcgTrace x0={-80} x1={W + 80} y={ecgY - 46 * u} t={t + 14} amp={30 * u} color={H39.heartHi} o={0.48} />
      ) : null}

      {/* Plane 3: Ground stage */}
      <StageGround W={W} ground={ground} rim={v === 1 ? H39.cyan : H39.groundRim} />
      <ellipse cx={cx} cy={ground + 24} rx={240 * u} ry={28 * u} fill={H39.heart} opacity={0.14 + 0.14 * pulse} />

      <MidAtmosphere
        id={id}
        t={t}
        W={W}
        H={H}
        lights={[
          [cx, cy, 480 * u],
          [W * 0.48, ground - 140 * u, 420 * u],
        ]}
        veil={0.42 - 0.04 * Math.sin(p * Math.PI)}
      />
    </g>
  );
};

export const MovieSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { vert, u, cx, cy } = frameMetrics(W, H);
  const v = shotVariant(sp, id, 4);
  const pulse = beatPulse(t, 32);

  if (layer === 'far') {
    return (
      <g>
        <PlumFarBackdrop id={id} t={t} W={W} H={H} rayColor={H39.gold} rayO={0.11} rings={false} />
        {/* Studio ceiling catwalk truss silhouettes */}
        <g opacity={0.48} stroke={H39.plumLight} strokeWidth={3} fill="none">
          <line x1={-300} y1={vert ? 160 : 88} x2={W + 300} y2={vert ? 160 : 88} />
          <line x1={-300} y1={vert ? 205 : 132} x2={W + 300} y2={vert ? 205 : 132} />
          {Array.from({ length: 16 }).map((_, i) => {
            const tx = i * 160 - 200;
            return <path key={i} d={`M ${tx} ${vert ? 160 : 88} L ${tx + 80} ${vert ? 205 : 132} L ${tx + 160} ${vert ? 160 : 88}`} />;
          })}
        </g>
      </g>
    );
  }
  if (layer === 'near') {
    return <NearFraming id={id} t={t} W={W} H={H} ground={ground} kind="console" accent={H39.gold} />;
  }

  const sw = (vert ? 640 : 620) * u;
  const sh = (vert ? 360 : 340) * u;
  const sx = cx;
  const sy = vert ? cy : cy - 8 * u;
  const frameNum = Math.floor(t * 0.8 + p * 20) % 50 + 1;
  const clapAngle = -14 - 16 * Math.abs(Math.sin(t / 18));
  const clapX = vert ? W * 0.16 : W * 0.14;
  const spotX = vert ? W * 0.81 : W * 0.87;

  return (
    <g>
      {/* Plane 1: Studio cyclorama wall & angled projector beam */}
      <rect x={sx - sw * 0.62} y={sy - sh * 0.65} width={sw * 1.24} height={ground - (sy - sh * 0.65)} fill={H39.plumFar} opacity={0.6} />
      <Cone
        d={`M ${vert ? W * 0.1 : W * 0.08} ${sy - sh * 0.45} L ${sx - sw * 0.48} ${sy - sh * 0.48} L ${sx - sw * 0.48} ${sy + sh * 0.48} L ${vert ? W * 0.1 : W * 0.08} ${sy - sh * 0.35} Z`}
        o={0.22}
      />

      {/* Plane 2: Big Cinema Screen + Film Strips + Clapperboard */}
      <g transform={`translate(${sx} ${sy})`}>
        <Glow x={0} y={0} r={380 * u} kind="warm" o={0.36} />
        <rect x={-sw / 2 - 18 * u} y={-sh / 2 - 18 * u} width={sw + 36 * u} height={sh + 36 * u} rx={18 * u} fill="#18081C" stroke={H39.ink} strokeWidth={4} />
        <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} rx={10 * u} fill="#250D2D" stroke={H39.cream} strokeWidth={3} opacity={0.95} />

        {/* Filmstrip sprocket tracks top & bottom */}
        <rect x={-sw / 2} y={-sh / 2} width={sw} height={34 * u} fill="#130616" />
        <rect x={-sw / 2} y={sh / 2 - 34 * u} width={sw} height={34 * u} fill="#130616" />
        {Array.from({ length: 14 }).map((_, i) => {
          const hx = -sw / 2 + (((i * 52 - t * 1.8) % (sw + 52)) + sw + 52) % (sw + 52) - 26;
          if (hx < -sw / 2 + 8 || hx > sw / 2 - 28) return null;
          return (
            <g key={i} fill={H39.plumLight} opacity={0.85}>
              <rect x={hx} y={-sh / 2 + 9 * u} width={22 * u} height={15 * u} rx={3} />
              <rect x={hx} y={sh / 2 - 24 * u} width={22 * u} height={15 * u} rx={3} />
            </g>
          );
        })}

        {/* Screen interior variants */}
        {v === 1 ? (
          // 3 sequential heartbeat frames
          [-1, 0, 1].map((col, idx) => {
            const bx = col * (sw * 0.29);
            const ph = beatPulse(t + idx * 10, 32);
            return (
              <g key={idx} transform={`translate(${bx} 0)`}>
                <rect x={-sw * 0.125} y={-sh * 0.28} width={sw * 0.25} height={sh * 0.56} rx={10} fill="#17061C" stroke={H39.plumBorder} strokeWidth={2.5} />
                <HeartVector scale={0.56 * u} sx={1 + ph * 0.12} sy={1 - ph * 0.08} rot={(idx - 1) * 7 + ph * 5} glow={idx === 1} />
              </g>
            );
          })
        ) : v === 2 ? (
          // AI tracking brackets & scan bar
          <g>
            <HeartVector scale={0.96 * u} sx={1 + pulse * 0.09} sy={1 - pulse * 0.06} rot={Math.sin(t / 18) * 6} twistPhase={t / 16} glow={true} />
            <path d="M -125 -95 L -125 -120 L -95 -120 M 125 -95 L 125 -120 L 95 -120 M -125 95 L -125 120 L -95 120 M 125 95 L 125 120 L 95 120" fill="none" stroke={H39.cyan} strokeWidth={4} />
            <line x1={-sw * 0.42} y1={Math.sin(t / 14) * (sh * 0.28)} x2={sw * 0.42} y2={Math.sin(t / 14) * (sh * 0.28)} stroke={H39.cyan} strokeWidth={3} opacity={0.75} />
          </g>
        ) : v === 3 ? (
          // Archive film reels + hero screen heart
          <g>
            <HeartVector x={40 * u} scale={0.92 * u} sx={1 + pulse * 0.08} sy={1 - pulse * 0.06} glow={true} />
            <g transform={`translate(${-sw * 0.28} 0) rotate(${t * 1.4})`}>
              <circle r={66 * u} fill="#2B1233" stroke={H39.gold} strokeWidth={3.5} />
              {[0, 120, 240].map((a) => (
                <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 34 * u} cy={Math.sin((a * Math.PI) / 180) * 34 * u} r={14 * u} fill="#140614" />
              ))}
              <circle r={12 * u} fill={H39.gold} />
            </g>
          </g>
        ) : (
          // Classic movie frame with beating heart & ECG ribbon
          <g>
            <EcgTrace x0={-sw * 0.44} x1={sw * 0.44} y={14 * u} t={t} amp={32 * u} color={H39.cyan} o={0.65} />
            <HeartVector scale={0.98 * u} sx={1 + pulse * 0.1} sy={1 - pulse * 0.07} rot={Math.sin(t / 16) * 5} glow={true} />
          </g>
        )}

        <BrandChip x={-sw / 2 + 86 * u} y={-sh / 2 + 64 * u} t={t + 5} text={`F${String(frameNum).padStart(2, '0')} / 50`} color={H39.gold} />
        <circle cx={sw / 2 - 42 * u} cy={-sh / 2 + 64 * u} r={8 * u} fill={H39.red} opacity={0.45 + 0.55 * (Math.sin(t / 6) * 0.5 + 0.5)} />
      </g>

      {/* Clapperboard resting on ground */}
      <g transform={`translate(${clapX} ${ground}) scale(${u})`}>
        <ellipse cx={0} cy={6} rx={72} ry={10} fill="#000" opacity={0.42} />
        <rect x={-64} y={-106} width={128} height={104} rx={8} fill="#210B26" stroke={H39.ink} strokeWidth={4} />
        <line x1={-46} y1={-62} x2={46} y2={-62} stroke={H39.plumBorder} strokeWidth={3} />
        <line x1={-46} y1={-34} x2={26} y2={-34} stroke={H39.plumBorder} strokeWidth={3} />
        <text x={0} y={-74} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={H39.gold}>
          HEARTBEAT
        </text>
        <g transform={`translate(-64 -106) rotate(${clapAngle})`}>
          <rect x={0} y={-24} width={128} height={24} rx={5} fill={H39.cream} stroke={H39.ink} strokeWidth={3.5} />
          {[14, 48, 82].map((sx2) => (
            <polygon key={sx2} points={`${sx2},-24 ${sx2 + 18},-24 ${sx2 + 8},0 ${sx2 - 10},0`} fill={H39.ink} />
          ))}
        </g>
      </g>

      {/* Studio floor lamp on opposite side */}
      <g transform={`translate(${spotX} ${ground}) scale(${u})`}>
        <path d="M -38 0 L 0 -170 L 38 0" fill="none" stroke={H39.ink} strokeWidth={8} strokeLinecap="round" />
        <path d="M -38 0 L 0 -170 L 38 0" fill="none" stroke={H39.plumLight} strokeWidth={3} strokeLinecap="round" />
        <polygon points="-28,-194 18,-178 10,-150 -36,-166" fill="#2E1336" stroke={H39.ink} strokeWidth={4} />
        <Glow x={-36} y={-180} r={80} kind="warm" o={0.6} />
      </g>

      {/* Plane 3: Ground stage */}
      <StageGround W={W} ground={ground} fill={H39.groundAlt} rim={H39.cream} />
      <MidAtmosphere
        id={id}
        t={t}
        W={W}
        H={H}
        lights={[
          [sx, sy, 480 * u],
          [W * 0.48, ground - 150 * u, 420 * u],
        ]}
        veil={0.44}
      />
    </g>
  );
};

// Precomputed 26 normalized tracking dot coordinates inside the heart silhouette
const MOCAP_DOTS: [number, number][] = [
  [0, -56], [-34, -78], [34, -78], [-68, -64], [68, -64],
  [-88, -28], [-44, -36], [0, -24], [44, -36], [88, -28],
  [-74, 14], [-36, 8], [0, 14], [36, 8], [74, 14],
  [-52, 48], [-22, 42], [22, 42], [52, 48],
  [-24, 76], [0, 70], [24, 76], [0, 94],
];

const MOCAP_EDGES: [number, number][] = [
  [0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 9], [1, 6], [2, 8], [0, 7],
  [5, 6], [6, 7], [7, 8], [8, 9], [5, 10], [6, 11], [7, 12], [8, 13], [9, 14],
  [10, 11], [11, 12], [12, 13], [13, 14], [10, 15], [11, 16], [12, 16], [12, 17],
  [13, 17], [14, 18], [15, 16], [16, 17], [17, 18], [15, 19], [16, 20], [17, 20],
  [18, 21], [19, 20], [20, 21], [19, 22], [20, 22], [21, 22],
];

export const DotsSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const { vert, u, cx, cy } = frameMetrics(W, H);
  const v = shotVariant(sp, id, 4);
  const pulse = beatPulse(t, 36);

  if (layer === 'far') {
    return (
      <g>
        <PlumFarBackdrop id={id} t={t} W={W} H={H} rayColor={H39.gold} rayO={0.08} rings={false} />
        {/* Faint distant perspective lattice */}
        <g stroke={H39.plumLight} strokeWidth={1.5} opacity={0.28}>
          {[-2, -1, 0, 1, 2].map((k) => (
            <line key={k} x1={W * 0.5 + k * 340} y1={-100} x2={W * 0.5 + k * 210} y2={ground} />
          ))}
        </g>
      </g>
    );
  }
  if (layer === 'near') {
    return <NearFraming id={id} t={t} W={W} H={H} ground={ground} kind="console" accent={H39.gold} />;
  }

  const sc = (vert ? 1.88 : 2.0) * u;
  const twistRad = Math.sin(t / 18) * 0.16 + pulse * 0.14;
  const transformDot = ([dx, dy]: [number, number], timeOff = 0): [number, number] => {
    const p2 = beatPulse(t + timeOff, 36);
    const s = 1 + p2 * 0.09;
    const tr = Math.sin((t + timeOff) / 18) * 0.16 + p2 * 0.14;
    const ang = tr * (dy / 100);
    const rx = dx * Math.cos(ang) - dy * Math.sin(ang);
    const ry = dx * Math.sin(ang) + dy * Math.cos(ang);
    return [rx * s * sc, ry * s * sc];
  };

  const pts = MOCAP_DOTS.map((pt) => transformDot(pt));
  const gantryY = vert ? cy - 295 * u : 245;

  return (
    <g>
      {/* Plane 1: Overhead mocap camera truss */}
      <g opacity={0.88}>
        <line x1={cx - 320 * u} y1={gantryY} x2={cx + 320 * u} y2={gantryY} stroke={H39.ink} strokeWidth={8} />
        <line x1={cx - 320 * u} y1={gantryY} x2={cx + 320 * u} y2={gantryY} stroke={H39.plumBorder} strokeWidth={3} />
        {[-220, -80, 80, 220].map((ox, i) => {
          const blink = 0.4 + 0.6 * (Math.sin(t / 7 + i * 1.9) * 0.5 + 0.5);
          return (
            <g key={i} transform={`translate(${cx + ox * u} ${gantryY}) scale(${u})`}>
              <Cone d={`M -8 12 L 8 12 L ${-ox * 0.45 + 65} 210 L ${-ox * 0.45 - 65} 210 Z`} o={0.1} />
              <rect x={-16} y={-8} width={32} height={22} rx={5} fill="#26102C" stroke={H39.ink} strokeWidth={3.5} />
              <circle cx={0} cy={4} r={5} fill={i % 2 === 0 ? H39.red : H39.cyan} opacity={blink} />
            </g>
          );
        })}
      </g>

      {/* Plane 2: Wireframe heart + glowing cream/gold tracking dots */}
      <g transform={`translate(${cx} ${cy})`}>
        <Glow x={0} y={0} r={340 * u} kind="warm" o={0.35 + 0.25 * pulse} />
        {/* Variant 2: ghosted prior motion frames */}
        {v === 2 ? (
          [-10, -5].map((off, gi) => {
            const gpts = MOCAP_DOTS.map((pt) => transformDot(pt, off));
            return (
              <g key={gi} opacity={0.22 + gi * 0.12}>
                {MOCAP_EDGES.map(([a, b], ei) => (
                  <line key={ei} x1={gpts[a][0]} y1={gpts[a][1]} x2={gpts[b][0]} y2={gpts[b][1]} stroke={H39.cyan} strokeWidth={2} />
                ))}
              </g>
            );
          })
        ) : null}

        {/* Variant 3: extra deep tracking clusters */}
        {v === 3 ? (
          <g opacity={0.55}>
            {Array.from({ length: 18 }).map((_, i) => {
              const ax = (rnd(shotSeed(id), i) - 0.5) * 760 * u;
              const ay = (rnd(shotSeed(id) + 5, i) - 0.5) * 440 * u;
              return <circle key={i} cx={ax} cy={ay} r={2.5 + (i % 3)} fill={i % 2 ? H39.gold : H39.cream} />;
            })}
          </g>
        ) : null}

        <HeartVector
          scale={sc}
          rot={(twistRad * 180) / Math.PI * 0.35}
          sx={1 + pulse * 0.08}
          sy={1 - pulse * 0.05}
          fill="#260A2B"
          shade="#19051D"
          rim={H39.plumBorder}
          opacity={0.85}
        />

        {MOCAP_EDGES.map(([a, b], i) => (
          <line key={i} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} stroke={H39.gold} strokeWidth={2} opacity={0.52} />
        ))}

        {pts.map(([px, py], i) => {
          const isGold = (i + Math.floor(t / 12)) % 4 === 0;
          return (
            <g key={i}>
              {isGold ? <Glow x={px} y={py} r={24 * u} kind="warm" o={0.6} /> : null}
              {v === 1 && i % 3 === 0 ? (
                <line
                  x1={px}
                  y1={py}
                  x2={px + Math.cos(t / 16 + i) * 28 * u}
                  y2={py + Math.sin(t / 16 + i) * 22 * u}
                  stroke={H39.cyan}
                  strokeWidth={2.5}
                  strokeLinecap="round"
                />
              ) : null}
              <circle
                cx={px}
                cy={py}
                r={(isGold ? 7.5 : 5.5) * u}
                fill={isGold ? H39.gold : H39.cream}
                stroke={H39.ink}
                strokeWidth={2.5}
              />
            </g>
          );
        })}
      </g>

      {/* Plane 3: Ground calibration grid */}
      <StageGround W={W} ground={ground} rim={H39.gold} gridColor={H39.gold} />
      <MidAtmosphere
        id={id}
        t={t}
        W={W}
        H={H}
        lights={[
          [cx, cy, 460 * u],
          [W * 0.48, ground - 140 * u, 410 * u],
        ]}
        veil={0.4}
      />
    </g>
  );
};

export const TwistSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const { vert, u, cx, cy } = frameMetrics(W, H);
  const v = shotVariant(sp, id, 4);
  const cyc = ((t % 90) + 90) % 90 / 90;
  const activePhase = Math.floor(cyc * 3);
  const pulse = beatPulse(t, 36);

  if (layer === 'far') {
    return (
      <g>
        <PlumFarBackdrop id={id} t={t} W={W} H={H} rayColor={H39.gold} rayO={0.09} rings={true} />
        <g transform={`translate(${cx} ${cy}) rotate(${-t * 0.22})`} opacity={0.32}>
          <circle r={390 * u} fill="none" stroke={H39.gold} strokeWidth={2.5} strokeDasharray="24 18" />
        </g>
      </g>
    );
  }
  if (layer === 'near') {
    return <NearFraming id={id} t={t} W={W} H={H} ground={ground} kind="arch" accent={H39.gold} />;
  }

  const phaseNames = ['CONTRACT', 'RELAX', 'TWIST'];
  const twistDeg = Math.sin(t / 15) * 14 + pulse * 6;
  const hs = (vert ? 1.75 : 1.9) * u;

  return (
    <g>
      {/* Plane 1: Circular 3-phase cycle dial */}
      <g transform={`translate(${cx} ${cy}) scale(${u})`}>
        <circle r={260} fill={H39.plumFar} opacity={0.72} stroke={H39.plumBorder} strokeWidth={3.5} />
        <circle r={215} fill="none" stroke={H39.plumLight} strokeWidth={2} strokeDasharray="10 10" />
        {phaseNames.map((label, i) => {
          const ang = (-90 + i * 120) * (Math.PI / 180);
          const lx = Math.cos(ang) * 260;
          const ly = Math.sin(ang) * 260;
          const active = activePhase === i;
          return (
            <g key={label} transform={`translate(${lx} ${ly})`}>
              <circle r={active ? 14 : 9} fill={active ? H39.gold : H39.plumMid} stroke={H39.ink} strokeWidth={3} />
              <BrandChip x={0} y={ly < 0 ? -34 : 34} t={t + 6} text={label} color={active ? PALETTE.gold : PALETTE.cream} />
            </g>
          );
        })}
      </g>

      {/* Plane 2: Twisting chamber + curved torsion arrows */}
      <Glow x={cx} y={cy} r={340 * u} kind="warm" o={0.4 + 0.25 * pulse} />
      {v === 2 ? (
        // Side-by-side squeeze vs twist comparison
        <g transform={`translate(${cx} ${cy}) scale(${u})`}>
          <HeartVector x={-145} y={10} scale={1.15} sx={1 + pulse * 0.14} sy={1 - pulse * 0.1} fill={H39.heartDeep} />
          <HeartVector x={145} y={10} scale={1.2} rot={twistDeg} sx={1 + pulse * 0.1} sy={1 - pulse * 0.08} twistPhase={t / 11} glow={true} />
          <path d="M -36 -10 Q 0 -46 36 -10" fill="none" stroke={H39.gold} strokeWidth={5} strokeLinecap="round" />
        </g>
      ) : (
        <g>
          {/* Back torsion arc behind heart */}
          <g transform={`translate(${cx} ${cy}) scale(${u})`} opacity={0.45}>
            <path d="M -210 -40 C -140 -140 140 -140 210 -40" fill="none" stroke={H39.cyan} strokeWidth={10} strokeLinecap="round" strokeDasharray="18 14" strokeDashoffset={-t * 2.5} />
          </g>
          <HeartVector
            x={cx}
            y={cy}
            scale={hs}
            rot={twistDeg}
            sx={1 + pulse * 0.1}
            sy={1 - pulse * 0.07}
            twistPhase={t / 12}
            glow={true}
          />
          {/* Front bold curved gold torsion arrow */}
          <g transform={`translate(${cx} ${cy}) scale(${u})`}>
            <path
              d="M -230 16 C -140 128 140 128 225 18"
              fill="none"
              stroke={H39.ink}
              strokeWidth={16}
              strokeLinecap="round"
            />
            <path
              d="M -230 16 C -140 128 140 128 225 18"
              fill="none"
              stroke={H39.gold}
              strokeWidth={9}
              strokeLinecap="round"
              strokeDasharray={v === 1 ? '26 14' : undefined}
              strokeDashoffset={v === 1 ? -t * 3 : undefined}
            />
            <polygon points="232,12 204,2 214,34" fill={H39.gold} stroke={H39.ink} strokeWidth={3.5} />
            {v === 3 ? (
              <ellipse cx={0} cy={12} rx={250} ry={78} fill="none" stroke={H39.cyan} strokeWidth={3} strokeDasharray="12 16" strokeDashoffset={t * 2} opacity={0.75} />
            ) : null}
          </g>
        </g>
      )}

      {/* Plane 3: Ground stage */}
      <StageGround W={W} ground={ground} rim={H39.gold} />
      <MidAtmosphere
        id={id}
        t={t}
        W={W}
        H={H}
        lights={[
          [cx, cy, 480 * u],
          [W * 0.48, ground - 140 * u, 420 * u],
        ]}
        veil={0.42}
      />
    </g>
  );
};

export const CrowdSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { vert, u, cx, cy } = frameMetrics(W, H);
  const v = shotVariant(sp, id, 4);

  if (layer === 'far') {
    return (
      <g>
        <PlumFarBackdrop id={id} t={t} W={W} H={H} rayColor={H39.heartHi} rayO={0.08} rings={false} />
        {/* Tiny distant spark crowd fading into deep plum */}
        {Array.from({ length: 42 }).map((_, i) => {
          const sx = (rnd(shotSeed(id), i) * 1.1 - 0.05) * W;
          const sy = (rnd(shotSeed(id) + 2, i) * 0.65 + 0.12) * H;
          return <circle key={i} cx={sx} cy={sy} r={2.2} fill={i % 3 === 0 ? H39.gold : H39.heartHi} opacity={0.35} />;
        })}
      </g>
    );
  }
  if (layer === 'near') {
    return <NearFraming id={id} t={t} W={W} H={H} ground={ground} kind="console" accent={H39.heartHi} />;
  }

  const cols = vert ? 6 : 8;
  const rows = vert ? 5 : 4;
  const wallW = (vert ? 700 : 880) * u;
  const wallH = (vert ? 400 : 350) * u;
  const wx = cx;
  const wy = cy;
  const countVal = Math.round(lerp(12000, 78113, easeOut(clamp(p * 1.35))));

  return (
    <g>
      {/* Plane 1: Panoramic data wall */}
      <g transform={`translate(${wx} ${wy})`}>
        <Glow x={0} y={0} r={440 * u} kind="red" o={0.35} />
        <rect x={-wallW / 2} y={-wallH / 2} width={wallW} height={wallH} rx={22 * u} fill="#1A071E" stroke={H39.ink} strokeWidth={4} />
        <rect x={-wallW / 2 + 8 * u} y={-wallH / 2 + 8 * u} width={wallW - 16 * u} height={wallH - 16 * u} rx={16 * u} fill="none" stroke={H39.plumBorder} strokeWidth={2.5} />

        {/* Variant 1: 3 cohort check arcs (UK / US / FI) */}
        {v === 1 ? (
          <g opacity={0.75}>
            {[-wallW * 0.28, 0, wallW * 0.28].map((bx, ci) => (
              <circle key={ci} cx={bx} cy={0} r={110 * u} fill="none" stroke={ci === 1 ? H39.gold : H39.cyan} strokeWidth={3} strokeDasharray="10 8" />
            ))}
          </g>
        ) : null}

        {/* Plane 2: Array of beating mini hearts */}
        {Array.from({ length: rows * cols }).map((_, idx) => {
          const r = Math.floor(idx / cols);
          const c = idx % cols;
          const gx = lerp(-wallW * 0.4, wallW * 0.4, c / Math.max(1, cols - 1));
          const gy = lerp(-wallH * 0.3, wallH * 0.36, r / Math.max(1, rows - 1));
          const phase = v === 2 ? (c + r) * 5 : (idx * 7) % 36;
          const b = beatPulse(t, 36, phase);
          const highlight = v === 3 ? c === Math.floor(t / 15) % cols : idx % 7 === 0;
          return (
            <HeartVector
              key={idx}
              x={gx}
              y={gy}
              scale={(0.24 + 0.05 * b) * u}
              fill={highlight ? H39.gold : idx % 3 === 0 ? H39.heartHi : H39.heart}
              strokeWidth={3}
            />
          );
        })}

        {/* Animated counter header strip */}
        <g transform={`translate(0 ${-wallH / 2 + 30 * u})`}>
          <rect x={-145 * u} y={-22 * u} width={290 * u} height={44 * u} rx={12 * u} fill={H39.bgDeep} stroke={H39.gold} strokeWidth={3} />
          <text y={9 * u} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={26 * u} fill={PALETTE.gold}>
            {countVal.toLocaleString()}
          </text>
        </g>
      </g>

      {/* Plane 3: Ground stage */}
      <StageGround W={W} ground={ground} rim={H39.heartHi} />
      <MidAtmosphere
        id={id}
        t={t}
        W={W}
        H={H}
        lights={[
          [wx, wy, 520 * u],
          [W * 0.48, ground - 140 * u, 420 * u],
        ]}
        veil={0.4}
      />
    </g>
  );
};

export const DnaSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const { vert, u, cx, cy } = frameMetrics(W, H);
  const v = shotVariant(sp, id, 4);

  if (layer === 'far') {
    return (
      <g>
        <PlumFarBackdrop id={id} t={t} W={W} H={H} rayColor={H39.cyan} rayO={0.1} rings={false} />
        <HazeBand id={`h39_${id}_dna_hz`} W={W} y={cy} h={320 * u} color="#281448" o={0.3} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearFraming id={id} t={t} W={W} H={H} ground={ground} kind="organic" accent={H39.cyan} />;
  }

  const rungs = 39;
  const horizontal = v === 1;
  const span = (horizontal ? (vert ? 720 : 1080) : vert ? 540 : 480) * u;
  const amp = (horizontal ? 84 : 115) * u;
  const angleTilt = horizontal ? 0 : vert ? 10 : -18;

  const points = Array.from({ length: rungs }).map((_, i) => {
    const frac = i / (rungs - 1);
    const pos = (frac - 0.5) * span;
    const th = i * 0.42 + t * 0.045;
    const off = Math.sin(th) * amp;
    const depth = Math.cos(th); // -1..1
    const isHot = i % 3 === 0 || Math.abs((t * 0.35) % rungs - i) < 2.2;
    return { i, pos, off, depth, isHot };
  });

  const strandA = points.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${(horizontal ? pt.pos : pt.off).toFixed(1)} ${(horizontal ? pt.off : pt.pos).toFixed(1)}`).join(' ');
  const strandB = points.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${(horizontal ? pt.pos : -pt.off).toFixed(1)} ${(horizontal ? -pt.off : pt.pos).toFixed(1)}`).join(' ');

  return (
    <g>
      {/* Plane 1: Genomic scale columns & check beams */}
      <g opacity={0.45}>
        <rect x={cx - 280 * u} y={cy - 260 * u} width={560 * u} height={520 * u} rx={24 * u} fill={H39.plumFar} stroke={H39.plumLight} strokeWidth={2} />
      </g>

      {/* Plane 2: 39-rung double helix */}
      <g transform={`translate(${cx} ${cy}) rotate(${angleTilt})`}>
        <Glow x={0} y={0} r={340 * u} kind="cool" o={0.35} />
        <Glow x={0} y={0} r={220 * u} kind="warm" o={0.25} />

        {/* Back strand */}
        <path d={strandB} fill="none" stroke={H39.ink} strokeWidth={11 * u} strokeLinecap="round" opacity={0.6} />
        <path d={strandB} fill="none" stroke={H39.cyan} strokeWidth={5 * u} strokeLinecap="round" opacity={0.55} />

        {/* 39 glowing rungs */}
        {points.map((pt) => {
          const x1 = horizontal ? pt.pos : pt.off;
          const y1 = horizontal ? pt.off : pt.pos;
          const x2 = horizontal ? pt.pos : -pt.off;
          const y2 = horizontal ? -pt.off : pt.pos;
          const col = pt.isHot ? H39.gold : H39.heartHi;
          return (
            <g key={pt.i} opacity={0.55 + 0.45 * (pt.depth * 0.5 + 0.5)}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={H39.ink} strokeWidth={6.5 * u} strokeLinecap="round" />
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={col} strokeWidth={3 * u} strokeLinecap="round" />
              {pt.isHot ? <circle cx={(x1 + x2) / 2} cy={(y1 + y2) / 2} r={v === 2 ? 7 * u : 4.5 * u} fill={H39.gold} stroke={H39.ink} strokeWidth={2} /> : null}
              <circle cx={x1} cy={y1} r={5 * u} fill={H39.cream} stroke={H39.ink} strokeWidth={2} />
              <circle cx={x2} cy={y2} r={5 * u} fill={col} stroke={H39.ink} strokeWidth={2} />
            </g>
          );
        })}

        {/* Front strand */}
        <path d={strandA} fill="none" stroke={H39.ink} strokeWidth={12 * u} strokeLinecap="round" />
        <path d={strandA} fill="none" stroke={H39.heartHi} strokeWidth={5.5 * u} strokeLinecap="round" />

        {/* Variant 3: 3 verification scan rings */}
        {v === 3
          ? [-140, 0, 140].map((ry, ri) => (
              <ellipse
                key={ri}
                cx={horizontal ? ry * u : 0}
                cy={horizontal ? 0 : ry * u}
                rx={horizontal ? 24 * u : 155 * u}
                ry={horizontal ? 120 * u : 24 * u}
                fill="none"
                stroke={ri === 1 ? H39.gold : H39.cyan}
                strokeWidth={3.5}
              />
            ))
          : null}
      </g>

      <BrandChip x={cx + (vert ? 210 : 280) * u} y={cy - 170 * u} t={t + 6} text="39 LOCI" color={PALETTE.gold} />

      {/* Plane 3: Ground stage */}
      <StageGround W={W} ground={ground} rim={H39.cyan} gridColor={H39.cyan} />
      <MidAtmosphere
        id={id}
        t={t}
        W={W}
        H={H}
        lights={[
          [cx, cy, 480 * u],
          [W * 0.48, ground - 140 * u, 420 * u],
        ]}
        veil={0.4}
      />
    </g>
  );
};
