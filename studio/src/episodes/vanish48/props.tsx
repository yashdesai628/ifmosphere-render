import React from 'react';
import { backOut, clamp, easeOut } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { BrandLabel, PALETTE } from '../../brand';
import type { Registry } from './render';
import { VP } from './sets-shared';

const popIn = (t: number, speed = 10) => backOut(clamp(t / speed));

export const PROPS: Registry['props'] = {
  earth: ({ t, pp }) => {
    const s = popIn(t);
    const drift = (t * 0.45) % 80;
    const label = typeof pp.label === 'string' ? pp.label : '';
    return (
      <g transform={`scale(${s})`}>
        <Glow x={0} y={0} r={145} kind="cool" o={0.5} />
        <circle cx={0} cy={0} r={82} fill="#144587" stroke={VP.ink} strokeWidth={4} />
        <path
          d="M -46 -32 Q -22 -48 6 -36 Q 24 -22 14 2 Q -8 18 -34 10 Q -52 -6 -46 -32 Z"
          fill="#2E8B57"
          stroke={VP.ink}
          strokeWidth={3}
        />
        <path
          d="M 24 8 Q 48 -6 62 18 Q 52 52 26 56 Q 10 36 24 8 Z"
          fill="#3FA362"
          stroke={VP.ink}
          strokeWidth={3}
        />
        <path
          d={`M ${-34 + (drift % 20)} -14 H ${18 + (drift % 20)} M ${-26 - (drift % 16)} 26 H ${22 - (drift % 16)}`}
          stroke="#EAF4FF"
          strokeWidth={7}
          strokeLinecap="round"
          opacity={0.45}
        />
        <path d="M -56 -56 A 76 76 0 0 1 56 -56" fill="none" stroke="#93C5FD" strokeWidth={4} opacity={0.55} />
        {label ? <BrandLabel x={0} y={116} t={t + 10} text={label} size={26} color={PALETTE.cream} /> : null}
      </g>
    );
  },

  countcal: ({ t, len, pp }) => {
    const s = popIn(t);
    const raw = pp.n;
    const isNum = typeof raw === 'number';
    const display = isNum
      ? Math.round((raw as number) * easeOut(clamp(t / Math.max(14, len * 0.65)))).toLocaleString('en-US')
      : typeof raw === 'string'
        ? raw
        : '48';
    const label = typeof pp.label === 'string' ? pp.label : '';
    return (
      <g transform={`scale(${s})`}>
        <Glow x={0} y={0} r={175} kind="warm" o={0.42} />
        <rect x={-112} y={-74} width={224} height={148} rx={18} fill="#141328" stroke={VP.gold} strokeWidth={4} />
        <rect x={-112} y={-74} width={224} height={148} rx={18} fill="none" stroke={VP.ink} strokeWidth={2} />
        <line x1={-104} y1={2} x2={104} y2={2} stroke={VP.ink} strokeWidth={3} opacity={0.7} />
        {[-66, 0, 66].map((rx, i) => (
          <rect key={i} x={rx - 7} y={-86} width={14} height={24} rx={5} fill="#2B2E48" stroke={VP.ink} strokeWidth={3} />
        ))}
        {label ? <BrandLabel x={0} y={-34} t={t + 10} text={label} size={20} color={PALETTE.cream} /> : null}
        <BrandLabel x={0} y={24} t={t + 10} text={display} size={46} color={PALETTE.gold} />
      </g>
    );
  },

  clockprop: ({ t }) => {
    const s = popIn(t);
    const minDeg = (t * 8) % 360;
    const hrDeg = (t * 0.9) % 360;
    return (
      <g transform={`scale(${s})`}>
        <Glow x={0} y={0} r={130} kind="warm" o={0.38} />
        <circle cx={0} cy={0} r={76} fill="#16152B" stroke={VP.ink} strokeWidth={4.5} />
        <circle cx={0} cy={0} r={66} fill="#1E213D" stroke={VP.cream} strokeWidth={3} />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return (
            <line
              key={i}
              x1={Math.sin(a) * 50}
              y1={-Math.cos(a) * 50}
              x2={Math.sin(a) * 59}
              y2={-Math.cos(a) * 59}
              stroke={VP.gold}
              strokeWidth={i % 3 === 0 ? 4 : 2.5}
              strokeLinecap="round"
            />
          );
        })}
        <line x1={0} y1={0} x2={Math.sin((hrDeg * Math.PI) / 180) * 34} y2={-Math.cos((hrDeg * Math.PI) / 180) * 34} stroke={VP.cream} strokeWidth={5} strokeLinecap="round" />
        <line x1={0} y1={0} x2={Math.sin((minDeg * Math.PI) / 180) * 48} y2={-Math.cos((minDeg * Math.PI) / 180) * 48} stroke={VP.amber} strokeWidth={3.5} strokeLinecap="round" />
        <circle cx={0} cy={0} r={6} fill={VP.gold} stroke={VP.ink} strokeWidth={2.5} />
      </g>
    );
  },

  waterdrop: ({ t }) => {
    const s = popIn(t);
    const bob = Math.sin(t * 0.12) * 5;
    return (
      <g transform={`translate(0 ${bob}) scale(${s})`}>
        <Glow x={0} y={10} r={120} kind="cool" o={0.62} />
        <path
          d="M 0 -66 C 24 -28 48 -4 48 24 A 48 48 0 1 1 -48 24 C -48 -4 -24 -28 0 -66 Z"
          fill={VP.floodMid}
          stroke={VP.ink}
          strokeWidth={4}
        />
        <path d="M -20 12 A 28 28 0 0 1 4 -24" fill="none" stroke="#BAE6FD" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
        <ellipse cx={0} cy={82} rx={36 + Math.sin(t * 0.14) * 5} ry={7} fill="none" stroke={VP.floodRim} strokeWidth={2.5} opacity={0.6} />
      </g>
    );
  },

  pyramidprop: ({ t }) => {
    const s = popIn(t);
    return (
      <g transform={`scale(${s})`}>
        <Glow x={0} y={-20} r={140} kind="warm" o={0.4} />
        <polygon points="0,-68 -86,52 14,52" fill={VP.sandLight} stroke={VP.ink} strokeWidth={4} strokeLinejoin="round" />
        <polygon points="0,-68 14,52 86,52" fill={VP.sandDark} stroke={VP.ink} strokeWidth={4} strokeLinejoin="round" />
        <line x1={-66} y1={24} x2={68} y2={24} stroke={VP.ink} strokeWidth={2} opacity={0.35} />
        <line x1={-42} y1={-8} x2={44} y2={-8} stroke={VP.ink} strokeWidth={2} opacity={0.35} />
      </g>
    );
  },

  plasticbottle: ({ t }) => {
    const s = popIn(t);
    const tilt = -12 + Math.sin(t * 0.08) * 4;
    return (
      <g transform={`rotate(${tilt}) scale(${s})`}>
        <Glow x={0} y={0} r={120} kind="cool" o={0.42} />
        <rect x={-16} y={-76} width={32} height={18} rx={4} fill="#2563EB" stroke={VP.ink} strokeWidth={3.5} />
        <path
          d="M -14 -58 L -32 -28 L -32 62 Q -32 74 -18 74 L 18 74 Q 32 74 32 62 L 32 -28 L 14 -58 Z"
          fill="#67E8F9"
          fillOpacity={0.52}
          stroke={VP.ink}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <rect x={-30} y={-4} width={60} height={32} fill="#1E40AF" fillOpacity={0.6} stroke={VP.ink} strokeWidth={2.5} />
        <line x1={-19} y1={-22} x2={-19} y2={58} stroke="#ECFEFF" strokeWidth={4} strokeLinecap="round" opacity={0.75} />
      </g>
    );
  },
};
