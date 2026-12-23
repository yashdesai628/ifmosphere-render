import React from 'react';
import { BrandChip, BrandLabel, FONTS, PALETTE } from '../../brand';
import { backOut, clamp, easeInOut, easeOut, lerp, settle } from '../../engine/anim';
import { Rays } from '../../engine/kit';
import { Glow } from '../../engine/light';
import type { PropProps, Registry } from './render';

const INK = '#121019';
const INK_WARM = '#161224';

/** Glowing gold Sun disc (no face). Scales with pp.size; supports dimming and measurement ring. */
export const SunProp: React.FC<PropProps> = ({ t, pp, id }) => {
  const size = Number(pp.size ?? 1);
  const dim = clamp(Number(pp.dim ?? 0));
  const r = 72 * size;
  const pulse = pp.pulse === false ? 1 : 1 + 0.018 * Math.sin(t / 12);
  const active = 1 - dim * 0.92;
  const rays = pp.rays !== false;
  const ring = Boolean(pp.ring);
  const label = typeof pp.label === 'string' ? pp.label : undefined;

  return (
    <g>
      <Glow x={0} y={0} r={r * 3.1} kind="warm" o={0.62 * active} />
      {rays && active > 0.15 ? (
        <Rays x={0} y={0} t={t} len={r * 4.5} n={12} o={0.16 * active} color="#FFD98E" />
      ) : null}
      <g transform={`scale(${pulse})`}>
        {active > 0.2 ? (
          <circle
            cx={0}
            cy={0}
            r={r * 1.16}
            fill="none"
            stroke="#FFD166"
            strokeWidth={3}
            strokeDasharray="10 10"
            opacity={0.45 * active}
            transform={`rotate(${t * 0.35})`}
          />
        ) : null}
        <circle
          cx={0}
          cy={0}
          r={r}
          fill={active > 0.25 ? '#FFD166' : '#262A3D'}
          stroke={INK_WARM}
          strokeWidth={4}
        />
        {active > 0.25 ? (
          <g clipPath={`url(#${id}sc)`}>
            <defs>
              <clipPath id={`${id}sc`}>
                <circle cx={0} cy={0} r={Math.max(1, r - 2)} />
              </clipPath>
            </defs>
            <circle cx={r * 0.22} cy={r * 0.22} r={r * 0.95} fill="#FFA82B" opacity={0.55 * active} />
            <circle cx={-r * 0.28} cy={-r * 0.28} r={r * 0.56} fill="#FFF2B2" opacity={0.6 * active} />
          </g>
        ) : (
          <circle cx={0} cy={0} r={r * 0.65} fill="#181B29" opacity={0.7} />
        )}
      </g>
      {ring ? (
        <circle
          cx={0}
          cy={0}
          r={r * 1.07}
          fill="none"
          stroke={PALETTE.gold}
          strokeWidth={3}
          strokeDasharray="8 6"
          opacity={0.85}
        />
      ) : null}
      {label ? <BrandChip x={0} y={r + 36} t={t + 12} text={label} color={PALETTE.gold} /> : null}
    </g>
  );
};

/** Flat vector Earth globe with optional axial tilt, axis pole rod, drift, ice caps, and shadow side. */
export const EarthProp: React.FC<PropProps> = ({ t, pp, id }) => {
  const size = Number(pp.size ?? 1);
  const tilt = typeof pp.tilt === 'number' ? pp.tilt : 23.4;
  const showAxis = pp.showAxis !== false && Math.abs(tilt) > 0.2;
  const uprightAxis = Boolean(pp.uprightAxis);
  const nightSide = (pp.nightSide as 'left' | 'right' | 'none') ?? 'left';
  const frost = clamp(Number(pp.frost ?? 0.35));
  const r = 56 * size;
  const drift = ((t * 0.55) % (r * 2.2)) - r * 1.1;
  const label = typeof pp.label === 'string' ? pp.label : undefined;

  return (
    <g>
      <Glow x={0} y={0} r={r * 1.95} kind="cool" o={0.42} />
      {showAxis ? (
        <line
          x1={0}
          y1={-r * 1.48}
          x2={0}
          y2={r * 1.48}
          stroke={PALETTE.cream}
          strokeWidth={2.5}
          strokeDasharray="6 6"
          opacity={0.42}
        />
      ) : null}
      <g transform={`rotate(${tilt})`}>
        {(showAxis || uprightAxis) ? (
          <g>
            <line x1={0} y1={-r * 1.42} x2={0} y2={r * 1.42} stroke={INK} strokeWidth={6} strokeLinecap="round" />
            <line x1={0} y1={-r * 1.42} x2={0} y2={r * 1.42} stroke={PALETTE.gold} strokeWidth={3} strokeLinecap="round" />
            <circle cx={0} cy={-r * 1.42} r={5} fill={PALETTE.gold} stroke={INK} strokeWidth={2.5} />
            <circle cx={0} cy={r * 1.42} r={5} fill={PALETTE.cyan} stroke={INK} strokeWidth={2.5} />
          </g>
        ) : null}
        <defs>
          <clipPath id={`${id}ec`}>
            <circle cx={0} cy={0} r={Math.max(1, r - 1)} />
          </clipPath>
        </defs>
        <circle cx={0} cy={0} r={r} fill="#1E6FD9" stroke={INK} strokeWidth={4} />
        <g clipPath={`url(#${id}ec)`}>
          <g transform={`translate(${drift} 0)`}>
            <path
              d={`M ${-r * 1.3} ${-r * 0.25} Q ${-r * 0.9} ${-r * 0.52} ${-r * 0.55} ${-r * 0.15} Q ${-r * 0.4} ${r * 0.35} ${-r * 0.85} ${r * 0.52} Q ${-r * 1.25} ${r * 0.22} ${-r * 1.3} ${-r * 0.25} Z`}
              fill="#2DB36B"
            />
            <path
              d={`M ${-r * 0.22} ${-r * 0.42} Q ${r * 0.25} ${-r * 0.55} ${r * 0.45} ${-r * 0.12} Q ${r * 0.22} ${r * 0.18} ${r * 0.05} ${r * 0.48} Q ${-r * 0.3} ${r * 0.25} ${-r * 0.22} ${-r * 0.42} Z`}
              fill="#33C476"
            />
            <path
              d={`M ${r * 0.65} ${-r * 0.28} Q ${r * 1.08} ${-r * 0.35} ${r * 1.2} ${r * 0.15} Q ${r * 0.85} ${r * 0.42} ${r * 0.62} ${r * 0.1} Z`}
              fill="#249D5A"
            />
          </g>
          {frost > 0.02 ? (
            <>
              <ellipse cx={0} cy={-r * 0.88} rx={r * 0.8} ry={r * (0.16 + frost * 0.22)} fill="#F6EFE3" />
              <ellipse cx={0} cy={r * 0.92} rx={r * 0.72} ry={r * (0.14 + frost * 0.16)} fill="#E2EEF9" />
            </>
          ) : null}
          {nightSide !== 'none' ? (
            <path
              d={
                nightSide === 'left'
                  ? `M 0 ${-r} A ${r} ${r} 0 0 0 0 ${r} A ${r * 0.42} ${r} 0 0 1 0 ${-r} Z`
                  : `M 0 ${-r} A ${r} ${r} 0 0 1 0 ${r} A ${r * 0.42} ${r} 0 0 0 0 ${-r} Z`
              }
              fill="#07112B"
              opacity={0.5}
            />
          ) : null}
          <path
            d={`M ${-r * 0.72} ${-r * 0.38} A ${r * 0.85} ${r * 0.85} 0 0 1 ${r * 0.35} ${-r * 0.75}`}
            fill="none"
            stroke="#9AE8FF"
            strokeWidth={3.5}
            strokeLinecap="round"
            opacity={0.65}
          />
        </g>
        <circle cx={0} cy={0} r={r} fill="none" stroke={INK} strokeWidth={4} />
      </g>
      {label ? <BrandChip x={0} y={r + 42} t={t + 12} text={label} color={PALETTE.sky} /> : null}
    </g>
  );
};

/** Cream calendar card with red/orange header, binder rings, crisp day digits, and gentle page flip. */
export const CalendarProp: React.FC<PropProps> = ({ t, p, pp }) => {
  const month = typeof pp.month === 'string' ? pp.month : 'JAN';
  const day = typeof pp.day === 'string' ? pp.day : '3';
  const sub = typeof pp.sub === 'string' ? pp.sub : undefined;
  const label = typeof pp.label === 'string' ? pp.label : undefined;
  const highlight = pp.highlight !== false;
  const flip = Boolean(pp.flip);
  const w = 152;
  const h = 174;
  const curl = flip ? 18 + 14 * Math.abs(Math.sin(t / 11)) : 12 + 3 * Math.sin(t / 15);
  const pop = backOut(clamp(p / 0.25 + 0.7));

  return (
    <g transform={`scale(${lerp(0.95, 1, pop)})`}>
      <rect x={-w / 2 + 8} y={-h / 2 + 12} width={w} height={h} rx={16} fill="#252942" stroke={INK_WARM} strokeWidth={3.5} />
      <rect x={-w / 2 + 4} y={-h / 2 + 6} width={w} height={h} rx={16} fill="#DDD0BA" stroke={INK_WARM} strokeWidth={3.5} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill={PALETTE.cream} stroke={INK_WARM} strokeWidth={4} />
      <path
        d={`M ${-w / 2} ${-h / 2 + 46} L ${w / 2} ${-h / 2 + 46} L ${w / 2} ${-h / 2 + 16} Q ${w / 2} ${-h / 2} ${w / 2 - 16} ${-h / 2} L ${-w / 2 + 16} ${-h / 2} Q ${-w / 2} ${-h / 2} ${-w / 2} ${-h / 2 + 16} Z`}
        fill={highlight ? '#E0533C' : '#35507D'}
        stroke={INK_WARM}
        strokeWidth={3.5}
      />
      {[-42, 0, 42].map((rx, i) => (
        <g key={i} transform={`translate(${rx} ${-h / 2 - 4})`}>
          <rect x={-5} y={-10} width={10} height={22} rx={5} fill="#2E2B3D" stroke={INK} strokeWidth={3} />
          <circle cx={0} cy={-4} r={2} fill={PALETTE.cream} />
        </g>
      ))}
      <text x={0} y={-h / 2 + 33} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={24} fill={PALETTE.cream} letterSpacing={3}>
        {month}
      </text>
      {highlight ? (
        <circle
          cx={0}
          cy={20}
          r={42}
          fill="none"
          stroke={PALETTE.orange}
          strokeWidth={4}
          strokeDasharray="8 6"
          opacity={0.7 + 0.25 * Math.sin(t / 8)}
        />
      ) : null}
      <text x={0} y={40} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={day.length > 2 ? 46 : 64} fill={PALETTE.pill}>
        {day}
      </text>
      {sub ? (
        <text x={0} y={h / 2 - 16} textAnchor="middle" fontFamily={FONTS.ui} fontSize={17} fill={PALETTE.pill} letterSpacing={1.5}>
          {sub}
        </text>
      ) : null}
      <path
        d={`M ${w / 2 - curl} ${h / 2} L ${w / 2} ${h / 2 - curl} L ${w / 2 - curl} ${h / 2 - curl * 0.65} Z`}
        fill="#CFC2AA"
        stroke={INK_WARM}
        strokeWidth={2.5}
      />
      {label ? <BrandChip x={0} y={h / 2 + 32} t={t + 12} text={label} color={PALETTE.gold} /> : null}
    </g>
  );
};

/** Illuminated dark counter card with gold digits that count up smoothly with easeOut. */
export const CounterProp: React.FC<PropProps> = ({ t, p, pp }) => {
  const rawN = pp.n ?? 11;
  const from = typeof pp.from === 'number' ? pp.from : undefined;
  const decimals = typeof pp.decimals === 'number' ? pp.decimals : 0;
  const unit = typeof pp.unit === 'string' ? pp.unit : '';
  const label = typeof pp.label === 'string' ? pp.label : '';
  const color = typeof pp.color === 'string' ? pp.color : PALETTE.gold;

  let display = String(rawN);
  if (typeof rawN === 'number' && from !== undefined) {
    const val = lerp(from, rawN, easeOut(clamp(p / 0.55)));
    display = decimals > 0 ? val.toFixed(decimals) : String(Math.round(val));
  }
  const fullText = unit ? `${display} ${unit}` : display;
  const w = Math.max(210, fullText.length * 36 + 68);
  const blink = 0.45 + 0.55 * Math.sin(t / 6);

  return (
    <g>
      <Glow x={0} y={0} r={140} kind="warm" o={0.28} />
      <rect x={-w / 2} y={-58} width={w} height={116} rx={18} fill="#10152B" stroke={INK} strokeWidth={4} />
      <rect x={-w / 2 + 6} y={-52} width={w - 12} height={104} rx={13} fill="none" stroke={color} strokeWidth={2.5} opacity={0.85} />
      <circle cx={-w / 2 + 24} cy={-34} r={5} fill={PALETTE.green} opacity={blink} />
      {label ? (
        <text x={0} y={-24} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.cream} letterSpacing={2.5}>
          {label}
        </text>
      ) : null}
      <text x={0} y={label ? 30 : 20} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={48} fill={color}>
        {fullText}
      </text>
    </g>
  );
};

/** Winter coat and cozy scarf prop (no face), optionally hung on a stand with gentle wind sway. */
export const CoatProp: React.FC<PropProps> = ({ t, pp }) => {
  const size = Number(pp.size ?? 1);
  const stand = pp.stand !== false;
  const sway = Math.sin(t / 11) * 6;
  const frost = pp.frost !== false;

  return (
    <g transform={`scale(${size})`}>
      {stand ? (
        <g>
          <line x1={0} y1={-125} x2={0} y2={165} stroke="#2E263D" strokeWidth={10} strokeLinecap="round" />
          <line x1={0} y1={-125} x2={0} y2={165} stroke="#5B4D70" strokeWidth={4} strokeLinecap="round" />
          <path d="M -46 168 L 0 144 L 46 168" fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M -46 168 L 0 144 L 46 168" fill="none" stroke="#5B4D70" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={0} cy={-128} r={10} fill={PALETTE.gold} stroke={INK} strokeWidth={3.5} />
        </g>
      ) : null}
      <g transform={`rotate(${sway * 0.25} 0 -95)`}>
        {/* Sleeves */}
        <path
          d="M -38 -82 L -84 22 L -58 32 L -28 -38 Z"
          fill="#C93B3E"
          stroke={INK}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <path
          d="M 38 -82 L 84 22 L 58 32 L 28 -38 Z"
          fill="#D94848"
          stroke={INK}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        {/* Fluffy cream cuffs */}
        <rect x={-86} y={14} width={30} height={16} rx={7} transform="rotate(20 -71 22)" fill={PALETTE.cream} stroke={INK} strokeWidth={3.5} />
        <rect x={56} y={14} width={30} height={16} rx={7} transform="rotate(-20 71 22)" fill={PALETTE.cream} stroke={INK} strokeWidth={3.5} />
        {/* Coat body */}
        <path
          d="M -38 -88 L 38 -88 L 58 84 Q 0 96 -58 84 Z"
          fill="#D94848"
          stroke={INK}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <path d="M 0 -88 L 58 84 Q 30 92 0 90 Z" fill="#B53237" opacity={0.55} />
        {/* Cream fur hem & vertical trim */}
        <rect x={-60} y={72} width={120} height={22} rx={10} fill={PALETTE.cream} stroke={INK} strokeWidth={3.8} />
        <line x1={0} y1={-66} x2={0} y2={72} stroke={INK} strokeWidth={3.5} />
        {[-32, 0, 32].map((by, i) => (
          <circle key={i} cx={10} cy={by} r={4.5} fill={PALETTE.gold} stroke={INK} strokeWidth={2.5} />
        ))}
        {/* Fluffy collar */}
        <ellipse cx={0} cy={-88} rx={36} ry={14} fill={PALETTE.cream} stroke={INK} strokeWidth={3.8} />
        {/* Cozy scarf with swaying tail */}
        <path
          d={`M -14 -72 Q ${-22 + sway} -8 ${-16 + sway * 1.6} 36 L ${6 + sway * 1.6} 38 Q ${2 + sway} -10 8 -72 Z`}
          fill={PALETTE.gold}
          stroke={INK}
          strokeWidth={3.8}
          strokeLinejoin="round"
        />
        <rect x={-26} y={-84} width={52} height={22} rx={10} fill={PALETTE.gold} stroke={INK} strokeWidth={3.8} />
        <line x1={-12} y1={-84} x2={-12} y2={-62} stroke="#E0533C" strokeWidth={4} />
        <line x1={10} y1={-84} x2={10} y2={-62} stroke="#E0533C" strokeWidth={4} />
        {frost ? (
          <g fill="#EAF4FF" opacity={0.75 + 0.25 * Math.sin(t / 9)}>
            <circle cx={-34} cy={-62} r={3} />
            <circle cx={38} cy={-50} r={2.5} />
            <circle cx={-48} cy={38} r={3} />
          </g>
        ) : null}
      </g>
    </g>
  );
};

/** Glass thermometer prop with animated mercury level and cold/warm indicator. */
export const ThermoProp: React.FC<PropProps> = ({ t, p, pp }) => {
  const cold = pp.cold !== false;
  const target = clamp(Number(pp.level ?? (cold ? 0.18 : 0.84)));
  const animLevel = lerp(cold ? 0.35 : 0.3, target, easeInOut(clamp(p / 0.6)));
  const col = cold ? '#38B6FF' : '#FF5A4A';
  const label = typeof pp.label === 'string' ? pp.label : undefined;
  const shiver = cold ? settle(t % 36, 1.5, 2.2, 6) : 0;
  const topY = -88;
  const botY = 46;
  const fillY = lerp(botY, topY + 12, animLevel);

  return (
    <g transform={`translate(${shiver} 0)`}>
      <Glow x={0} y={64} r={76} kind={cold ? 'cool' : 'red'} o={0.45} />
      {/* Housing */}
      <rect x={-18} y={-106} width={36} height={164} rx={18} fill="#DCE8F8" stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={66} r={30} fill="#DCE8F8" stroke={INK} strokeWidth={4} />
      {/* Inner recessed slot */}
      <rect x={-7} y={topY} width={14} height={botY - topY + 18} rx={7} fill="#18223A" />
      {/* Mercury column & bulb */}
      <rect x={-5.5} y={fillY} width={11} height={botY - fillY + 16} rx={5.5} fill={col} />
      <circle cx={0} cy={66} r={20} fill={col} stroke={INK} strokeWidth={3} />
      <circle cx={-6} cy={59} r={5} fill="#FFFFFF" opacity={0.65} />
      {/* Scale ticks */}
      {[-74, -50, -26, -2, 22].map((ty, i) => (
        <line key={i} x1={9} y1={ty} x2={16} y2={ty} stroke={INK} strokeWidth={2.5} strokeLinecap="round" />
      ))}
      {cold ? (
        <g stroke="#9BE7FF" strokeWidth={2.5} opacity={0.85}>
          <line x1={-36} y1={-40} x2={-24} y2={-40} />
          <line x1={-30} y1={-46} x2={-30} y2={-34} />
          <line x1={26} y1={14} x2={36} y2={14} />
          <line x1={31} y1={9} x2={31} y2={19} />
        </g>
      ) : null}
      {label ? <BrandChip x={0} y={118} t={t + 12} text={label} color={cold ? PALETTE.cyan : PALETTE.orange} /> : null}
      {!label ? <BrandLabel x={0} y={116} t={t + 12} text={cold ? '-8°C' : '+34°C'} size={24} color={cold ? PALETTE.cyan : PALETTE.orange} /> : null}
    </g>
  );
};

export const PROPS: Registry['props'] = {
  sun: SunProp,
  earth: EarthProp,
  calendar: CalendarProp,
  counter: CounterProp,
  coat: CoatProp,
  thermo: ThermoProp,
};
