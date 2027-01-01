import React from 'react';
import { clamp, lerp, easeOut, backOut, easeInOut } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { BrandChip, PALETTE, FONTS } from '../../brand';
import type { Registry, SetProps } from './render';
import {
  DeerSilhouette,
  DeerHeadPortrait,
  ClockGauge,
  CrocOutline,
  StatCard,
  SparkCluster,
  OUTLINE,
} from './scene-parts';
import { LayeredSet, SpeedLines, heroPos } from './sets-bg';

export const SETS_CH6: Registry['sets'] = {
  // S73: "Fourth test. You zigzag."
  zigzag_escape_trail: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.4, 'air');
    const prog = easeOut(clamp(p / 0.7));
    return (
      <LayeredSet
        props={pr}
        kind="moonForest"
        opts={{ moonX: 0.76, seed: 73 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <path d="M -130 90 L 90 35 L -90 -20 L 110 -75" fill="none" stroke={PALETTE.gold} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${prog * 560} 600`} />
            <BrandChip x={0} y={-115} t={t - 5} text="ZIGZAG PATH" color={PALETTE.gold} />
          </g>
        }
      />
    );
  },

  // S74: "Dodge left. Dodge right. Confuse it."
  dodge_left_right: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.46, 'air');
    const sw = Math.sin(t / 8) * 18;
    return (
      <LayeredSet
        props={pr}
        kind="duskAlarm"
        opts={{ sunX: 0.22, redAlarm: 0.14, seed: 74 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <path d={`M ${-20 + sw} 40 L ${-130 + sw} -10 L ${-80 + sw} -60`} fill="none" stroke={PALETTE.cyan} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
            <path d={`M ${20 - sw} 40 L ${130 - sw} -10 L ${80 - sw} -60`} fill="none" stroke={PALETTE.gold} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
            <BrandChip x={0} y={92} t={t - 4} text="LEFT / RIGHT" color={PALETTE.gold} />
          </g>
        }
      />
    );
  },

  // S75: "That works on crocodiles, supposedly."
  crocodile_myth_card: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.52, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="starMeadow"
        opts={{ seed: 75 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <rect x={-165} y={-95} width={330} height={190} rx={18} fill="#0E1A2D" stroke={OUTLINE} strokeWidth={4} />
            <CrocOutline x={0} y={8} scale={0.95} />
            <BrandChip x={0} y={-68} t={t - 4} text="CROC MYTH" color={PALETTE.gold} />
          </g>
        }
      />
    );
  },

  // S76: "Deer bound and turn for a living."
  bounding_turning_deer: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.58, 'ground');
    const bank = Math.sin(t / 9) * 10;
    return (
      <LayeredSet
        props={pr}
        kind="navySpeed"
        opts={{ seed: 76 }}
        mid={
          <g>
            <SpeedLines t={t} W={W} H={H} seed={76} color={PALETTE.gold} o={0.3} />
            <g transform={`translate(${x} ${y}) rotate(${bank})`}>
              <DeerSilhouette x={0} y={0} scale={s * 1.15} facing={1} t={t} pose="leap" eyeColor="amber" />
            </g>
          </g>
        }
      />
    );
  },

  // S77: "Zigzagging is literally their escape move."
  zigzag_escape_move: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.64, 'air');
    const prog = easeInOut(clamp(p / 0.8));
    return (
      <LayeredSet
        props={pr}
        kind="radarStage"
        opts={{ accent: PALETTE.cyan, seed: 77 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <path d="M -140 60 Q -40 -70 20 20 T 140 -60" fill="none" stroke={PALETTE.cyan} strokeWidth={7} strokeLinecap="round" strokeDasharray={`${prog * 440} 460`} />
            <BrandChip x={0} y={98} t={t - 4} text="NATURAL EVASION" color={PALETTE.cyan} />
          </g>
        }
      />
    );
  },

  // S78: "You are playing its home game."
  home_game_stadium: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.28, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="dawnClearing"
        opts={{ sunX: 0.78, seed: 78 }}
        mid={<StatCard x={x} y={y} w={270} h={120} t={t} title="ARENA ADVANTAGE" value="HOME TURF" accent={PALETTE.orange} />}
      />
    );
  },

  // S79: "Every turn costs you speed."
  turns_cost_speed: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.34, 'air');
    const spd = Math.round(lerp(20, 11, easeOut(clamp(p / 0.7))));
    return (
      <LayeredSet
        props={pr}
        kind="moonForest"
        opts={{ moonX: 0.76, seed: 79 }}
        mid={<StatCard x={x} y={y} w={260} h={120} t={t} title="AFTER TURN" value={`${spd} KM/H`} accent={PALETTE.red} badge="SLOWER" />}
      />
    );
  },

  // S80: "It loses almost nothing."
  deer_loses_nothing: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.4, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="duskAlarm"
        opts={{ sunX: 0.22, redAlarm: 0.16, seed: 80 }}
        mid={<StatCard x={x} y={y} w={260} h={120} t={t} title="DEER PACE" value="49 KM/H" accent={PALETTE.gold} badge="STEADY" />}
      />
    );
  },

  // S81: "Water, then. Deer hate water?"
  river_escape_hope: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.46, 'air');
    const wave = Math.sin(t / 10) * 10;
    return (
      <LayeredSet
        props={pr}
        kind="starMeadow"
        opts={{ seed: 81 }}
        mid={
          <g>
            {/* Shimmering river band */}
            <rect x={-W * 0.4} y={ground} width={W * 1.8} height={110} fill="#144E63" />
            <path d={`M ${-W * 0.2} ${ground + 34} Q ${W * 0.25} ${ground + 24 + wave} ${W * 0.6} ${ground + 34} T ${W * 1.2} ${ground + 34}`} fill="none" stroke={PALETTE.cyan} strokeWidth={4} opacity={0.75} />
            <BrandChip x={x} y={y} t={t - 3} text="HATE WATER?" color={PALETTE.cyan} />
          </g>
        }
      />
    );
  },

  // S82: "They swim perfectly well, actually."
  deer_swimming_river: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.52, 'ground');
    return (
      <LayeredSet
        props={pr}
        kind="navySpeed"
        opts={{ seed: 82 }}
        mid={
          <g>
            <rect x={-W * 0.4} y={ground - 12} width={W * 1.8} height={140} fill="#12475C" />
            <DeerSilhouette x={x} y={y + 18} scale={s * 1.25} facing={-1} t={t} pose="swim" eyeColor="cyan" label="STRONG SWIMMER" />
          </g>
        }
      />
    );
  },

  // S83: "Faster than you swim, too."
  swim_race_lost: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.58, 'air');
    const prog = easeOut(clamp(p / 0.65));
    return (
      <LayeredSet
        props={pr}
        kind="radarStage"
        opts={{ accent: PALETTE.cyan, seed: 83 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <rect x={-160} y={-95} width={320} height={190} rx={16} fill="#0F182D" stroke={OUTLINE} strokeWidth={4} />
            <text x={-130} y={-44} fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.orange}>DEER SWIM: 20 KM/H</text>
            <rect x={-130} y={-28} width={250 * prog} height={24} rx={6} fill={PALETTE.orange} stroke={OUTLINE} strokeWidth={3} />
            <text x={-130} y={34} fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.cyan}>HUMAN: 3 KM/H</text>
            <rect x={-130} y={48} width={45 * prog} height={24} rx={6} fill={PALETTE.cyan} stroke={OUTLINE} strokeWidth={3} />
          </g>
        }
      />
    );
  },

  // S84: "Every classic escape is failing."
  escapes_failing_wall: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.64, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="dawnClearing"
        opts={{ sunX: 0.22, seed: 84 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s * 0.85})`}>
            <StatCard x={-130} y={-64} w={220} h={96} t={t} delay={1} title="SPRINT" value="OUTRUN" accent={PALETTE.red} badge="FAIL" />
            <StatCard x={130} y={-64} w={220} h={96} t={t} delay={5} title="HIDE" value="SCENTED" accent={PALETTE.red} badge="FAIL" />
            <StatCard x={-130} y={64} w={220} h={96} t={t} delay={9} title="FENCE" value="CLEARED" accent={PALETTE.red} badge="FAIL" />
            <StatCard x={130} y={64} w={220} h={96} t={t} delay={13} title="RIVER" value="OUTSWUM" accent={PALETTE.red} badge="FAIL" />
          </g>
        }
      />
    );
  },

  // S85: "But wait. Humans have a superpower."
  human_superpower_glow: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.28, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="moonForest"
        opts={{ moonX: 0.72, seed: 85 }}
        mid={
          <g>
            <Glow x={x} y={y} r={220} kind="cool" o={0.5} />
            <SparkCluster x={x} y={y} r={160} t={t} seed={85} color={PALETTE.cyan} />
            <StatCard x={x} y={y} w={270} h={124} t={t} title="HUMAN EDGE" value="ENDURANCE" accent={PALETTE.cyan} />
          </g>
        }
      />
    );
  },

  // S86: "Endurance. We are built to keep going." (also Short S7)
  endurance_runner_dawn: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.49, 'air');
    const offset = -(t * 4) % 120;
    return (
      <LayeredSet
        props={pr}
        kind="duskAlarm"
        opts={{ sunX: 0.22, redAlarm: 0.08, seed: 86 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <Glow x={0} y={0} r={170} kind="warm" o={0.38} />
            {/* Infinity endurance ribbon */}
            <path
              d="M -110 0 C -110 -65 -20 -65 0 0 C 20 65 110 65 110 0 C 110 -65 20 -65 0 0 C -20 65 -110 65 -110 0 Z"
              fill="none"
              stroke={OUTLINE}
              strokeWidth={16}
            />
            <path
              d="M -110 0 C -110 -65 -20 -65 0 0 C 20 65 110 65 110 0 C 110 -65 20 -65 0 0 C -20 65 -110 65 -110 0 Z"
              fill="none"
              stroke={PALETTE.gold}
              strokeWidth={8}
              strokeDasharray="36 24"
              strokeDashoffset={offset}
            />
            <BrandChip x={0} y={102} t={t - 5} text="PERSISTENCE" color={PALETTE.gold} />
          </g>
        }
      />
    );
  },

  // S87: "Ancient hunters ran prey to exhaustion."
  ancient_hunters_trail: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.4, 'air');
    const prog = easeOut(clamp(p / 0.8));
    return (
      <LayeredSet
        props={pr}
        kind="starMeadow"
        opts={{ seed: 87 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <path d="M -150 56 Q -50 -20 40 34 T 150 -48" fill="none" stroke={PALETTE.gold} strokeWidth={5} strokeDasharray="10 10" />
            <circle cx={lerp(-150, 150, prog)} cy={lerp(56, -48, prog)} r={12} fill={PALETTE.orange} stroke={OUTLINE} strokeWidth={3} />
            <BrandChip x={0} y={96} t={t - 4} text="MARATHON TRACK" color={PALETTE.gold} />
          </g>
        }
      />
    );
  },

  // S88: "Sweating cools us while we run."
  sweat_cooling_system: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.46, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="navySpeed"
        opts={{ seed: 88 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <Glow x={0} y={0} r={160} kind="cool" o={0.38} />
            <StatCard x={0} y={0} w={270} h={124} t={t} title="THERMAL SYSTEM" value="SWEAT COOL" accent={PALETTE.cyan} />
            <SparkCluster x={0} y={-20} r={145} t={t} seed={88} color={PALETTE.cyan} />
          </g>
        }
      />
    );
  },

  // S89: "Most animals must stop to cool down."
  animals_cooling_stop: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.52, 'air');
    const heat = lerp(0.35, 0.96, easeOut(clamp(p / 0.6)));
    return (
      <LayeredSet
        props={pr}
        kind="radarStage"
        opts={{ accent: PALETTE.red, seed: 89 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <rect x={-155} y={-82} width={310} height={164} rx={16} fill="#140D22" stroke={OUTLINE} strokeWidth={4} />
            <text y={-38} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.cream}>CORE HEAT</text>
            <rect x={-125} y={-10} width={250} height={26} rx={13} fill="#2A172D" />
            <rect x={-125} y={-10} width={250 * heat} height={26} rx={13} fill={PALETTE.red} />
            <BrandChip x={0} y={52} t={t - 8} text="MUST STOP" color={PALETTE.red} />
          </g>
        }
      />
    );
  },

  // S90: "Given hours, the human wins."
  hours_later_human_wins: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.58, 'air');
    const hrs = Math.max(1, Math.round(lerp(1, 4, easeOut(clamp(p / 0.7)))));
    return (
      <LayeredSet
        props={pr}
        kind="dawnClearing"
        opts={{ sunX: 0.24, seed: 90 }}
        mid={<ClockGauge x={x} y={y} scale={s * 1.15} t={t} p={p} n={hrs} from={1} suffix=" HR" label="HUMAN WINS" />}
      />
    );
  },

  // S91: "Here is the catch, though."
  the_catch_pause: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.64, 'air');
    const pop = backOut(clamp(p / 0.4));
    return (
      <LayeredSet
        props={pr}
        kind="moonForest"
        opts={{ moonX: 0.24, seed: 91 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s * pop})`}>
            <Glow x={0} y={0} r={160} kind="red" o={0.45} />
            <polygon points="0,-95 98,75 -98,75" fill="#2A0E1B" stroke={PALETTE.red} strokeWidth={5} strokeLinejoin="round" />
            <text y={38} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={78} fill={PALETTE.red}>!</text>
          </g>
        }
      />
    );
  },

  // S92: "You do not have hours."
  no_hours_clock: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.28, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="duskAlarm"
        opts={{ sunX: 0.76, redAlarm: 0.42, seed: 92 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <ClockGauge x={0} y={0} scale={1.08} t={t} p={p} n={0} from={3} suffix=" HR" urgent label="NO HOURS" />
            <path d="M -84 -84 L 84 84 M 84 -84 L -84 84" stroke={PALETTE.red} strokeWidth={9} strokeLinecap="round" opacity={0.85} />
          </g>
        }
      />
    );
  },

  // S93: "You have a closing gap."
  closing_gap_forest: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.34, 'air');
    const gap = lerp(240, 32, easeInOut(p));
    return (
      <LayeredSet
        props={pr}
        kind="starMeadow"
        opts={{ seed: 93 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <rect x={-165} y={-68} width={330} height={136} rx={16} fill="#101A2D" stroke={OUTLINE} strokeWidth={4} />
            <line x1={-120} y1={14} x2={120} y2={14} stroke="#243850" strokeWidth={8} strokeLinecap="round" />
            <circle cx={-gap * 0.5} cy={14} r={14} fill={PALETTE.red} stroke={OUTLINE} strokeWidth={3} />
            <circle cx={gap * 0.5} cy={14} r={14} fill={PALETTE.cyan} stroke={OUTLINE} strokeWidth={3} />
            <text y={-24} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={22} fill={PALETTE.red}>
              GAP SHRINKING
            </text>
          </g>
        }
      />
    );
  },

  // S94: "Endurance only matters if you survive."
  survive_first_rule: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.4, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="navySpeed"
        opts={{ seed: 94 }}
        mid={<StatCard x={x} y={y} w={275} h={124} t={t} title="RULE ONE" value="SURVIVE FIRST" accent={PALETTE.gold} />}
      />
    );
  },

  // S95: "The first minutes decide everything."
  first_minutes_decide: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.46, 'air');
    const pulse = 0.8 + 0.2 * Math.sin(t / 5);
    return (
      <LayeredSet
        props={pr}
        kind="radarStage"
        opts={{ accent: PALETTE.gold, seed: 95 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <rect x={-160} y={-68} width={320} height={136} rx={16} fill="#120E24" stroke={OUTLINE} strokeWidth={4} />
            <rect x={-130} y={8} width={260} height={22} rx={11} fill="#252042" />
            <rect x={-130} y={8} width={lerp(20, 62, easeOut(clamp(p / 0.5)))} height={22} rx={11} fill={PALETTE.red} opacity={pulse} />
            <text y={-22} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={22} fill={PALETTE.gold}>
              0 - 2 MINUTES DECIDE
            </text>
          </g>
        }
      />
    );
  },

  // S96: "And the first minutes belong to the deer."
  minutes_belong_deer: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.52, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="dawnClearing"
        opts={{ sunX: 0.25, seed: 96 }}
        mid={
          <g>
            <Glow x={x} y={y} r={200} kind="red" o={0.4} />
            <DeerHeadPortrait x={x} y={y + 20} scale={s * 1.15} t={t} eyeColor="red" />
          </g>
        }
      />
    );
  },
};
