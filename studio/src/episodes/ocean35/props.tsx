import React from 'react';
import { PALETTE, FONTS, BrandLabel } from '../../brand';
import { clamp, easeOut, backOut } from '../../engine/anim';
import { Glow } from '../../engine/light';
import type { Registry, PropProps } from './render';
import { OUTLINE, SW, OPAL, EarthGlobe, MoonGlobe, PanelCard, EverestShape } from './scenery';

const EarthProp: React.FC<PropProps> = ({ t, pp, id }) => {
  const s = backOut(clamp(t / 7));
  const r = Number(pp.r ?? 88);
  const dry = Boolean(pp.dry);
  const label = typeof pp.label === 'string' ? pp.label : '';
  return (
    <g transform={`scale(${s})`}>
      <EarthGlobe id={id} x={0} y={0} r={r} t={t} dry={dry} />
      {label ? <BrandLabel x={0} y={r + 44} t={t} text={label} size={28} color={PALETTE.cream} /> : null}
    </g>
  );
};

const MoonProp: React.FC<PropProps> = ({ t, pp, id }) => {
  const s = backOut(clamp(t / 7));
  const r = Number(pp.r ?? 72);
  const v = pp.variant === 'blue' || pp.variant === 'ice' || pp.variant === 'frozen' || pp.variant === 'tidal' ? pp.variant : 'grey';
  const label = typeof pp.label === 'string' ? pp.label : '';
  return (
    <g transform={`scale(${s})`}>
      <MoonGlobe id={id} x={0} y={0} r={r} t={t} variant={v} cracks={v === 'ice' ? 2 : 0} />
      {label ? <BrandLabel x={0} y={r + 42} t={t} text={label} size={28} color={PALETTE.cream} /> : null}
    </g>
  );
};

const CountCalProp: React.FC<PropProps> = ({ t, pp }) => {
  const target = Number(pp.n ?? 35);
  const unit = typeof pp.unit === 'string' ? pp.unit : 'KM';
  const label = typeof pp.label === 'string' ? pp.label : 'OCEAN DEPTH';
  const val = Math.round(target * easeOut(clamp(t / 20)));
  return (
    <PanelCard x={0} y={0} w={300} h={150} t={t} accent={PALETTE.gold}>
      <circle cx={-114} cy={-44} r={7} fill={PALETTE.gold} />
      <text x={-96} y={-36} fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.cream} letterSpacing={2}>
        {label}
      </text>
      <text x={0} y={32} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={58} fill={PALETTE.gold}>
        {val} {unit}
      </text>
    </PanelCard>
  );
};

const WaterDropProp: React.FC<PropProps> = ({ t }) => {
  const s = backOut(clamp(t / 6));
  const bob = Math.sin(t / 10) * 4;
  return (
    <g transform={`translate(0 ${bob}) scale(${s})`}>
      <Glow x={0} y={6} r={95} kind="cool" o={0.62} />
      <path
        d="M 0 -64 C 24 -24 44 4 44 24 A 44 44 0 1 1 -44 24 C -44 4 -24 -24 0 -64 Z"
        fill={OPAL.oceanBright}
        stroke={OUTLINE}
        strokeWidth={SW}
        strokeLinejoin="round"
      />
      <path
        d="M -16 4 C -24 18 -24 38 -8 48"
        fill="none"
        stroke={OPAL.icePale}
        strokeWidth={5}
        strokeLinecap="round"
        opacity={0.8}
      />
    </g>
  );
};

const IceCubeProp: React.FC<PropProps> = ({ t }) => {
  const s = backOut(clamp(t / 6));
  const sway = Math.sin(t / 14) * 3;
  return (
    <g transform={`rotate(${sway}) scale(${s})`}>
      <Glow x={0} y={0} r={95} kind="cool" o={0.48} />
      <polygon
        points="0,-54 52,-26 0,2 -52,-26"
        fill={OPAL.icePale}
        opacity={0.92}
        stroke={OUTLINE}
        strokeWidth={SW}
        strokeLinejoin="round"
      />
      <polygon
        points="-52,-26 0,2 0,56 -52,28"
        fill={OPAL.iceCyan}
        opacity={0.85}
        stroke={OUTLINE}
        strokeWidth={SW}
        strokeLinejoin="round"
      />
      <polygon
        points="52,-26 0,2 0,56 52,28"
        fill={OPAL.iceShade}
        opacity={0.88}
        stroke={OUTLINE}
        strokeWidth={SW}
        strokeLinejoin="round"
      />
      <path d="M -28 -6 L -12 14 M 18 12 L 32 4" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" opacity={0.75} />
    </g>
  );
};

const EverestProp: React.FC<PropProps> = ({ t, pp }) => {
  const s = backOut(clamp(t / 7));
  const label = typeof pp.label === 'string' ? pp.label : '';
  return (
    <g transform={`scale(${s})`}>
      <EverestShape x={0} y={56} w={190} h={132} />
      {label ? <BrandLabel x={0} y={96} t={t} text={label} size={26} color={PALETTE.cream} /> : null}
    </g>
  );
};

export const PROPS: Registry['props'] = {
  earth: EarthProp,
  moon: MoonProp,
  countcal: CountCalProp,
  waterdrop: WaterDropProp,
  icecube: IceCubeProp,
  everestprop: EverestProp,
};
