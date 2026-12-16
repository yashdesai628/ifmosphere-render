import React from 'react';
import { backOut, clamp, easeInOut, easeOut, lerp } from '../../engine/anim';
import { Cone, Dust, Glow, LightVeil } from '../../engine/light';
import { BrandChip, PALETTE, FONTS } from '../../brand';
import {
  BoosterHull,
  DARK_OUTLINE,
  EarthLimb,
  LaunchTower,
  STEEL_BASE,
  STEEL_LIGHT,
  ShipHull,
  SkyBackdrop,
  StageGround,
  TILE_BLACK,
  parseShot,
  smoothPulse,
} from './sets-shared';
import { SetProps } from './render';

// Reusable flat Starlink satellite mini-shape for orbit/satellites sets
const MiniSat: React.FC<{ unfold?: number; cam?: boolean; glowPulse?: number }> = ({
  unfold = 1,
  cam = false,
  glowPulse = 0.6,
}) => {
  const wingW = lerp(8, 38, unfold);
  return (
    <g>
      {/* Left & right solar wing panels */}
      <rect x={-14 - wingW} y={-8} width={wingW} height={16} rx={2} fill="#1E4D8C" stroke={DARK_OUTLINE} strokeWidth={2.5} />
      <rect x={14} y={-8} width={wingW} height={16} rx={2} fill="#1E4D8C" stroke={DARK_OUTLINE} strokeWidth={2.5} />
      <line x1={-14 - wingW * 0.5} y1={-8} x2={-14 - wingW * 0.5} y2={8} stroke="#5DD9FF" strokeWidth={1.5} opacity={0.7} />
      <line x1={14 + wingW * 0.5} y1={-8} x2={14 + wingW * 0.5} y2={8} stroke="#5DD9FF" strokeWidth={1.5} opacity={0.7} />
      {/* Bus chassis */}
      <rect x={-14} y={-10} width={28} height={20} rx={3} fill={STEEL_LIGHT} stroke={DARK_OUTLINE} strokeWidth={3} />
      {/* Gold optical camera lens */}
      {cam && (
        <g>
          <circle cx={0} cy={0} r={5.5} fill={PALETTE.gold} stroke={DARK_OUTLINE} strokeWidth={2} />
          <polygon points="-4,10 4,10 18,64 -18,64" fill="#5DD9FF" opacity={0.22 * glowPulse} />
        </g>
      )}
    </g>
  );
};

// --------------------------------------------------------------------------- 7. ORBIT
export const OrbitSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { num, seed, vert, isShort } = parseShot(id, sp, W, H);
  const shipX = W * (vert ? 0.72 : 0.73);
  const shipY = H * (vert ? 0.45 : 0.46);
  const sc = vert ? 0.82 : 0.96;

  const isClimb = !isShort && num === 31;
  const isEntryTurn = isShort ? num === 7 : num === 86;
  const isFarDest = !isShort && num === 118;
  const isStayAway = !isShort && num === 124;
  const isSensors = !isShort && [84, 93].includes(num);
  const isConstellation = !isShort && num === 80;

  if (layer === 'far') {
    const er = vert ? 1050 : 1280;
    return (
      <g>
        <SkyBackdrop
          id={id}
          t={t}
          W={W}
          H={H}
          horizonY={ground}
          seed={seed}
          mode="space"
          sun={{ x: W * 0.14, y: H * 0.22, r: 46 }}
          rays={{ x: W * 0.14, y: H * 0.22, o: 0.11, color: '#E2EEFF' }}
        />
        <EarthLimb id={`${id}earth`} cx={W * 0.52} cy={ground + er - (vert ? 160 : 95)} r={er} seed={seed} t={t} />
        {isFarDest && (
          <g>
            {/* Distant Moon & Mars */}
            <circle cx={W * 0.84} cy={H * 0.24} r={22} fill="#D5DCF0" stroke={DARK_OUTLINE} strokeWidth={3} />
            <Glow x={W * 0.91} y={H * 0.19} r={45} kind="warm" o={0.55} />
            <circle cx={W * 0.91} cy={H * 0.19} r={14} fill="#E06640" stroke={DARK_OUTLINE} strokeWidth={3} />
          </g>
        )}
      </g>
    );
  }

  if (layer === 'near') {
    return (
      <g>
        <rect x={-120} y={ground - 50} width={160} height={150} fill="#070914" opacity={0.85} />
        <rect x={W - 40} y={ground - 50} width={160} height={150} fill="#070914" opacity={0.85} />
        <Dust t={t} seed={seed + 71} x0={0} y0={H * 0.12} w={W} h={ground - H * 0.12} n={34} o={0.5} />
      </g>
    );
  }

  const shipRot = isClimb ? 42 : isEntryTurn ? -62 : 68 + Math.sin(t * 0.04) * 3;
  const driftX = lerp(-24, 24, easeInOut(p));

  return (
    <g>
      <StageGround ground={ground} fill="#0D1226" rim="#6FD6FF" />

      {/* Orbital constellation arcs behind ship (tonal plane 1) */}
      {(isConstellation || isStayAway) && (
        <path
          d={`M ${W * 0.35} ${H * 0.3} Q ${shipX} ${H * 0.24} ${W * 0.92} ${H * 0.44}`}
          fill="none"
          stroke={isStayAway ? PALETTE.orange : PALETTE.cyan}
          strokeWidth={3.5}
          strokeDasharray="10 10"
          opacity={0.6}
        />
      )}

      {isConstellation && (
        <g transform={`translate(${shipX - 180} ${shipY - 120})`}>
          {[-70, 0, 70].map((dx, i) => (
            <g key={i} transform={`translate(${dx} ${Math.sin(t * 0.06 + i) * 8}) scale(0.7)`}>
              <MiniSat unfold={1} />
              <line x1={0} y1={14} x2={20} y2={160} stroke="#5DD9FF" strokeWidth={2} strokeDasharray="6 8" opacity={0.45 * smoothPulse(t + i * 8, 24)} />
            </g>
          ))}
        </g>
      )}

      {/* Starship in orbit (tonal plane 2/3) */}
      <g transform={`translate(${shipX + driftX} ${shipY + Math.sin(t * 0.05) * 8}) scale(${sc}) rotate(${shipRot} 0 -105)`}>
        <ShipHull
          t={t}
          plume={isClimb ? 0.95 : isEntryTurn ? 0.2 : 0}
          bluePlume={isClimb}
          bayOpen={!isShort && num === 73 ? easeOut(p) : 0}
          highlight={isStayAway ? PALETTE.orange : isSensors ? PALETTE.cyan : num === 58 ? PALETTE.gold : undefined}
        />
      </g>

      {isStayAway && <BrandChip x={shipX - 140} y={shipY + 125} t={t} text="HOLD ORBIT" color={PALETTE.orange} />}
      {isSensors && <BrandChip x={shipX - 135} y={shipY + 120} t={t} text="SENSORS ON" color={PALETTE.cyan} />}

      <LightVeil
        id={`${id}veil`}
        lights={[
          [W * 0.44, ground - 160, 560],
          [shipX, shipY, 500],
        ]}
        o={0.28}
      />
    </g>
  );
};

// --------------------------------------------------------------------------- 8. SATELLITES
export const SatellitesSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { num, seed, vert, isShort } = parseShot(id, sp, W, H);
  const shipX = W * (vert ? 0.81 : 0.82);
  const shipY = H * (vert ? 0.5 : 0.54);
  const sc = vert ? 0.78 : 0.92;

  const isCloseV3 = !isShort && num === 75;
  const isDataFlood = !isShort && [76, 77].includes(num);
  const isUnfoldAnt = !isShort && num === 78;
  const isSolarSpread = !isShort && num === 79;
  const isCamSats = !isShort && num === 81;

  if (layer === 'far') {
    const er = vert ? 1050 : 1280;
    return (
      <g>
        <SkyBackdrop
          id={id}
          t={t}
          W={W}
          H={H}
          horizonY={ground}
          seed={seed}
          mode="space"
          rays={{ x: W * 0.16, y: H * 0.25, o: 0.1, color: '#A8DCFF' }}
        />
        <EarthLimb id={`${id}earth`} cx={W * 0.5} cy={ground + er - (vert ? 150 : 90)} r={er} seed={seed + 9} t={t} />
      </g>
    );
  }

  if (layer === 'near') {
    return (
      <g>
        <Dust t={t} seed={seed + 79} x0={0} y0={H * 0.14} w={W} h={ground - H * 0.14} n={36} o={0.55} />
      </g>
    );
  }

  const unfold = isSolarSpread ? lerp(0.12, 1, easeInOut(p)) : isUnfoldAnt ? lerp(0.05, 1, easeOut(p)) : 1;

  return (
    <g>
      <StageGround ground={ground} fill="#0D1226" rim="#5DD9FF" />

      {/* Starship Pez dispenser open in orbit (tonal plane 1/2) */}
      <g transform={`translate(${shipX} ${shipY}) scale(${sc}) rotate(-28 0 -105)`}>
        <ShipHull t={t} bayOpen={1} />
      </g>

      {/* Deployed Starlink V3 satellites */}
      {isCloseV3 ? (
        <g transform={`translate(${W * 0.65} ${H * 0.45}) scale(${vert ? 1.85 : 2.15}) rotate(${Math.sin(t * 0.05) * 6})`}>
          <Glow x={0} y={0} r={85} kind="cool" o={0.45} />
          <MiniSat unfold={1} />
        </g>
      ) : (
        <g>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const prog = clamp(p * 1.15 - i * 0.1);
            const sx = lerp(shipX - 70 * sc, shipX - (360 - i * 44) * sc, easeOut(prog));
            const sy = lerp(shipY - 110 * sc, shipY - (210 - i * 24) * sc, easeOut(prog)) + Math.sin(t * 0.08 + i) * 5;
            const highlightCam = isCamSats && i < 3;
            return (
              <g key={i} transform={`translate(${sx} ${sy}) scale(${sc * (0.78 + i * 0.04)})`}>
                {isDataFlood && (
                  <g opacity={0.55 * smoothPulse(t + i * 5, 22)}>
                    <path d="M -26 22 Q 0 38 26 22" fill="none" stroke="#5DD9FF" strokeWidth={2.5} />
                    <path d="M -42 36 Q 0 58 42 36" fill="none" stroke={PALETTE.gold} strokeWidth={2} />
                  </g>
                )}
                <MiniSat unfold={unfold} cam={highlightCam} glowPulse={smoothPulse(t + i * 6, 20)} />
              </g>
            );
          })}
        </g>
      )}

      {(num === 74 || isShort) && <BrandChip x={W * 0.64} y={H * 0.34} t={t} text="24x V3" color={PALETTE.cyan} />}
      {isCamSats && <BrandChip x={W * 0.63} y={H * 0.34} t={t} text="3 CAMERAS" color={PALETTE.gold} />}

      <LightVeil
        id={`${id}veil`}
        lights={[
          [W * 0.42, ground - 160, 560],
          [W * 0.7, H * 0.45, 520],
        ]}
        o={0.28}
      />
    </g>
  );
};

// --------------------------------------------------------------------------- 9. HEATSHIELD
export const HeatshieldSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { num, seed, vert } = parseShot(id, sp, W, H);
  const isInspect = [82, 83].includes(num);
  const isTileClose = [89, 90, 91, 92].includes(num);
  const isCurved = [91, 92].includes(num);
  const isCooldown = num === 94;

  const sx = W * (vert ? 0.68 : 0.72);
  const sy = H * (vert ? 0.48 : 0.5);
  const sc = vert ? 0.92 : 1.12;

  if (layer === 'far') {
    return (
      <g>
        <SkyBackdrop
          id={id}
          t={t}
          W={W}
          H={H}
          horizonY={ground}
          seed={seed}
          mode={isInspect ? 'space' : 'reentry'}
          rays={{ x: sx, y: sy, o: isInspect ? 0.08 : 0.14, color: isInspect ? '#9AE2FF' : '#FF9E5A' }}
        />
      </g>
    );
  }

  if (layer === 'near') {
    return (
      <g>
        {/* Fast plasma embers along left/right edges */}
        {!isInspect &&
          [0, 1, 2, 3, 4].map((i) => {
            const ex = i % 2 === 0 ? W * 0.06 + i * 16 : W * 0.92 - i * 14;
            const ey = (((H - t * 11 - i * 180) % H) + H) % H;
            return <circle key={i} cx={ex} cy={ey} r={3.5 + (i % 2) * 2} fill="#FFA24D" opacity={0.65} />;
          })}
        <Dust t={t} seed={seed + 87} x0={0} y0={H * 0.15} w={W} h={ground - H * 0.15} n={34} o={isInspect ? 0.4 : 0.68} />
      </g>
    );
  }

  const plasmaPulse = 0.8 + 0.2 * Math.sin(t * 1.1);

  return (
    <g>
      <StageGround ground={ground} fill={isInspect ? '#0E142B' : '#1E0D17'} rim={isInspect ? '#5DD9FF' : '#FF8A3D'} />

      {/* Plasma shockwave ribbons behind ship (tonal plane 1) */}
      {!isInspect && (
        <g transform={`translate(${sx} ${sy}) scale(${sc})`} opacity={isCooldown ? 0.35 : 0.9}>
          <Glow x={-35} y={40} r={210} kind="warm" o={0.65 * plasmaPulse} />
          <path
            d="M -165 65 Q -35 125 145 -65"
            fill="none"
            stroke="#FF5E3A"
            strokeWidth={22 * plasmaPulse}
            strokeLinecap="round"
            opacity={0.55}
          />
          <path
            d="M -150 58 Q -30 112 135 -60"
            fill="none"
            stroke="#FFD166"
            strokeWidth={10 * plasmaPulse}
            strokeLinecap="round"
            opacity={0.78}
          />
        </g>
      )}

      {/* Starship belly-first (tonal plane 2) */}
      <g transform={`translate(${sx} ${sy}) scale(${sc}) rotate(-54 0 -105)`}>
        <ShipHull t={t} heatTiles={true} highlight={isCooldown ? PALETTE.gold : undefined} />
        {/* Individual crisp tile mosaic grid highlighted on the belly */}
        <g transform="translate(-26 -175)">
          {Array.from({ length: 12 }).map((_, r) =>
            [0, 1].map((c) => {
              const tx = c * 11 + (r % 2) * 4;
              const ty = r * 14;
              const tileCol = isCurved && c === 0 ? PALETTE.gold : isTileClose && (r + c) % 4 === 0 ? PALETTE.cyan : '#2D3147';
              return (
                <rect
                  key={`${r}-${c}`}
                  x={tx}
                  y={ty}
                  width={9}
                  height={11}
                  rx={1.5}
                  fill={tileCol}
                  stroke={DARK_OUTLINE}
                  strokeWidth={1.5}
                  opacity={0.85}
                />
              );
            }),
          )}
        </g>
      </g>

      {/* Inspection satellites scanning belly in S82/S83 (tonal plane 3) */}
      {isInspect && (
        <g transform={`translate(${sx - 190} ${sy + 70})`}>
          <MiniSat unfold={1} cam={true} glowPulse={smoothPulse(t, 18)} />
          <Cone d="M 10 0 L 18 -14 L 165 -95 L 135 -18 Z" o={0.28} />
        </g>
      )}

      {isCurved && <BrandChip x={sx - 165} y={sy + 125} t={t} text="GAP GUARD" color={PALETTE.gold} />}
      {isTileClose && !isCurved && <BrandChip x={sx - 165} y={sy + 125} t={t} text="TILES LOCKED" color={PALETTE.cyan} />}

      <LightVeil
        id={`${id}veil`}
        lights={[
          [W * 0.42, ground - 160, 560],
          [sx, sy, 520],
        ]}
        o={0.26}
      />
    </g>
  );
};

// --------------------------------------------------------------------------- 10. CLOCKSET
export const ClockSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { num, seed, vert, isShort } = parseShot(id, sp, W, H);
  const cx = W * (vert ? 0.72 : 0.74);
  const cy = H * (vert ? 0.44 : 0.51);
  const sc = vert ? 0.86 : 1.05;

  const isCalendar = !isShort && [97, 98, 101, 102, 103].includes(num) || (isShort && num === 14);
  const isWindow = !isShort && num === 99;
  const isDualAlarm = !isShort && [107, 108].includes(num);
  const is22Hours = isShort ? num === 6 : [6, 130, 138].includes(num);

  if (layer === 'far') {
    return (
      <g>
        <SkyBackdrop id={id} t={t} W={W} H={H} horizonY={ground} seed={seed} mode="night" rays={{ x: cx, y: cy, o: 0.13, color: '#FFE2B0' }} />
        {/* Faint distant Starbase tower silhouette on left horizon */}
        <g transform={`translate(${W * 0.13} ${ground}) scale(0.42)`} opacity={0.55}>
          <LaunchTower t={t} height={480} gripOpen={0.5} />
        </g>
      </g>
    );
  }

  if (layer === 'near') {
    return (
      <g>
        <rect x={-100} y={ground - 40} width={140} height={140} fill="#080712" opacity={0.85} />
        <rect x={W - 40} y={ground - 40} width={140} height={140} fill="#080712" opacity={0.85} />
        <Dust t={t} seed={seed + 97} x0={0} y0={H * 0.15} w={W} h={ground - H * 0.15} n={28} o={0.48} />
      </g>
    );
  }

  const r = 152;
  const handDeg = is22Hours
    ? lerp(30, 330, easeInOut(p))
    : isWindow
      ? lerp(0, 75, easeOut(p))
      : lerp(-10, 215, easeOut(p));
  const secDeg = (t * 6) % 360;
  const ringSweep = is22Hours ? 0.91 * easeInOut(p) : isWindow ? 0.21 * easeOut(p) : 0.62 * easeOut(p);
  const circ = 2 * Math.PI * (r + 18);

  const selectedIdx = num === 101 ? 1 : num === 102 ? 2 : num === 103 ? 3 : 0;
  const dates = [
    { m: 'DEC', d: '20' },
    { m: 'DEC', d: '21' },
    { m: 'DEC', d: '22' },
    { m: 'JAN', d: '04' },
  ];

  return (
    <g>
      <StageGround ground={ground} fill="#14182E" rim="#FFD166" />

      <g transform={`translate(${cx} ${cy}) scale(${sc})`}>
        <Glow x={0} y={0} r={245} kind="warm" o={0.45} />

        {/* Twin alarm bells on top for alarm shots (tonal plane 1) */}
        {isDualAlarm && (
          <g transform={`rotate(${Math.sin(t * 1.4) * 5})`}>
            {[-112, 112].map((bx, i) => (
              <g key={i} transform={`translate(${bx} -135) rotate(${i === 0 ? -30 : 30})`}>
                <path d="M -32 0 A 32 32 0 0 1 32 0 Z" fill={PALETTE.gold} stroke={DARK_OUTLINE} strokeWidth={4} />
                <path d="M -42 -16 Q -54 -28 -44 -42" fill="none" stroke={PALETTE.gold} strokeWidth={3.5} opacity={smoothPulse(t, 12)} />
              </g>
            ))}
          </g>
        )}

        {isCalendar ? (
          /* Calendar mission window board */
          <g>
            <rect x={-195} y={-155} width={390} height={310} rx={22} fill="#1B203B" stroke={DARK_OUTLINE} strokeWidth={4.5} />
            <rect x={-195} y={-155} width={390} height={64} rx={18} fill="#2B335C" stroke={DARK_OUTLINE} strokeWidth={4} />
            <text x={0} y={-114} textAnchor="middle" fontFamily={FONTS.ui} fontSize={26} fontWeight={700} fill={PALETTE.gold} letterSpacing={4}>
              LAUNCH WINDOW
            </text>
            <g transform="translate(-140 -42)">
              {dates.map((dt, idx) => {
                const dx = (idx % 2) * 145;
                const dy = Math.floor(idx / 2) * 105;
                const active = idx === selectedIdx;
                const pop = active ? backOut(clamp(p * 2.2)) : 1;
                return (
                  <g key={idx} transform={`translate(${dx + 68} ${dy + 38}) scale(${pop})`}>
                    <rect
                      x={-60}
                      y={-40}
                      width={120}
                      height={80}
                      rx={12}
                      fill={active ? '#2B3766' : '#13172C'}
                      stroke={active ? PALETTE.gold : DARK_OUTLINE}
                      strokeWidth={active ? 4 : 3}
                    />
                    <text x={0} y={-12} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={active ? PALETTE.gold : PALETTE.cream} opacity={0.85}>
                      {dt.m}
                    </text>
                    <text x={0} y={24} textAnchor="middle" fontFamily={FONTS.title} fontSize={36} fontWeight={800} fill={active ? PALETTE.gold : PALETTE.cream}>
                      {dt.d}
                    </text>
                  </g>
                );
              })}
            </g>
          </g>
        ) : (
          /* Giant chronometer dial (tonal plane 2/3) */
          <g>
            {/* Outer progress arc ring */}
            <circle cx={0} cy={0} r={r + 18} fill="none" stroke="#262D4D" strokeWidth={14} />
            <circle
              cx={0}
              cy={0}
              r={r + 18}
              fill="none"
              stroke={is22Hours ? PALETTE.cyan : PALETTE.gold}
              strokeWidth={12}
              strokeDasharray={`${circ * ringSweep} ${circ}`}
              strokeLinecap="round"
              transform="rotate(-90)"
            />
            {/* Bezel + Cream Face */}
            <circle cx={0} cy={0} r={r} fill="#252B46" stroke={DARK_OUTLINE} strokeWidth={4.5} />
            <circle cx={0} cy={0} r={r - 14} fill={PALETTE.cream} stroke={DARK_OUTLINE} strokeWidth={4} />
            {/* 75-min launch window sector */}
            {isWindow && (
              <path
                d={`M 0 0 L 0 ${-(r - 18)} A ${r - 18} ${r - 18} 0 0 1 ${(r - 18) * Math.sin(1.31)} ${-(r - 18) * Math.cos(1.31)} Z`}
                fill={PALETTE.green}
                opacity={0.32}
              />
            )}
            {/* Dial ticks */}
            {Array.from({ length: 12 }).map((_, i) => (
              <line
                key={i}
                x1={0}
                y1={-(r - 22)}
                x2={0}
                y2={-(r - 36)}
                stroke={DARK_OUTLINE}
                strokeWidth={i % 3 === 0 ? 5 : 3}
                transform={`rotate(${i * 30})`}
              />
            ))}
            {/* Hour / Mission hand */}
            <g transform={`rotate(${handDeg})`}>
              <line x1={0} y1={14} x2={0} y2={-(r - 48)} stroke={DARK_OUTLINE} strokeWidth={9} strokeLinecap="round" />
              <line x1={0} y1={14} x2={0} y2={-(r - 48)} stroke={PALETTE.gold} strokeWidth={5} strokeLinecap="round" />
            </g>
            {/* Fast second hand */}
            <g transform={`rotate(${secDeg})`}>
              <line x1={0} y1={18} x2={0} y2={-(r - 32)} stroke={PALETTE.orange} strokeWidth={3.5} strokeLinecap="round" />
            </g>
            <circle cx={0} cy={0} r={10} fill={PALETTE.gold} stroke={DARK_OUTLINE} strokeWidth={3.5} />
            {/* Digital readout badge */}
            <rect x={-76} y={44} width={152} height={38} rx={9} fill="#14182E" stroke={DARK_OUTLINE} strokeWidth={3} />
            <text x={0} y={70} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fontWeight={700} fill={PALETTE.gold}>
              {is22Hours ? 'T+22:00' : isWindow ? '75 MIN' : `T+06:${String(Math.floor(lerp(0, 29, easeOut(p)))).padStart(2, '0')}`}
            </text>
          </g>
        )}
      </g>

      <LightVeil
        id={`${id}veil`}
        lights={[
          [W * 0.42, ground - 160, 560],
          [cx, cy, 520],
        ]}
        o={0.3}
      />
    </g>
  );
};

// --------------------------------------------------------------------------- 11. CONTROL
export const ControlSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { num, seed, vert, isShort } = parseShot(id, sp, W, H);
  const mx = W * (vert ? 0.66 : 0.73);
  const my = H * (vert ? 0.44 : 0.49);
  const sc = vert ? 0.84 : 1.02;

  const isLowFuel = !isShort && num === 53;
  const isReserve = isShort ? num === 10 : [65, 68].includes(num);
  const isDecision = !isShort && [55, 122].includes(num);
  const isSchedule = !isShort && [104, 105, 106].includes(num);
  const isHealth = !isShort && [95, 96, 121, 126].includes(num);

  if (layer === 'far') {
    return (
      <g>
        <rect x={-1000} y={-1000} width={W + 2000} height={H + 2000} fill="#090817" />
        {/* Acoustic dark room panels */}
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x={i * (W / 10) - 80} y={-200} width={W / 14} height={ground + 200} fill="#111024" opacity={0.65} />
        ))}
        <Cone d={`M ${mx - 180} -60 L ${mx + 180} -60 L ${mx + 320} ${ground} L ${mx - 320} ${ground} Z`} o={0.14} />
      </g>
    );
  }

  if (layer === 'near') {
    return (
      <g>
        {/* Operator desk silhouettes at extreme bottom edges */}
        <polygon points={`-160,${H + 80} -160,${ground - 60} 150,${ground + 20} 190,${H + 80}`} fill="#06050D" />
        <polygon points={`${W - 190},${H + 80} ${W - 150},${ground + 20} ${W + 160},${ground - 60} ${W + 160},${H + 80}`} fill="#06050D" />
        <Dust t={t} seed={seed + 105} x0={0} y0={H * 0.15} w={W} h={ground - H * 0.15} n={22} o={0.35} />
      </g>
    );
  }

  const gaugeLevel = isLowFuel ? lerp(0.55, 0.16, easeOut(p)) : isReserve ? lerp(0.32, 0.86, easeOut(p)) : 0.78;
  const needleDeg = lerp(-75, 75, gaugeLevel) + Math.sin(t * 0.4) * 1.5;

  return (
    <g>
      {/* Low control rack behind Pip (tonal plane 1) */}
      <rect x={W * 0.08} y={ground - 46} width={W * 0.84} height={46} rx={4} fill="#161930" stroke={DARK_OUTLINE} strokeWidth={3.5} />
      {[0.14, 0.22, 0.3, 0.76, 0.84].map((rx, i) => (
        <circle key={i} cx={W * rx} cy={ground - 24} r={4} fill={i % 2 ? PALETTE.cyan : PALETTE.green} opacity={0.4 + 0.6 * smoothPulse(t + i * 7, 26)} />
      ))}

      {/* Floor plane (tonal plane 2) */}
      <StageGround ground={ground} fill="#111326" rim="#5DD9FF" />

      {/* Big Mission Control Display Wall (tonal plane 3) */}
      <g transform={`translate(${mx} ${my}) scale(${sc})`}>
        <Glow x={0} y={0} r={260} kind={isLowFuel ? 'red' : 'cool'} o={0.42} />
        <rect x={-230} y={-155} width={460} height={310} rx={16} fill="#1B213D" stroke={DARK_OUTLINE} strokeWidth={4.5} />
        <rect x={-212} y={-137} width={424} height={274} rx={10} fill="#0B1022" stroke="#2D3B6E" strokeWidth={3} />

        {/* Screen top header bar */}
        <rect x={-212} y={-137} width={424} height={36} rx={8} fill="#172042" />
        <circle cx={-188} cy={-119} r={6} fill={isLowFuel ? PALETTE.red : PALETTE.green} opacity={0.5 + 0.5 * smoothPulse(t, 16)} />
        <text x={-172} y={-112} fontFamily={FONTS.ui} fontSize={18} fontWeight={700} fill={PALETTE.cream} letterSpacing={2}>
          {isLowFuel ? 'PROP ALERT' : isReserve ? 'FUEL RESERVE' : isSchedule ? 'SCHEDULE LIVE' : isDecision ? 'CATCH LOGIC' : 'FLIGHT CHECK'}
        </text>

        {isLowFuel || isReserve ? (
          /* Fuel Gauge + Reserve Bar */
          <g transform="translate(0 18)">
            <g transform="translate(-55 20)">
              <path d="M -90 0 A 90 90 0 0 1 -35 -83" fill="none" stroke={PALETTE.red} strokeWidth={18} />
              <path d="M -32 -84 A 90 90 0 0 1 32 -84" fill="none" stroke={PALETTE.gold} strokeWidth={18} />
              <path d="M 35 -83 A 90 90 0 0 1 90 0" fill="none" stroke={PALETTE.green} strokeWidth={18} />
              <g transform={`rotate(${needleDeg})`}>
                <line x1={0} y1={8} x2={0} y2={-78} stroke={PALETTE.cream} strokeWidth={5} strokeLinecap="round" />
              </g>
              <circle cx={0} cy={0} r={10} fill={PALETTE.gold} stroke={DARK_OUTLINE} strokeWidth={3} />
            </g>
            {/* Vertical tank bar */}
            <rect x={85} y={-78} width={52} height={124} rx={8} fill="#141B36" stroke={DARK_OUTLINE} strokeWidth={3} />
            <rect
              x={91}
              y={40 - 110 * gaugeLevel}
              width={40}
              height={110 * gaugeLevel}
              rx={5}
              fill={isLowFuel ? PALETTE.red : PALETTE.green}
            />
          </g>
        ) : isHealth ? (
          /* Health Check Ticks */
          <g transform="translate(-170 -72)">
            {['HEATSHIELD', 'GRID FINS', 'PROPELLANT', 'CHOPSTICKS'].map((lbl, i) => {
              const checked = p > i * 0.18;
              return (
                <g key={i} transform={`translate(0 ${i * 50})`}>
                  <rect x={0} y={0} width={340} height={38} rx={8} fill="#131B36" stroke="#273463" strokeWidth={2} />
                  <circle cx={24} cy={19} r={10} fill={checked ? PALETTE.green : '#273052'} />
                  <text x={48} y={25} fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.cream}>
                    {lbl}
                  </text>
                  <text x={320} y={25} textAnchor="end" fontFamily={FONTS.ui} fontSize={18} fontWeight={700} fill={checked ? PALETTE.green : PALETTE.gold}>
                    {checked ? 'OK' : '...'}
                  </text>
                </g>
              );
            })}
          </g>
        ) : isDecision ? (
          /* Catch vs Divert Decision Fork */
          <g transform="translate(0 15)">
            <rect x={-165} y={-22} width={110} height={44} rx={8} fill="#182246" stroke={PALETTE.cyan} strokeWidth={3} />
            <text x={-110} y={6} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.cyan}>
              CHECK
            </text>
            <path d="M -55 0 L 35 -48 L 65 -48" fill="none" stroke={PALETTE.green} strokeWidth={4} />
            <path d="M -55 0 L 35 48 L 65 48" fill="none" stroke={PALETTE.orange} strokeWidth={4} />
            <rect x={65} y={-70} width={118} height={44} rx={8} fill="#152B2B" stroke={PALETTE.green} strokeWidth={3} />
            <text x={124} y={-42} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.green}>
              CATCH
            </text>
            <rect x={65} y={26} width={118} height={44} rx={8} fill="#2B1C1B" stroke={PALETTE.orange} strokeWidth={3} />
            <text x={124} y={54} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.orange}>
              OCEAN
            </text>
          </g>
        ) : isSchedule ? (
          /* Dynamic Schedule Sliding Timeline */
          <g transform="translate(-170 -50)">
            {[0, 1, 2].map((i) => {
              const shift = Math.sin(t * 0.07 + i * 1.4) * 28;
              return (
                <g key={i} transform={`translate(0 ${i * 58})`}>
                  <line x1={0} y1={16} x2={340} y2={16} stroke="#283566" strokeWidth={3} />
                  <rect x={110 + shift} y={2} width={115} height={28} rx={7} fill={i === 0 ? PALETTE.gold : PALETTE.cyan} stroke={DARK_OUTLINE} strokeWidth={2.5} />
                </g>
              );
            })}
          </g>
        ) : (
          /* Flight Telemetry Comparison Graph (S63, S64) */
          <g transform="translate(-175 70)">
            <path d="M 0 0 Q 120 -130 340 -20" fill="none" stroke={PALETTE.red} strokeWidth={3.5} strokeDasharray="8 6" opacity={0.65} />
            <path
              d="M 0 0 Q 150 -160 340 -110"
              fill="none"
              stroke={PALETTE.gold}
              strokeWidth={5}
              strokeDasharray={`${420 * easeOut(p)} 420`}
            />
            <circle cx={lerp(0, 340, easeOut(p))} cy={lerp(0, -110, easeOut(p))} r={7} fill={PALETTE.gold} />
          </g>
        )}
      </g>

      <LightVeil
        id={`${id}veil`}
        lights={[
          [W * 0.42, ground - 160, 560],
          [mx, my, 540],
        ]}
        o={0.32}
      />
    </g>
  );
};

// --------------------------------------------------------------------------- 12. BIGPIC
export const BigPicSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { num, seed, vert, isShort } = parseShot(id, sp, W, H);
  const towerX = W * (vert ? 0.78 : 0.8);
  const sc = !isShort && num === 140 ? (vert ? 0.45 : 0.52) : vert ? 0.72 : 0.88;

  const isRouteLoop = !isShort && num === 116;
  const isDeepSpaceDest = !isShort && num === 119;
  const isTeaserPulse = !isShort && [142, 143].includes(num);

  if (layer === 'far') {
    const er = vert ? 1400 : 1900;
    return (
      <g>
        <SkyBackdrop
          id={id}
          t={t}
          W={W}
          H={H}
          horizonY={ground}
          seed={seed}
          mode="night"
          moon={{ x: W * 0.22, y: H * 0.27, r: isDeepSpaceDest ? 48 : 34 }}
          rays={{ x: towerX - 60, y: ground - 260, o: 0.14, color: '#FFE2B0' }}
        />
        {/* Subtle glowing Earth curvature & Mars dot in upper-right */}
        <EarthLimb id={`${id}earth`} cx={W * 0.5} cy={ground + er - 35} r={er} seed={seed + 5} t={t} dayGlow={false} />
        <g transform={`translate(${W * 0.88} ${H * 0.22})`}>
          <Glow x={0} y={0} r={isDeepSpaceDest ? 65 : 38} kind="warm" o={0.6} />
          <circle cx={0} cy={0} r={isDeepSpaceDest ? 20 : 12} fill="#E06440" stroke={DARK_OUTLINE} strokeWidth={3} />
        </g>
      </g>
    );
  }

  if (layer === 'near') {
    return (
      <g>
        <rect x={-110} y={ground - 45} width={140} height={150} fill="#080712" opacity={0.85} />
        <rect x={W - 30} y={ground - 45} width={140} height={150} fill="#080712" opacity={0.85} />
        <Dust t={t} seed={seed + 113} x0={0} y0={H * 0.15} w={W} h={ground - H * 0.15} n={34} o={0.5} />
      </g>
    );
  }

  const shipDrop = !isShort && num === 137 ? lerp(-95, 0, easeOut(p)) : 0;

  return (
    <g>
      <StageGround ground={ground} fill="#14182D" rim="#D5DCF0" />

      {/* Trajectory arcs across sky (tonal plane 1) */}
      {isRouteLoop && (
        <path
          d={`M ${towerX - 95} ${ground - 360} C ${W * 0.45} ${H * 0.16}, ${W * 0.18} ${H * 0.34}, ${towerX - 115} ${ground - 260}`}
          fill="none"
          stroke={PALETTE.gold}
          strokeWidth={4}
          strokeDasharray="12 10"
          opacity={0.65}
        />
      )}
      {isDeepSpaceDest && (
        <g opacity={0.65}>
          <path d={`M ${towerX - 95} ${ground - 440} Q ${W * 0.5} ${H * 0.3} ${W * 0.22} ${H * 0.27}`} fill="none" stroke={PALETTE.cyan} strokeWidth={3.5} strokeDasharray="10 8" />
          <path d={`M ${towerX - 95} ${ground - 440} Q ${W * 0.85} ${H * 0.35} ${W * 0.88} ${H * 0.22}`} fill="none" stroke={PALETTE.orange} strokeWidth={3.5} strokeDasharray="10 8" />
        </g>
      )}
      {isTeaserPulse && (
        <path
          d={`M ${W * 0.1} ${H * 0.42} L ${W * 0.34} ${H * 0.42} L ${W * 0.38} ${H * 0.35} L ${W * 0.42} ${H * 0.48} L ${W * 0.46} ${H * 0.32} L ${W * 0.5} ${H * 0.42} L ${W * 0.9} ${H * 0.42}`}
          fill="none"
          stroke={PALETTE.red}
          strokeWidth={4}
          opacity={0.45 + 0.35 * smoothPulse(t, 24)}
        />
      )}

      {/* Tower + both caught stages monument (tonal plane 2/3) */}
      <g transform={`translate(${towerX} ${ground}) scale(${sc})`}>
        <LaunchTower t={t} height={540} gripOpen={0.1} gripY={-335} sparks={num === 137 && p > 0.7} beaconColor="#4ADE80" />
        <g transform="translate(-110 -54)">
          <BoosterHull t={t} plume={0} highlight={PALETTE.gold} />
        </g>
        <g transform={`translate(-110 ${-360 + shipDrop})`}>
          <ShipHull t={t} plume={num === 137 ? lerp(0.55, 0, p) : 0} highlight={PALETTE.cyan} />
        </g>
      </g>

      <LightVeil
        id={`${id}veil`}
        lights={[
          [W * 0.44, ground - 160, 560],
          [towerX - 80 * sc, ground - 240 * sc, 540],
        ]}
        o={0.28}
      />
    </g>
  );
};
