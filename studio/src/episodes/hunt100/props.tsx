import React from 'react';
import { clamp, backOut, easeOut, lerp } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { PALETTE, FONTS } from '../../brand';
import type { Registry, PropProps } from './render';
import {
  DeerSilhouette,
  ClockGauge,
  SpeedoDial,
  WoodenFence,
  PineTree,
  SolidDoor,
  OUTLINE,
} from './scene-parts';

/** Wrapper providing crisp backOut entrance pop on world props. */
const PopProp: React.FC<{ t: number; children: React.ReactNode }> = ({ t, children }) => {
  const s = backOut(clamp(t / 7));
  return <g transform={`scale(${s})`}>{children}</g>;
};

const DeerProp: React.FC<PropProps> = ({ t, pp }) => {
  const label = typeof pp.label === 'string' ? pp.label : undefined;
  const pose = (typeof pp.pose === 'string' ? pp.pose : 'stand') as Parameters<typeof DeerSilhouette>[0]['pose'];
  const eyeColor = (typeof pp.eyeColor === 'string' ? pp.eyeColor : 'amber') as Parameters<typeof DeerSilhouette>[0]['eyeColor'];
  const facing = pp.facing === -1 ? -1 : 1;
  return (
    <PopProp t={t}>
      <DeerSilhouette x={0} y={82} scale={1.05} facing={facing} t={t} pose={pose} eyeColor={eyeColor} label={label} />
    </PopProp>
  );
};

const ClockProp: React.FC<PropProps> = ({ t, p, pp }) => {
  const rawN = typeof pp.n === 'number' ? pp.n : Number(pp.n ?? 60);
  const n = Number.isFinite(rawN) ? rawN : 60;
  const from = typeof pp.from === 'number' ? pp.from : undefined;
  const urgent = Boolean(pp.urgent);
  const label = typeof pp.label === 'string' ? pp.label : undefined;
  return <ClockGauge x={0} y={0} scale={1} t={t} p={p} n={n} from={from} urgent={urgent} label={label} />;
};

const SpeedometerProp: React.FC<PropProps> = ({ t, p, pp }) => {
  const rawN = typeof pp.n === 'number' ? pp.n : Number(pp.n ?? 50);
  const n = Number.isFinite(rawN) ? rawN : 50;
  const max = typeof pp.max === 'number' ? pp.max : 70;
  const unit = typeof pp.unit === 'string' ? pp.unit : 'KM/H';
  const label = typeof pp.label === 'string' ? pp.label : undefined;
  return <SpeedoDial x={0} y={0} scale={1} t={t} p={p} n={n} max={max} unit={unit} label={label} />;
};

const FenceProp: React.FC<PropProps> = ({ t, pp }) => {
  const tall = Boolean(pp.tall);
  const locked = Boolean(pp.locked);
  return (
    <PopProp t={t}>
      <WoodenFence x={0} y={0} scale={1} t={t} tall={tall} locked={locked} />
    </PopProp>
  );
};

const TreeProp: React.FC<PropProps> = ({ t, pp }) => {
  const variant = pp.variant === 'oak' ? 'oak' : 'pine';
  const tint = typeof pp.tint === 'string' ? pp.tint : undefined;
  return (
    <PopProp t={t}>
      <PineTree x={0} y={30} scale={1} t={t} variant={variant} tint={tint} />
    </PopProp>
  );
};

const DoorProp: React.FC<PropProps> = ({ t, pp }) => {
  const locked = pp.locked === false ? false : true;
  const label = typeof pp.label === 'string' ? pp.label : undefined;
  return (
    <PopProp t={t}>
      <SolidDoor x={0} y={0} scale={1} t={t} locked={locked} openGlow label={label} />
    </PopProp>
  );
};

export const PROPS: Registry['props'] = {
  deer: DeerProp,
  clock: ClockProp,
  speedometer: SpeedometerProp,
  fence: FenceProp,
  tree: TreeProp,
  door: DoorProp,
};

/** Helper badge for inline in-world distance / rate counters with easeOut count-up. */
export const WorldCounterBadge: React.FC<{
  x: number;
  y: number;
  t: number;
  p: number;
  from: number;
  to: number;
  unit: string;
  label: string;
  color?: string;
}> = ({ x, y, t, p, from, to, unit, label, color = PALETTE.gold }) => {
  const pop = backOut(clamp(t / 7));
  const val = Math.round(lerp(from, to, easeOut(clamp(p / 0.72))));
  return (
    <g transform={`translate(${x} ${y}) scale(${pop})`}>
      <Glow x={0} y={0} r={120} kind={color === PALETTE.red ? 'red' : 'warm'} o={0.28} />
      <rect x={-118} y={-48} width={236} height={96} rx={16} fill="#100D22" stroke={OUTLINE} strokeWidth={4} />
      <rect x={-114} y={-44} width={228} height={88} rx={13} fill="none" stroke={color} strokeWidth={2.5} opacity={0.75} />
      <text y={-14} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.cream} letterSpacing={2.2}>
        {label}
      </text>
      <text y={28} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={36} fill={color}>
        {val} {unit}
      </text>
    </g>
  );
};
