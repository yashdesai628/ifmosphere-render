import React from 'react';
import { backOut, clamp, easeOut, lerp, settle } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { FONTS, PALETTE } from '../../brand';
import { BoosterHull, DARK_OUTLINE, STEEL_BASE, STEEL_LIGHT, ShipHull, smoothPulse } from './sets-shared';
import { PropProps, Registry } from './render';

const popScale = (t: number) => backOut(clamp(t / 7));

// --------------------------------------------------------------------------- 1. ROCKET
export const RocketProp: React.FC<PropProps> = ({ t, pp, id }) => {
  const size = typeof pp.size === 'number' ? pp.size : 1;
  const stage = (pp.stage as 'stack' | 'booster' | 'ship' | undefined) ?? 'stack';
  const plume = pp.plume === false ? 0 : typeof pp.plume === 'number' ? pp.plume : 0.85;
  const rot = typeof pp.rot === 'number' ? pp.rot : 0;
  const isOver = Boolean(pp.over) || id.endsWith('over');

  const s = popScale(t) * size * (isOver ? 0.18 : 0.36);
  const yOffset = isOver ? -76 : stage === 'stack' ? 240 : stage === 'booster' ? 140 : 108;
  const wob = settle(t, 4, 1.2, 10);

  return (
    <g
      transform={`translate(0 ${isOver ? -76 : Math.sin(t * 0.08) * 4}) rotate(${rot + wob}) scale(${s})`}
      opacity={isOver ? 0.72 : 1}
    >
      <g transform={`translate(0 ${isOver ? 160 : yOffset})`}>
        {stage === 'ship' ? (
          <ShipHull t={t} plume={plume} />
        ) : stage === 'booster' ? (
          <BoosterHull t={t} plume={plume} finAngle={8} />
        ) : (
          <g>
            <BoosterHull t={t} plume={plume} finAngle={6} />
            <g transform="translate(0 -295)">
              <ShipHull t={t} plume={0} />
            </g>
          </g>
        )}
      </g>
    </g>
  );
};

// --------------------------------------------------------------------------- 2. SATELLITE
export const SatelliteProp: React.FC<PropProps> = ({ t, p, pp, id }) => {
  const size = typeof pp.size === 'number' ? pp.size : 1;
  const isOver = Boolean(pp.over) || id.endsWith('over');
  const unfold = typeof pp.unfold === 'number' ? pp.unfold : lerp(0.2, 1, easeOut(clamp(p * 1.4)));
  const hasCamera = Boolean(pp.camera);
  const hasBeam = Boolean(pp.beam);

  const s = popScale(t) * size * (isOver ? 0.45 : 1);
  const wingW = lerp(10, 62, unfold);
  const bob = Math.sin(t * 0.09) * 4;

  return (
    <g transform={`translate(0 ${isOver ? -258 : bob}) scale(${s})`} opacity={isOver ? 0.78 : 1}>
      <Glow x={0} y={0} r={82} kind="cool" o={0.35} />
      {hasBeam && (
        <g opacity={0.5 * smoothPulse(t, 20)}>
          <path d="M -28 24 Q 0 44 28 24" fill="none" stroke={PALETTE.cyan} strokeWidth={3} />
          <path d="M -46 38 Q 0 66 46 38" fill="none" stroke={PALETTE.gold} strokeWidth={2.5} />
        </g>
      )}
      {/* Solar wings */}
      <g>
        <rect x={-22 - wingW} y={-14} width={wingW} height={28} rx={3} fill="#1E4D8C" stroke={DARK_OUTLINE} strokeWidth={3.5} />
        <rect x={22} y={-14} width={wingW} height={28} rx={3} fill="#1E4D8C" stroke={DARK_OUTLINE} strokeWidth={3.5} />
        {[0.33, 0.66].map((f, i) => (
          <g key={i} stroke="#5DD9FF" strokeWidth={2} opacity={0.75}>
            <line x1={-22 - wingW * f} y1={-12} x2={-22 - wingW * f} y2={12} />
            <line x1={22 + wingW * f} y1={-12} x2={22 + wingW * f} y2={12} />
          </g>
        ))}
      </g>
      {/* Flat satellite bus */}
      <rect x={-22} y={-18} width={44} height={36} rx={5} fill={STEEL_BASE} stroke={DARK_OUTLINE} strokeWidth={4} />
      <rect x={-16} y={-12} width={32} height={10} rx={2} fill={STEEL_LIGHT} opacity={0.75} />
      {hasCamera ? (
        <g>
          <circle cx={0} cy={4} r={8} fill={PALETTE.gold} stroke={DARK_OUTLINE} strokeWidth={3} />
          <polygon points="-5,18 5,18 22,68 -22,68" fill="#5DD9FF" opacity={0.25 * smoothPulse(t, 18)} />
        </g>
      ) : (
        <circle cx={0} cy={6} r={4} fill={PALETTE.cyan} opacity={0.5 + 0.5 * smoothPulse(t, 24)} />
      )}
    </g>
  );
};

// --------------------------------------------------------------------------- 3. CLOCK
export const ClockProp: React.FC<PropProps> = ({ t, p, pp, id }) => {
  const size = typeof pp.size === 'number' ? pp.size : 1;
  const isOver = Boolean(pp.over) || id.endsWith('over');
  const alarm = Boolean(pp.alarm);
  const progress = typeof pp.progress === 'number' ? pp.progress : easeOut(clamp(p));
  const hour = typeof pp.hour === 'number' ? pp.hour : 6;
  const minute = typeof pp.minute === 'number' ? pp.minute : 29;

  const s = popScale(t) * size * (isOver ? 0.45 : 1);
  const r = 74;
  const hourDeg = ((hour % 12) + minute / 60) * 30 + progress * 18;
  const minDeg = minute * 6 + progress * 120;
  const secDeg = (t * 6) % 360;

  return (
    <g transform={`translate(0 ${isOver ? -262 : 0}) scale(${s})`} opacity={isOver ? 0.78 : 1}>
      <Glow x={0} y={0} r={118} kind="warm" o={0.42} />
      {alarm && (
        <g transform={`rotate(${Math.sin(t * 1.3) * 5})`}>
          {[-56, 56].map((bx, i) => (
            <path
              key={i}
              d="M -18 0 A 18 18 0 0 1 18 0 Z"
              fill={PALETTE.gold}
              stroke={DARK_OUTLINE}
              strokeWidth={3.5}
              transform={`translate(${bx} -64) rotate(${i === 0 ? -32 : 32})`}
            />
          ))}
        </g>
      )}
      <circle cx={0} cy={0} r={r} fill="#252B46" stroke={DARK_OUTLINE} strokeWidth={4} />
      <circle cx={0} cy={0} r={r - 10} fill={PALETTE.cream} stroke={DARK_OUTLINE} strokeWidth={3.5} />
      {Array.from({ length: 12 }).map((_, i) => (
        <line
          key={i}
          x1={0}
          y1={-(r - 14)}
          x2={0}
          y2={-(r - 24)}
          stroke={DARK_OUTLINE}
          strokeWidth={i % 3 === 0 ? 4 : 2.5}
          transform={`rotate(${i * 30})`}
        />
      ))}
      {/* Gold hour & minute hands */}
      <g transform={`rotate(${hourDeg})`}>
        <line x1={0} y1={8} x2={0} y2={-(r - 36)} stroke={DARK_OUTLINE} strokeWidth={7} strokeLinecap="round" />
        <line x1={0} y1={8} x2={0} y2={-(r - 36)} stroke={PALETTE.gold} strokeWidth={4} strokeLinecap="round" />
      </g>
      <g transform={`rotate(${minDeg})`}>
        <line x1={0} y1={10} x2={0} y2={-(r - 22)} stroke={DARK_OUTLINE} strokeWidth={6} strokeLinecap="round" />
        <line x1={0} y1={10} x2={0} y2={-(r - 22)} stroke={PALETTE.gold} strokeWidth={3.5} strokeLinecap="round" />
      </g>
      <line x1={0} y1={12} x2={0} y2={-(r - 18)} stroke={PALETTE.orange} strokeWidth={2.5} strokeLinecap="round" transform={`rotate(${secDeg})`} />
      <circle cx={0} cy={0} r={6.5} fill={PALETTE.gold} stroke={DARK_OUTLINE} strokeWidth={3} />
    </g>
  );
};

// --------------------------------------------------------------------------- 4. COUNTER
export const CounterProp: React.FC<PropProps> = ({ t, p, pp, id }) => {
  const nRaw = typeof pp.n === 'number' ? pp.n : 22;
  const size = typeof pp.size === 'number' ? pp.size : 1;
  const label = typeof pp.label === 'string' ? pp.label : '';
  const suffix = typeof pp.suffix === 'string' ? pp.suffix : '';
  const isOver = Boolean(pp.over) || id.endsWith('over');

  const count = lerp(0, nRaw, easeOut(clamp(p / 0.65)));
  const formatted = Number.isInteger(nRaw) ? String(Math.round(count)) : count.toFixed(1);
  const display = `${formatted}${suffix}`;
  const cardW = Math.max(168, display.length * 36 + 56, label.length * 16 + 44);
  const cardH = label ? 110 : 86;

  const s = popScale(t) * size * (isOver ? 0.55 : 1);

  return (
    <g transform={`translate(0 ${isOver ? -266 : 0}) scale(${s})`} opacity={isOver ? 0.8 : 1}>
      <Glow x={0} y={0} r={96} kind="warm" o={0.35 * (0.7 + 0.3 * smoothPulse(t, 28))} />
      <rect x={-cardW / 2} y={-cardH / 2} width={cardW} height={cardH} rx={16} fill="#141226" stroke={DARK_OUTLINE} strokeWidth={4.5} />
      <rect
        x={-cardW / 2 + 4}
        y={-cardH / 2 + 4}
        width={cardW - 8}
        height={cardH - 8}
        rx={12}
        fill="none"
        stroke={PALETTE.gold}
        strokeWidth={2.5}
        opacity={0.85}
      />
      {label && (
        <text x={0} y={-20} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.cream} letterSpacing={2.5} opacity={0.85}>
          {label}
        </text>
      )}
      <text x={0} y={label ? 28 : 18} textAnchor="middle" fontFamily={FONTS.ui} fontSize={50} fontWeight={700} fill={PALETTE.gold}>
        {display}
      </text>
    </g>
  );
};

// --------------------------------------------------------------------------- 5. ARROW
export const ArrowProp: React.FC<PropProps> = ({ t, pp, id }) => {
  const dir = (pp.dir as 'left' | 'right' | 'up' | 'down' | undefined) ?? 'right';
  const size = typeof pp.size === 'number' ? pp.size : 1;
  const color = typeof pp.color === 'string' ? pp.color : PALETTE.gold;
  const isOver = Boolean(pp.over) || id.endsWith('over');

  const angle = dir === 'down' ? 90 : dir === 'left' ? 180 : dir === 'up' ? -90 : 0;
  const bob = Math.sin(t * 0.15) * 5;
  const s = popScale(t) * size * (isOver ? 0.55 : 1);

  return (
    <g transform={`translate(0 ${isOver ? -262 : 0}) rotate(${angle}) translate(${bob} 0) scale(${s})`} opacity={isOver ? 0.8 : 1}>
      <Glow x={10} y={0} r={75} kind="warm" o={0.35} />
      {/* Curved gold arrow pointing right at 0 deg */}
      <path
        d="M -62 24 Q -10 -28 36 -8 L 32 -28 L 72 4 L 24 28 L 30 8 Q -12 -6 -48 34 Z"
        fill={color}
        stroke={DARK_OUTLINE}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <path d="M -46 18 Q -6 -16 32 -4" fill="none" stroke="#FFF4CC" strokeWidth={3} strokeLinecap="round" opacity={0.75} />
    </g>
  );
};

// --------------------------------------------------------------------------- 6. FUELGAUGE
export const FuelGaugeProp: React.FC<PropProps> = ({ t, p, pp, id }) => {
  const size = typeof pp.size === 'number' ? pp.size : 1;
  const zone = pp.zone as 'green' | 'red' | 'low' | 'reserve' | undefined;
  const targetLevel =
    typeof pp.level === 'number'
      ? clamp(pp.level)
      : zone === 'red' || zone === 'low'
        ? 0.16
        : 0.84;
  const isOver = Boolean(pp.over) || id.endsWith('over');

  const liveLevel = lerp(0.5, targetLevel, easeOut(clamp(p / 0.65)));
  const needleDeg = lerp(-76, 76, liveLevel) + Math.sin(t * 0.45) * 2;
  const isRed = liveLevel < 0.35;
  const s = popScale(t) * size * (isOver ? 0.48 : 1);

  return (
    <g transform={`translate(0 ${isOver ? -260 : 0}) scale(${s})`} opacity={isOver ? 0.8 : 1}>
      <Glow x={0} y={-10} r={100} kind={isRed ? 'red' : 'cool'} o={0.38} />
      {/* Semicircular dial housing */}
      <path
        d="M -88 30 A 88 88 0 0 1 88 30 L 88 46 Q 88 58 76 58 L -76 58 Q -88 58 -88 46 Z"
        fill="#1B213D"
        stroke={DARK_OUTLINE}
        strokeWidth={4}
      />
      {/* Red, Amber, Green gauge zones */}
      <g transform="translate(0 20)">
        <path d="M -68 0 A 68 68 0 0 1 -26 -63" fill="none" stroke={PALETTE.red} strokeWidth={14} strokeLinecap="round" />
        <path d="M -21 -65 A 68 68 0 0 1 21 -65" fill="none" stroke={PALETTE.gold} strokeWidth={14} />
        <path d="M 26 -63 A 68 68 0 0 1 68 0" fill="none" stroke={PALETTE.green} strokeWidth={14} strokeLinecap="round" />
        {/* Needle */}
        <g transform={`rotate(${needleDeg})`}>
          <line x1={0} y1={8} x2={0} y2={-62} stroke={DARK_OUTLINE} strokeWidth={7} strokeLinecap="round" />
          <line x1={0} y1={8} x2={0} y2={-62} stroke={PALETTE.cream} strokeWidth={4} strokeLinecap="round" />
        </g>
        <circle cx={0} cy={0} r={9} fill={PALETTE.gold} stroke={DARK_OUTLINE} strokeWidth={3} />
      </g>
      <circle cx={-54} cy={40} r={5} fill={isRed ? PALETTE.red : PALETTE.green} opacity={0.5 + 0.5 * smoothPulse(t, 18)} />
      <text x={8} y={45} textAnchor="middle" fontFamily={FONTS.ui} fontSize={16} fontWeight={700} fill={isRed ? PALETTE.red : PALETTE.green} letterSpacing={2}>
        {isRed ? 'LOW' : 'FUEL OK'}
      </text>
    </g>
  );
};

export const PROPS: Registry['props'] = {
  rocket: RocketProp,
  satellite: SatelliteProp,
  clock: ClockProp,
  counter: CounterProp,
  arrow: ArrowProp,
  fuelgauge: FuelGaugeProp,
};
