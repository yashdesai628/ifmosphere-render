import React from 'react';
import { clamp, lerp, easeOut, backOut, easeInOut } from '../../engine/anim';
import { Glow, Cone } from '../../engine/light';
import { BrandChip, PALETTE, FONTS } from '../../brand';
import type { Registry, SetProps } from './render';
import {
  DeerSilhouette,
  DeerHeadPortrait,
  ClockGauge,
  SpeedoDial,
  PineTree,
  WhistleGraphic,
  PredatorSilhouettes,
  StatCard,
  SparkCluster,
  OUTLINE,
  RIM_PALE,
} from './scene-parts';
import { WorldCounterBadge } from './props';
import { LayeredSet, SpeedLines, heroPos } from './sets-bg';

export const SETS_CH0: Registry['sets'] = {
  // S1: "You built a deer that hunts humans." — Frame 0 hero shot: towering antlers behind dark pines
  deer_looming_forest: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const vert = H > W;
    const hx = vert ? W * 0.56 : W * 0.68;
    const hy = vert ? H * 0.48 : ground - H * 0.24;
    const sc = (vert ? 1.55 : 1.95) * (1 + 0.04 * easeOut(p));
    return (
      <LayeredSet
        props={pr}
        kind="moonForest"
        opts={{ moonX: 0.78, seed: 1, veil: 0.36 }}
        mid={
          <g>
            <PineTree x={W * 0.1} y={ground - 40} scale={1.15} t={t} seed={2} />
            <PineTree x={W * 0.92} y={ground - 36} scale={1.2} t={t} seed={4} />
            <Glow x={hx} y={hy - 40} r={vert ? 280 : 340} kind="red" o={0.32} />
            <DeerHeadPortrait x={hx} y={hy} scale={sc} t={t} eyeColor="red" antlerTone="#3B2940" />
            <SparkCluster x={hx} y={hy - 80} r={220} t={t} seed={19} color={PALETTE.gold} />
          </g>
        }
      />
    );
  },

  // S2: "Not a wolf. Not a lion."
  not_wolf_lion: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.34, 'air');
    const pop = backOut(clamp(p / 0.35));
    return (
      <LayeredSet
        props={pr}
        kind="duskAlarm"
        opts={{ sunX: 0.2, redAlarm: 0.45, seed: 2 }}
        mid={
          <g transform={`translate(${x} ${y + 30}) scale(${s * pop})`}>
            <PredatorSilhouettes x={0} y={40} scale={1.15} crossed />
            <BrandChip x={-105} y={80} t={t - 4} text="NOT WOLF" color={PALETTE.red} />
            <BrandChip x={105} y={80} t={t - 8} text="NOT LION" color={PALETTE.red} />
          </g>
        }
      />
    );
  },

  // S3: "A deer. The harmless one."
  harmless_deer_meadow: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s, vert } = heroPos(W, H, ground, 0.4, 'ground');
    const dx = vert ? W * 0.56 : x;
    const dy = vert ? H * 0.49 : ground;
    return (
      <LayeredSet
        props={pr}
        kind="starMeadow"
        opts={{ seed: 3 }}
        mid={
          <g>
            <g transform={`translate(${dx} ${dy - 110})`}>
              <circle cx={0} cy={0} r={145} fill="none" stroke={PALETTE.cyan} strokeWidth={3} strokeDasharray="10 12" opacity={0.65} transform={`rotate(${t * 0.4})`} />
            </g>
            <DeerSilhouette x={dx} y={dy} scale={vert ? 0.92 : s * 1.1} facing={-1} t={t} pose="stand" eyeColor="cyan" label="GRAZER" />
          </g>
        }
      />
    );
  },

  // S4: "And now it only wants one thing."
  deer_eyes_lock_on: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.46, 'air');
    const lockW = lerp(0, 260, easeOut(clamp(p / 0.6)));
    return (
      <LayeredSet
        props={pr}
        kind="navySpeed"
        opts={{ farEyes: true, seed: 4 }}
        mid={
          <g>
            <SpeedLines t={t} W={W} H={H} seed={14} color={PALETTE.red} o={0.35} />
            <g transform={`translate(${x} ${y}) scale(${s * 1.25})`}>
              <DeerHeadPortrait x={0} y={0} scale={0.95} t={t} eyeColor="red" />
              <line x1={-26} y1={-24} x2={-26 - lockW} y2={18} stroke={PALETTE.red} strokeWidth={3} opacity={0.7} strokeDasharray="8 8" />
              <line x1={26} y1={-24} x2={26 - lockW} y2={18} stroke={PALETTE.red} strokeWidth={3} opacity={0.7} strokeDasharray="8 8" />
            </g>
          </g>
        }
      />
    );
  },

  // S5: "You." — Pip in crosshairs
  pip_in_crosshairs: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.52, 'air');
    const spin = easeOut(clamp(p / 0.7)) * 90 + t * 0.6;
    const rPulse = 108 + Math.sin(t / 7) * 6;
    return (
      <LayeredSet
        props={pr}
        kind="radarStage"
        opts={{ accent: PALETTE.red, seed: 5 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <Glow x={0} y={0} r={175} kind="red" o={0.32} />
            <g transform={`rotate(${spin})`}>
              <circle cx={0} cy={0} r={rPulse} fill="none" stroke={PALETTE.red} strokeWidth={4} strokeDasharray="40 20" />
              <circle cx={0} cy={0} r={66} fill="none" stroke={PALETTE.gold} strokeWidth={3} />
            </g>
            {[0, 90, 180, 270].map((a) => (
              <line key={a} x1={0} y1={-132} x2={0} y2={-82} stroke={PALETTE.red} strokeWidth={4.5} transform={`rotate(${a})`} strokeLinecap="round" />
            ))}
            <BrandChip x={0} y={144} t={t - 5} text="TARGET LOCK" color={PALETTE.red} />
          </g>
        }
      />
    );
  },

  // S6: "It gives you a head start."
  head_start_whistle: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.58, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="dawnClearing"
        opts={{ sunX: 0.78, seed: 6 }}
        mid={
          <g>
            <WhistleGraphic x={x} y={y} scale={s * 1.15} t={t} />
            <BrandChip x={x} y={y + 115} t={t - 6} text="HEAD START" color={PALETTE.gold} />
          </g>
        }
      />
    );
  },

  // S7: "Sixty seconds. Then it runs." (also Short S2)
  sixty_second_clock: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.64, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="moonForest"
        opts={{ moonX: 0.22, seed: 7 }}
        mid={
          <g>
            <DeerSilhouette x={W * 0.84} y={ground} scale={0.75} facing={-1} t={t} pose="alert" eyeColor="amber" />
            <ClockGauge x={x} y={y} scale={s * 1.18} t={t} p={p} n={60} from={60} label="HEAD START" />
          </g>
        }
      />
    );
  },

  // S8: "So here is the only question."
  question_in_forest: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.28, 'air');
    const pop = backOut(clamp(t / 8));
    return (
      <LayeredSet
        props={pr}
        kind="duskAlarm"
        opts={{ sunX: 0.72, redAlarm: 0.25, seed: 8 }}
        mid={
          <g transform={`translate(${x} ${y + Math.sin(t / 11) * 5}) scale(${s * pop})`}>
            <Glow x={0} y={0} r={160} kind="warm" o={0.45} />
            <circle cx={0} cy={0} r={88} fill="#160F28" stroke={OUTLINE} strokeWidth={4} />
            <circle cx={0} cy={0} r={76} fill="none" stroke={PALETTE.gold} strokeWidth={3} strokeDasharray="12 10" />
            <text y={36} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={114} fill={PALETTE.gold} stroke={OUTLINE} strokeWidth={5} paintOrder="stroke">
              ?
            </text>
          </g>
        }
      />
    );
  },

  // S9: "How long do you actually last?"
  pip_sprinting_away: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.34, 'air');
    const prog = easeOut(clamp(p / 0.8));
    return (
      <LayeredSet
        props={pr}
        kind="starMeadow"
        opts={{ seed: 9 }}
        mid={
          <g>
            <SpeedLines t={t} W={W} H={H} seed={19} color={PALETTE.cyan} o={0.3} />
            <g transform={`translate(${x} ${y}) scale(${s})`}>
              <path d="M -160 60 Q -20 -40 160 60" fill="none" stroke={PALETTE.cyan} strokeWidth={4} strokeDasharray="12 10" />
              <circle cx={lerp(-160, 160, prog)} cy={60 - Math.sin(prog * Math.PI) * 52} r={12} fill={PALETTE.gold} stroke={OUTLINE} strokeWidth={3} />
              <ClockGauge x={0} y={-20} scale={0.88} t={t} p={p} from={0} n={100} label="SURVIVAL" />
            </g>
          </g>
        }
      />
    );
  },

  // S10: "Not in a film. In real numbers."
  real_numbers_board: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.4, 'air');
    const v1 = Math.round(lerp(0, 20, easeOut(clamp(p / 0.65))));
    const v2 = Math.round(lerp(0, 50, easeOut(clamp(p / 0.75))));
    const v3 = Math.round(lerp(0, 90, easeOut(clamp(p / 0.85))));
    return (
      <LayeredSet
        props={pr}
        kind="navySpeed"
        opts={{ seed: 10 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s * backOut(clamp(t / 7))})`}>
            <rect x={-165} y={-125} width={330} height={250} rx={18} fill="#0D1226" stroke={OUTLINE} strokeWidth={4} />
            <rect x={-157} y={-117} width={314} height={234} rx={14} fill="none" stroke={PALETTE.cyan} strokeWidth={2.5} opacity={0.65} />
            <text y={-80} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.cream} letterSpacing={2.5}>
              REAL TELEMETRY
            </text>
            {[
              { dy: -28, lbl: 'HUMAN', val: `${v1} KM/H`, col: PALETTE.cyan },
              { dy: 24, lbl: 'DEER', val: `${v2} KM/H`, col: PALETTE.orange },
              { dy: 76, lbl: 'SCENT', val: `${v3} M`, col: PALETTE.gold },
            ].map((row) => (
              <g key={row.lbl} transform={`translate(0 ${row.dy})`}>
                <text x={-125} y={0} fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.cream}>{row.lbl}</text>
                <text x={125} y={0} textAnchor="end" fontFamily={FONTS.ui} fontWeight={700} fontSize={26} fill={row.col}>{row.val}</text>
                <line x1={-125} y1={12} x2={125} y2={12} stroke="#1F2B47" strokeWidth={3} />
              </g>
            ))}
          </g>
        }
      />
    );
  },

  // S11: "Speed. Senses. Jumping. Endurance."
  four_stat_cards: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.46, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="radarStage"
        opts={{ accent: PALETTE.gold, seed: 11 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s * 0.86})`}>
            <StatCard x={-135} y={-70} w={230} h={108} t={t} delay={1} title="TEST 1" value="SPEED" accent={PALETTE.cyan} />
            <StatCard x={135} y={-70} w={230} h={108} t={t} delay={5} title="TEST 2" value="SENSES" accent={PALETTE.gold} />
            <StatCard x={-135} y={64} w={230} h={108} t={t} delay={9} title="TEST 3" value="JUMP" accent={PALETTE.orange} />
            <StatCard x={135} y={64} w={230} h={108} t={t} delay={13} title="TEST 4" value="STAMINA" accent={PALETTE.green} />
          </g>
        }
      />
    );
  },

  // S12: "Every escape you would try, tested."
  escape_routes_map: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.52, 'air');
    const prog = easeOut(clamp(p / 0.75));
    return (
      <LayeredSet
        props={pr}
        kind="dawnClearing"
        opts={{ sunX: 0.28, seed: 12 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <rect x={-165} y={-120} width={330} height={240} rx={18} fill="#101829" stroke={OUTLINE} strokeWidth={4} />
            <text y={-84} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.gold} letterSpacing={2.5}>
              ESCAPE ROUTES
            </text>
            {[
              { dy: -36, lbl: 'SPRINT', col: PALETTE.cyan },
              { dy: 2, lbl: 'BUSHES', col: PALETTE.green },
              { dy: 40, lbl: 'FENCE', col: PALETTE.orange },
              { dy: 78, lbl: 'ZIGZAG', col: PALETTE.gold },
            ].map((r, i) => (
              <g key={r.lbl} transform={`translate(0 ${r.dy})`}>
                <line x1={-120} y1={0} x2={lerp(-120, 48, clamp(prog * 1.4 - i * 0.15))} y2={0} stroke={r.col} strokeWidth={5} strokeDasharray="10 8" strokeLinecap="round" />
                <text x={70} y={6} fontFamily={FONTS.ui} fontWeight={700} fontSize={18} fill={r.col}>{r.lbl}</text>
              </g>
            ))}
          </g>
        }
      />
    );
  },

  // S13: "The whistle blows. You run."
  whistle_blow_start: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.58, 'air');
    const tapeGap = easeOut(clamp(p / 0.5)) * 48;
    return (
      <LayeredSet
        props={pr}
        kind="moonForest"
        opts={{ moonX: 0.25, seed: 13 }}
        mid={
          <g>
            <SpeedLines t={t} W={W} H={H} seed={31} color={PALETTE.gold} o={0.35} />
            <WhistleGraphic x={x} y={y - 36} scale={s} t={t} />
            <g transform={`translate(${x} ${y + 84}) scale(${s})`}>
              <line x1={-140} y1={0} x2={-14 - tapeGap} y2={tapeGap * 0.35} stroke={PALETTE.green} strokeWidth={8} strokeLinecap="round" />
              <line x1={140} y1={0} x2={14 + tapeGap} y2={-tapeGap * 0.35} stroke={PALETTE.green} strokeWidth={8} strokeLinecap="round" />
            </g>
          </g>
        }
      />
    );
  },

  // S14: "Sixty seconds, all yours."
  sixty_seconds_yours: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.64, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="duskAlarm"
        opts={{ sunX: 0.22, redAlarm: 0.12, seed: 14 }}
        mid={<ClockGauge x={x} y={y} scale={s * 1.15} t={t} p={p} from={60} n={45} label="ALL YOURS" />}
      />
    );
  },

  // S15: "Run like your life depends on it."
  pip_full_sprint: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.28, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="starMeadow"
        opts={{ seed: 15 }}
        mid={
          <g>
            <SpeedLines t={t} W={W} H={H} seed={55} n={18} color={PALETTE.orange} o={0.42} />
            <g transform={`translate(${x} ${y}) scale(${s})`}>
              <path d="M -150 65 L 150 65" stroke={PALETTE.gold} strokeWidth={4} strokeDasharray="16 12" />
              {[0, 1, 2].map((i) => {
                const ph = (t / 18 + i / 3) % 1;
                return <circle key={i} cx={lerp(130, -130, ph)} cy={52 - Math.sin(ph * Math.PI) * 18} r={14 * (1 - ph * 0.6)} fill="#8CC6CE" opacity={(1 - ph) * 0.55} />;
              })}
              <BrandChip x={0} y={-20} t={t} text="FULL SPRINT" color={PALETTE.orange} />
            </g>
          </g>
        }
      />
    );
  },

  // S16: "Because in this build, it does."
  deer_waiting_calm: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.34, 'ground');
    return (
      <LayeredSet
        props={pr}
        kind="navySpeed"
        opts={{ seed: 16 }}
        mid={
          <g>
            <DeerSilhouette x={x} y={y} scale={s * 1.15} facing={-1} t={t} pose="alert" eyeColor="amber" label="WAITING" />
          </g>
        }
      />
    );
  },

  // S17: "A fit human holds about twenty." (also Short S4)
  human_speedometer: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.44, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="radarStage"
        opts={{ accent: PALETTE.cyan, seed: 17 }}
        mid={<SpeedoDial x={x} y={y} scale={s * 1.22} t={t} p={p} n={20} max={70} label="FIT HUMAN" />}
      />
    );
  },

  // S18: "Kilometres per hour, if you are lucky."
  lucky_runner_track: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.46, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="dawnClearing"
        opts={{ sunX: 0.75, seed: 18 }}
        mid={
          <g>
            {/* Track lanes along the ground */}
            <line x1={-W * 0.2} y1={ground + 24} x2={W * 1.2} y2={ground + 24} stroke={RIM_PALE} strokeWidth={3} opacity={0.45} strokeDasharray="34 22" />
            <line x1={-W * 0.2} y1={ground + 64} x2={W * 1.2} y2={ground + 64} stroke={PALETTE.gold} strokeWidth={3} opacity={0.45} />
            <StatCard x={x} y={y} t={t} title="BEST CASE" value={`${Math.round(lerp(12, 20, easeOut(clamp(p / 0.6))))} KM/H`} accent={PALETTE.cyan} />
          </g>
        }
      />
    );
  },

  // S19: "Most people manage far less than that."
  tired_runner_slowing: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.52, 'air');
    const drop = Math.round(lerp(20, 14, easeInOut(clamp(p / 0.7))));
    return (
      <LayeredSet
        props={pr}
        kind="moonForest"
        opts={{ moonX: 0.25, seed: 19 }}
        mid={<SpeedoDial x={x} y={y} scale={s * 1.15} t={t} p={p} n={drop} max={70} label="REAL PACE" />}
      />
    );
  },

  // S20: "In sixty seconds you cover ground."
  distance_counter_rising: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.58, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="duskAlarm"
        opts={{ sunX: 0.24, redAlarm: 0.15, seed: 20 }}
        mid={
          <g transform={`scale(1)`}>
            <g transform={`translate(${x} ${y}) scale(${s * 1.12})`}>
              <WorldCounterBadge x={0} y={0} t={t} p={p} from={0} to={333} unit="M" label="DISTANCE IN 60S" color={PALETTE.gold} />
            </g>
          </g>
        }
      />
    );
  },

  // S21: "About three hundred thirty three metres."
  three_hundred_metres_ruler: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.64, 'air');
    const fillW = lerp(0, 290, easeOut(clamp(p / 0.7)));
    return (
      <LayeredSet
        props={pr}
        kind="starMeadow"
        opts={{ seed: 21 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <rect x={-165} y={-54} width={330} height={108} rx={16} fill="#0F1C2E" stroke={OUTLINE} strokeWidth={4} />
            <rect x={-145} y={8} width={290} height={16} rx={8} fill="#1E354A" />
            <rect x={-145} y={8} width={fillW} height={16} rx={8} fill={PALETTE.gold} />
            {[0, 1, 2, 3, 4].map((i) => (
              <line key={i} x1={-145 + i * 72.5} y1={-6} x2={-145 + i * 72.5} y2={8} stroke={RIM_PALE} strokeWidth={2.5} />
            ))}
            <text y={-18} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={28} fill={PALETTE.gold}>
              {Math.round(lerp(0, 333, easeOut(clamp(p / 0.7))))} M
            </text>
            <text y={44} textAnchor="middle" fontFamily={FONTS.ui} fontSize={15} fill={PALETTE.cream}>
              0 M ——————————— 333 M
            </text>
          </g>
        }
      />
    );
  },

  // S22: "That feels like safety. It is not."
  false_safety_meadow: (pr: SetProps) => {
    const { W, H, ground, t } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.28, 'ground');
    return (
      <LayeredSet
        props={pr}
        kind="navySpeed"
        opts={{ farEyes: true, seed: 22 }}
        mid={
          <g>
            {/* Warm deceptively cozy lantern circle */}
            <Cone d={`M ${x - 20} ${y - 260} L ${x + 20} ${y - 260} L ${x + 150} ${y} L ${x - 150} ${y} Z`} o={0.28} />
            <g transform={`translate(${x} ${y}) scale(${s})`}>
              <rect x={-6} y={-240} width={12} height={240} fill="#2E263D" stroke={OUTLINE} strokeWidth={3.5} />
              <circle cx={0} cy={-244} r={16} fill={PALETTE.gold} stroke={OUTLINE} strokeWidth={3.5} />
              <Glow x={0} y={-244} r={120} kind="warm" o={0.6} />
            </g>
            {/* Red eyes hiding just behind the light */}
            <DeerSilhouette x={x + 115} y={y} scale={s * 0.85} facing={-1} t={t} pose="stalk" eyeColor="red" />
          </g>
        }
      />
    );
  },

  // S23: "Behind you, something stretches its legs."
  deer_stretching_legs: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.34, 'air');
    const flex = Math.sin(t * 0.16) * 8;
    const coil = easeInOut(clamp(p / 0.6));
    return (
      <LayeredSet
        props={pr}
        kind="radarStage"
        opts={{ accent: PALETTE.orange, seed: 23 }}
        mid={
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <Glow x={0} y={0} r={165} kind="warm" o={0.3} />
            <circle cx={0} cy={0} r={108} fill="#110E22" stroke={OUTLINE} strokeWidth={4} />
            {/* Stylized coiled deer hind leg spring diagram */}
            <path
              d={`M -32 -56 L 24 ${-10 + flex * 0.4} L -18 ${32 - coil * 8} L 18 76`}
              fill="none"
              stroke={OUTLINE}
              strokeWidth={18}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={`M -32 -56 L 24 ${-10 + flex * 0.4} L -18 ${32 - coil * 8} L 18 76`}
              fill="none"
              stroke={PALETTE.orange}
              strokeWidth={9}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <BrandChip x={0} y={128} t={t - 4} text="COILED POWER" color={PALETTE.orange} />
          </g>
        }
      />
    );
  },

  // S24: "Your minute is almost gone."
  minute_almost_gone: (pr: SetProps) => {
    const { W, H, ground, t, p } = pr;
    const { x, y, s } = heroPos(W, H, ground, 0.4, 'air');
    return (
      <LayeredSet
        props={pr}
        kind="dawnClearing"
        opts={{ sunX: 0.78, seed: 24 }}
        mid={<ClockGauge x={x} y={y} scale={s * 1.15} t={t} p={p} from={10} n={1} urgent label="FINAL SECONDS" />}
      />
    );
  },
};
