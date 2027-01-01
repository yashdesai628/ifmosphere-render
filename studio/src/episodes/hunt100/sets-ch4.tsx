import React from 'react';
import { clamp, lerp, easeInOut, easeOut } from '../../engine/anim';
import { Glow, Cone } from '../../engine/light';
import { BrandChip, PALETTE, FONTS } from '../../brand';
import type { Registry, SetProps } from './render';
import {
  DeerSilhouette,
  DeerHeadPortrait,
  WoodenFence,
  PineTree,
  BasketballHoopGraphic,
  BusGraphic,
  StatCard,
  OUTLINE,
  RIM_PALE,
} from './scene-parts';
import { LayeredSet, heroPos } from './sets-bg';

export const SETS_CH4: Registry['sets'] = {
  // S49: "Second test. You hide."
  hiding_in_bushes: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.64, 'ground');
    const sway = Math.sin(t / 16) * 2;
    return (
      <LayeredSet
        props={pr}
        kind="moonForest"
        opts={{ moonX: 0.75, seed: 49 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <g transform={`rotate(${sway})`}>
              <ellipse cx={-60} cy={-38} rx={72} ry={52} fill="#164044" stroke={OUTLINE} strokeWidth={4} />
              <ellipse cx={58} cy={-34} rx={68} ry={48} fill="#13373D" stroke={OUTLINE} strokeWidth={4} />
              <ellipse cx={0} cy={-64} rx={84} ry={58} fill="#1F5758" stroke={OUTLINE} strokeWidth={4} />
              <path d="M -55 -94 Q 0 -122 55 -94" fill="none" stroke={RIM_PALE} strokeWidth={3} opacity={0.45} />
            </g>
            <BrandChip x={0} y={-152} t={t - 4} text="HIDING COVER" color={PALETTE.cyan} />
          </g>
        }
      />
    );
  },

  // S50: "Freeze. Stay quiet. Stay still."
  frozen_pip_bush: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.28, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="duskAlarm"
        opts={{ sunX: 0.76, redAlarm: 0.14, seed: 50 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <rect x={-150} y={-68} width={300} height={136} rx={16} fill="#120E24" stroke={OUTLINE} strokeWidth={4} />
            <text y={-24} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.cream}>SOUND LEVEL</text>
            <line x1={-115} y1={18} x2={115} y2={18} stroke={PALETTE.cyan} strokeWidth={5} strokeLinecap="round" opacity={0.7 + 0.2 * Math.sin(t / 9)} />
            <text y={48} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={20} fill={PALETTE.cyan}>SILENT: 0 dB</text>
          </g>
        }
      />
    );
  },

  // S51: "Good plan, against eyes."
  eyes_searching_forest: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.34, 'air');
    const sweep = Math.sin(t / 19) * 24;
    return (
      <LayeredSet
        props={pr}
        kind="starMeadow"
        opts={{ seed: 51 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <g transform={`rotate(${sweep})`}>
              <Cone d="M 0 -40 L -150 150 L 150 150 Z" o={0.34} />
            </g>
            <ellipse cx={0} cy={-40} rx={42} ry={22} fill="#10182E" stroke={OUTLINE} strokeWidth={4} />
            <circle cx={0} cy={-40} r={12} fill={PALETTE.cyan} />
            <BrandChip x={0} y={110} t={t - 4} text="EYES SCANNING" color={PALETTE.cyan} />
          </g>
        }
      />
    );
  },

  // S52: "But deer do not hunt with eyes first."
  nose_first_hunting: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.4, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="navySpeed"
        opts={{ seed: 52 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <StatCard x={0} y={-55} w={250} h={86} t={t} delay={1} title="VISION" value="SECONDARY" accent={PALETTE.sky} />
            <StatCard x={0} y={55} w={250} h={86} t={t} delay={7} title="SMELL" value="PRIMARY" accent={PALETTE.gold} />
          </g>
        }
      />
    );
  },

  // S53: "Their nose is the main alarm."
  nose_alarm_deer: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.46, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="radarStage"
        opts={{ accent: PALETTE.gold, seed: 53 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            {[0, 1, 2].map((i) => {
              const ph = (t / 26 + i / 3) % 1;
              return <circle key={i} cx={0} cy={38} r={24 + ph * 95} fill="none" stroke={PALETTE.gold} strokeWidth={3.5} opacity={(1 - ph) * 0.7} />;
            })}
            <DeerHeadPortrait x={0} y={10} scale={1.0} t={t} eyeColor="amber" />
          </g>
        }
      />
    );
  },

  // S54: "It can scent danger ninety metres away." (also Short S5)
  ninety_metre_scent_ring: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.52, 'air');
    const r = lerp(24, 138, easeOut(clamp(p / 0.6)));
    return (
      <LayeredSet
        props={pr}
        kind="dawnClearing"
        opts={{ sunX: 0.24, seed: 54 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <Glow x={0} y={0} r={170} kind="warm" o={0.32} />
            <circle cx={0} cy={0} r={r} fill="#F2B33D" fillOpacity={0.14} stroke={PALETTE.gold} strokeWidth={4} strokeDasharray="14 10" />
            <circle cx={0} cy={0} r={r * 0.6} fill="none" stroke={PALETTE.orange} strokeWidth={3} opacity={0.75} />
            <BrandChip x={0} y={0} t={t - 3} text="90 M RADIUS" color={PALETTE.gold} />
          </g>
        }
      />
    );
  },

  // S55: "Your sweat is a glowing trail."
  sweat_trail_glowing: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.58, 'air');
    const wave = Math.sin(t / 11) * 14;
    return (
      <LayeredSet
        props={pr}
        kind="moonForest"
        opts={{ moonX: 0.24, seed: 55 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <Glow x={0} y={0} r={160} kind="cool" o={0.36} />
            <path d={`M -160 40 Q -60 ${-60 + wave} 20 10 T 160 ${-28 - wave}`} fill="none" stroke={PALETTE.cyan} strokeWidth={12} opacity={0.35} strokeLinecap="round" />
            <path d={`M -160 40 Q -60 ${-60 + wave} 20 10 T 160 ${-28 - wave}`} fill="none" stroke={PALETTE.gold} strokeWidth={4} strokeDasharray="14 12" strokeLinecap="round" />
            <BrandChip x={0} y={88} t={t - 5} text="SCENT TRAIL" color={PALETTE.cyan} />
          </g>
        }
      />
    );
  },

  // S56: "Those huge ears turn independently."
  ears_turning_independently: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.64, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="duskAlarm"
        opts={{ sunX: 0.22, redAlarm: 0.16, seed: 56 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <DeerHeadPortrait x={0} y={24} scale={1.08} t={t} eyeColor="amber" earTurn={26} />
            <BrandChip x={0} y={128} t={t - 4} text="360° EARS" color={PALETTE.gold} />
          </g>
        }
      />
    );
  },

  // S57: "Every snapped twig gives you away."
  snapped_twig_closeup: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.28, 'air');
    const snap = easeOut(clamp((p - 0.2) / 0.25)) * 22;
    return (
      <LayeredSet
        props={pr}
        kind="starMeadow"
        opts={{ seed: 57 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            {[0, 1].map((i) => {
              const ph = ((t - 10) / 22 + i * 0.5) % 1;
              return p > 0.2 ? <circle key={i} cx={0} cy={0} r={24 + ph * 96} fill="none" stroke={PALETTE.gold} strokeWidth={4} opacity={(1 - ph) * 0.8} /> : null;
            })}
            <g transform={`rotate(${-snap} -80 0)`}>
              <path d="M -130 12 L 0 0 L -22 -26" fill="none" stroke={OUTLINE} strokeWidth={14} strokeLinecap="round" />
              <path d="M -130 12 L 0 0 L -22 -26" fill="none" stroke="#8C5F42" strokeWidth={6} strokeLinecap="round" />
            </g>
            <g transform={`rotate(${snap} 80 0)`}>
              <path d="M 4 0 L 130 14 M 55 4 L 78 -24" fill="none" stroke={OUTLINE} strokeWidth={14} strokeLinecap="round" />
              <path d="M 4 0 L 130 14 M 55 4 L 78 -24" fill="none" stroke="#8C5F42" strokeWidth={6} strokeLinecap="round" />
            </g>
          </g>
        }
      />
    );
  },

  // S58: "And at dusk, its eyes wake up."
  dusk_eyes_waking: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.34, 'air');
    const wake = easeOut(clamp(p / 0.5));
    return (
      <LayeredSet
        props={pr}
        kind="navySpeed"
        opts={{ seed: 58 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s * (0.9 + 0.2 * wake)})`}>
            <Glow x={0} y={-20} r={185} kind="warm" o={0.55 * wake} />
            <DeerHeadPortrait x={0} y={16} scale={1.12} t={t} eyeColor="amber" wideEyes />
          </g>
        }
      />
    );
  },

  // S59: "Night vision far better than yours."
  night_vision_deer_view: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.4, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="radarStage"
        opts={{ accent: PALETTE.green, seed: 59 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <StatCard x={0} y={-60} w={265} h={92} t={t} delay={1} title="HUMAN NIGHT" value="LOW" accent={PALETTE.sky} />
            <StatCard x={0} y={56} w={265} h={92} t={t} delay={7} title="DEER NIGHT" value="6X BRIGHT" accent={PALETTE.green} />
          </g>
        }
      />
    );
  },

  // S60: "Hiding just lets it walk closer."
  deer_walking_closer: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.46, 'ground');
    const sc = lerp(0.75, 1.38, easeInOut(p));
    return (
      <LayeredSet
        props={pr}
        kind="dawnClearing"
        opts={{ sunX: 0.78, seed: 60 }}
        mid={<DeerSilhouette x={x} y={y} scale={s * sc} facing={-1} t={t} pose="stalk" eyeColor="red" />}
      />
    );
  },

  // S61: "Third test. You climb or fence."
  fence_escape_plan: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.52, 'ground');
    return (
      <LayeredSet
        props={pr}
        kind="moonForest"
        opts={{ moonX: 0.22, seed: 61 }}
        mid={<WoodenFence x={x} y={y - 52} scale={s * 1.15} t={t} tall />}
      />
    );
  },

  // S62: "A garden fence. A locked gate."
  garden_gate_locked: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.58, 'ground');
    return (
      <LayeredSet
        props={pr}
        kind="duskAlarm"
        opts={{ sunX: 0.24, redAlarm: 0.16, seed: 62 }}
        mid={<WoodenFence x={x} y={y - 52} scale={s * 1.18} t={t} locked />}
      />
    );
  },

  // S63: "Surely that stops a deer?"
  fence_question_mark: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.64, 'ground');
    return (
      <LayeredSet
        props={pr}
        kind="starMeadow"
        opts={{ seed: 63 }}
        mid={
          <g>
            <WoodenFence x={x} y={y - 50} scale={s} t={t} />
            <BrandChip x={x} y={y - 175} t={t - 4} text="SAFE BARRIER?" color={PALETTE.gold} />
          </g>
        }
      />
    );
  },

  // S64: "Deer jump three metres high." (also Short S6)
  three_metre_jump: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s, vert } = heroPos(W, H, ground, 0.4, 'air');
    const prog = easeInOut(clamp(p / 0.85));
    const arcY = Math.sin(prog * Math.PI) * 140;
    return (
      <LayeredSet
        props={pr}
        kind="navySpeed"
        opts={{ seed: 64 }}
        mid={
          <g transform={`translate(${x} ${y + (vert ? 40 : 80)}) scale(${s})`}>
            <line x1={-155} y1={40} x2={-155} y2={-150} stroke={PALETTE.gold} strokeWidth={4} />
            <text x={-110} y={-138} fontFamily={FONTS.ui} fontWeight={700} fontSize={24} fill={PALETTE.gold}>3.0 M</text>
            <WoodenFence x={0} y={10} scale={0.76} t={t} />
            <path d="M -130 40 Q 0 -210 130 40" fill="none" stroke={PALETTE.orange} strokeWidth={4} strokeDasharray="12 10" />
            <DeerSilhouette x={lerp(-115, 115, prog)} y={40 - arcY} scale={0.7} facing={1} t={t} pose="leap" eyeColor="amber" />
          </g>
        }
      />
    );
  },

  // S65: "That is over a basketball hoop."
  over_basketball_hoop: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.34, 'ground');
    const prog = easeInOut(p);
    return (
      <LayeredSet
        props={pr}
        kind="radarStage"
        opts={{ accent: PALETTE.orange, seed: 65 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <BasketballHoopGraphic x={15} y={0} scale={0.95} />
            <path d="M -150 -40 Q -20 -420 120 -40" fill="none" stroke={PALETTE.gold} strokeWidth={4} strokeDasharray="12 10" />
            <DeerSilhouette x={lerp(-140, 110, prog)} y={-40 - Math.sin(prog * Math.PI) * 240} scale={0.68} facing={1} t={t} pose="leap" eyeColor="amber" />
          </g>
        }
      />
    );
  },

  // S66: "And nine metres forward in one bound."
  nine_metre_bound: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.4, 'air');
    const prog = easeInOut(p);
    return (
      <LayeredSet
        props={pr}
        kind="dawnClearing"
        opts={{ sunX: 0.76, seed: 66 }}
        mid={
          <g transform={`translate(${x} ${y + 40}) scale(${s})`}>
            <line x1={-165} y1={35} x2={165} y2={35} stroke={PALETTE.gold} strokeWidth={4} />
            <path d="M -160 35 Q 0 -175 160 35" fill="none" stroke={PALETTE.cyan} strokeWidth={4.5} strokeDasharray="12 10" />
            <DeerSilhouette x={lerp(-145, 145, prog)} y={35 - Math.sin(prog * Math.PI) * 125} scale={0.66} facing={1} t={t} pose="leap" eyeColor="cyan" />
            <BrandChip x={0} y={76} t={t - 4} text="9 METRES IN 1 BOUND" color={PALETTE.gold} />
          </g>
        }
      />
    );
  },

  // S67: "A whole bus length, airborne."
  bus_length_leap: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.46, 'ground');
    const prog = easeInOut(p);
    return (
      <LayeredSet
        props={pr}
        kind="moonForest"
        opts={{ moonX: 0.76, seed: 67 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <BusGraphic x={0} y={0} scale={0.95} t={t} />
            <path d="M -165 -20 Q 0 -270 165 -20" fill="none" stroke={PALETTE.gold} strokeWidth={4} strokeDasharray="12 10" />
            <DeerSilhouette x={lerp(-140, 140, prog)} y={-20 - Math.sin(prog * Math.PI) * 165} scale={0.68} facing={1} t={t} pose="leap" eyeColor="amber" />
          </g>
        }
      />
    );
  },

  // S68: "Your fence is a speed bump."
  fence_speed_bump: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.52, 'ground');
    return (
      <LayeredSet
        props={pr}
        kind="duskAlarm"
        opts={{ sunX: 0.24, redAlarm: 0.2, seed: 68 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <WoodenFence x={0} y={-28} scale={0.65} t={t} />
            <BrandChip x={0} y={-115} t={t - 5} text="SPEED BUMP" color={PALETTE.red} />
          </g>
        }
      />
    );
  },

  // S69: "A tree? It waits below you."
  deer_waiting_below_tree: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.58, 'ground');
    return (
      <LayeredSet
        props={pr}
        kind="starMeadow"
        opts={{ seed: 69 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <PineTree x={-20} y={-120} scale={1.9} t={t} variant="oak" />
            <DeerSilhouette x={40} y={0} scale={0.88} facing={-1} t={t} pose="sit" eyeColor="amber" />
          </g>
        }
      />
    );
  },

  // S70: "Deer are patient at dusk."
  patient_deer_dusk: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.64, 'ground');
    return (
      <LayeredSet
        props={pr}
        kind="navySpeed"
        opts={{ seed: 70 }}
        mid={<DeerSilhouette x={x} y={y} scale={s * 1.15} facing={1} t={t} pose="sit" eyeColor="amber" label="PATIENT" />}
      />
    );
  },

  // S71: "You have to come down eventually."
  coming_down_eventually: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.28, 'air');
    const bob = Math.sin(t / 10) * 10;
    return (
      <LayeredSet
        props={pr}
        kind="radarStage"
        opts={{ accent: PALETTE.orange, seed: 71 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <path d={`M 0 ${-95 + bob} L 0 ${25 + bob} M -30 ${-5 + bob} L 0 ${25 + bob} L 30 ${-5 + bob}`} fill="none" stroke={PALETTE.orange} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
            <BrandChip x={0} y={88} t={t - 4} text="GRAVITY WINS" color={PALETTE.orange} />
          </g>
        }
      />
    );
  },

  // S72: "It does not have to do anything."
  deer_doing_nothing: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.34, 'ground');
    return (
      <LayeredSet
        props={pr}
        kind="dawnClearing"
        opts={{ sunX: 0.76, seed: 72 }}
        mid={<DeerSilhouette x={x} y={y} scale={s * 1.15} facing={-1} t={t} pose="sit" eyeColor="cyan" label="ZERO EFFORT" />}
      />
    );
  },
};
