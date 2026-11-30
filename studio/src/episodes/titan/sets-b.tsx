import React from 'react';
import { clamp, lerp, easeInOut, easeOut, rnd } from '../../engine/anim';
import { Glow, LightVeil, Dust } from '../../engine/light';
import { Rays, Stars } from '../../engine/kit';
import { GroundPlane, PALETTE } from '../../brand';
import type { SetProps } from './render';
import { rayTintOf } from './sets-a';

const INK = '#121019';

// ---------------------------------------------------------------- 8. voyage
export const VoyageSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const vert = H > W;
  const u = Math.min(W, H) / 1080;
  const phase = Number(sp.t ?? 0) * 120;
  const animT = t + phase;
  const rayCol = rayTintOf(sp.glow ?? 'gold');

  if (layer === 'far') {
    return (
      <g>
        <defs>
          <linearGradient id={`${id}_bg`} x1="0" y1={-900} x2="0" y2={H + 400} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#060817" />
            <stop offset="100%" stopColor="#0F1738" />
          </linearGradient>
        </defs>
        <rect x={-1400} y={-1500} width={W + 2800} height={H + 3000} fill={`url(#${id}_bg)`} />
        <Stars seed={109} x0={-900} y0={-1100} w={W + 1800} h={H + 1600} t={animT} n={120} o={0.88} />
        <Rays x={W * 0.78} y={H * 0.36} t={animT} len={2000} n={12} o={0.11} color={rayCol} />
      </g>
    );
  }

  if (layer === 'near') {
    return <Dust t={animT} seed={211} x0={0} y0={0} w={W} h={H} n={16} o={0.32} />;
  }

  const ex = vert ? W * 0.22 : W * 0.16;
  const ey = vert ? H * 0.45 : H * 0.42;
  const sx = vert ? W * 0.72 : W * 0.78;
  const sy = vert ? H * 0.46 : H * 0.38;
  const ctrlX = (ex + sx) * 0.5;
  const ctrlY = Math.min(ey, sy) - (vert ? 160 : 185) * u;

  const progTarget = clamp(Number(sp.prog ?? 0.5));
  const prog = lerp(Math.max(0, progTarget - 0.18), progTarget, easeOut(p));
  const qPt = (k: number): [number, number] => {
    const inv = 1 - k;
    return [
      inv * inv * ex + 2 * inv * k * ctrlX + k * k * sx,
      inv * inv * ey + 2 * inv * k * ctrlY + k * k * sy,
    ];
  };
  const [cx, cy] = qPt(prog);
  const [cxPrev, cyPrev] = qPt(Math.max(0, prog - 0.02));
  const ang = (Math.atan2(cy - cyPrev, cx - cxPrev) * 180) / Math.PI;

  const arcD = `M ${ex} ${ey} Q ${ctrlX} ${ctrlY} ${sx} ${sy}`;
  // Approximate solid arc up to prog with polyline segments
  let trailD = `M ${ex} ${ey}`;
  const steps = 24;
  for (let i = 1; i <= steps; i++) {
    const [px, py] = qPt((i / steps) * prog);
    trailD += ` L ${px.toFixed(1)} ${py.toFixed(1)}`;
  }

  return (
    <g>
      <GroundPlane y={ground} fill="#090C1C" rim="#3B4F8A" />

      {/* Dotted full trajectory path + solid flown gold trail */}
      <path d={arcD} fill="none" stroke={PALETTE.gold} strokeWidth={4} strokeDasharray="12 12" opacity={0.48} />
      <path d={trailD} fill="none" stroke={PALETTE.gold} strokeWidth={5.5} strokeLinecap="round" opacity={0.95} />

      {/* Small blue Earth on far left */}
      <g transform={`translate(${ex} ${ey}) scale(${u * 0.72})`}>
        <Glow x={0} y={0} r={95} kind="cool" o={0.38} />
        <circle r={44} fill="#2A75C9" stroke={INK} strokeWidth={4} />
        <path d="M -24 -16 Q -4 -26 10 -8 Q 16 14 -14 20 Z" fill="#46B87A" stroke={INK} strokeWidth={3} />
      </g>

      {/* Big pale-gold ringed Saturn + small orange Titan */}
      <g transform={`translate(${sx} ${sy}) scale(${u * 1.15}) rotate(-18)`}>
        <Glow x={0} y={0} r={145} kind="warm" o={0.34} />
        <path d="M -112 0 A 112 30 0 0 1 112 0" fill="none" stroke={INK} strokeWidth={22} />
        <path d="M -112 0 A 112 30 0 0 1 112 0" fill="none" stroke={PALETTE.cream} strokeWidth={14} />
        <circle r={52} fill="#F2CF88" stroke={INK} strokeWidth={4} />
        <path d="M -112 0 A 112 30 0 0 0 112 0" fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" />
        <path d="M -112 0 A 112 30 0 0 0 112 0" fill="none" stroke={PALETTE.cream} strokeWidth={14} strokeLinecap="round" />
      </g>
      <g transform={`translate(${sx + 92 * u} ${sy + 58 * u}) scale(${u})`}>
        <Glow x={0} y={0} r={42} kind="warm" o={0.6} />
        <circle r={18} fill={PALETTE.orange} stroke={INK} strokeWidth={3.5} />
      </g>

      {/* Small cone-shaped capsule riding path */}
      <g transform={`translate(${cx} ${cy}) rotate(${ang}) scale(${u})`}>
        <Glow x={0} y={0} r={46} kind="warm" o={0.65} />
        <polygon points="-14,-12 18,0 -14,12" fill={PALETTE.cream} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      </g>

      <LightVeil id={`${id}_veil`} lights={[[cx, cy, 340 * u], [sx, sy, 400 * u]]} o={0.34} />
      <Dust t={animT} seed={71} x0={0} y0={0} w={W} h={H} n={24} o={0.36} />
    </g>
  );
};

// ---------------------------------------------------------------- 9. approach
export const ApproachSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const vert = H > W;
  const u = Math.min(W, H) / 1080;
  const phase = Number(sp.t ?? 0) * 120;
  const animT = t + phase;
  const rayCol = rayTintOf(sp.glow ?? 'orange');

  if (layer === 'far') {
    const satX = vert ? W * 0.24 : W * 0.21;
    const satY = vert ? H * 0.21 : H * 0.24;
    return (
      <g>
        <rect x={-1400} y={-1500} width={W + 2800} height={H + 3000} fill="#070816" />
        <Stars seed={83} x0={-900} y0={-1100} w={W + 1800} h={H + 1600} t={animT} n={130} o={0.86} />
        <Rays x={W * 0.78} y={H * 0.72} t={animT} len={2200} n={12} o={0.12} color={rayCol} />
        {/* Saturn in upper left */}
        <g transform={`translate(${satX} ${satY}) scale(${u * 0.9}) rotate(-18)`}>
          <Glow x={0} y={0} r={120} kind="warm" o={0.25} />
          <path d="M -98 0 A 98 26 0 0 1 98 0" fill="none" stroke={INK} strokeWidth={18} />
          <path d="M -98 0 A 98 26 0 0 1 98 0" fill="none" stroke={PALETTE.cream} strokeWidth={12} />
          <circle r={42} fill="#EDD08E" stroke={INK} strokeWidth={4} />
          <path d="M -98 0 A 98 26 0 0 0 98 0" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
          <path d="M -98 0 A 98 26 0 0 0 98 0" fill="none" stroke={PALETTE.cream} strokeWidth={12} strokeLinecap="round" />
        </g>
      </g>
    );
  }

  if (layer === 'near') {
    return (
      <g>
        <ellipse cx={W + 20} cy={H - 40} rx={220 * u} ry={80 * u} fill="#5C2812" opacity={0.4} filter="url(#blur10)" />
        <Dust t={animT} seed={141} x0={0} y0={0} w={W} h={H} n={22} o={0.35} />
      </g>
    );
  }

  const zoomVal = clamp(Number(sp.zoom ?? 0.3));
  const entryTarget = clamp(Number(sp.entry ?? 0));
  const entryVal = entryTarget > 0 ? lerp(0.1, entryTarget, easeOut(p)) : 0;

  const tx = vert ? W * 0.78 : W * 0.80;
  const ty = vert ? H * 0.72 : H * 0.78;
  const tr = (275 + zoomVal * 115) * u;

  // Entry streak coordinates into Titan's upper-left hazy limb
  const ex0 = tx - tr * 1.45;
  const ey0 = ty - tr * 1.05;
  const ex1 = tx - tr * 0.62;
  const ey1 = ty - tr * 0.56;
  const cx = lerp(ex0, ex1, entryVal);
  const cy = lerp(ey0, ey1, entryVal);

  return (
    <g>
      <GroundPlane y={ground} fill="#090A18" rim="#5A455C" />

      {/* Huge fuzzy orange-gold Titan disc in lower right */}
      <g transform={`translate(${tx} ${ty})`}>
        <Glow x={0} y={0} r={tr * 1.75} kind="warm" o={0.62} />
        <circle r={tr * 1.18} fill="#FF9C42" opacity={0.24} filter="url(#blur10)" />
        <circle r={tr * 1.09} fill="#FFB866" opacity={0.38} />
        <circle r={tr} fill="#E4802E" stroke={INK} strokeWidth={4} />
        <path d={`M ${-tr * 0.7} ${-tr * 0.35} Q ${-tr * 0.1} ${-tr * 0.58} ${tr * 0.5} ${-tr * 0.25}`} fill="none" stroke="#FFC97E" strokeWidth={8 * u} opacity={0.38} strokeLinecap="round" />
        <circle r={tr * 1.02} fill="none" stroke="#FFD08C" strokeWidth={4} opacity={0.65} />
      </g>

      {/* Atmospheric entry plasma streak */}
      {entryTarget > 0 ? (
        <g>
          <line x1={lerp(ex0, cx, 0.2)} y1={lerp(ey0, cy, 0.2)} x2={cx} y2={cy} stroke={PALETTE.orange} strokeWidth={10 * u} strokeLinecap="round" opacity={0.75} />
          <line x1={lerp(ex0, cx, 0.55)} y1={lerp(ey0, cy, 0.55)} x2={cx} y2={cy} stroke="#FFF5D4" strokeWidth={5 * u} strokeLinecap="round" />
          <Glow x={cx} y={cy} r={85 * u} kind="warm" o={0.9} />
          <g transform={`translate(${cx} ${cy}) rotate(34) scale(${u})`}>
            <polygon points="-14,-11 16,0 -14,11" fill="#FFF3CF" stroke={INK} strokeWidth={3.5} />
          </g>
        </g>
      ) : null}

      <LightVeil id={`${id}_veil`} lights={[[tx - tr * 0.3, ty - tr * 0.3, tr * 1.6], [W * 0.26, ground - 100 * u, 360 * u]]} o={0.34} />
      <Dust t={animT} seed={67} x0={0} y0={0} w={W} h={H} n={24} o={0.4} />
    </g>
  );
};

// ---------------------------------------------------------------- 10. seas
export const SeasSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const vert = H > W;
  const u = Math.min(W, H) / 1080;
  const phase = Number(sp.t ?? 0) * 120;
  const animT = t + phase;
  const rain = clamp(Number(sp.rain ?? 0));
  const seaY = ground - 155 * u;
  const rayCol = rayTintOf(sp.glow ?? 'gold');

  if (layer === 'far') {
    const cloudDrift = Math.sin(animT / 45) * 35;
    return (
      <g>
        <defs>
          <linearGradient id={`${id}_sky`} x1="0" y1={-900} x2="0" y2={seaY} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1D1214" />
            <stop offset="62%" stopColor="#6E3B23" />
            <stop offset="100%" stopColor="#CA7D42" />
          </linearGradient>
        </defs>
        <rect x={-1400} y={-1500} width={W + 2800} height={H + 3000} fill={`url(#${id}_sky)`} />
        <Rays x={W * 0.62} y={seaY - 220 * u} t={animT} len={1700} n={10} o={0.1} color={rayCol} />
        {/* Low heavy grey-orange clouds */}
        <g transform={`translate(${cloudDrift} 0)`}>
          <path d={`M -1400 ${seaY - 120 * u} Q -300 ${seaY - 190 * u} 420 ${seaY - 130 * u} T 1450 ${seaY - 165 * u} T ${W + 1400} ${seaY - 115 * u} L ${W + 1400} ${seaY - 260 * u} L -1400 ${seaY - 260 * u} Z`} fill="#4D2C24" opacity={0.78} />
          <path d={`M -1400 ${seaY - 78 * u} Q -120 ${seaY - 120 * u} 620 ${seaY - 82 * u} T ${W + 1400} ${seaY - 88 * u} L ${W + 1400} ${seaY - 140 * u} L -1400 ${seaY - 140 * u} Z`} fill="#8E4F30" opacity={0.55} />
        </g>
      </g>
    );
  }

  if (layer === 'near') {
    const wisp = Math.sin(animT / 26) * 20;
    return (
      <g>
        {/* Wet dark pebbles at corners */}
        {[80, 145, W - 95, W - 165].map((px, i) => (
          <ellipse key={i} cx={px} cy={H - 28 + (i % 2) * 8} rx={36 * u} ry={16 * u} fill="#181216" stroke={INK} strokeWidth={3.5} />
        ))}
        <ellipse cx={W * 0.9 + wisp} cy={H * 0.65} rx={170 * u} ry={42 * u} fill="#7B4326" opacity={0.32} filter="url(#blur10)" />
      </g>
    );
  }

  const reflW = 360 * u;
  const rx = W * 0.62;

  return (
    <g>
      {/* Wide dark glassy methane sea */}
      <rect x={-1400} y={seaY} width={W + 2800} height={ground - seaY + 40} fill="#161F34" />
      <line x1={-1400} y1={seaY} x2={W + 1400} y2={seaY} stroke="#E49E62" strokeWidth={3} opacity={0.58} />
      {/* Haze reflection shimmer on glassy sea */}
      <ellipse cx={rx} cy={lerp(seaY, ground, 0.45)} rx={reflW * 0.55} ry={58 * u} fill="#C7733B" opacity={0.28 + 0.08 * Math.sin(animT / 12)} filter="url(#blur6)" />
      {[0, 1, 2, 3].map((i) => {
        const yy = lerp(seaY + 24 * u, ground - 26 * u, i / 3);
        const shift = Math.sin(animT / 14 + i) * 22;
        return <line key={i} x1={rx - 140 * u + shift} y1={yy} x2={rx + 140 * u + shift} y2={yy} stroke="#F0AE73" strokeWidth={3} strokeLinecap="round" opacity={0.32} />;
      })}

      {/* Rocky shoreline & winding river channel */}
      <GroundPlane y={ground} fill="#251817" rim="#CF8854" />
      <path
        d={`M ${W * 0.44} ${ground + 240} Q ${W * 0.52} ${ground + 110} ${W * 0.62} ${ground + 20} Q ${W * 0.68} ${ground - 20} ${W * 0.72} ${seaY + 110 * u}`}
        fill="none"
        stroke="#1B2842"
        strokeWidth={46 * u}
        strokeLinecap="round"
      />
      <path
        d={`M ${W * 0.44} ${ground + 240} Q ${W * 0.52} ${ground + 110} ${W * 0.62} ${ground + 20} Q ${W * 0.68} ${ground - 20} ${W * 0.72} ${seaY + 110 * u}`}
        fill="none"
        stroke="#6285B8"
        strokeWidth={4}
        opacity={0.45}
      />

      {/* Shoreline rocks */}
      {[0.14, 0.48, 0.84, 0.92].map((xf, i) => (
        <polygon
          key={i}
          points={`${W * xf - 36 * u},${ground + 8} ${W * xf - 14 * u},${ground - 24 * u} ${W * xf + 22 * u},${ground - 18 * u} ${W * xf + 40 * u},${ground + 8}`}
          fill="#37221E"
          stroke={INK}
          strokeWidth={4}
          strokeLinejoin="round"
        />
      ))}

      {/* Slow fat methane raindrops + concentric ripples */}
      {rain > 0 ? (
        <g>
          {Array.from({ length: Math.round(8 + rain * 16) }).map((_, i) => {
            const cyc = ((animT * 0.025 + rnd(31, i)) % 1);
            const dx = lerp(W * 0.15, W * 0.92, rnd(32, i));
            const dy = lerp(vert ? H * 0.12 : 40, seaY + 95 * u, cyc);
            return (
              <g key={i}>
                <path d={`M ${dx} ${dy - 14 * u} Q ${dx - 5 * u} ${dy} ${dx} ${dy + 5 * u} Q ${dx + 5 * u} ${dy} ${dx} ${dy - 14 * u} Z`} fill="#95DBFF" opacity={0.72 * rain} />
              </g>
            );
          })}
          {[0, 1, 2, 3, 4].map((i) => {
            const cyc = ((animT * 0.03 + rnd(44, i)) % 1);
            const rpx = lerp(W * 0.32, W * 0.86, rnd(45, i));
            const rpy = lerp(seaY + 26 * u, ground - 24 * u, rnd(46, i));
            return (
              <ellipse
                key={i}
                cx={rpx}
                cy={rpy}
                rx={(12 + cyc * 46) * u}
                ry={(4 + cyc * 14) * u}
                fill="none"
                stroke="#AEE6FF"
                strokeWidth={2.5}
                opacity={(1 - cyc) * 0.65 * rain}
              />
            );
          })}
        </g>
      ) : null}

      <LightVeil id={`${id}_veil`} lights={[[W * 0.56, seaY, 540 * u], [W * 0.28, ground - 90 * u, 380 * u]]} o={0.34} />
      <Dust t={animT} seed={39} x0={0} y0={0} w={W} h={H} n={22} o={0.35} />
    </g>
  );
};

// ---------------------------------------------------------------- 11. inside
export const InsideSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const vert = H > W;
  const u = Math.min(W, H) / 1080;
  const phase = Number(sp.t ?? 0) * 120;
  const animT = t + phase;
  const rayCol = rayTintOf(sp.glow ?? 'cyan');

  if (layer === 'far') {
    return (
      <g>
        <rect x={-1400} y={-1500} width={W + 2800} height={H + 3000} fill="#080C20" />
        <Stars seed={61} x0={-900} y0={-1100} w={W + 1800} h={H + 1500} t={animT} n={75} o={0.68} />
        <Rays x={W * 0.56} y={H * 0.5} t={animT} len={1800} n={12} o={0.1} color={rayCol} />
      </g>
    );
  }

  if (layer === 'near') {
    return <Dust t={animT} seed={171} x0={0} y0={0} w={W} h={H} n={14} o={0.3} />;
  }

  const hl = Math.round(clamp(Number(sp.hl ?? 2), 0, 3));
  const cx = vert ? W * 0.58 : W * 0.56;
  const cy = vert ? H * 0.53 : H * 0.5;
  const R = (vert ? 210 : 245) * u;
  const pulse = 0.72 + 0.28 * Math.sin(animT / 7);

  // Wedge cutaway helper: full sphere minus lower-right 90-deg front quadrant reveals concentric inner shells
  const layers = [
    { idx: 0, r: R, col: '#E38332', stroke: '#FFAE5C' },
    { idx: 1, r: R * 0.8, col: '#EAE4D7', stroke: '#FFFFFF' },
    { idx: 2, r: R * 0.64, col: '#1D5EA6', stroke: '#54B4FF' },
    { idx: 3, r: R * 0.4, col: '#6E422E', stroke: '#A66B4F' },
  ];

  // Leader line tip coords pointing nicely outward for the highlighted layer
  const leaderEnds: [number, number][] = [
    [cx + R * 0.92, cy - R * 0.45],
    [cx + R * 0.72, cy + R * 0.15],
    [cx + R * 0.52, cy + R * 0.36],
    [cx + R * 0.24, cy + R * 0.55],
  ];
  const [lx0, ly0] = leaderEnds[hl];

  return (
    <g>
      <GroundPlane y={ground} fill="#0B1028" rim="#4868A8" />

      <g transform={`translate(${cx} ${cy})`}>
        <Glow x={0} y={0} r={R * 1.45} kind={hl === 2 ? 'cool' : 'warm'} o={0.42} />
        {/* Outer atmosphere halo + 4 concentric cutaway layers */}
        {layers.map((ly) => {
          const active = ly.idx === hl;
          const r = ly.r;
          // Three-quarter disk + exposed flat inner wedge face
          const d = `M 0 ${-r} A ${r} ${r} 0 1 0 ${r} 0 L 0 0 Z`;
          return (
            <g key={ly.idx}>
              <circle r={r} fill={ly.col} opacity={ly.idx === 0 ? 0.35 : 0.95} />
              <path
                d={d}
                fill={ly.col}
                stroke={active ? PALETTE.gold : INK}
                strokeWidth={active ? 5 : 4}
                strokeLinejoin="round"
              />
              {ly.idx === 2 ? (
                <path d={`M ${-r * 0.65} ${-r * 0.2} Q 0 ${-r * 0.35} ${r * 0.2} ${-r * 0.65}`} fill="none" stroke="#62C6FF" strokeWidth={3} opacity={0.55} />
              ) : null}
            </g>
          );
        })}
        {/* Center wedge seam highlights */}
        <line x1={0} y1={0} x2={0} y2={-R} stroke={INK} strokeWidth={4} />
        <line x1={0} y1={0} x2={R} y2={0} stroke={INK} strokeWidth={4} />
      </g>

      {/* Cream leader line + glowing highlight dot */}
      <g>
        <polyline
          points={`${lx0 - 40 * u},${ly0} ${lx0 + 55 * u},${ly0 - 38 * u} ${lx0 + 115 * u},${ly0 - 38 * u}`}
          fill="none"
          stroke={PALETTE.cream}
          strokeWidth={3.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Glow x={lx0 + 115 * u} y={ly0 - 38 * u} r={24 * u} kind="warm" o={pulse} />
        <circle cx={lx0 + 115 * u} cy={ly0 - 38 * u} r={6.5 * u} fill={PALETTE.gold} stroke={INK} strokeWidth={3} />
      </g>

      <LightVeil id={`${id}_veil`} lights={[[cx, cy, R * 2.1]]} o={0.32} />
      <Dust t={animT} seed={103} x0={0} y0={0} w={W} h={H} n={22} o={0.34} />
    </g>
  );
};

// ---------------------------------------------------------------- 12. compare
export const CompareSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const vert = H > W;
  const u = Math.min(W, H) / 1080;
  const phase = Number(sp.t ?? 0) * 120;
  const animT = t + phase;
  const rayCol = rayTintOf(sp.glow ?? 'gold');

  if (layer === 'far') {
    return (
      <g>
        <rect x={-1400} y={-1500} width={W + 2800} height={H + 3000} fill="#080B1E" />
        <Stars seed={47} x0={-900} y0={-1100} w={W + 1800} h={H + 1500} t={animT} n={65} o={0.62} />
        <Rays x={W * 0.62} y={H * 0.25} t={animT} len={1900} n={12} o={0.1} color={rayCol} />
      </g>
    );
  }

  if (layer === 'near') {
    return <Dust t={animT} seed={151} x0={0} y0={0} w={W} h={H} n={14} o={0.3} />;
  }

  const growTarget = clamp(Number(sp.grow ?? 0.5));
  const grow = lerp(Math.max(0.08, growTarget - 0.32), growTarget, easeOut(p));
  const earthH = 56 * u;
  const titanH = lerp(56, 560, grow) * u;

  const ex = vert ? W * 0.48 : W * 0.44;
  const tx = vert ? W * 0.72 : W * 0.65;
  const colW = (vert ? 140 : 175) * u;

  return (
    <g>
      <defs>
        <linearGradient id={`${id}_earth`} x1="0" y1={ground - earthH} x2="0" y2={ground} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4BC8FF" stopOpacity={0.18} />
          <stop offset="100%" stopColor="#3B9EFF" stopOpacity={0.85} />
        </linearGradient>
        <linearGradient id={`${id}_titan`} x1="0" y1={ground - titanH} x2="0" y2={ground} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFB85C" stopOpacity={0.15} />
          <stop offset="100%" stopColor="#EA832E" stopOpacity={0.92} />
        </linearGradient>
      </defs>

      <GroundPlane y={ground} fill="#0D132B" rim="#6A89C8" />

      {/* Left: Earth slice + thin blue air layer */}
      <g transform={`translate(${ex} ${ground})`}>
        <rect x={-colW / 2} y={-earthH} width={colW} height={earthH} rx={8} fill={`url(#${id}_earth)`} stroke="#78D4FF" strokeWidth={3} />
        <rect x={-colW / 2 - 12 * u} y={-10} width={colW + 24 * u} height={36 * u} rx={8} fill="#2A6E56" stroke={INK} strokeWidth={4} />
        {/* Earth height scale bar */}
        <line x1={-colW / 2 - 26 * u} y1={0} x2={-colW / 2 - 26 * u} y2={-earthH} stroke={PALETTE.cream} strokeWidth={3.5} />
        <line x1={-colW / 2 - 36 * u} y1={-earthH} x2={-colW / 2 - 16 * u} y2={-earthH} stroke={PALETTE.cream} strokeWidth={3.5} />
      </g>

      {/* Right: Titan slice + tall growing orange-gold air column */}
      <g transform={`translate(${tx} ${ground})`}>
        <Glow x={0} y={-titanH * 0.45} r={titanH * 0.65} kind="warm" o={0.42} />
        <rect x={-colW / 2} y={-titanH} width={colW} height={titanH} rx={10} fill={`url(#${id}_titan)`} stroke="#FFC26B" strokeWidth={3.5} />
        <rect x={-colW / 2 - 12 * u} y={-10} width={colW + 24 * u} height={36 * u} rx={8} fill="#4D2618" stroke={INK} strokeWidth={4} />
        {/* Titan height scale bar with 10 ticks */}
        <line x1={colW / 2 + 26 * u} y1={0} x2={colW / 2 + 26 * u} y2={-titanH} stroke={PALETTE.cream} strokeWidth={3.5} />
        {Array.from({ length: 10 }).map((_, i) => {
          const ty = -((i + 1) / 10) * titanH;
          return <line key={i} x1={colW / 2 + 18 * u} y1={ty} x2={colW / 2 + 34 * u} y2={ty} stroke={PALETTE.cream} strokeWidth={3} />;
        })}
      </g>

      <LightVeil id={`${id}_veil`} lights={[[(ex + tx) * 0.5, ground - titanH * 0.4, 620 * u]]} o={0.32} />
      <Dust t={animT} seed={89} x0={0} y0={0} w={W} h={H} n={22} o={0.36} />
    </g>
  );
};

// ---------------------------------------------------------------- 13. route
export const RouteSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const vert = H > W;
  const u = Math.min(W, H) / 1080;
  const phase = Number(sp.t ?? 0) * 120;
  const animT = t + phase;
  const rayCol = rayTintOf(sp.glow ?? 'gold');

  if (layer === 'far') {
    return (
      <g>
        <rect x={-1400} y={-1500} width={W + 2800} height={H + 3000} fill="#1B0E09" />
        <g stroke="#3F2115" strokeWidth={2.5} opacity={0.7}>
          {Array.from({ length: 38 }).map((_, i) => (
            <line key={`vx${i}`} x1={-800 + i * 95} y1={-900} x2={-800 + i * 95} y2={H + 900} />
          ))}
          {Array.from({ length: 32 }).map((_, i) => (
            <line key={`hy${i}`} x1={-900} y1={-800 + i * 95} x2={W + 900} y2={-800 + i * 95} />
          ))}
        </g>
        <Rays x={W * 0.72} y={H * 0.34} t={animT} len={1900} n={10} o={0.11} color={rayCol} />
      </g>
    );
  }

  if (layer === 'near') {
    return (
      <g>
        <ellipse cx={-30} cy={H * 0.25} rx={150 * u} ry={60 * u} fill="#5C2D18" opacity={0.35} filter="url(#blur10)" />
        <Dust t={animT} seed={199} x0={0} y0={0} w={W} h={H} n={18} o={0.35} />
      </g>
    );
  }

  const stX = vert ? W * 0.34 : W * 0.36;
  const stY = vert ? H * 0.64 : H * 0.66;
  const crX = vert ? W * 0.72 : W * 0.74;
  const crY = vert ? H * 0.44 : H * 0.34;

  const progTarget = clamp(Number(sp.prog ?? 0.5));
  const prog = lerp(Math.max(0.05, progTarget - 0.16), progTarget, easeOut(p));
  const stops = 10;
  const pts: [number, number][] = Array.from({ length: stops + 1 }).map((_, i) => {
    const f = i / stops;
    const hop = Math.sin(f * Math.PI * 5) * 18 * u;
    return [lerp(stX, crX - 24 * u, f), lerp(stY, crY + 18 * u, f) - Math.abs(hop)];
  });

  let fullD = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) fullD += ` L ${pts[i][0]} ${pts[i][1]}`;

  const tipIdx = prog * stops;
  const i0 = Math.min(stops - 1, Math.floor(tipIdx));
  const frac = tipIdx - i0;
  const tipX = lerp(pts[i0][0], pts[i0 + 1][0], frac);
  const tipY = lerp(pts[i0][1], pts[i0 + 1][1], frac);

  let solidD = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i <= i0; i++) solidD += ` L ${pts[i][0]} ${pts[i][1]}`;
  solidD += ` L ${tipX} ${tipY}`;

  return (
    <g>
      <GroundPlane y={ground} fill="#170B08" rim="#945633" />

      {/* Parallel top-down linear dune rows */}
      <g transform={`rotate(-11 ${W * 0.5} ${H * 0.5})`} opacity={0.75}>
        {[-220, -110, 0, 110, 220, 330].map((dy, i) => (
          <g key={i}>
            <path d={`M -700 ${H * 0.42 + dy * u} Q ${W * 0.3} ${H * 0.39 + dy * u} ${W + 700} ${H * 0.43 + dy * u}`} fill="none" stroke="#4D2616" strokeWidth={24 * u} />
            <path d={`M -700 ${H * 0.42 + dy * u} Q ${W * 0.3} ${H * 0.39 + dy * u} ${W + 700} ${H * 0.43 + dy * u}`} fill="none" stroke="#BA7240" strokeWidth={3.5} opacity={0.65} />
          </g>
        ))}
      </g>

      {/* Round crater rim labelled by shape only (no text) */}
      <g transform={`translate(${crX} ${crY})`}>
        <circle r={112 * u} fill="#2A150D" stroke={INK} strokeWidth={4} />
        <circle r={92 * u} fill="#462417" stroke="#DC935A" strokeWidth={4} />
        <circle r={66 * u} fill="#21100A" stroke={INK} strokeWidth={3.5} />
        <circle r={24 * u} fill="#3A1D12" />
      </g>

      {/* Dotted & flown gold route + dot stops */}
      <path d={fullD} fill="none" stroke={PALETTE.gold} strokeWidth={4} strokeDasharray="10 10" opacity={0.45} />
      <path d={solidD} fill="none" stroke={PALETTE.gold} strokeWidth={5.5} strokeLinecap="round" />

      {pts.map(([px, py], i) => {
        const done = i / stops <= prog + 0.01;
        return (
          <circle key={i} cx={px} cy={py} r={(done ? 7 : 5) * u} fill={done ? PALETTE.gold : '#6C422B'} stroke={INK} strokeWidth={3} />
        );
      })}

      {/* Landing-site 4-point star marker */}
      <g transform={`translate(${stX} ${stY}) scale(${u})`}>
        <Glow x={0} y={0} r={46} kind="warm" o={0.55} />
        <path d="M 0 -22 L 6 -6 L 22 0 L 6 6 L 0 22 L -6 6 L -22 0 L -6 -6 Z" fill={PALETTE.gold} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      </g>

      {/* Tiny Dragonfly icon at tip */}
      <g transform={`translate(${tipX} ${tipY}) scale(${u})`}>
        <Glow x={0} y={0} r={44} kind="warm" o={0.75} />
        {[
          [-14, -10],
          [14, -10],
          [-14, 10],
          [14, 10],
        ].map(([rx, ry], i) => (
          <circle key={i} cx={rx} cy={ry} r={9} fill="#DCE8FF" opacity={0.45 + 0.25 * Math.sin(animT * 0.9 + i)} stroke={INK} strokeWidth={2.5} />
        ))}
        <rect x={-12} y={-7} width={24} height={14} rx={4} fill={PALETTE.orange} stroke={INK} strokeWidth={3.5} />
      </g>

      <LightVeil id={`${id}_veil`} lights={[[tipX, tipY, 440 * u], [crX, crY, 340 * u]]} o={0.34} />
      <Dust t={animT} seed={127} x0={0} y0={0} w={W} h={H} n={22} o={0.38} />
    </g>
  );
};

// ---------------------------------------------------------------- 14. void
export const VoidSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const u = Math.min(W, H) / 1080;
  const rayCol = rayTintOf(sp.glow ?? 'gold');
  const glowKind: 'warm' | 'cool' | 'red' = sp.glow === 'cyan' ? 'cool' : sp.glow === 'red' ? 'red' : 'warm';

  if (layer === 'far') {
    return (
      <g>
        <rect x={-1400} y={-1500} width={W + 2800} height={H + 3000} fill={PALETTE.space} />
        <Stars seed={17} x0={-900} y0={-1100} w={W + 1800} h={H + 1400} t={t} n={18} o={0.55} />
        <Glow x={W * 0.56} y={H * 0.42} r={540 * u} kind={glowKind} o={0.36} />
        <Rays x={W * 0.56} y={H * 0.42} t={t} len={2100} n={14} o={0.13} color={rayCol} />
      </g>
    );
  }

  if (layer === 'near') {
    return <Dust t={t} seed={233} x0={0} y0={0} w={W} h={H} n={8} o={0.22} />;
  }

  return (
    <g>
      <GroundPlane y={ground} fill="#0D0A1B" rim={rayCol} />
      <LightVeil id={`${id}_veil`} lights={[[W * 0.5, H * 0.52, 680 * u]]} o={0.32} />
      <Dust t={t} seed={11} x0={0} y0={0} w={W} h={H} n={16} o={0.26} />
    </g>
  );
};

export const SETS_B: Record<string, React.FC<SetProps>> = {
  voyage: VoyageSet,
  approach: ApproachSet,
  seas: SeasSet,
  inside: InsideSet,
  compare: CompareSet,
  route: RouteSet,
  void: VoidSet,
};
