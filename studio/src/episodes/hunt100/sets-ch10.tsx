import React from 'react';
import { clamp, lerp, easeOut, backOut, easeInOut } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { BrandChip, PALETTE, FONTS } from '../../brand';
import type { Registry, SetProps } from './render';
import {
  DeerSilhouette,
  DeerHeadPortrait,
  ClockGauge,
  SolidDoor,
  SignpostGraphic,
  StatCard,
  SparkCluster,
  OUTLINE,
} from './scene-parts';
import { LayeredSet, SpeedLines, heroPos } from './sets-bg';

export const SETS_CH10: Registry['sets'] = {
  // S121: "Here is the strange twist."
  strange_twist_reveal: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.34, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="moonForest"
        opts={{ moonX: 0.76, seed: 121 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <Glow x={0} y={0} r={190} kind="warm" o={0.42} />
            <g transform={`rotate(${t * 1.1})`}>
              <circle cx={0} cy={0} r={120} fill="none" stroke={PALETTE.gold} strokeWidth={5} strokeDasharray="48 24" />
              <circle cx={0} cy={0} r={80} fill="none" stroke={PALETTE.cyan} strokeWidth={4} strokeDasharray="24 20" />
            </g>
            <BrandChip x={0} y={0} t={t - 4} text="THE TWIST" color={PALETTE.gold} />
          </g>
        }
      />
    );
  },

  // S122: "Real deer already could do this."
  real_deer_could: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.4, 'ground');
    return (
      <LayeredSet
        props={pr}
        kind="duskAlarm"
        opts={{ sunX: 0.22, redAlarm: 0.14, seed: 122 }}
        mid={
          <g>
            <DeerSilhouette x={x} y={y} scale={s * 1.15} facing={-1} t={t} pose="alert" eyeColor="cyan" label="REAL SPECS" />
          </g>
        }
      />
    );
  },

  // S123: "The speed was always there."
  speed_always_there: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.46, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="starMeadow"
        opts={{ seed: 123 }}
        mid={
          <g>
            <SpeedLines t={t} W={W} H={H} seed={123} color={PALETTE.gold} o={0.35} />
            <StatCard x={x} y={y} w={270} h={124} t={t} title="BUILT IN" value="60 KM/H" accent={PALETTE.gold} />
          </g>
        }
      />
    );
  },

  // S124: "The senses were always there."
  senses_always_there: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.52, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="navySpeed"
        opts={{ seed: 124 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            {[0, 1, 2].map((i) => {
              const ph = (t / 28 + i / 3) % 1;
              return <circle key={i} cx={0} cy={0} r={45 + ph * 115} fill="none" stroke={PALETTE.cyan} strokeWidth={3} opacity={(1 - ph) * 0.7} />;
            })}
            <DeerHeadPortrait x={0} y={16} scale={0.96} t={t} eyeColor="cyan" />
          </g>
        }
      />
    );
  },

  // S125: "Only the intention was missing."
  intention_missing_piece: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.58, 'air');
    const slot = easeOut(clamp((p - 0.15) / 0.45));
    return (
      <LayeredSet
        props={pr}
        kind="radarStage"
        opts={{ accent: PALETTE.red, seed: 125 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <StatCard x={0} y={-62} w={250} h={84} t={t} delay={1} title="HARDWARE" value="READY" accent={PALETTE.cyan} />
            <g transform={`translate(0 ${lerp(130, 52, slot)})`}>
              <Glow x={0} y={0} r={110} kind="red" o={0.45 * slot} />
              <rect x={-125} y={-42} width={250} height={84} rx={16} fill="#2A0E1B" stroke={PALETTE.red} strokeWidth={4} />
              <text y={-8} textAnchor="middle" fontFamily={FONTS.ui} fontSize={16} fill={PALETTE.cream}>MISSING PIECE</text>
              <text y={26} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={30} fill={PALETTE.red}>INTENT</text>
            </g>
          </g>
        }
      />
    );
  },

  // S126: "Evolution built a perfect escape machine."
  escape_machine_blueprint: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.64, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="dawnClearing"
        opts={{ sunX: 0.22, seed: 126 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <rect x={-165} y={-110} width={330} height={220} rx={16} fill="#0B1B2E" stroke={OUTLINE} strokeWidth={4} />
            <rect x={-155} y={-100} width={310} height={200} rx={12} fill="none" stroke={PALETTE.cyan} strokeWidth={2.5} opacity={0.75} />
            <DeerSilhouette x={0} y={76} scale={0.88} facing={1} t={t} pose="leap" eyeColor="cyan" />
            <BrandChip x={0} y={-118} t={t - 4} text="ESCAPE BLUEPRINT" color={PALETTE.cyan} />
          </g>
        }
      />
    );
  },

  // S127: "Turn it around, and it hunts."
  turned_around_hunter: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.28, 'air');
    const ang = lerp(0, 180, easeInOut(clamp((p - 0.15) / 0.45)));
    const flipped = ang > 90;
    return (
      <LayeredSet
        props={pr}
        kind="moonForest"
        opts={{ moonX: 0.78, seed: 127 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <Glow x={0} y={0} r={160} kind={flipped ? 'red' : 'cool'} o={0.4} />
            <g transform={`rotate(${ang})`}>
              <path d="M -95 0 L 75 0 M 35 -36 L 75 0 L 35 36" fill="none" stroke={flipped ? PALETTE.red : PALETTE.cyan} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <BrandChip x={0} y={96} t={t - 4} text={flipped ? 'HUNT MODE' : 'FLIGHT MODE'} color={flipped ? PALETTE.red : PALETTE.cyan} />
          </g>
        }
      />
    );
  },

  // S128: "That is why prey animals look nervous."
  nervous_prey_eyes: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.34, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="duskAlarm"
        opts={{ sunX: 0.76, redAlarm: 0.16, seed: 128 }}
        mid={<DeerHeadPortrait x={x} y={y + 12} scale={s * 1.18} t={t} eyeColor="amber" wideEyes />}
      />
    );
  },

  // S129: "They know what their bodies can do."
  bodies_can_do: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.4, 'ground');
    return (
      <LayeredSet
        props={pr}
        kind="starMeadow"
        opts={{ seed: 129 }}
        mid={
          <g>
            <Glow x={x} y={y - 120} r={200} kind="warm" o={0.35} />
            <DeerSilhouette x={x} y={y} scale={s * 1.24} facing={-1} t={t} pose="alert" eyeColor="amber" label="RAW POWER" />
          </g>
        }
      />
    );
  },

  // S130: "You are safe only because deer choose flight."
  deer_choose_flight: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.46, 'ground');
    const away = easeOut(p) * 65;
    return (
      <LayeredSet
        props={pr}
        kind="navySpeed"
        opts={{ seed: 130 }}
        mid={
          <g>
            <DeerSilhouette x={x + away} y={y} scale={s * 0.96} facing={1} t={t} pose="leap" eyeColor="cyan" label="CHOSE FLIGHT" />
          </g>
        }
      />
    );
  },

  // S131: "One small change in the wiring."
  wiring_change_spark: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.52, 'air');
    const spark = 0.5 + 0.5 * Math.sin(t * 0.9);
    return (
      <LayeredSet
        props={pr}
        kind="radarStage"
        opts={{ accent: PALETTE.gold, seed: 131 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <rect x={-155} y={-90} width={310} height={180} rx={18} fill="#100E24" stroke={OUTLINE} strokeWidth={4} />
            <line x1={-110} y1={0} x2={-20} y2={0} stroke={PALETTE.cyan} strokeWidth={7} strokeLinecap="round" />
            <line x1={20} y1={0} x2={110} y2={0} stroke={PALETTE.red} strokeWidth={7} strokeLinecap="round" />
            <Glow x={0} y={0} r={85} kind="warm" o={0.45 + 0.4 * spark} />
            <polygon points="-8,-26 12,-4 -4,-4 8,26 -14,2 2,2" fill={PALETTE.gold} stroke={OUTLINE} strokeWidth={2.5} />
            <BrandChip x={0} y={110} t={t - 4} text="WIRING FLIP" color={PALETTE.gold} />
          </g>
        }
      />
    );
  },

  // S132: "And the meadow becomes a countdown."
  meadow_countdown_clock: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.58, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="dawnClearing"
        opts={{ sunX: 0.24, seed: 132 }}
        mid={<ClockGauge x={x} y={y} scale={s * 1.18} t={t} p={p} from={100} n={92} urgent label="MEADOW CLOCK" />}
      />
    );
  },

  // S133: "So, the verdict, one more time."
  verdict_one_more_time: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.64, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="moonForest"
        opts={{ moonX: 0.24, seed: 133 }}
        mid={<StatCard x={x} y={y} w={275} h={126} t={t} title="FINAL NUMBERS" value="THE VERDICT" accent={PALETTE.gold} />}
      />
    );
  },

  // S134: "Sixty seconds head start."
  verdict_sixty: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.28, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="duskAlarm"
        opts={{ sunX: 0.76, redAlarm: 0.14, seed: 134 }}
        mid={<StatCard x={x} y={y} w={265} h={124} t={t} title="PHASE 1: LEAD" value="60 SECONDS" accent={PALETTE.cyan} />}
      />
    );
  },

  // S135: "Forty seconds of being hunted."
  verdict_forty: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.34, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="starMeadow"
        opts={{ seed: 135 }}
        mid={<StatCard x={x} y={y} w={265} h={124} t={t} title="PHASE 2: CHASE" value="40 SECONDS" accent={PALETTE.orange} />}
      />
    );
  },

  // S136: "One hundred seconds, whistle to catch."
  verdict_hundred: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.4, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="navySpeed"
        opts={{ seed: 136 }}
        mid={<ClockGauge x={x} y={y} scale={s * 1.2} t={t} p={p} from={100} n={100} urgent label="WHISTLE TO CATCH" />}
      />
    );
  },

  // S137: "Unless you find a door."
  unless_find_door: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.46, 'ground');
    return (
      <LayeredSet
        props={pr}
        kind="radarStage"
        opts={{ accent: PALETTE.green, seed: 137 }}
        mid={<SolidDoor x={x} y={y - 108 * s} scale={s * 1.05} t={t} locked openGlow label="ONLY ESCAPE" />}
      />
    );
  },

  // S138: "Tell me in the comments, honestly."
  comments_question_forest: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.52, 'air');
    const pop = backOut(clamp(t / 7));
    return (
      <LayeredSet
        props={pr}
        kind="dawnClearing"
        opts={{ sunX: 0.24, seed: 138 }}
        mid={
          <g transform={`translate(${x} ${y + Math.sin(t / 12) * 4}) scale(${s * pop})`}>
            <path d="M -135 -68 H 135 A 18 18 0 0 1 153 -50 V 36 A 18 18 0 0 1 135 54 H -30 L -65 86 L -58 54 H -135 A 18 18 0 0 1 -153 36 V -50 A 18 18 0 0 1 -135 -68 Z" fill="#12182C" stroke={OUTLINE} strokeWidth={4} />
            <text y={4} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={26} fill={PALETTE.gold}>YOUR MOVE?</text>
          </g>
        }
      />
    );
  },

  // S139: "Where would you run first?"
  where_run_first: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.58, 'ground');
    return (
      <LayeredSet
        props={pr}
        kind="moonForest"
        opts={{ moonX: 0.25, seed: 139 }}
        mid={<SignpostGraphic x={x} y={y - 50 * s} scale={s * 1.05} t={t} />}
      />
    );
  },

  // S140: "Fence, river, tree, or building?"
  four_choices_cards: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.64, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="duskAlarm"
        opts={{ sunX: 0.24, redAlarm: 0.14, seed: 140 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s * 0.85})`}>
            <StatCard x={-130} y={-62} w={220} h={94} t={t} delay={1} title="OPTION 1" value="FENCE" accent={PALETTE.orange} />
            <StatCard x={130} y={-62} w={220} h={94} t={t} delay={4} title="OPTION 2" value="RIVER" accent={PALETTE.cyan} />
            <StatCard x={-130} y={62} w={220} h={94} t={t} delay={7} title="OPTION 3" value="TREE" accent={PALETTE.gold} />
            <StatCard x={130} y={62} w={220} h={94} t={t} delay={10} title="OPTION 4" value="DOOR" accent={PALETTE.green} />
          </g>
        }
      />
    );
  },

  // S141: "Choose carefully. The deer is listening."
  deer_listening_ears: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.28, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="starMeadow"
        opts={{ seed: 141 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <DeerHeadPortrait x={0} y={24} scale={1.1} t={t} eyeColor="amber" earTurn={32} />
            <BrandChip x={0} y={128} t={t - 4} text="LISTENING..." color={PALETTE.gold} />
          </g>
        }
      />
    );
  },

  // S142: "Tomorrow, something even stranger."
  tomorrow_stranger_teaser: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.34, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="navySpeed"
        opts={{ seed: 142 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <Glow x={0} y={0} r={195} kind="cool" o={0.5} />
            <circle cx={0} cy={0} r={104} fill="none" stroke={PALETTE.gold} strokeWidth={5} strokeDasharray="32 16" transform={`rotate(${t * 0.8})`} />
            <circle cx={0} cy={0} r={74} fill="none" stroke={PALETTE.cyan} strokeWidth={4} strokeDasharray="18 14" transform={`rotate(${-t * 1.1})`} />
            <SparkCluster x={0} y={0} r={130} t={t} seed={142} color={PALETTE.gold} />
            <BrandChip x={0} y={0} t={t - 4} text="NEXT EPISODE" color={PALETTE.gold} />
          </g>
        }
      />
    );
  },

  // S143: "You travel to the future."
  future_travel_teaser: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.4, 'air');
    const yr = Math.round(lerp(2027, 2127, easeOut(clamp(p / 0.8))));
    return (
      <LayeredSet
        props={pr}
        kind="radarStage"
        opts={{ accent: PALETTE.cyan, seed: 143 }}
        mid={<StatCard x={x} y={y} w={270} h={124} t={t} title="TIME JUMP" value={`YEAR ${yr}`} accent={PALETTE.cyan} />}
      />
    );
  },

  // S144: "And lose years of your life."
  lose_years_teaser: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.46, 'air');
    const yrs = Math.round(lerp(0, 12, easeOut(clamp(p / 0.7))));
    return (
      <LayeredSet
        props={pr}
        kind="dawnClearing"
        opts={{ sunX: 0.76, seed: 144 }}
        mid={
          <g>
            <ClockGauge x={x} y={y} scale={s * 1.15} t={t} p={p} from={0} n={yrs} suffix=" YR" urgent label="YEARS LOST" />
            <SparkCluster x={x} y={y} r={155} t={t} seed={144} color={PALETTE.gold} />
          </g>
        }
      />
    );
  },
};
