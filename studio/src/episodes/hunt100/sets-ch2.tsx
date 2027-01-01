import React from 'react';
import { clamp, lerp, easeOut, backOut, easeInOut } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { BrandChip, PALETTE, FONTS } from '../../brand';
import type { Registry, SetProps } from './render';
import {
  DeerSilhouette,
  DeerHeadPortrait,
  SpeedoDial,
  PredatorSilhouettes,
  StatCard,
  OUTLINE,
} from './scene-parts';
import { LayeredSet, SpeedLines, heroPos } from './sets-bg';

export const SETS_CH2: Registry['sets'] = {
  // S25: "Meet your hunter properly."
  deer_portrait_hero: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.46, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="moonForest"
        opts={{ moonX: 0.76, seed: 25 }}
        mid={
          <g>
            <Glow x={x} y={y - 20} r={210} kind="warm" o={0.42} />
            <DeerHeadPortrait x={x} y={y + 18} scale={s * 1.28} t={t} eyeColor="amber" antlerTone="#C99B63" />
          </g>
        }
      />
    );
  },

  // S26: "A white tailed deer, fully grown."
  white_tail_deer_full: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.52, 'ground');
    const barH = lerp(0, 175, easeOut(clamp(p / 0.55)));
    return (
      <LayeredSet
        props={pr}
        kind="duskAlarm"
        opts={{ sunX: 0.2, redAlarm: 0.12, seed: 26 }}
        mid={
          <g>
            <DeerSilhouette x={x} y={y} scale={s * 1.28} facing={1} t={t} pose="alert" eyeColor="amber" />
            <g transform={`translate(${x - 140} ${y}) scale(${s})`}>
              <line x1={0} y1={0} x2={0} y2={-barH} stroke={PALETTE.gold} strokeWidth={4} />
              <BrandChip x={-48} y={-barH * 0.5} t={t - 6} text="~1.0 M" color={PALETTE.gold} />
            </g>
          </g>
        }
      />
    );
  },

  // S27: "Built by evolution to escape predators."
  evolution_escape_artist: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.58, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="starMeadow"
        opts={{ seed: 27 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <circle cx={0} cy={0} r={148} fill="none" stroke={PALETTE.cyan} strokeWidth={3} strokeDasharray="12 10" transform={`rotate(${t * 0.45})`} />
            <DeerSilhouette x={0} y={88} scale={1.0} facing={-1} t={t} pose="leap" eyeColor="cyan" />
            <BrandChip x={0} y={-152} t={t - 4} text="BUILT TO ESCAPE" color={PALETTE.cyan} />
          </g>
        }
      />
    );
  },

  // S28: "Now pointed the other way. At you."
  deer_turns_toward_you: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.64, 'ground');
    const flip = lerp(-1, 1, easeInOut(clamp(p / 0.5)));
    return (
      <LayeredSet
        props={pr}
        kind="navySpeed"
        opts={{ farEyes: true, seed: 28 }}
        mid={
          <g>
            <SpeedLines t={t} W={W} H={H} seed={28} color={PALETTE.red} o={0.38} dir={1} />
            <DeerSilhouette x={x} y={y} scale={s * 1.2} facing={flip >= 0 ? 1 : -1} t={t} pose="stalk" eyeColor="red" label="LOCKED ON" />
          </g>
        }
      />
    );
  },

  // S29: "Every weapon it owns is defensive."
  defensive_weapons_wall: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.28, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="radarStage"
        opts={{ accent: PALETTE.cyan, seed: 29 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s * 0.9})`}>
            <StatCard x={0} y={-105} w={270} h={84} t={t} delay={1} title="DEFENSE 1" value="60 KM/H" accent={PALETTE.cyan} />
            <StatCard x={0} y={0} w={270} h={84} t={t} delay={6} title="DEFENSE 2" value="3 M LEAP" accent={PALETTE.gold} />
            <StatCard x={0} y={105} w={270} h={84} t={t} delay={11} title="DEFENSE 3" value="90 M NOSE" accent={PALETTE.orange} />
          </g>
        }
      />
    );
  },

  // S30: "Speed to outrun wolves and cougars."
  outrunning_wolf_shadow: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.34, 'ground');
    const lead = easeOut(clamp(p / 0.7)) * 34;
    return (
      <LayeredSet
        props={pr}
        kind="dawnClearing"
        opts={{ sunX: 0.72, seed: 30 }}
        mid={
          <g>
            <g transform={`translate(${x - 80} ${y}) scale(${s * 0.72})`} opacity={0.75}>
              <PredatorSilhouettes x={0} y={0} scale={0.95} />
            </g>
            <DeerSilhouette x={x + 60 + lead} y={y - 12} scale={s * 1.05} facing={1} t={t} pose="leap" eyeColor="amber" />
          </g>
        }
      />
    );
  },

  // S31: "Legs that leap over anything."
  leaping_legs_slowmo: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.4, 'air');
    const arc = Math.sin(clamp(p) * Math.PI);
    return (
      <LayeredSet
        props={pr}
        kind="moonForest"
        opts={{ moonX: 0.78, seed: 31 }}
        mid={
          <g transform={`translate(${x} ${y + 60}) scale(${s})`}>
            <path d="M -170 40 Q 0 -180 170 40" fill="none" stroke={PALETTE.gold} strokeWidth={4} strokeDasharray="12 10" />
            <rect x={-38} y={-22} width={76} height={62} rx={8} fill="#3C2924" stroke={OUTLINE} strokeWidth={4} />
            <DeerSilhouette x={lerp(-110, 110, p)} y={40 - arc * 145} scale={0.76} facing={1} t={t} pose="leap" eyeColor="amber" />
          </g>
        }
      />
    );
  },

  // S32: "Senses that spot danger early."
  senses_radar_deer: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.46, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="duskAlarm"
        opts={{ sunX: 0.25, redAlarm: 0.2, seed: 32 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            {[0, 1, 2].map((i) => {
              const ph = (t / 30 + i / 3) % 1;
              return <circle key={i} cx={0} cy={-20} r={55 + ph * 130} fill="none" stroke={PALETTE.cyan} strokeWidth={3} opacity={(1 - ph) * 0.65} />;
            })}
            <DeerHeadPortrait x={0} y={24} scale={0.95} t={t} eyeColor="cyan" />
          </g>
        }
      />
    );
  },

  // S33: "You did not build a monster."
  not_a_monster_lab: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.52, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="starMeadow"
        opts={{ seed: 33 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <rect x={-160} y={-110} width={320} height={220} rx={16} fill="#0D1829" stroke={OUTLINE} strokeWidth={4} />
            <path d="M -140 -60 L 140 -60 M -140 0 L 140 0 M -140 60 L 140 60" stroke="#183249" strokeWidth={2} />
            <DeerSilhouette x={0} y={85} scale={0.88} facing={1} t={t} pose="stand" eyeColor="cyan" />
            <BrandChip x={0} y={-124} t={t - 5} text="STANDARD DEER" color={PALETTE.cyan} />
          </g>
        }
      />
    );
  },

  // S34: "You just removed its fear."
  fear_switch_off: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.58, 'air');
    const sw = easeInOut(clamp((p - 0.15) / 0.45));
    const kx = lerp(-58, 58, sw);
    const on = sw < 0.5;
    return (
      <LayeredSet
        props={pr}
        kind="navySpeed"
        opts={{ seed: 34 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <Glow x={kx} y={0} r={140} kind={on ? 'cool' : 'red'} o={0.5} />
            <rect x={-128} y={-52} width={256} height={104} rx={52} fill={on ? '#163C4D' : '#4E1422'} stroke={OUTLINE} strokeWidth={4.5} />
            <circle cx={kx} cy={0} r={40} fill={on ? PALETTE.cyan : PALETTE.red} stroke={OUTLINE} strokeWidth={4} />
            <text y={-76} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={24} fill={on ? PALETTE.cyan : PALETTE.red}>
              {on ? 'FEAR: ON' : 'FEAR: OFF'}
            </text>
          </g>
        }
      />
    );
  },

  // S35: "And gave it a target."
  target_lock_pip: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.64, 'air');
    const snap = lerp(165, 86, backOut(clamp(p / 0.55)));
    return (
      <LayeredSet
        props={pr}
        kind="radarStage"
        opts={{ accent: PALETTE.red, seed: 35 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <Glow x={0} y={0} r={150} kind="red" o={0.35} />
            {[45, 135, 225, 315].map((a) => (
              <path key={a} d={`M ${snap - 28} -${snap} L ${snap} -${snap} L ${snap} -${snap - 28}`} fill="none" stroke={PALETTE.red} strokeWidth={6} strokeLinecap="round" transform={`rotate(${a - 45})`} />
            ))}
            <circle cx={0} cy={0} r={16} fill={PALETTE.red} stroke={OUTLINE} strokeWidth={3.5} />
            <BrandChip x={0} y={136} t={t - 6} text="TARGET SET" color={PALETTE.red} />
          </g>
        }
      />
    );
  },

  // S36: "That target is currently running."
  running_target_forest: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.28, 'ground');
    const dx = lerp(140, 20, easeOut(p));
    return (
      <LayeredSet
        props={pr}
        kind="dawnClearing"
        opts={{ sunX: 0.78, seed: 36 }}
        mid={
          <g>
            <SpeedLines t={t} W={W} H={H} seed={36} color={PALETTE.gold} o={0.32} />
            <DeerSilhouette x={x + dx} y={y} scale={s * 0.96} facing={-1} t={t} pose="sprint" eyeColor="red" />
          </g>
        }
      />
    );
  },

  // S37: "First test. Pure speed."
  speed_test_track: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.34, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="moonForest"
        opts={{ moonX: 0.74, seed: 37 }}
        mid={
          <g>
            <line x1={-W * 0.2} y1={ground + 28} x2={W * 1.2} y2={ground + 28} stroke={PALETTE.gold} strokeWidth={4} strokeDasharray="36 24" />
            <SpeedoDial x={x} y={y} scale={s * 1.15} t={t} p={p} n={60} max={70} label="SPEED TEST" />
          </g>
        }
      />
    );
  },

  // S38: "The fastest human alive, flat out."
  fastest_human_sprint: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.4, 'air');
    const fillW = lerp(0, 250, easeOut(clamp(p / 0.6)));
    return (
      <LayeredSet
        props={pr}
        kind="duskAlarm"
        opts={{ sunX: 0.22, redAlarm: 0.14, seed: 38 }}
        mid={
          <g>
            <SpeedLines t={t} W={W} H={H} seed={38} color={PALETTE.cyan} o={0.38} />
            <g transform={`translate(${x} ${y}) scale(${s})`}>
              <rect x={-155} y={-64} width={310} height={128} rx={16} fill="#120E24" stroke={OUTLINE} strokeWidth={4} />
              <text y={-22} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.cream}>WORLD RECORD PACE</text>
              <rect x={-125} y={8} width={250} height={22} rx={11} fill="#252042" />
              <rect x={-125} y={8} width={fillW} height={22} rx={11} fill={PALETTE.cyan} />
            </g>
          </g>
        }
      />
    );
  },

  // S39: "About thirty seven kilometres per hour."
  human_max_counter: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.46, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="starMeadow"
        opts={{ seed: 39 }}
        mid={<SpeedoDial x={x} y={y} scale={s * 1.2} t={t} p={p} n={37} max={70} label="PEAK HUMAN" />}
      />
    );
  },

  // S40: "For a few seconds. Then he fades."
  sprinter_fading: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.52, 'air');
    const prog = easeOut(clamp(p / 0.75));
    return (
      <LayeredSet
        props={pr}
        kind="navySpeed"
        opts={{ seed: 40 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <rect x={-160} y={-110} width={320} height={220} rx={16} fill="#0E1429" stroke={OUTLINE} strokeWidth={4} />
            <text y={-74} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.cream}>HUMAN SPEED CURVE</text>
            <path d="M -125 56 Q -75 -56 -20 -48 Q 55 30 125 66" fill="none" stroke={PALETTE.red} strokeWidth={7} strokeLinecap="round" strokeDasharray={`${prog * 340} 360`} />
            <BrandChip x={64} y={24} t={t - 10} text="FADES FAST" color={PALETTE.red} />
          </g>
        }
      />
    );
  },

  // S41: "The deer sprints at sixty." (also Short S3)
  deer_sprint_sixty: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.58, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="radarStage"
        opts={{ accent: PALETTE.red, seed: 41 }}
        mid={
          <g>
            <SpeedLines t={t} W={W} H={H} seed={41} n={18} color={PALETTE.red} o={0.4} />
            <SpeedoDial x={x} y={y - 24} scale={s * 1.1} t={t} p={p} n={60} max={70} label="DEER SPRINT" />
            <DeerSilhouette x={W * 0.84} y={ground} scale={0.95} facing={-1} t={t} pose="sprint" eyeColor="red" />
          </g>
        }
      />
    );
  },

  // S42: "And here is the terrifying part."
  terrifying_part_pause: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.64, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="dawnClearing"
        opts={{ sunX: 0.2, seed: 42 }}
        mid={
          <g>
            <Glow x={x} y={y} r={220} kind="red" o={0.42} />
            <DeerHeadPortrait x={x} y={y + 12} scale={s * 1.18} t={t} eyeColor="red" />
          </g>
        }
      />
    );
  },

  // S43: "It sustains about fifty."
  deer_sustained_fifty: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.28, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="moonForest"
        opts={{ moonX: 0.78, seed: 43 }}
        mid={
          <g>
            <SpeedLines t={t} W={W} H={H} seed={43} color={PALETTE.gold} o={0.32} />
            <SpeedoDial x={x} y={y} scale={s * 1.18} t={t} p={p} n={50} max={70} label="SUSTAINED CRUISE" />
          </g>
        }
      />
    );
  },

  // S44: "For five or six kilometres."
  kilometres_rolling_past: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.34, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="duskAlarm"
        opts={{ sunX: 0.22, redAlarm: 0.22, seed: 44 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            {[1, 2, 3, 4, 5, 6].map((km, i) => {
              const px = ((((i * 95 - t * 6.5) % 420) + 420) % 420) - 210;
              return (
                <g key={km} transform={`translate(${px} 0)`}>
                  <rect x={-28} y={-44} width={56} height={72} rx={8} fill="#141128" stroke={OUTLINE} strokeWidth={3.5} />
                  <text y={-4} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={26} fill={PALETTE.gold}>{km}</text>
                  <text y={18} textAnchor="middle" fontFamily={FONTS.ui} fontSize={14} fill={PALETTE.cream}>KM</text>
                </g>
              );
            })}
          </g>
        }
      />
    );
  },

  // S45: "You are holding twenty. Maybe."
  you_holding_twenty: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.4, 'air');
    const prog = easeOut(clamp(p / 0.6));
    return (
      <LayeredSet
        props={pr}
        kind="starMeadow"
        opts={{ seed: 45 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <rect x={-160} y={-105} width={320} height={210} rx={16} fill="#101A2E" stroke={OUTLINE} strokeWidth={4} />
            <text x={-130} y={-50} fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.orange}>DEER: 50 KM/H</text>
            <rect x={-130} y={-36} width={260 * prog} height={26} rx={6} fill={PALETTE.orange} stroke={OUTLINE} strokeWidth={3} />
            <text x={-130} y={32} fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.cyan}>YOU: 20 KM/H</text>
            <rect x={-130} y={46} width={104 * prog} height={26} rx={6} fill={PALETTE.cyan} stroke={OUTLINE} strokeWidth={3} />
          </g>
        }
      />
    );
  },

  // S46: "It is closing thirty kilometres per hour faster."
  closing_gap_arrows: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.46, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="navySpeed"
        opts={{ seed: 46 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            {[0, 1, 2].map((i) => {
              const ox = ((t * 5 + i * 75) % 225) - 115;
              return (
                <polygon
                  key={i}
                  points={`${ox - 24},-44 ${ox + 18},0 ${ox - 24},44 ${ox - 4},44 ${ox + 38},0 ${ox - 4},-44`}
                  fill={PALETTE.red}
                  stroke={OUTLINE}
                  strokeWidth={3}
                  opacity={0.85}
                />
              );
            })}
            <BrandChip x={0} y={88} t={t - 4} text="+30 KM/H CLOSING" color={PALETTE.red} />
          </g>
        }
      />
    );
  },

  // S47: "That is eight metres every second."
  eight_metres_per_second: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.52, 'air');
    const sec = Math.floor(p * 4) + 1;
    return (
      <LayeredSet
        props={pr}
        kind="radarStage"
        opts={{ accent: PALETTE.gold, seed: 47 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <StatCard x={0} y={-20} w={260} h={124} t={t} title="CLOSING RATE" value="8.3 M/S" accent={PALETTE.gold} />
            <BrandChip x={0} y={76} t={t - 4} text={`BEAT ${sec} = -8 M`} color={PALETTE.red} />
          </g>
        }
      />
    );
  },

  // S48: "Your head start is melting."
  head_start_melting: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.58, 'air');
    const rem = lerp(333, 60, easeInOut(p));
    const barW = (rem / 333) * 260;
    return (
      <LayeredSet
        props={pr}
        kind="dawnClearing"
        opts={{ sunX: 0.28, seed: 48 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <rect x={-155} y={-68} width={310} height={136} rx={16} fill="#141126" stroke={OUTLINE} strokeWidth={4} />
            <text y={-28} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.cream}>HEAD START REMAINING</text>
            <rect x={-130} y={-8} width={260} height={24} rx={12} fill="#2B1C32" />
            <rect x={-130} y={-8} width={barW} height={24} rx={12} fill={PALETTE.red} />
            <text y={48} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={28} fill={PALETTE.red}>
              {Math.round(rem)} M LEFT
            </text>
          </g>
        }
      />
    );
  },
};
