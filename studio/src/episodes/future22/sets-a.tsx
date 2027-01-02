// Chapters 0, 1, and 2 sets (S1..S36) for Future22.
import React from 'react';
import { clamp, lerp, easeInOut, easeOut, backOut } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { BrandChip, BrandLabel, PALETTE, FONTS } from '../../brand';
import type { SetProps } from './render';
import { ShipVisual, ClockVisual, CalendarVisual, EarthVisual, DogVisual, TicketVisual } from './props';
import {
  C, layoutFor, makeSet, DoorwayTwinVisual, GaugeVisual, CounterCard, CurveBoard, WaveMonitor,
} from './sets-kit';

export const SETS_A: Record<string, React.FC<SetProps>> = {
  // ---------------------------------------------------------------- Ch 0: THE TICKET (S1..S12)
  pip_steps_home_aged_twin: makeSet('navy', 'dust', ({ t, p, W, H, ground, id }) => {
    const { vert, k } = layoutFor(W, H, ground, 'right');
    const ringX = vert ? W * 0.5 : W * 0.56;
    const ringY = vert ? H * 0.43 : H * 0.47;
    const doorX = vert ? W * 0.79 : W * 0.8;
    const shipX = vert ? W * 0.28 : W * 0.2;
    const shipY = vert ? H * 0.33 : H * 0.32;
    return (
      <g>
        {/* Giant concentric cyan & gold clock rings behind Pip & aged twin */}
        <g transform={`translate(${ringX} ${ringY}) scale(${k})`}>
          <Glow x={0} y={0} r={330} kind="cool" o={0.34} />
          <circle r={245} fill="none" stroke={C.cyan} strokeWidth={5} opacity={0.36} strokeDasharray="24 12" transform={`rotate(${t * 0.25})`} />
          <circle r={195} fill="none" stroke={C.gold} strokeWidth={4} opacity={0.44} transform={`rotate(${-t * 0.32})`} />
          <circle r={145} fill="none" stroke={C.cyan} strokeWidth={2.5} opacity={0.28} />
          <line x1={0} y1={0} x2={0} y2={-165} transform={`rotate(${t * 0.5})`} stroke={C.cyan} strokeWidth={5} strokeLinecap="round" opacity={0.55} />
          <line x1={0} y1={0} x2={0} y2={-130} transform={`rotate(${t * 3.8})`} stroke={C.gold} strokeWidth={4} strokeLinecap="round" opacity={0.7} />
        </g>
        <g transform={`translate(${shipX} ${shipY}) scale(${k * 0.78})`}>
          <ShipVisual t={t} p={p} id={`${id}ship`} angle={-16} burn={0.7} />
        </g>
        <DoorwayTwinVisual t={t} x={doorX} ground={ground} k={k * (vert ? 0.84 : 1.04)} aged />
        <BrandChip x={ringX} y={vert ? ringY + 185 * k : ground - 365 * k} t={t} text="1 YR -> ? YRS" color={PALETTE.cyan} />
      </g>
    );
  }),

  one_year_deal_ticket: makeSet('earth', 'stars', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k * 1.15})`}>
        <circle r={178} fill="none" stroke={C.cyan} strokeWidth={3} strokeDasharray="14 10" opacity={0.45} transform={`rotate(${t * 0.3})`} />
        <TicketVisual t={t} label="1 YEAR DEAL" />
        <BrandChip x={0} y={115} t={t} text="RETURN: 1.0 YR" color={PALETTE.gold} />
      </g>
    );
  }),

  ship_clock_twin_triptych: makeSet('dusk', 'leaves', ({ t, p, W, H, ground, id }) => {
    const { vert, k } = layoutFor(W, H, ground, 'right');
    const items = [
      { label: 'YOUR SHIP', dx: vert ? -270 : -195, col: PALETTE.cyan },
      { label: 'YOUR CLOCK', dx: 0, col: PALETTE.gold },
      { label: 'YOUR TWIN', dx: vert ? 270 : 195, col: PALETTE.orange },
    ];
    const cx = vert ? W * 0.5 : W * 0.73;
    const cy = vert ? H * 0.43 : H * 0.48;
    const sc = vert ? k * 0.92 : k * 0.72;
    return (
      <g transform={`translate(${cx} ${cy}) scale(${sc})`}>
        {items.map((it, i) => {
          const pop = backOut(clamp((t - i * 8) / 10));
          return (
            <g key={it.label} transform={`translate(${it.dx} 0) scale(${pop})`}>
              <rect x={-82} y={-130} width={164} height={260} rx={16} fill="#130F2A" stroke={C.ink} strokeWidth={4} />
              <rect x={-74} y={-122} width={148} height={244} rx={12} fill="none" stroke={it.col} strokeWidth={2.5} opacity={0.75} />
              <g transform="translate(0 -15) scale(0.62)">
                {i === 0 ? <ShipVisual t={t} p={p} id={`${id}s`} angle={-10} burn={0.8} /> : null}
                {i === 1 ? <ClockVisual t={t} p={p} accent={C.gold} speed={1} /> : null}
                {i === 2 ? <DoorwayTwinVisual t={t} x={0} ground={95} k={0.72} /> : null}
              </g>
              <BrandLabel x={0} y={102} t={t - i * 8} text={it.label} size={18} color={it.col} />
            </g>
          );
        })}
      </g>
    );
  }),

  launch_pad_goodbye: makeSet('cabin', 'bokeh', ({ t, p, W, H, ground, id }) => {
    const { vert, k, gx } = layoutFor(W, H, ground, 'left');
    const padX = vert ? W * 0.5 : gx;
    const padY = vert ? H * 0.54 : ground;
    const armAngle = lerp(0, -34, easeOut(clamp(p * 1.4)));
    return (
      <g transform={`translate(${padX} ${padY}) scale(${k * (vert ? 0.92 : 1)})`}>
        <Glow x={0} y={-210} r={240} kind="warm" o={0.45} />
        {/* Launch gantry tower */}
        <rect x={-135} y={-410} width={52} height={410} fill="#1E2440" stroke={C.ink} strokeWidth={4} />
        {[-360, -290, -220, -150, -80].map((yy, i) => (
          <line key={i} x1={-135} y1={yy} x2={-83} y2={yy + 50} stroke={C.amber} strokeWidth={3} opacity={0.55} />
        ))}
        {/* Retracting service arm */}
        <line x1={-83} y1={-270} x2={-10} y2={-270} transform={`rotate(${armAngle} -83 -270)`} stroke={C.gold} strokeWidth={10} strokeLinecap="round" />
        {/* Upright starship ready on pad */}
        <g transform="translate(24 -185) scale(1.15)">
          <ShipVisual t={t} p={p} id={`${id}pad`} angle={-90} burn={0.5 + 0.5 * easeInOut(p)} />
        </g>
        <rect x={-155} y={-18} width={280} height={20} rx={5} fill="#2A304E" stroke={C.ink} strokeWidth={4} />
        <circle cx={-110} cy={-425} r={9} fill={C.red} opacity={0.4 + 0.6 * Math.abs(Math.sin(t / 7))} />
      </g>
    );
  }),

  family_waving_launch: makeSet('rings', 'bokeh', ({ t, W, H, ground }) => {
    const { vert, k, hx, hy } = layoutFor(W, H, ground, 'left');
    const waveRot = Math.sin(t / 4.5) * 18;
    const heights = [140, 165, 112];
    return (
      <g transform={`translate(${hx} ${vert ? hy + 40 : ground - 10}) scale(${k})`}>
        <Glow x={0} y={-170} r={220} kind="warm" o={0.36} />
        <rect x={-165} y={-88} width={330} height={14} rx={4} fill="#282348" stroke={C.ink} strokeWidth={3.5} />
        <line x1={-150} y1={-88} x2={-150} y2={0} stroke={C.ink} strokeWidth={6} />
        <line x1={150} y1={-88} x2={150} y2={0} stroke={C.ink} strokeWidth={6} />
        {/* Abstracted faceless observation-deck silhouettes waving */}
        {[-78, 0, 74].map((fx, i) => (
          <g key={i} transform={`translate(${fx} 0)`}>
            <path d={`M -20 0 L -16 ${-heights[i]} C -16 ${-heights[i] - 18} 16 ${-heights[i] - 18} 16 ${-heights[i]} L 20 0 Z`} fill="#17142C" stroke={C.ink} strokeWidth={3.5} />
            <circle cx={0} cy={-heights[i] - 24} r={14} fill="#17142C" stroke={C.ink} strokeWidth={3} />
            <line x1={12} y1={-heights[i] + 10} x2={34} y2={-heights[i] - 34} transform={`rotate(${waveRot * (i % 2 ? -1 : 1)} 12 ${-heights[i] + 10})`} stroke="#17142C" strokeWidth={11} strokeLinecap="round" />
          </g>
        ))}
        <BrandChip x={0} y={-230} t={t} text="0.0 YRS PASSED" color={PALETTE.gold} />
      </g>
    );
  }),

  dog_waiting_by_door: makeSet('dawn', 'streaks', ({ t, W, H, ground }) => {
    const { vert, k } = layoutFor(W, H, ground, 'left');
    const baseX = vert ? W * 0.23 : W * 0.22;
    const baseY = vert ? H * 0.52 : ground;
    return (
      <g transform={`translate(${baseX} ${baseY}) scale(${k * (vert ? 0.92 : 1)})`}>
        <DoorwayTwinVisual t={t} x={-45} ground={0} k={0.9} empty />
        <g transform="translate(86 -38) scale(1.15)">
          <DogVisual t={t} facing={-1} />
        </g>
        <BrandChip x={25} y={-295} t={t} text="STILL WAITING" color={PALETTE.gold} />
      </g>
    );
  }),

  engines_light_earth_shrinks: makeSet('navy', 'streaks', ({ t, p, W, H, ground, id }) => {
    const { vert, k, hx, hy } = layoutFor(W, H, ground, 'left');
    const shrink = lerp(1.05, 0.28, easeInOut(p));
    const shipMove = easeOut(p) * 55;
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <g transform={`translate(${-75} ${45})`}>
          <EarthVisual t={t} id={`${id}er`} r={92} shrink={shrink} />
        </g>
        <g transform={`translate(${55 + shipMove} ${-45 - shipMove * 0.7})`}>
          <ShipVisual t={t} p={p} id={`${id}sh`} angle={-34} burn={1.35} />
        </g>
        <BrandChip x={-20} y={155} t={t} text={`${Math.round(lerp(120, 420000, easeOut(p)))} KM`} color={PALETTE.cyan} />
      </g>
    );
  }),

  year_calendar_starts: makeSet('earth', 'stars', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    const mo = Math.min(12, Math.max(1, Math.floor(easeOut(p) * 12) + 1));
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k * 1.12})`}>
        <Glow x={0} y={0} r={190} kind="cool" o={0.35} />
        <circle r={138} fill="none" stroke={C.cyan} strokeWidth={4} strokeDasharray={`${easeOut(p) * 860} 900`} />
        <CalendarVisual t={t} p={p} yearLabel={`MONTH ${String(mo).padStart(2, '0')}`} pages={5} />
      </g>
    );
  }),

  catch_nobody_priced: makeSet('dusk', 'leaves', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    const tilt = Math.sin(t / 14) * 4 - 8;
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k * 1.05})`}>
        <Glow x={0} y={0} r={200} kind="red" o={0.38} />
        <g transform={`rotate(${tilt})`}>
          <line x1={-145} y1={0} x2={145} y2={0} stroke={C.gold} strokeWidth={7} strokeLinecap="round" />
          <TicketVisual t={t} label="1 YEAR?" stamp="UNPRICED" cracked />
        </g>
      </g>
    );
  }),

  two_clocks_diverging: makeSet('cabin', 'bokeh', ({ t, p, W, H, ground }) => {
    const { vert, k } = layoutFor(W, H, ground, 'right');
    const cx = vert ? W * 0.5 : W * 0.74;
    const cy = vert ? H * 0.43 : H * 0.49;
    const earthYr = (1 + easeOut(p) * 21.4).toFixed(1);
    return (
      <g transform={`translate(${cx} ${cy}) scale(${k * (vert ? 0.96 : 0.88)})`}>
        <path d="M -130 0 Q 0 -75 130 0" fill="none" stroke={C.cyan} strokeWidth={3.5} strokeDasharray="8 8" opacity={0.6} />
        <g transform="translate(-128 0)">
          <ClockVisual t={t} p={p} r={74} speed={0.75} accent={C.cyan} label="SHIP" countText="1.0 YR" />
        </g>
        <g transform="translate(128 0)">
          <ClockVisual t={t} p={p} r={74} speed={4.4} accent={C.gold} label="EARTH" countText="? YRS" />
        </g>
      </g>
    );
  }),

  clocks_far_apart: makeSet('rings', 'bokeh', ({ t, p, W, H, ground }) => {
    const { vert, k } = layoutFor(W, H, ground, 'right');
    const cx = vert ? W * 0.5 : W * 0.72;
    const cy = vert ? H * 0.44 : H * 0.5;
    const split = lerp(90, 178, easeOut(clamp(p * 1.3)));
    return (
      <g transform={`translate(${cx} ${cy}) scale(${k * 0.84})`}>
        <path d={`M ${-split} 0 Q 0 ${Math.sin(t / 5) * 22} ${split} 0`} fill="none" stroke={C.red} strokeWidth={4} strokeDasharray="10 8" />
        <g transform={`translate(${-split} 0)`}>
          <ClockVisual t={t} p={p} r={66} speed={0.7} accent={C.cyan} countText="1.0 YR" />
        </g>
        <g transform={`translate(${split} 0)`}>
          <ClockVisual t={t} p={p} r={66} speed={4.8} accent={C.red} countText="? YRS" cracked />
        </g>
      </g>
    );
  }),

  how_many_years_lost: makeSet('dawn', 'streaks', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <circle r={175} fill="none" stroke={C.gold} strokeWidth={3.5} strokeDasharray="12 10" opacity={0.45} transform={`rotate(${-t * 0.35})`} />
        <CounterCard t={t} p={p} x={0} y={0} k={1} from={0} to={9.9} suffix="+ YRS" label="TIME LOST" color={C.red} />
      </g>
    );
  }),

  // ---------------------------------------------------------------- Ch 1: ONE YEAR (S13..S24)
  trip_itself_starfield: makeSet('navy', 'dust', ({ t, p, W, H, ground, id }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    const sx = lerp(-110, 110, easeInOut(p));
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <path d="M -170 40 Q 0 -30 170 -50" fill="none" stroke={C.cyan} strokeWidth={4} strokeDasharray="10 8" opacity={0.6} />
        <g transform={`translate(${sx} ${-sx * 0.25})`}>
          <ShipVisual t={t} p={p} id={`${id}s`} angle={-14} burn={1.1} />
        </g>
        <BrandChip x={0} y={118} t={t} text={`PHASE ${(p).toFixed(2)} YR`} color={PALETTE.cyan} />
      </g>
    );
  }),

  six_months_out_back: makeSet('earth', 'stars', ({ t, p, W, H, ground, id }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    const outPhase = p < 0.5;
    const u = outPhase ? p * 2 : (p - 0.5) * 2;
    const sx = outPhase ? lerp(-145, 145, easeInOut(u)) : lerp(145, -145, easeInOut(u));
    const sy = outPhase ? -48 * Math.sin(u * Math.PI) : 48 * Math.sin(u * Math.PI);
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <path d="M -145 0 Q 0 -92 145 0" fill="none" stroke={C.cyan} strokeWidth={4.5} />
        <path d="M 145 0 Q 0 92 -145 0" fill="none" stroke={C.amber} strokeWidth={4.5} />
        <circle cx={-145} cy={0} r={16} fill="#1E5EA8" stroke={C.ink} strokeWidth={3.5} />
        <circle cx={145} cy={0} r={12} fill={C.gold} stroke={C.ink} strokeWidth={3.5} />
        <g transform={`translate(${sx} ${sy}) scale(0.45)`}>
          <ShipVisual t={t} p={p} id={`${id}m`} angle={outPhase ? 0 : 180} burn={0.9} />
        </g>
        <BrandChip x={0} y={-95} t={t} text="6 MO OUT" color={PALETTE.cyan} />
        <BrandChip x={0} y={95} t={t} text="6 MO BACK" color={PALETTE.gold} />
      </g>
    );
  }),

  whole_plan_route_map: makeSet('dusk', 'leaves', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    const prog = easeOut(clamp(p * 1.4));
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <rect x={-185} y={-125} width={370} height={250} rx={18} fill="#120F28" stroke={C.ink} strokeWidth={4.5} />
        <line x1={-130} y1={0} x2={130} y2={0} stroke={C.cyan} strokeWidth={5} strokeDasharray={`${prog * 270} 280`} />
        <circle cx={-130} cy={0} r={22} fill="#1E5EA8" stroke={C.ink} strokeWidth={3.5} />
        <polygon points="130,-16 146,0 130,16 114,0" fill={C.gold} stroke={C.ink} strokeWidth={3} />
        <BrandLabel x={-130} y={54} t={t} text="EARTH" size={18} color={PALETTE.sky} />
        <BrandLabel x={125} y={54} t={t} text="TURN" size={18} color={PALETTE.gold} />
        <BrandChip x={0} y={-76} t={t} text="PLAN: 1.0 YR" color={PALETTE.cyan} />
      </g>
    );
  }),

  ship_daily_routine: makeSet('cabin', 'bokeh', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    const labels = ['SLEEP', 'EAT', 'EXERCISE'];
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        {[-120, 0, 120].map((dx, i) => {
          const pop = backOut(clamp((t - i * 8) / 9));
          return (
            <g key={i} transform={`translate(${dx} 0) scale(${pop})`}>
              <rect x={-50} y={-88} width={100} height={176} rx={14} fill="#161A38" stroke={C.ink} strokeWidth={4} />
              <rect x={-42} y={-80} width={84} height={160} rx={10} fill="none" stroke={i === 1 ? C.amber : C.cyan} strokeWidth={2.5} />
              {i === 0 ? <path d="M -26 6 Q -8 -18 12 -4 T 26 6" fill="none" stroke={C.cyan} strokeWidth={5} strokeLinecap="round" /> : null}
              {i === 1 ? (
                <g>
                  <rect x={-16} y={-14} width={32} height={30} rx={5} fill={C.amber} stroke={C.ink} strokeWidth={3} />
                  <path d={`M -4 -22 Q ${Math.sin(t / 6) * 6} -36 0 -46`} stroke={C.cream} strokeWidth={3} fill="none" />
                </g>
              ) : null}
              {i === 2 ? <circle cy={-4} r={22} fill="none" stroke={C.teal} strokeWidth={6} strokeDasharray="18 8" transform={`rotate(${t * 3})`} /> : null}
              <BrandLabel x={0} y={56} t={t} text={labels[i]} size={15} color={PALETTE.cream} />
            </g>
          );
        })}
      </g>
    );
  }),

  birthday_without_cake: makeSet('rings', 'bokeh', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    const flicker = 1 + 0.14 * Math.sin(t * 0.7);
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <Glow x={0} y={-40} r={170} kind="warm" o={0.45} />
        <rect x={-72} y={10} width={144} height={68} rx={12} fill="#25294A" stroke={C.ink} strokeWidth={4} />
        <rect x={-10} y={-52} width={20} height={62} rx={4} fill={C.cream} stroke={C.ink} strokeWidth={3.5} />
        <path d={`M 0 ${-54 - 28 * flicker} C 12 -68 10 -54 0 -54 C -10 -54 -12 -68 0 ${-54 - 28 * flicker} Z`} fill={C.gold} stroke={C.ink} strokeWidth={2.5} />
        <BrandChip x={0} y={118} t={t} text="DAY 365" color={PALETTE.cyan} />
      </g>
    );
  }),

  watch_ticking_normally: makeSet('dawn', 'streaks', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k * 1.1})`}>
        <rect x={-36} y={-155} width={72} height={310} rx={12} fill="#241F3D" stroke={C.ink} strokeWidth={4} />
        <ClockVisual t={t} p={p} r={86} speed={1} accent={C.cyan} countText="1S = 1S" />
      </g>
    );
  }),

  heartbeat_monitor_ship: makeSet('navy', 'dust', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return <WaveMonitor t={t} x={hx} y={hy} k={k * 1.05} label="60 BPM NORMAL" color={C.gold} bpm />;
  }),

  nothing_feels_strange: makeSet('earth', 'stars', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    const sway = Math.sin(t / 20) * 1.2;
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <Glow x={0} y={0} r={190} kind="cool" o={0.38} />
        <circle r={126} fill="#121028" stroke={C.ink} strokeWidth={4.5} />
        <line x1={-95} y1={0} x2={95} y2={0} stroke={C.cyan} strokeWidth={4} />
        <g transform={`rotate(${sway} 0 -80)`}>
          <line x1={0} y1={-80} x2={0} y2={58} stroke={C.cream} strokeWidth={4} />
          <polygon points="0,78 -14,52 14,52" fill={C.gold} stroke={C.ink} strokeWidth={3} />
        </g>
        <BrandChip x={0} y={156} t={t} text="RATE: 1.00x" color={PALETTE.cyan} />
      </g>
    );
  }),

  first_trap_reveal: makeSet('dusk', 'leaves', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    const jaw = lerp(42, 0, backOut(clamp(p * 1.5)));
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <Glow x={0} y={0} r={200} kind="red" o={0.45} />
        <circle r={88} fill="#14112B" stroke={C.cyan} strokeWidth={4} />
        <BrandLabel x={0} y={10} t={t} text="1.00x" size={32} color={PALETTE.cyan} />
        {/* Red crosshair jaws snapping around the tranquil dial */}
        <path d={`M -110 ${-45 - jaw} L -110 ${-110 - jaw} L -45 ${-110 - jaw}`} fill="none" stroke={C.red} strokeWidth={8} strokeLinecap="round" />
        <path d={`M 110 ${-45 - jaw} L 110 ${-110 - jaw} L 45 ${-110 - jaw}`} fill="none" stroke={C.red} strokeWidth={8} strokeLinecap="round" />
        <path d={`M -110 ${45 + jaw} L -110 ${110 + jaw} L -45 ${110 + jaw}`} fill="none" stroke={C.red} strokeWidth={8} strokeLinecap="round" />
        <path d={`M 110 ${45 + jaw} L 110 ${110 + jaw} L 45 ${110 + jaw}`} fill="none" stroke={C.red} strokeWidth={8} strokeLinecap="round" />
        <BrandChip x={0} y={155} t={t} text="FIRST TRAP" color={PALETTE.red} />
      </g>
    );
  }),

  time_no_warning: makeSet('cabin', 'bokeh', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <rect x={-170} y={-110} width={340} height={220} rx={16} fill="#141833" stroke={C.ink} strokeWidth={4.5} />
        <circle cx={-85} cy={-35} r={22} fill={C.teal} stroke={C.ink} strokeWidth={3} />
        <circle cx={0} cy={-35} r={22} fill={C.teal} stroke={C.ink} strokeWidth={3} />
        <circle cx={85} cy={-35} r={22} fill={C.teal} stroke={C.ink} strokeWidth={3} />
        <BrandChip x={0} y={42} t={t} text="NO WARNINGS" color={PALETTE.green} />
        {/* Silent red alarm pulse behind the console */}
        <circle r={168} fill="none" stroke={C.red} strokeWidth={3} opacity={0.3 + 0.3 * Math.sin(t / 5)} strokeDasharray="8 12" />
      </g>
    );
  }),

  bill_arrives_later: makeSet('rings', 'bokeh', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    const glide = lerp(55, 0, easeOut(clamp(p * 1.3)));
    return (
      <g transform={`translate(${hx} ${hy + glide}) scale(${k})`}>
        <Glow x={0} y={0} r={195} kind="warm" o={0.42} />
        <rect x={-135} y={-88} width={270} height={176} rx={12} fill={C.cream} stroke={C.ink} strokeWidth={4.5} />
        <path d="M -135 -88 L 0 18 L 135 -88" fill="none" stroke={C.ink} strokeWidth={4} />
        <rect x={-72} y={24} width={144} height={38} rx={6} fill="#210912" stroke={C.red} strokeWidth={3.5} />
        <text y={49} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={18} fill={PALETTE.red}>
          DUE LATER
        </text>
      </g>
    );
  }),

  enormous_bill_counter: makeSet('dawn', 'streaks', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return <CounterCard t={t} p={p} x={hx} y={hy} k={k * 1.08} from={1} to={9.9} suffix="+ YRS" label="EARTH BILL" color={C.gold} />;
  }),

  // ---------------------------------------------------------------- Ch 2: THE SPEED (S25..S36)
  speed_hold_on_gauge: makeSet('navy', 'streaks', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    return <GaugeVisual t={t} p={p} x={hx} y={hy} k={k * 1.05} pct={99.9} valueText="99.9% c" subText="HOLD ON" accent={C.red} />;
  }),

  ninety_nine_point_nine: makeSet('earth', 'stars', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    const prog = easeOut(clamp(p * 1.35));
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <Glow x={0} y={0} r={220} kind="cool" o={0.48} />
        <circle r={150} fill="none" stroke={C.cyan} strokeWidth={8} strokeDasharray={`${prog * 920} 950`} transform={`rotate(${t * 1.1})`} />
        <circle r={120} fill="none" stroke={C.gold} strokeWidth={5} strokeDasharray="36 16" transform={`rotate(${-t * 1.7})`} />
        <circle r={92} fill="#120F28" stroke={C.ink} strokeWidth={4} />
        <text y={14} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={42} fill={PALETTE.gold}>
          99.9%
        </text>
      </g>
    );
  }),

  light_beam_race: makeSet('dusk', 'leaves', ({ t, p, W, H, ground, id }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    const photonX = lerp(-150, 145, easeOut(p));
    const shipX = lerp(-150, 120, easeOut(p));
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <rect x={-180} y={-105} width={360} height={210} rx={18} fill="#120E28" stroke={C.ink} strokeWidth={4} />
        <line x1={-155} y1={-36} x2={155} y2={-36} stroke="#2E2A52" strokeWidth={4} />
        <line x1={-155} y1={42} x2={155} y2={42} stroke="#2E2A52" strokeWidth={4} />
        <circle cx={photonX} cy={-36} r={14} fill={C.cream} stroke={C.gold} strokeWidth={4} />
        <Glow x={photonX} y={-36} r={65} kind="warm" o={0.7} />
        <g transform={`translate(${shipX} 42) scale(0.45)`}>
          <ShipVisual t={t} p={p} id={`${id}r`} angle={0} burn={1.2} />
        </g>
        <BrandLabel x={0} y={-68} t={t} text="LIGHT: 1.000c" size={18} color={PALETTE.gold} />
      </g>
    );
  }),

  light_crossing_space: makeSet('cabin', 'bokeh', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    const beamX = lerp(-160, 160, (p * 1.6) % 1);
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <line x1={-180} y1={0} x2={180} y2={0} stroke={C.cyan} strokeWidth={3} opacity={0.35} />
        <line x1={beamX - 85} y1={0} x2={beamX} y2={0} stroke={C.cream} strokeWidth={10} strokeLinecap="round" />
        <Glow x={beamX} y={0} r={85} kind="cool" o={0.8} />
        <BrandChip x={0} y={88} t={t} text="300,000 KM/S" color={PALETTE.cyan} />
      </g>
    );
  }),

  almost_keeping_up: makeSet('rings', 'bokeh', ({ t, p, W, H, ground, id }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    const drift = Math.sin(t / 10) * 6;
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <line x1={120} y1={-110} x2={120} y2={110} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
        <Glow x={120} y={0} r={90} kind="warm" o={0.65} />
        <g transform={`translate(${25 + drift} 0) scale(0.95)`}>
          <ShipVisual t={t} p={p} id={`${id}ak`} angle={0} burn={1.2} />
        </g>
        <BrandChip x={0} y={115} t={t} text="0.1% BEHIND LIGHT" color={PALETTE.cyan} />
      </g>
    );
  }),

  almost_heavy_lifting: makeSet('dawn', 'streaks', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    const flex = Math.sin(t / 9) * 3;
    return (
      <g transform={`translate(${hx} ${hy + 25}) scale(${k})`}>
        <polygon points="0,0 -28,55 28,55" fill={C.red} stroke={C.ink} strokeWidth={4} />
        <g transform={`rotate(${-10 + flex})`}>
          <rect x={-165} y={-12} width={330} height={20} rx={6} fill="#363B63" stroke={C.ink} strokeWidth={4} />
          <rect x={55} y={-88} width={88} height={74} rx={10} fill="#14102B" stroke={C.gold} strokeWidth={4} />
          <text x={99} y={-44} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={22} fill={PALETTE.gold}>
            +21Y
          </text>
        </g>
        <BrandChip x={0} y={96} t={t} text="0.1% FULCRUM" color={PALETTE.red} />
      </g>
    );
  }),

  ninety_percent_bend: makeSet('navy', 'dust', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return <CurveBoard t={t} p={p} x={hx} y={hy} k={k} label="90% c" peakText="2.3x" explosive={false} />;
  }),

  ninety_nine_bend_hard: makeSet('earth', 'stars', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    return <CurveBoard t={t} p={p} x={hx} y={hy} k={k} label="99% c" peakText="7.1x" explosive />;
  }),

  ninety_nine_nine_breaks: makeSet('dusk', 'leaves', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    const jolt = Math.sin(t * 1.1) * 4;
    return (
      <g transform={`translate(${jolt} 0)`}>
        <CurveBoard t={t} p={p} x={hx} y={hy} k={k} label="99.9% c" peakText="?!" explosive />
        <path d={`M ${hx - 40} ${hy - 70} L ${hx + 35} ${hy + 15} L ${hx - 15} ${hy + 75}`} stroke={C.red} strokeWidth={4} fill="none" />
      </g>
    );
  }),

  decimals_cost_years: makeSet('cabin', 'bokeh', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    const cols = [
      { tag: '.9', h: 52, yr: '2Y' },
      { tag: '.99', h: 112, yr: '7Y' },
      { tag: '.999', h: 215, yr: '?Y' },
    ];
    return (
      <g transform={`translate(${hx} ${hy + 65}) scale(${k})`}>
        {cols.map((c, i) => {
          const h = c.h * easeOut(clamp((p - i * 0.12) * 1.8));
          return (
            <g key={c.tag} transform={`translate(${(i - 1) * 105} 0)`}>
              <rect x={-32} y={-h} width={64} height={Math.max(18, h)} rx={8} fill={i === 2 ? C.red : C.gold} stroke={C.ink} strokeWidth={3.5} />
              <BrandLabel x={0} y={32} t={t} text={c.tag} size={20} color={PALETTE.cyan} />
              <BrandLabel x={0} y={-h - 14} t={t} text={c.yr} size={20} color={PALETTE.gold} />
            </g>
          );
        })}
      </g>
    );
  }),

  speed_not_free: makeSet('rings', 'bokeh', ({ t, p, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'left');
    const lvl = easeOut(clamp(p * 1.3));
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <rect x={-145} y={-110} width={290} height={220} rx={16} fill="#14102B" stroke={C.ink} strokeWidth={4.5} />
        <rect x={-110} y={-40} width={220} height={36} rx={8} fill="#090716" stroke={C.cyan} strokeWidth={3} />
        <rect x={-106} y={-36} width={212 * lvl} height={28} rx={6} fill={C.red} />
        <BrandLabel x={0} y={-62} t={t} text="SPEED PRICE" size={20} color={PALETTE.cream} />
        <BrandChip x={0} y={55} t={t} text="COST: YEARS" color={PALETTE.red} />
      </g>
    );
  }),

  pay_in_others_time: makeSet('dawn', 'streaks', ({ t, W, H, ground }) => {
    const { hx, hy, k } = layoutFor(W, H, ground, 'right');
    const drop = (t * 3) % 72;
    return (
      <g transform={`translate(${hx} ${hy}) scale(${k})`}>
        <Glow x={0} y={0} r={180} kind="warm" o={0.4} />
        <polygon points="-84,-120 84,-120 14,0 84,120 -84,120 -14,0" fill="#181432" stroke={C.ink} strokeWidth={4.5} strokeLinejoin="round" />
        <polygon points="-62,-104 62,-104 10,-22 -10,-22" fill={C.gold} opacity={0.85} />
        <polygon points="-58,108 58,108 20,48 -20,48" fill={C.amber} opacity={0.88} />
        <circle cx={0} cy={-12 + drop} r={5} fill={C.gold} />
        <BrandChip x={0} y={154} t={t} text="THEIR TIME" color={PALETTE.gold} />
      </g>
    );
  }),
};
