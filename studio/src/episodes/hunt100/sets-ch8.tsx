import React from 'react';
import { clamp, lerp, easeOut, backOut, easeInOut } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { BrandChip, PALETTE, FONTS } from '../../brand';
import type { Registry, SetProps } from './render';
import {
  DeerSilhouette,
  ClockGauge,
  SpeedoDial,
  SolidDoor,
  CarGraphic,
  StatCard,
  OUTLINE,
} from './scene-parts';
import { LayeredSet, SpeedLines, heroPos } from './sets-bg';

export const SETS_CH8: Registry['sets'] = {
  // S97: "So let us do the maths honestly."
  honest_maths_board: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.58, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="moonForest"
        opts={{ moonX: 0.24, seed: 97 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s * backOut(clamp(t / 7))})`}>
            <rect x={-165} y={-110} width={330} height={220} rx={16} fill="#0F172A" stroke={OUTLINE} strokeWidth={4} />
            <rect x={-155} y={-100} width={310} height={200} rx={12} fill="none" stroke={PALETTE.gold} strokeWidth={2.5} opacity={0.7} />
            <text y={-44} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.cream}>HONEST EQUATION</text>
            <text y={22} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={36} fill={PALETTE.gold}>GAP / RATE = T</text>
          </g>
        }
      />
    );
  },

  // S98: "You: twenty kilometres per hour."
  you_twenty_card: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.64, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="duskAlarm"
        opts={{ sunX: 0.22, redAlarm: 0.14, seed: 98 }}
        mid={<StatCard x={x} y={y} w={265} h={124} t={t} title="HUMAN SPEED" value="20 KM/H" accent={PALETTE.cyan} />}
      />
    );
  },

  // S99: "Sixty seconds of head start."
  sixty_second_gap: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.28, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="starMeadow"
        opts={{ seed: 99 }}
        mid={<ClockGauge x={x} y={y} scale={s * 1.15} t={t} p={p} from={0} n={60} label="HEAD START" />}
      />
    );
  },

  // S100: "Three hundred thirty three metres clear."
  gap_measured_out: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.34, 'air');
    const dist = Math.round(lerp(0, 333, easeOut(clamp(p / 0.6))));
    return (
      <LayeredSet
        props={pr}
        kind="navySpeed"
        opts={{ seed: 100 }}
        mid={<StatCard x={x} y={y} w={280} h={124} t={t} title="HEAD START GAP" value={`${dist} M`} accent={PALETTE.gold} />}
      />
    );
  },

  // S101: "Deer: fifty, sustained, not sprinting."
  deer_fifty_sustained: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.4, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="radarStage"
        opts={{ accent: PALETTE.orange, seed: 101 }}
        mid={<SpeedoDial x={x} y={y} scale={s * 1.18} t={t} p={p} n={50} max={70} label="CRUISE ONLY" />}
      />
    );
  },

  // S102: "Closing speed: thirty per hour."
  closing_thirty_card: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.46, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="dawnClearing"
        opts={{ sunX: 0.76, seed: 102 }}
        mid={<StatCard x={x} y={y} w={280} h={126} t={t} title="50 - 20 =" value="30 KM/H" accent={PALETTE.orange} />}
      />
    );
  },

  // S103: "Eight point three metres a second."
  eight_point_three: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.52, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="moonForest"
        opts={{ moonX: 0.24, seed: 103 }}
        mid={<StatCard x={x} y={y} w={275} h={126} t={t} title="30 KM/H =" value="8.3 M/S" accent={PALETTE.gold} />}
      />
    );
  },

  // S104: "Divide the gap by the closing speed."
  division_on_board: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.58, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="duskAlarm"
        opts={{ sunX: 0.22, redAlarm: 0.16, seed: 104 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s * backOut(clamp(t / 7))})`}>
            <rect x={-155} y={-98} width={310} height={196} rx={16} fill="#120E24" stroke={OUTLINE} strokeWidth={4} />
            <text y={-28} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={38} fill={PALETTE.gold}>333 M</text>
            <line x1={-98} y1={-4} x2={98} y2={-4} stroke={PALETTE.cream} strokeWidth={5} strokeLinecap="round" />
            <text y={48} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={38} fill={PALETTE.orange}>8.3 M/S</text>
          </g>
        }
      />
    );
  },

  // S105: "Forty seconds. That is all."
  forty_seconds_answer: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.64, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="starMeadow"
        opts={{ seed: 105 }}
        mid={<ClockGauge x={x} y={y} scale={s * 1.18} t={t} p={p} from={40} n={40} urgent label="CHASE TIME" />}
      />
    );
  },

  // S106: "Forty seconds after it starts running."
  deer_starts_running: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.28, 'ground');
    const surge = lerp(80, 0, easeOut(clamp(p / 0.5)));
    return (
      <LayeredSet
        props={pr}
        kind="navySpeed"
        opts={{ seed: 106 }}
        mid={
          <g>
            <SpeedLines t={t} W={W} H={H} seed={106} n={16} color={PALETTE.red} o={0.38} />
            <DeerSilhouette x={x + surge} y={y} scale={s * 1.2} facing={-1} t={t} pose="sprint" eyeColor="red" label="CHASE ON" />
          </g>
        }
      />
    );
  },

  // S107: "Plus your sixty second head start."
  plus_sixty_seconds: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.34, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="radarStage"
        opts={{ accent: PALETTE.gold, seed: 107 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s * 0.92})`}>
            <StatCard x={0} y={-58} w={265} h={88} t={t} delay={1} title="HEAD START" value="+ 60 S" accent={PALETTE.cyan} />
            <StatCard x={0} y={54} w={265} h={88} t={t} delay={7} title="CHASE" value="+ 40 S" accent={PALETTE.red} />
          </g>
        }
      />
    );
  },

  // S108: "Add them together and brace yourself."
  brace_yourself_count: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.4, 'air');
    const sum = Math.round(lerp(60, 100, easeInOut(clamp(p / 0.8))));
    return (
      <LayeredSet
        props={pr}
        kind="dawnClearing"
        opts={{ sunX: 0.76, seed: 108 }}
        mid={<ClockGauge x={x} y={y} scale={s * 1.15} t={t} p={p} from={60} n={sum} urgent label="60 + 40" />}
      />
    );
  },

  // S109: "One hundred seconds. Total." (also Short S8)
  one_hundred_seconds_total: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.46, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="moonForest"
        opts={{ moonX: 0.78, seed: 109 }}
        mid={
          <g>
            <Glow x={x} y={y} r={220} kind="red" o={0.35} />
            <ClockGauge x={x} y={y} scale={s * 1.24} t={t} p={p} from={100} n={100} urgent label="TOTAL TIME" />
          </g>
        }
      />
    );
  },

  // S110: "From the whistle to the catch." (also Short S9)
  whistle_to_catch: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.48, 'air');
    const prog = easeInOut(clamp(p / 0.8));
    return (
      <LayeredSet
        props={pr}
        kind="duskAlarm"
        opts={{ sunX: 0.22, redAlarm: 0.24, seed: 110 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <rect x={-165} y={-74} width={330} height={148} rx={16} fill="#140D22" stroke={OUTLINE} strokeWidth={4} />
            <line x1={-125} y1={14} x2={125} y2={14} stroke="#2E223D" strokeWidth={8} strokeLinecap="round" />
            <line x1={-125} y1={14} x2={lerp(-125, 125, prog)} y2={14} stroke={PALETTE.red} strokeWidth={8} strokeLinecap="round" />
            <circle cx={lerp(-125, 125, prog)} cy={14} r={12} fill={PALETTE.gold} stroke={OUTLINE} strokeWidth={3} />
            <text x={-125} y={-22} fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.cyan}>0S WHISTLE</text>
            <text x={125} y={-22} textAnchor="end" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.red}>100S CATCH</text>
          </g>
        }
      />
    );
  },

  // S111: "Under two minutes of survival."
  under_two_minutes: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.58, 'air');
    const bar = lerp(0, 208, easeOut(clamp(p / 0.65)));
    return (
      <LayeredSet
        props={pr}
        kind="starMeadow"
        opts={{ seed: 111 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <rect x={-165} y={-84} width={330} height={168} rx={16} fill="#0F182D" stroke={OUTLINE} strokeWidth={4} />
            <text y={-36} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.cream}>2 MINUTE MARK = 120 S</text>
            <rect x={-130} y={-4} width={260} height={24} rx={12} fill="#212F47" />
            <rect x={-130} y={-4} width={bar} height={24} rx={12} fill={PALETTE.red} />
            <text y={54} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={26} fill={PALETTE.red}>ONLY 100 S</text>
          </g>
        }
      />
    );
  },

  // S112: "And that assumed you run well."
  assumed_you_run_well: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.64, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="navySpeed"
        opts={{ seed: 112 }}
        mid={<StatCard x={x} y={y} w={275} h={124} t={t} title="ASSUMPTION" value="FIT 20 KM/H" accent={PALETTE.cyan} />}
      />
    );
  },

  // S113: "Run at fifteen, and it is worse."
  fifteen_kmh_worse: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.28, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="radarStage"
        opts={{ accent: PALETTE.red, seed: 113 }}
        mid={
          <g>
            <SpeedoDial x={x} y={y - 16} scale={s * 1.1} t={t} p={p} n={15} max={70} label="AT 15 KM/H" />
            <BrandChip x={x} y={y + 112} t={t - 6} text="ONLY 86 S TOTAL" color={PALETTE.red} />
          </g>
        }
      />
    );
  },

  // S114: "Trip once, and it ends sooner."
  trip_once_ends: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.34, 'ground');
    return (
      <LayeredSet
        props={pr}
        kind="dawnClearing"
        opts={{ sunX: 0.76, seed: 114 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <polygon points="-44,0 -18,-36 16,-32 42,0" fill="#3B2B2C" stroke={OUTLINE} strokeWidth={4} />
            <BrandChip x={0} y={-88} t={t - 4} text="STUMBLE = CAUGHT" color={PALETTE.red} />
          </g>
        }
      />
    );
  },

  // S115: "The deer never even sprinted."
  never_sprinted_deer: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.4, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="moonForest"
        opts={{ moonX: 0.76, seed: 115 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s * 0.92})`}>
            <StatCard x={0} y={-56} w={265} h={86} t={t} delay={1} title="USED" value="50 KM/H" accent={PALETTE.gold} />
            <StatCard x={0} y={56} w={265} h={86} t={t} delay={7} title="RESERVE LEFT" value="60 KM/H" accent={PALETTE.red} />
          </g>
        }
      />
    );
  },

  // S116: "At sixty, it catches you faster."
  sixty_catches_faster: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.46, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="duskAlarm"
        opts={{ sunX: 0.22, redAlarm: 0.36, seed: 116 }}
        mid={
          <g>
            <SpeedLines t={t} W={W} H={H} seed={116} n={18} color={PALETTE.red} o={0.4} />
            <SpeedoDial x={x} y={y} scale={s * 1.18} t={t} p={p} n={60} max={70} label="REDLINE 60" />
          </g>
        }
      />
    );
  },

  // S117: "It chose fifty. It was being kind."
  deer_being_kind: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.52, 'ground');
    return (
      <LayeredSet
        props={pr}
        kind="starMeadow"
        opts={{ seed: 117 }}
        mid={<DeerSilhouette x={x} y={y} scale={s * 1.15} facing={1} t={t} pose="alert" eyeColor="amber" label="CRUISING AT 50" />}
      />
    );
  },

  // S118: "Your only real hope is a door." (also Short S10)
  only_hope_door: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const vert = H > W;
    const dx = vert ? W * 0.74 : W * 0.22;
    const sc = vert ? 0.85 : 1.08;
    return (
      <LayeredSet
        props={pr}
        kind="navySpeed"
        opts={{ seed: 118 }}
        mid={
          <g>
            <SolidDoor x={dx} y={ground - 108 * sc} scale={sc} t={t} locked openGlow label="SHELTER" />
          </g>
        }
      />
    );
  },

  // S119: "Something solid, with a lock."
  locked_door_safety: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.64, 'ground');
    return (
      <LayeredSet
        props={pr}
        kind="radarStage"
        opts={{ accent: PALETTE.gold, seed: 119 }}
        mid={<SolidDoor x={x} y={y - 108 * s} scale={s * 1.05} t={t} locked openGlow label="LOCKED" />}
      />
    );
  },

  // S120: "Or a car. Or a building. Fast."
  car_building_escape: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.28, 'ground');
    return (
      <LayeredSet
        props={pr}
        kind="dawnClearing"
        opts={{ sunX: 0.78, seed: 120 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <CarGraphic x={-55} y={0} scale={0.78} t={t} />
            <SolidDoor x={105} y={-92} scale={0.82} t={t} locked label="GET INSIDE" />
          </g>
        }
      />
    );
  },
};
