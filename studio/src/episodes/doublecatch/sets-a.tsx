import React from 'react';
import { clamp, easeIn, easeInOut, easeOut, lerp } from '../../engine/anim';
import { Moon } from '../../engine/kit';
import { Cone, Dust, Glow, LightVeil } from '../../engine/light';
import { BrandChip, PALETTE } from '../../brand';
import {
  BoosterHull,
  CloudRibbon,
  DARK_OUTLINE,
  LaunchTower,
  Plume,
  ShipHull,
  SkyBackdrop,
  SmokeCloud,
  StageGround,
  parseShot,
  smoothPulse,
} from './sets-shared';
import { SetProps } from './render';

// --------------------------------------------------------------------------- 1. TOWER
export const TowerSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { num, seed, vert, isShort } = parseShot(id, sp, W, H);
  const skySp = sp.sky as 'night' | 'dusk' | 'dawn' | undefined;
  const variantSp = sp.variant as string | undefined;

  const isTexasAfternoon = !isShort && num === 100;
  const isDawn = !isShort && [7, 20, 117, 129].includes(num);
  const skyMode = skySp ?? (isTexasAfternoon ? 'dusk' : isDawn ? 'dawn' : 'night');

  const variant =
    variantSp ??
    (isShort
      ? num === 12
        ? 'double'
        : 'falling'
      : [1, 2, 133, 139, 141].includes(num)
        ? 'falling'
        : [7, 20, 100, 117, 129].includes(num)
          ? 'stacked'
          : [42, 48, 69].includes(num)
            ? 'hover'
            : [8, 111, 112].includes(num)
              ? 'double'
              : 'standby');

  const towerX = W * (vert ? 0.78 : 0.79);
  const sc = vert ? 0.76 : 0.92;
  const catchX = towerX - 110 * sc;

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
          mode={skyMode}
          sun={skyMode === 'dusk' ? { x: W * 0.18, y: H * 0.28, r: 52 } : undefined}
          rays={{ x: W * 0.22, y: H * 0.24, o: skyMode === 'dusk' ? 0.14 : 0.11 }}
        />
        {/* Distant Starbase coastal dunes & causeway horizon */}
        <path
          d={`M -900 ${ground} L -420 ${ground - 36} L 180 ${ground - 22} L 680 ${ground - 46} L 1350 ${ground - 28} L ${W + 900} ${ground} Z`}
          fill={skyMode === 'dusk' ? '#2A1D42' : '#11162D'}
        />
      </g>
    );
  }

  if (layer === 'near') {
    return (
      <g>
        {/* Edge silhouettes clear of Pip & text */}
        <rect x={-180} y={ground - 130} width={220} height={240} rx={8} fill="#090712" opacity={0.85} />
        <polygon points={`${W - 20},${ground + 80} ${W + 140},${ground + 80} ${W + 100},${ground - 160} ${W + 10},${ground - 160}`} fill="#090712" opacity={0.85} />
        <Dust t={t} seed={seed + 7} x0={0} y0={H * 0.2} w={W} h={ground - H * 0.2} n={26} o={0.42} />
      </g>
    );
  }

  // mid layer
  const gripOpen =
    variant === 'falling'
      ? lerp(0.95, 0.55, easeOut(p))
      : variant === 'hover'
        ? lerp(0.75, 0.15, easeInOut(p))
        : variant === 'double'
          ? 0.08
          : variant === 'stacked'
            ? 0.22
            : 0.78;
  const beaconCol = variant === 'double' ? '#4ADE80' : variant === 'falling' ? '#FFB84D' : '#FF6A3D';

  const fallY = ground - 380 * sc - lerp(320, 40, easeOut(p)) * sc;
  const hoverBob = Math.sin(t * 0.11) * 8;

  return (
    <g>
      {/* Background propellant tank farm domes (tonal plane 1) */}
      <g transform={`translate(${W * 0.14} ${ground})`}>
        {[0, 82, 162].map((dx, i) => (
          <g key={i} transform={`translate(${dx} 0)`}>
            <rect x={-26} y={-68 - (i % 2) * 16} width={52} height={68 + (i % 2) * 16} rx={22} fill="#252C47" stroke={DARK_OUTLINE} strokeWidth={3.5} />
            <rect x={-14} y={-58 - (i % 2) * 16} width={12} height={46} rx={6} fill="#3B456B" opacity={0.6} />
          </g>
        ))}
        {/* Rotating radar / weather beacon dish on standby shots */}
        <g transform={`translate(240 -52)`}>
          <line x1={0} y1={52} x2={0} y2={0} stroke="#363E5B" strokeWidth={6} />
          <path
            d="M -18 -10 Q 0 10 18 -10"
            fill="none"
            stroke="#8E9BB8"
            strokeWidth={4}
            transform={`rotate(${Math.sin(t * 0.07) * 28})`}
          />
          <circle cx={0} cy={-8} r={4} fill={PALETTE.cyan} opacity={0.4 + 0.6 * smoothPulse(t, 28)} />
        </g>
      </g>

      {/* Launch pad ground (tonal plane 2) */}
      <StageGround ground={ground} fill="#1A2036" rim={skyMode === 'dusk' ? '#FFB15A' : '#B8CBEF'} />
      <rect x={towerX - 280 * sc} y={ground - 10} width={440 * sc} height={14} rx={4} fill="#2C3454" stroke={DARK_OUTLINE} strokeWidth={3} />

      {/* Tower & rockets (tonal plane 3) */}
      <g transform={`translate(${towerX} ${ground}) scale(${sc})`}>
        <LaunchTower t={t} height={540} gripOpen={gripOpen} gripY={-335} sparks={variant === 'double'} beaconColor={beaconCol} />

        {/* Variant rocket states */}
        {variant === 'stacked' && (
          <g transform={`translate(-110 -54)`}>
            <BoosterHull t={t} plume={0} finAngle={0} />
            <g transform={`translate(0 -295)`}>
              <ShipHull t={t} plume={0} />
            </g>
            {/* Gentle cryogenic LOX vent wisp */}
            <ellipse
              cx={-36 - ((t * 0.8) % 45)}
              cy={-210 - ((t * 0.4) % 24)}
              rx={16 + ((t * 0.3) % 14)}
              ry={7}
              fill="#DCE8FF"
              opacity={0.35 * (1 - ((t * 0.8) % 45) / 48)}
            />
          </g>
        )}

        {variant === 'hover' && (
          <g transform={`translate(-110 ${-76 + hoverBob})`}>
            <BoosterHull t={t} plume={0.68} finAngle={Math.sin(t * 0.1) * 10} />
          </g>
        )}

        {variant === 'double' && (
          <g>
            <g transform="translate(-110 -54)">
              <BoosterHull t={t} plume={0} highlight={num === 8 ? undefined : PALETTE.gold} />
            </g>
            <g transform="translate(-110 -360)">
              {num === 8 ? (
                <path
                  d="M -27 0 L -27 -125 Q -25 -192 0 -215 Q 25 -192 27 -125 L 27 0 Z"
                  fill="none"
                  stroke={PALETTE.gold}
                  strokeWidth={4}
                  strokeDasharray="10 8"
                  opacity={0.55 + 0.3 * smoothPulse(t, 24)}
                />
              ) : (
                <ShipHull t={t} plume={0} highlight={PALETTE.cyan} />
              )}
            </g>
          </g>
        )}

        {num === 139 && (
          <g>
            <Cone d="M -165 -335 L -55 -335 L -20 0 L -200 0 Z" o={0.28} />
            <Glow x={-110} y={-20} r={110} kind="warm" o={0.45} />
          </g>
        )}
      </g>

      {variant === 'falling' && (
        <g transform={`translate(${catchX} ${fallY}) scale(${sc})`}>
          {/* Descending motion streaks */}
          {[-42, 42].map((sx, i) => (
            <line
              key={i}
              x1={sx}
              y1={-310 - ((t * 5 + i * 30) % 90)}
              x2={sx}
              y2={-230 - ((t * 5 + i * 30) % 90)}
              stroke="#B8D4FF"
              strokeWidth={3}
              opacity={0.45}
            />
          ))}
          <BoosterHull t={t} plume={0.55} finAngle={Math.sin(t * 0.15) * 12} rcs={Math.sin(t * 0.2) > 0.3 ? 1 : 0} />
        </g>
      )}

      <LightVeil
        id={`${id}veil`}
        lights={[
          [W * 0.45, ground - 170, 560],
          [towerX - 90, ground - 260, 560],
        ]}
        o={skyMode === 'dusk' ? 0.2 : 0.34}
      />
    </g>
  );
};

// --------------------------------------------------------------------------- 2. LAUNCH
export const LaunchSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { num, seed, vert } = parseShot(id, sp, W, H);
  const isF15 = num === 50;
  const isClimb = [28, 29, 38].includes(num);
  const isReusable = [47, 115, 72].includes(num);
  const skyMode = (sp.sky as 'dawn' | 'night' | 'dusk' | undefined) ?? (isF15 ? 'night' : isReusable ? 'dusk' : 'dawn');
  const towerX = W * (vert ? 0.81 : 0.8);
  const sc = vert ? 0.72 : 0.86;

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
          mode={skyMode}
          sun={skyMode !== 'night' ? { x: W * 0.18, y: ground - 120, r: 44 } : undefined}
          rays={{ x: towerX - 90, y: ground - 80, color: '#FFD29E', o: 0.14 }}
        />
        <path
          d={`M -900 ${ground} L -350 ${ground - 28} L 420 ${ground - 18} L 1280 ${ground - 34} L ${W + 900} ${ground} Z`}
          fill="#17142B"
        />
      </g>
    );
  }

  if (layer === 'near') {
    return (
      <g>
        {/* Foreground coastal viewing berm grass/reeds at extreme edges */}
        <path d={`M -160 ${ground + 160} L -40 ${ground - 40} L 95 ${ground + 160} Z`} fill="#07050E" />
        <path d={`M ${W - 75} ${ground + 160} L ${W + 40} ${ground - 55} L ${W + 180} ${ground + 160} Z`} fill="#07050E" />
        <Dust t={t} seed={seed + 19} x0={0} y0={H * 0.25} w={W} h={ground - H * 0.15} n={34} o={0.55} />
      </g>
    );
  }

  const lift = isClimb
    ? lerp(150, 320, easeOut(p))
    : isReusable
      ? lerp(60, 210, easeInOut(p))
      : lerp(8, 175, easeIn(p));
  const vib = Math.sin(t * 2.4) * 1.8;

  return (
    <g>
      <StageGround ground={ground} fill="#1B1E32" rim="#FFB46E" />
      {/* Concrete pad apron */}
      <rect x={towerX - 310 * sc} y={ground - 10} width={450 * sc} height={14} rx={4} fill="#2A304C" stroke={DARK_OUTLINE} strokeWidth={3} />

      <g transform={`translate(${towerX} ${ground}) scale(${sc})`}>
        <LaunchTower t={t} height={540} gripOpen={0.92} gripY={-335} beaconColor={isF15 ? '#60A5FA' : '#FF8A3D'} />

        {/* Billowing smoke clouds along pad */}
        <SmokeCloud t={t} cx={-120} cy={-26} spread={1.2 + p * 0.5} scale={1.15} side={-1} />
        <SmokeCloud t={t} cx={-75} cy={-20} spread={1.0 + p * 0.4} scale={0.95} side={1} />

        {/* Lifting Starship stack */}
        <g transform={`translate(${-110 + vib} ${-58 - lift})`}>
          <BoosterHull t={t} plume={1.15} highlight={num === 29 || num === 72 ? PALETTE.gold : undefined} />
          <g transform="translate(0 -295)">
            <ShipHull t={t} plume={0} />
          </g>
        </g>

        {/* Bright pad reflection glow */}
        <Glow x={-110} y={-20} r={220} kind="warm" o={0.62} />
      </g>

      <LightVeil
        id={`${id}veil`}
        lights={[
          [W * 0.44, ground - 170, 540],
          [towerX - 100 * sc, ground - 160 * sc, 520],
        ]}
        o={0.28}
      />
    </g>
  );
};

// --------------------------------------------------------------------------- 3. SPLIT
export const SplitSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { num, seed, vert } = parseShot(id, sp, W, H);
  const diagX = W * (vert ? 0.74 : 0.73);
  const baseY = vert ? ground - 190 : ground - 85;
  const sc = vert ? 0.74 : 0.86;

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
          mode="space"
          sun={{ x: W * 0.14, y: H * 0.22, r: 42 }}
          rays={{ x: W * 0.14, y: H * 0.22, o: 0.1, color: '#DCE8FF' }}
        />
        {/* Subtle blueprint orbital arc lines */}
        <ellipse cx={diagX} cy={baseY - 220} rx={480} ry={480} fill="none" stroke="#2D4270" strokeWidth={2} strokeDasharray="8 14" opacity={0.45} />
      </g>
    );
  }

  if (layer === 'near') {
    return (
      <g>
        <rect x={-120} y={ground - 60} width={170} height={150} rx={6} fill="#080A18" opacity={0.8} />
        <rect x={W - 50} y={ground - 60} width={170} height={150} rx={6} fill="#080A18" opacity={0.8} />
        <Dust t={t} seed={seed + 31} x0={0} y0={H * 0.15} w={W} h={ground - H * 0.1} n={28} o={0.45} />
      </g>
    );
  }

  const isHotStage = num === 30;
  const focusBooster = num === 26 || num === 110;
  const focusShip = num === 27;
  const lostShip = num === 110;
  const gap = isHotStage ? lerp(20, 128, easeOut(p)) : 74;

  return (
    <g>
      <StageGround ground={ground} fill="#12152A" rim="#5DD9FF" />

      {/* Technical schematic frame behind split vehicles (tonal plane 1) */}
      <g transform={`translate(${diagX} ${baseY}) scale(${sc})`}>
        <rect x={-150} y={-590} width={300} height={600} rx={16} fill="#141933" opacity={0.55} stroke="#2B3A6B" strokeWidth={3} />
        {[-500, -400, -300, -200, -100].map((gy, i) => (
          <line key={i} x1={-130} y1={gy} x2={130} y2={gy} stroke="#2A3866" strokeWidth={2} strokeDasharray="6 8" opacity={0.6} />
        ))}

        {/* Booster stage (tonal plane 2/3) */}
        <g transform={`translate(0 0)`}>
          <BoosterHull
            t={t}
            plume={isHotStage ? 0.3 : 0}
            dim={focusShip ? 0.45 : 1}
            highlight={focusBooster ? PALETTE.gold : undefined}
          />
        </g>

        {/* Hot-stage flash ring on separation */}
        {isHotStage && (
          <g transform={`translate(0 ${-292 - gap * 0.35})`}>
            <Glow x={0} y={0} r={115} kind="warm" o={0.7 * (1 - p * 0.4)} />
            <ellipse cx={0} cy={0} rx={48 + gap * 0.3} ry={14} fill="#FFB84D" opacity={0.75 * (1 - p * 0.4)} />
          </g>
        )}

        {/* Ship stage above gap */}
        <g transform={`translate(0 ${-295 - gap})`}>
          {lostShip ? (
            <path
              d="M -27 0 L -27 -125 Q -25 -192 0 -215 Q 25 -192 27 -125 L 27 0 Z"
              fill="#1E2440"
              opacity={0.45}
              stroke="#FF5E5B"
              strokeWidth={3.5}
              strokeDasharray="10 8"
            />
          ) : (
            <ShipHull
              t={t}
              plume={isHotStage ? lerp(0.15, 0.95, easeOut(p)) : 0}
              bluePlume={!isHotStage}
              dim={focusBooster && !lostShip ? 0.45 : 1}
              highlight={focusShip ? PALETTE.cyan : undefined}
            />
          )}
        </g>

        {/* Schematic callout chips */}
        {focusBooster && <BrandChip x={-160} y={-140} t={t} text={lostShip ? 'SAVED 50%' : 'BOOSTER'} color={PALETTE.gold} />}
        {focusShip && <BrandChip x={-160} y={-440} t={t} text="STARSHIP" color={PALETTE.cyan} />}
        {num === 25 && (
          <>
            <BrandChip x={-165} y={-140} t={t} text="BOOSTER" color={PALETTE.gold} />
            <BrandChip x={-165} y={-445} t={t + 4} text="SHIP" color={PALETTE.cyan} />
          </>
        )}
        {lostShip && <BrandChip x={-160} y={-430} t={t + 5} text="NOT CAUGHT" color={PALETTE.red} />}
      </g>

      <LightVeil
        id={`${id}veil`}
        lights={[
          [W * 0.44, ground - 160, 560],
          [diagX, baseY - 260 * sc, 540],
        ]}
        o={0.32}
      />
    </g>
  );
};

// --------------------------------------------------------------------------- 4. BOOSTERFALL
export const BoosterFallSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { num, seed, vert, isShort } = parseShot(id, sp, W, H);
  const bx = W * (vert ? 0.72 : 0.74);
  const by = vert ? H * 0.48 : H * 0.54;
  const sc = vert ? 0.85 : 1.0;

  const isFlip = !isShort && num === 32;
  const isBurnEarlyFail = !isShort && num === 52;
  const isBoostback = !isShort && [39, 51, 66].includes(num);
  const isCoast = !isShort && num === 40;

  if (layer === 'far') {
    return (
      <g>
        <SkyBackdrop id={id} t={t} W={W} H={H} horizonY={ground} seed={seed} mode="night" rays={{ x: W * 0.25, y: H * 0.2, o: 0.1 }} />
        {/* High-altitude clouds rising upward relative to falling rocket */}
        {[0, 1, 2, 3, 4].map((i) => {
          const cy = (((H * 0.9 - i * (H * 0.18) - t * (2.2 + i * 0.4)) % (H * 0.95)) + H * 0.95) % (H * 0.95);
          return <CloudRibbon key={i} x={W * (0.18 + (i % 3) * 0.28)} y={cy} w={260 + i * 40} t={t} o={0.18} />;
        })}
      </g>
    );
  }

  if (layer === 'near') {
    return (
      <g>
        {/* Fast edge wind streaks */}
        {[0, 1, 2, 3].map((i) => {
          const sx = i % 2 === 0 ? W * 0.05 + i * 18 : W * 0.93 - i * 16;
          const sy = (((H - t * 14 - i * 240) % H) + H) % H;
          return <line key={i} x1={sx} y1={sy} x2={sx} y2={sy + 95} stroke="#9EC0F5" strokeWidth={3} opacity={0.32} />;
        })}
        <StageGround ground={ground + 60} fill="#090D1C" rim="#6A89C4" />
        <Dust t={t} seed={seed + 41} x0={0} y0={H * 0.1} w={W} h={ground - H * 0.1} n={24} o={0.45} />
      </g>
    );
  }

  const rot = isFlip
    ? lerp(-72, -10, easeInOut(p))
    : isBoostback || isBurnEarlyFail
      ? -24
      : isCoast
        ? Math.sin(t * 0.05) * 4
        : lerp(6, 0, easeOut(p));

  const plumePower = isCoast
    ? 0
    : isFlip
      ? clamp((p - 0.55) * 2)
      : isBurnEarlyFail
        ? p < 0.45
          ? 0.95
          : Math.max(0, 0.95 * (1 - (p - 0.45) * 3.2)) * (0.4 + 0.6 * Math.sin(t * 2.5))
        : 0.85;

  const yOffset = isCoast ? Math.sin(t * 0.09) * 10 : lerp(-40, 26, easeOut(p));

  return (
    <g>
      <StageGround ground={ground} fill="#141B35" rim="#90B0E8" />

      {/* Return trajectory arc behind booster (tonal plane 1) */}
      {(isBoostback || isBurnEarlyFail || isShort) && (
        <path
          d={`M ${W * 0.54} ${H * 0.34} Q ${bx + 60} ${H * 0.25} ${bx - 20} ${ground - 30}`}
          fill="none"
          stroke={isBurnEarlyFail ? PALETTE.red : PALETTE.gold}
          strokeWidth={4}
          strokeDasharray="12 10"
          opacity={0.55}
        />
      )}

      {/* Supersonic slipstream lines around falling vehicle (tonal plane 2) */}
      <g transform={`translate(${bx} ${by + yOffset}) scale(${sc})`}>
        {[-65, -45, 45, 65].map((sx, i) => {
          const sy = (((-t * 16 + i * 95) % 340) + 340) % 340 - 260;
          return <line key={i} x1={sx} y1={sy} x2={sx} y2={sy + 75} stroke="#CBE0FF" strokeWidth={2.5} opacity={0.38} />;
        })}

        {/* Booster hull (tonal plane 3) */}
        <g transform={`translate(0 120) rotate(${rot} 0 -130)`}>
          <BoosterHull
            t={t}
            plume={plumePower}
            finAngle={isCoast ? Math.sin(t * 0.14) * 20 : 12}
            rcs={isFlip ? -1 : isCoast ? (Math.sin(t * 0.1) > 0 ? 1 : -1) : 0}
            highlight={isBurnEarlyFail && p > 0.45 ? PALETTE.red : undefined}
          />
        </g>

        {isBurnEarlyFail && p > 0.45 && (
          <BrandChip x={-120} y={-20} t={t - 20} text="CUTOFF EARLY" color={PALETTE.red} />
        )}
      </g>

      <LightVeil
        id={`${id}veil`}
        lights={[
          [W * 0.42, ground - 160, 560],
          [bx, by, 480],
        ]}
        o={0.28}
      />
    </g>
  );
};

// --------------------------------------------------------------------------- 5. CATCHARMS
export const CatchGripSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { num, seed, vert, isShort } = parseShot(id, sp, W, H);
  const towerEdgeX = W * (vert ? 0.88 : 0.87);
  const catchX = towerEdgeX - (vert ? 165 : 210);
  const catchY = vert ? H * 0.48 : H * 0.58;
  const sc = vert ? 0.92 : 1.15;

  const isGripsOnly = isShort
    ? num === 2
    : [3, 4, 12, 21, 22, 23, 24, 54, 135].includes(num);
  const isShipCatch = isShort ? num === 9 : [59, 60, 128].includes(num);
  const isHealthyCheck = !isShort && num === 125;
  const isThreeTally = !isShort && [45, 46].includes(num);

  if (layer === 'far') {
    return (
      <g>
        <SkyBackdrop id={id} t={t} W={W} H={H} horizonY={ground} seed={seed} mode="night" rays={{ x: towerEdgeX - 40, y: catchY - 120, o: 0.12 }} />
      </g>
    );
  }

  if (layer === 'near') {
    return (
      <g>
        {/* Framing steel beams at extreme edges */}
        <rect x={-140} y={-80} width={185} height={H + 160} fill="#080712" opacity={0.85} />
        <rect x={W - 45} y={-80} width={185} height={H + 160} fill="#080712" opacity={0.85} />
        <Dust t={t} seed={seed + 53} x0={0} y0={H * 0.2} w={W} h={ground - H * 0.2} n={32} o={0.55} />
      </g>
    );
  }

  const armClose = isGripsOnly
    ? 0.65 - 0.15 * Math.sin(t * 0.06)
    : lerp(0.85, 0.05, easeInOut(p));
  const dropY = isGripsOnly ? 0 : lerp(-130, 0, easeOut(p));
  const caughtSparks = !isGripsOnly && p > 0.68;

  return (
    <g>
      <StageGround ground={ground} fill="#191E34" rim="#B8CBEF" />

      {/* Massive close-up tower lattice section on the right (tonal plane 1) */}
      <g transform={`translate(${towerEdgeX} ${ground}) scale(${sc})`}>
        <LaunchTower
          t={t}
          height={640}
          gripOpen={armClose}
          gripY={-(ground - catchY) / sc}
          sparks={caughtSparks}
          beaconColor={isHealthyCheck ? '#4ADE80' : '#FFB84D'}
        />
      </g>

      {/* Alignment laser guide beams between grippers (tonal plane 2) */}
      <g opacity={0.45 + 0.3 * smoothPulse(t, 20)}>
        <line x1={catchX - 90} y1={catchY} x2={catchX + 90} y2={catchY} stroke={PALETTE.gold} strokeWidth={2.5} strokeDasharray="8 8" />
        <circle cx={catchX - 75} cy={catchY} r={5} fill={PALETTE.cyan} />
        <circle cx={catchX + 75} cy={catchY} r={5} fill={PALETTE.cyan} />
      </g>

      {/* Rocket descending or settled between grippers (tonal plane 3) */}
      {!isGripsOnly && (
        <g transform={`translate(${catchX} ${catchY + 125 * sc + dropY}) scale(${sc})`}>
          {isShipCatch ? (
            <ShipHull t={t} plume={lerp(0.65, 0.15, easeOut(p))} highlight={PALETTE.cyan} />
          ) : (
            <BoosterHull t={t} plume={lerp(0.65, 0.12, easeOut(p))} finAngle={8} highlight={isHealthyCheck ? PALETTE.green : undefined} />
          )}
        </g>
      )}

      {/* Special callout accents for specific story beats */}
      {isThreeTally && (
        <g transform={`translate(${catchX - 165} ${catchY - 90})`}>
          {[0, 1, 2].map((idx) => (
            <rect
              key={idx}
              x={idx * 26}
              y={-36}
              width={16}
              height={42}
              rx={4}
              fill={PALETTE.gold}
              stroke={DARK_OUTLINE}
              strokeWidth={3}
              opacity={t > idx * 8 ? 1 : 0.25}
            />
          ))}
        </g>
      )}

      {isHealthyCheck && <BrandChip x={catchX - 150} y={catchY - 120} t={t} text="HEALTHY" color={PALETTE.green} />}
      {(num === 23 || num === 24) && !isShort && <BrandChip x={catchX - 140} y={catchY - 90} t={t} text="CHOPSTICKS" color={PALETTE.gold} />}

      <LightVeil
        id={`${id}veil`}
        lights={[
          [W * 0.44, ground - 160, 560],
          [catchX, catchY, 540],
        ]}
        o={0.32}
      />
    </g>
  );
};

// --------------------------------------------------------------------------- 6. OCEAN
export const OceanSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const { num, seed, vert, isShort } = parseShot(id, sp, W, H);
  const seaY = ground - (vert ? 260 : 175);
  const moonX = W * 0.8;
  const moonY = H * 0.24;
  const ox = W * (vert ? 0.72 : 0.75);

  const isAbortHover = isShort ? num === 8 : [56, 57, 123, 127].includes(num);
  const isSplash = !isShort && [14, 15, 16].includes(num);
  const isEmptyCalm = !isShort && [34, 114].includes(num);
  const isHalfSwam = !isShort && num === 61;

  if (layer === 'far') {
    return (
      <g>
        <SkyBackdrop id={id} t={t} W={W} H={H} horizonY={seaY} seed={seed} mode="night" moon={{ x: moonX, y: moonY, r: 44 }} />
        {/* Moonlit sea shimmer path */}
        <rect x={-1000} y={seaY} width={W + 2000} height={ground - seaY + 200} fill="#0D1936" />
        {[0, 1, 2, 3, 4].map((i) => (
          <ellipse
            key={i}
            cx={moonX + Math.sin(t * 0.06 + i) * 14}
            cy={seaY + 28 + i * 26}
            rx={85 - i * 10}
            ry={6}
            fill="#DCE8FF"
            opacity={0.22 - i * 0.03}
          />
        ))}
      </g>
    );
  }

  if (layer === 'near') {
    return (
      <g>
        <StageGround ground={ground} fill="#15182B" rim="#94B4E8" />
        {/* Coastal shoreline rocks at far left/right */}
        <polygon points={`-100,${ground + 20} 20,${ground - 28} 110,${ground + 20}`} fill="#0C0D18" stroke={DARK_OUTLINE} strokeWidth={3} />
        <polygon points={`${W - 110},${ground + 20} ${W - 20},${ground - 34} ${W + 120},${ground + 20}`} fill="#0C0D18" stroke={DARK_OUTLINE} strokeWidth={3} />
        <Dust t={t} seed={seed + 61} x0={0} y0={seaY} w={W} h={ground - seaY} n={24} o={0.35} />
      </g>
    );
  }

  const wavePath = (yBase: number, amp: number, phase: number) => {
    const pts: string[] = [`M -900 ${ground + 200}`];
    for (let x = -900; x <= W + 900; x += 140) {
      const y = yBase + Math.sin(x * 0.008 + t * 0.06 + phase) * amp;
      pts.push(`L ${x} ${y}`);
    }
    pts.push(`L ${W + 900} ${ground + 200} Z`);
    return pts.join(' ');
  };

  return (
    <g>
      {/* Distant wave plane (tonal plane 1) */}
      <path d={wavePath(seaY + 22, 8, 0)} fill="#122349" stroke="#365796" strokeWidth={2.5} />
      {/* Mid wave plane (tonal plane 2) */}
      <path d={wavePath(seaY + 70, 11, 2.1)} fill="#182F5E" stroke="#5379BE" strokeWidth={3} />

      {/* Distant tower silhouette on left horizon for S61 */}
      {isHalfSwam && (
        <g transform={`translate(${W * 0.14} ${seaY + 6}) scale(0.32)`} opacity={0.7}>
          <LaunchTower t={t} height={420} gripOpen={0.1} beaconColor="#4ADE80" />
        </g>
      )}

      {/* Offshore vehicle action */}
      {!isEmptyCalm && (
        <g transform={`translate(${ox} ${seaY + 68}) scale(${vert ? 0.72 : 0.85})`}>
          {isSplash && (
            <g>
              <g transform={`translate(0 ${lerp(-140, 22, easeIn(p))}) rotate(${lerp(8, 52, easeInOut(p))})`}>
                {num === 16 ? <ShipHull t={t} plume={0.25} /> : <BoosterHull t={t} plume={0} />}
              </g>
              <SmokeCloud t={t} cx={0} cy={-8} spread={1.2 + p * 0.4} scale={0.95} side={1} />
              <ellipse cx={0} cy={12} rx={90 + p * 60} ry={16} fill="none" stroke="#9EC4F8" strokeWidth={3.5} opacity={0.7} />
            </g>
          )}

          {isAbortHover && (
            <g>
              <g transform={`translate(0 ${num === 57 ? 10 + Math.sin(t * 0.07) * 6 : -68 + Math.sin(t * 0.12) * 8}) rotate(${num === 57 ? 78 : 0})`}>
                <BoosterHull
                  t={t}
                  plume={num === 57 ? 0 : 0.72}
                  highlight={num === 56 || isShort ? PALETTE.orange : undefined}
                />
              </g>
              {num !== 57 && (
                <>
                  <Glow x={0} y={0} r={145} kind="warm" o={0.55} />
                  <ellipse cx={0} cy={10} rx={80 + Math.sin(t * 0.2) * 14} ry={15} fill="none" stroke="#FFD6A0" strokeWidth={3} opacity={0.65} />
                </>
              )}
              {(num === 56 || isShort) && <BrandChip x={-130} y={-190} t={t} text="DIVERT SEA" color={PALETTE.orange} />}
            </g>
          )}

          {!isSplash && !isAbortHover && (
            <g transform={`translate(0 ${14 + Math.sin(t * 0.06) * 5}) rotate(${isHalfSwam ? 82 : 76})`}>
              <BoosterHull t={t} plume={0} />
            </g>
          )}
        </g>
      )}

      {/* Barge / buoy marker on empty/contrast shots */}
      {isEmptyCalm && (
        <g transform={`translate(${ox} ${seaY + 75})`}>
          {num === 34 ? (
            <g>
              <rect x={-75} y={-10} width={150} height={22} rx={4} fill="#2A324D" stroke={DARK_OUTLINE} strokeWidth={3.5} />
              <circle cx={0} cy={-26} r={7} fill={PALETTE.red} opacity={0.4 + 0.6 * smoothPulse(t, 22)} />
            </g>
          ) : (
            <ellipse cx={0} cy={0} rx={65} ry={12} fill="none" stroke="#6495ED" strokeWidth={3} strokeDasharray="10 8" opacity={0.55} />
          )}
        </g>
      )}

      {/* Foreground wave plane (tonal plane 3) */}
      <path d={wavePath(seaY + 115, 10, 4.2)} fill="#1F3B70" stroke="#7BA6E8" strokeWidth={3} />

      <LightVeil
        id={`${id}veil`}
        lights={[
          [W * 0.42, ground - 160, 560],
          [ox, seaY + 20, 520],
        ]}
        o={0.3}
      />
    </g>
  );
};
