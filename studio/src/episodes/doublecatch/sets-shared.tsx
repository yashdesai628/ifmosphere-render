import React from 'react';
import { clamp, easeInOut, easeOut, lerp, rnd } from '../../engine/anim';
import { DuskSky, NightSky, Rays, Stars, Sun, Moon } from '../../engine/kit';
import { Cone, Glow } from '../../engine/light';
import { GroundPlane, PALETTE } from '../../brand';

export type ShotMeta = {
  shotId: string;
  num: number;
  seed: number;
  vert: boolean;
  isShort: boolean;
  sp: Record<string, unknown>;
};

export const parseShot = (id: string, sp: Record<string, unknown>, W: number, H: number): ShotMeta => {
  const shotId = id.replace(/(far|mid|near)$/, '');
  const num = parseInt(shotId.replace(/\D/g, ''), 10) || 1;
  const vert = H > W;
  const isShort = vert && num <= 15;
  return {
    shotId,
    num,
    seed: num * 43 + (isShort ? 900 : 100),
    vert,
    isShort,
    sp,
  };
};

export const DARK_OUTLINE = '#121019';
export const STEEL_BASE = '#939EB5';
export const STEEL_LIGHT = '#C4CEE0';
export const STEEL_DARK = '#5B647A';
export const TILE_BLACK = '#1F2132';
export const TOWER_STEEL = '#2C324A';
export const TOWER_LIT = '#4C567A';

/** Full-frame night/space backdrop covering pan/zoom bounds in both 16:9 and 9:16. */
export const SkyBackdrop: React.FC<{
  id: string;
  t: number;
  W: number;
  H: number;
  horizonY: number;
  seed: number;
  mode?: 'space' | 'night' | 'dusk' | 'reentry' | 'dawn';
  sun?: { x: number; y: number; r?: number };
  moon?: { x: number; y: number; r?: number };
  rays?: { x: number; y: number; color?: string; o?: number };
}> = ({ id, t, W, H, horizonY, seed, mode = 'night', sun, moon, rays }) => {
  const x0 = -1000;
  const y0 = -1000;
  const w = W + 2000;
  const h = H + 2000;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}bg`} x1="0" y1={y0} x2="0" y2={horizonY + 80} gradientUnits="userSpaceOnUse">
          {mode === 'dusk' ? (
            <>
              <stop offset="0%" stopColor="#14102D" />
              <stop offset="52%" stopColor="#432459" />
              <stop offset="85%" stopColor="#A64D4B" />
              <stop offset="100%" stopColor="#E68B50" />
            </>
          ) : mode === 'dawn' ? (
            <>
              <stop offset="0%" stopColor="#080614" />
              <stop offset="55%" stopColor="#19163B" />
              <stop offset="88%" stopColor="#5C2D49" />
              <stop offset="100%" stopColor="#B85B43" />
            </>
          ) : mode === 'reentry' ? (
            <>
              <stop offset="0%" stopColor="#080614" />
              <stop offset="50%" stopColor="#1C0A18" />
              <stop offset="85%" stopColor="#4F1518" />
              <stop offset="100%" stopColor="#94321D" />
            </>
          ) : mode === 'space' ? (
            <>
              <stop offset="0%" stopColor={PALETTE.space} />
              <stop offset="100%" stopColor="#0D0C20" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor={PALETTE.space} />
              <stop offset="60%" stopColor="#10132E" />
              <stop offset="100%" stopColor="#1B2852" />
            </>
          )}
        </linearGradient>
      </defs>
      <rect x={x0} y={y0} width={w} height={h} fill={`url(#${id}bg)`} />
      {mode === 'night' && <NightSky id={`${id}ns`} x0={x0} y0={y0} w={w} h={horizonY + 1100} horizonY={horizonY} />}
      {mode === 'dusk' && <DuskSky id={`${id}ds`} x0={x0} y0={y0} w={w} h={horizonY + 1100} horizonY={horizonY} />}
      {mode === 'night' || mode === 'space' || mode === 'dawn' || mode === 'reentry' ? (
        <Stars
          seed={seed}
          x0={-600}
          y0={-700}
          w={W + 1200}
          h={Math.max(900, horizonY + 600)}
          t={t}
          n={mode === 'space' ? 140 : 105}
          o={mode === 'reentry' ? 0.45 : 0.88}
        />
      ) : (
        <Stars seed={seed} x0={-600} y0={-700} w={W + 1200} h={horizonY * 0.65} t={t} n={50} o={0.45} />
      )}
      {sun ? <Sun x={sun.x} y={sun.y} r={sun.r ?? 46} t={t} /> : null}
      {moon ? <Moon x={moon.x} y={moon.y} r={moon.r ?? 42} bloom={1.1} /> : null}
      {rays ? <Rays x={rays.x} y={rays.y} t={t} o={rays.o ?? 0.14} color={rays.color ?? '#DCE6FF'} /> : null}
    </g>
  );
};

/** Multi-layered animated Raptor engine plume with warm glow and Mach shock diamonds. */
export const Plume: React.FC<{
  t: number;
  x?: number;
  y?: number;
  w?: number;
  len?: number;
  power?: number;
  blueCore?: boolean;
}> = ({ t, x = 0, y = 0, w = 44, len = 190, power = 1, blueCore = false }) => {
  if (power <= 0.02) return null;
  const flick = 1 + 0.13 * Math.sin(t * 1.15) + 0.07 * Math.cos(t * 2.1);
  const L = len * power * flick;
  const W = w * (0.7 + 0.3 * power);
  const outerCol = blueCore ? '#6EB8FF' : '#FF6B2B';
  const midCol = blueCore ? '#BCE8FF' : '#FFB84D';
  const coreCol = '#FFF6D6';
  return (
    <g transform={`translate(${x} ${y})`} opacity={clamp(power * 1.15)}>
      <Glow x={0} y={L * 0.35} r={Math.max(85, L * 0.9)} kind={blueCore ? 'cool' : 'warm'} o={0.65 * power} />
      <path d={`M ${-W * 0.55} 0 Q ${-W * 0.8} ${L * 0.45} 0 ${L} Q ${W * 0.8} ${L * 0.45} ${W * 0.55} 0 Z`} fill={outerCol} opacity={0.85} />
      <path d={`M ${-W * 0.36} 0 Q ${-W * 0.52} ${L * 0.4} 0 ${L * 0.78} Q ${W * 0.52} ${L * 0.4} ${W * 0.36} 0 Z`} fill={midCol} />
      <path d={`M ${-W * 0.18} 0 Q ${-W * 0.22} ${L * 0.3} 0 ${L * 0.52} Q ${W * 0.22} ${L * 0.3} ${W * 0.18} 0 Z`} fill={coreCol} />
      {[0.22, 0.42, 0.62].map((f, i) => (
        <polygon
          key={i}
          points={`0,${L * f - 8} ${W * 0.16},${L * f} 0,${L * f + 10} ${-W * 0.16},${L * f}`}
          fill={coreCol}
          opacity={0.65 - i * 0.18}
        />
      ))}
    </g>
  );
};

/** Super Heavy Booster hull (origin at engine skirt bottom y=0, hull extends up to y=-280 at scale 1). */
export const BoosterHull: React.FC<{
  t: number;
  plume?: number;
  finAngle?: number;
  rcs?: number;
  hotStageRing?: boolean;
  dim?: number;
  highlight?: string;
}> = ({ t, plume = 0, finAngle = 0, rcs = 0, hotStageRing = true, dim = 1, highlight }) => {
  const bw = 54;
  const bh = 275;
  return (
    <g opacity={dim}>
      {plume > 0 && <Plume t={t} x={0} y={8} w={52} len={175} power={plume} />}
      {highlight && (
        <rect x={-bw / 2 - 10} y={-bh - 10} width={bw + 20} height={bh + 20} rx={12} fill="none" stroke={highlight} strokeWidth={4} opacity={0.65 + 0.25 * Math.sin(t * 0.15)} />
      )}
      {/* Engine bells */}
      {[-16, 0, 16].map((ex, i) => (
        <polygon key={i} points={`${ex - 7},0 ${ex + 7},0 ${ex + 9},10 ${ex - 9},10`} fill="#272A3D" stroke={DARK_OUTLINE} strokeWidth={3} />
      ))}
      {/* Main cylinder */}
      <rect x={-bw / 2} y={-bh} width={bw} height={bh} rx={4} fill={STEEL_BASE} stroke={DARK_OUTLINE} strokeWidth={4} />
      {/* Highlight and shadow vertical bands */}
      <rect x={-bw / 2 + 4} y={-bh + 4} width={14} height={bh - 8} fill={STEEL_LIGHT} opacity={0.75} />
      <rect x={bw / 2 - 14} y={-bh + 4} width={10} height={bh - 8} fill={STEEL_DARK} opacity={0.8} />
      {/* Black chine strakes */}
      <rect x={-bw / 2 - 4} y={-bh + 48} width={6} height={180} rx={2} fill={TILE_BLACK} stroke={DARK_OUTLINE} strokeWidth={2.5} />
      <rect x={bw / 2 - 2} y={-bh + 48} width={6} height={180} rx={2} fill={TILE_BLACK} stroke={DARK_OUTLINE} strokeWidth={2.5} />
      {/* Ring weld seams */}
      {[-50, -100, -150, -200, -242].map((ry, i) => (
        <line key={i} x1={-bw / 2 + 2} y1={ry} x2={bw / 2 - 2} y2={ry} stroke={DARK_OUTLINE} strokeWidth={2} opacity={0.35} />
      ))}
      {/* Hot-stage vented interstage */}
      {hotStageRing && (
        <g>
          <rect x={-bw / 2} y={-bh - 20} width={bw} height={22} rx={2} fill="#25293C" stroke={DARK_OUTLINE} strokeWidth={3.5} />
          {[-18, -9, 0, 9, 18].map((vx, i) => (
            <rect key={i} x={vx - 2.5} y={-bh - 15} width={5} height={12} rx={1} fill="#0B0914" />
          ))}
        </g>
      )}
      {/* Grid fins near top */}
      {[-1, 1].map((side) => (
        <g key={side} transform={`translate(${side * (bw / 2 + 2)} ${-bh + 24}) rotate(${side * finAngle})`}>
          <rect x={side > 0 ? 0 : -26} y={-8} width={26} height={16} rx={2} fill="#363D57" stroke={DARK_OUTLINE} strokeWidth={3} />
          <line x1={side > 0 ? 8 : -8} y1={-7} x2={side > 0 ? 8 : -8} y2={7} stroke={DARK_OUTLINE} strokeWidth={2} />
          <line x1={side > 0 ? 17 : -17} y1={-7} x2={side > 0 ? 17 : -17} y2={7} stroke={DARK_OUTLINE} strokeWidth={2} />
        </g>
      ))}
      {/* Cold-gas RCS thruster puffs */}
      {rcs !== 0 && (
        <g transform={`translate(${rcs > 0 ? bw / 2 + 6 : -bw / 2 - 6} ${-bh + 18})`} opacity={0.75}>
          <ellipse cx={rcs * 24} cy={0} rx={24} ry={7} fill="#DCE8FF" opacity={0.55} />
          <ellipse cx={rcs * 12} cy={0} rx={12} ry={4} fill="#FFFFFF" opacity={0.8} />
        </g>
      )}
    </g>
  );
};

/** Starship upper stage hull (origin at skirt bottom y=0, tip at y=-215 at scale 1). */
export const ShipHull: React.FC<{
  t: number;
  plume?: number;
  bluePlume?: boolean;
  heatTiles?: boolean;
  bayOpen?: number;
  dim?: number;
  highlight?: string;
}> = ({ t, plume = 0, bluePlume = false, heatTiles = true, bayOpen = 0, dim = 1, highlight }) => {
  const sw = 54;
  const sh = 215;
  return (
    <g opacity={dim}>
      {plume > 0 && <Plume t={t} x={0} y={8} w={40} len={145} power={plume} blueCore={bluePlume} />}
      {highlight && (
        <path
          d={`M ${-sw / 2 - 10} 10 L ${-sw / 2 - 10} -130 Q -22 -210 0 -226 Q 22 -210 ${sw / 2 + 10} -130 L ${sw / 2 + 10} 10 Z`}
          fill="none"
          stroke={highlight}
          strokeWidth={4}
          opacity={0.65 + 0.25 * Math.sin(t * 0.15)}
        />
      )}
      {/* Aft flaps */}
      <polygon points={`${-sw / 2},-4 ${-sw / 2 - 22},6 ${-sw / 2 - 16},-56 ${-sw / 2},-68`} fill={TILE_BLACK} stroke={DARK_OUTLINE} strokeWidth={3.5} strokeLinejoin="round" />
      <polygon points={`${sw / 2},-4 ${sw / 2 + 22},6 ${sw / 2 + 16},-56 ${sw / 2},-68`} fill="#3E455C" stroke={DARK_OUTLINE} strokeWidth={3.5} strokeLinejoin="round" />
      {/* Forward flaps */}
      <polygon points={`${-sw / 2 + 5},-148 ${-sw / 2 - 14},-140 ${-sw / 2 - 6},-176 ${-sw / 2 + 11},-184`} fill={TILE_BLACK} stroke={DARK_OUTLINE} strokeWidth={3.5} strokeLinejoin="round" />
      <polygon points={`${sw / 2 - 5},-148 ${sw / 2 + 14},-140 ${sw / 2 + 6},-176 ${sw / 2 - 11},-184`} fill="#3E455C" stroke={DARK_OUTLINE} strokeWidth={3.5} strokeLinejoin="round" />
      {/* Engine skirt */}
      {[-12, 0, 12].map((ex, i) => (
        <polygon key={i} points={`${ex - 6},0 ${ex + 6},0 ${ex + 8},9 ${ex - 8},9`} fill="#272A3D" stroke={DARK_OUTLINE} strokeWidth={3} />
      ))}
      {/* Main hull + nosecone */}
      <path
        d={`M ${-sw / 2} 0 L ${-sw / 2} -125 Q ${-sw / 2 + 2} -192 0 -${sh} Q ${sw / 2 - 2} -192 ${sw / 2} -125 L ${sw / 2} 0 Z`}
        fill={STEEL_BASE}
        stroke={DARK_OUTLINE}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      {/* Left dark heatshield tile side vs right stainless steel highlight */}
      {heatTiles && (
        <path
          d={`M ${-sw / 2 + 2} -2 L ${-sw / 2 + 2} -124 Q ${-sw / 2 + 4} -188 0 -${sh - 4} L -2 -2 Z`}
          fill={TILE_BLACK}
          opacity={0.92}
        />
      )}
      <path
        d={`M 6 -2 L 6 -125 Q 10 -175 4 -${sh - 14} Q 20 -180 ${sw / 2 - 6} -125 L ${sw / 2 - 6} -2 Z`}
        fill={STEEL_LIGHT}
        opacity={0.7}
      />
      {/* Payload dispenser slot */}
      {bayOpen > 0.02 && (
        <g>
          <rect x={-4} y={-136} width={22} height={46} rx={3} fill="#080B18" stroke={DARK_OUTLINE} strokeWidth={3} />
          <rect x={-1} y={-132} width={16} height={38} rx={2} fill="#4CC9F0" opacity={0.35 + 0.25 * Math.sin(t * 0.2)} />
          <rect
            x={-4}
            y={-136 - bayOpen * 26}
            width={22}
            height={14}
            rx={2}
            fill={STEEL_LIGHT}
            stroke={DARK_OUTLINE}
            strokeWidth={3}
          />
        </g>
      )}
      {/* Catch pin lugs under forward flaps */}
      <circle cx={-sw / 2 - 2} cy={-136} r={4.5} fill={PALETTE.gold} stroke={DARK_OUTLINE} strokeWidth={2} />
      <circle cx={sw / 2 + 2} cy={-136} r={4.5} fill={PALETTE.gold} stroke={DARK_OUTLINE} strokeWidth={2} />
    </g>
  );
};

/** Orbital launch tower + Orbital Launch Mount (origin at ground y=0). */
export const LaunchTower: React.FC<{
  t: number;
  height?: number;
  gripOpen?: number; // 0 = closed around stack, 1 = wide open
  gripY?: number; // negative height along tower
  sparks?: boolean;
  beaconColor?: string;
  gripDir?: -1 | 1; // which side grippers reach toward (-1 = left, 1 = right)
}> = ({ t, height = 560, gripOpen = 0.7, gripY = -335, sparks = false, beaconColor = '#FF6A3D', gripDir = -1 }) => {
  const tw = 96;
  const levels = Math.floor(height / 64);
  const pulse = 0.55 + 0.45 * Math.sin(t * 0.22);
  const spread = lerp(18, 42, gripOpen);
  const reach = 135;
  return (
    <g>
      {/* Orbital Launch Mount base pedestal */}
      <rect x={-tw * 0.85} y={-68} width={tw * 1.7} height={68} rx={6} fill="#212538" stroke={DARK_OUTLINE} strokeWidth={4} />
      <rect x={gripDir * 110 - 52} y={-54} width={104} height={54} rx={5} fill="#2B3046" stroke={DARK_OUTLINE} strokeWidth={4} />
      {/* Deflector arch */}
      <path d={`M ${gripDir * 110 - 34} 0 L ${gripDir * 110 - 24} -30 L ${gripDir * 110 + 24} -30 L ${gripDir * 110 + 34} 0 Z`} fill="#0D0C18" stroke={DARK_OUTLINE} strokeWidth={3} />

      {/* Tower core dark backdrop */}
      <rect x={-tw / 2} y={-height} width={tw} height={height} fill="#171A2B" stroke={DARK_OUTLINE} strokeWidth={4} />
      {/* Steel lattice cross-bracing */}
      {Array.from({ length: levels }).map((_, i) => {
        const y0 = -i * 64;
        const y1 = y0 - 64;
        return (
          <g key={i} stroke={TOWER_LIT} strokeWidth={4}>
            <line x1={-tw / 2 + 6} y1={y0} x2={tw / 2 - 6} y2={y1} />
            <line x1={tw / 2 - 6} y1={y0} x2={-tw / 2 + 6} y2={y1} />
            <line x1={-tw / 2} y1={y1} x2={tw / 2} y2={y1} stroke={TOWER_STEEL} strokeWidth={5} />
          </g>
        );
      })}
      {/* Vertical main columns */}
      <rect x={-tw / 2 - 4} y={-height} width={12} height={height} fill={TOWER_STEEL} stroke={DARK_OUTLINE} strokeWidth={3.5} />
      <rect x={tw / 2 - 8} y={-height} width={12} height={height} fill={TOWER_LIT} stroke={DARK_OUTLINE} strokeWidth={3.5} />

      {/* Top lightning mast & blinking aviation beacon */}
      <line x1={0} y1={-height} x2={0} y2={-height - 54} stroke={TOWER_LIT} strokeWidth={5} />
      <Glow x={0} y={-height - 56} r={52} kind={beaconColor === '#4ADE80' ? 'cool' : 'red'} o={0.55 * pulse} />
      <circle cx={0} cy={-height - 56} r={7} fill={beaconColor} stroke={DARK_OUTLINE} strokeWidth={2.5} opacity={0.5 + 0.5 * pulse} />

      {/* Tower floodlight cone shining toward catch zone */}
      <Cone
        d={`M ${gripDir * (tw / 2)} ${-height + 24} L ${gripDir * (tw / 2 + 12)} ${-height + 42} L ${gripDir * 290} 0 L ${gripDir * 60} 0 Z`}
        o={0.14}
      />

      {/* Chopstick carriage + two articulated steel grippers */}
      <g transform={`translate(0 ${gripY})`}>
        <rect x={-tw / 2 - 10} y={-24} width={tw + 20} height={48} rx={6} fill="#363E5B" stroke={DARK_OUTLINE} strokeWidth={4} />
        {/* Upper and lower chopstick beams */}
        {[-1, 1].map((vy, idx) => (
          <g key={idx} transform={`translate(${gripDir * (tw / 2 - 6)} ${vy * 12}) rotate(${vy * gripDir * spread * 0.45})`}>
            <path
              d={`M 0 -9 L ${gripDir * reach} -6 L ${gripDir * (reach + 14)} 0 L ${gripDir * reach} 6 L 0 9 Z`}
              fill="#6A7696"
              stroke={DARK_OUTLINE}
              strokeWidth={4}
              strokeLinejoin="round"
            />
            <line x1={gripDir * 12} y1={0} x2={gripDir * (reach - 10)} y2={0} stroke={PALETTE.gold} strokeWidth={2.5} opacity={0.7} />
          </g>
        ))}
        {/* Contact catch sparks */}
        {sparks && (
          <g transform={`translate(${gripDir * (tw / 2 + reach * 0.72)} 0)`}>
            <Glow x={0} y={0} r={80} kind="warm" o={0.75} />
            {Array.from({ length: 8 }).map((_, i) => {
              const ang = (i / 8) * Math.PI * 2 + t * 0.14;
              const dist = 12 + ((t * 2.2 + i * 7) % 34);
              return (
                <circle
                  key={i}
                  cx={Math.cos(ang) * dist}
                  cy={Math.sin(ang) * dist}
                  r={2.5 + (i % 2)}
                  fill={i % 2 ? '#FFE2B0' : '#FF8A3D'}
                  opacity={1 - dist / 46}
                />
              );
            })}
          </g>
        )}
      </g>
    </g>
  );
};

/** Rolling stylized smoke clouds for launch/deluge sets. */
export const SmokeCloud: React.FC<{ t: number; cx: number; cy: number; spread?: number; scale?: number; side?: -1 | 1 }> = ({
  t,
  cx,
  cy,
  spread = 1,
  scale = 1,
  side = 1,
}) => {
  const drift = Math.sin(t * 0.04) * 14 * side;
  return (
    <g transform={`translate(${cx + drift} ${cy}) scale(${scale})`}>
      {[
        { x: 0, y: 0, r: 54, c: '#D5DCF0' },
        { x: side * 52 * spread, y: 12, r: 46, c: '#B4BED8' },
        { x: side * 102 * spread, y: 20, r: 38, c: '#8F9BB8' },
        { x: side * -40 * spread, y: 16, r: 42, c: '#C8D1E6' },
      ].map((p, i) => (
        <circle
          key={i}
          cx={p.x + Math.sin(t * 0.06 + i) * 6}
          cy={p.y + Math.cos(t * 0.05 + i) * 4}
          r={p.r}
          fill={p.c}
          stroke={DARK_OUTLINE}
          strokeWidth={3.5}
          opacity={0.9}
        />
      ))}
    </g>
  );
};

/** Glowing curved Earth limb for space/orbit/satellites/bigpic sets. */
export const EarthLimb: React.FC<{
  id: string;
  cx: number;
  cy: number;
  r: number;
  seed?: number;
  t: number;
  dayGlow?: boolean;
}> = ({ id, cx, cy, r, seed = 42, t, dayGlow = true }) => (
  <g>
    <defs>
      <radialGradient id={`${id}atm`} cx="50%" cy="15%" r="80%">
        <stop offset="86%" stopColor="#48A9FF" stopOpacity={0} />
        <stop offset="96%" stopColor="#62C4FF" stopOpacity={0.65} />
        <stop offset="100%" stopColor="#1D4D9B" stopOpacity={0} />
      </radialGradient>
      <linearGradient id={`${id}planet`} x1="0" y1={cy - r} x2="0" y2={cy - r * 0.65} gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor={dayGlow ? '#1F4F9E' : '#12244E'} />
        <stop offset="100%" stopColor="#090D22" />
      </linearGradient>
    </defs>
    {/* Atmospheric rim bloom */}
    <circle cx={cx} cy={cy} r={r + 36} fill={`url(#${id}atm)`} />
    <circle cx={cx} cy={cy} r={r} fill={`url(#${id}planet)`} stroke="#74CEFF" strokeWidth={5} />
    {/* Subtle city light clusters on night side */}
    {Array.from({ length: 24 }).map((_, i) => {
      const ang = -Math.PI / 2 + (rnd(seed, i) - 0.5) * 0.72;
      const dist = r - 18 - rnd(seed + 1, i) * 140;
      const px = cx + Math.cos(ang) * dist;
      const py = cy + Math.sin(ang) * dist;
      const tw = 0.45 + 0.55 * Math.sin(t * 0.08 + i);
      return <circle key={i} cx={px} cy={py} r={1.8 + rnd(seed + 2, i) * 2.2} fill="#FFD166" opacity={0.6 * tw} />;
    })}
  </g>
);

/** Drifting atmospheric cloud ribbon for boosterfall / tower / launch skies. */
export const CloudRibbon: React.FC<{ x: number; y: number; w: number; t: number; speed?: number; o?: number; color?: string }> = ({
  x,
  y,
  w,
  t,
  speed = 0.5,
  o = 0.25,
  color = '#6E82B4',
}) => {
  const dx = Math.sin(t * 0.02 * speed) * 28;
  return (
    <g transform={`translate(${x + dx} ${y})`} opacity={o}>
      <rect x={-w / 2} y={-12} width={w} height={24} rx={12} fill={color} />
      <rect x={-w * 0.35} y={-22} width={w * 0.55} height={18} rx={9} fill={color} />
    </g>
  );
};

/** Helper to safely draw ground plane across large bounds. */
export const StageGround: React.FC<{ ground: number; fill: string; rim?: string }> = ({ ground, fill, rim = '#D5DCF0' }) => (
  <GroundPlane y={ground} fill={fill} rim={rim} />
);

export const smoothPulse = (t: number, period = 30) => 0.5 + 0.5 * Math.sin((t / period) * Math.PI * 2);
export const animPop = (t: number, delay = 0) => clamp(easeOut(clamp((t - delay) / 10)));
export const animSweep = (p: number) => easeInOut(clamp(p));
