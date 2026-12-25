import React from 'react';
import type { SetProps } from './render';
import { clamp, easeInOut, lerp } from '../../engine/anim';
import { Glow, Cone } from '../../engine/light';
import { GroundPlane, BrandChip, BrandLabel, PALETTE } from '../../brand';
import {
  EP,
  EuropaSphere,
  EarthSphere,
  NightFar,
  RooftopRow,
  RooftopEdgeNear,
  SpaceFar,
  SpaceEdgeNear,
  StageFar,
  StageMidGround,
  StageEdgeNear,
  ScenePolish,
  sceneLayout,
  shotSeed,
  spNum,
  heroPop,
} from './sets-shared';

export const SleepQSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, u, leftX, rightX } = sceneLayout(W, H);
  const seed = shotSeed(id, 163);
  const winX = vert ? W * 0.68 : rightX - 20 * u;
  const winY = vert ? H * 0.42 : ground - 300 * u;
  const cardX = vert ? W * 0.36 : heroOrCenter(W);
  const cardY = vert ? H * 0.46 : ground - 280 * u;
  const bob = Math.sin(t / 14) * 6;

  function heroOrCenter(w: number) {
    return w * 0.22;
  }

  if (layer === 'far') {
    return (
      <g>
        <rect x={-1400} y={-1600} width={W + 2800} height={H + 3200} fill="#0E1024" />
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1={-400 + i * 260} y1={-400} x2={-400 + i * 260} y2={ground} stroke="#171A36" strokeWidth={4} />
        ))}
      </g>
    );
  }
  if (layer === 'near') {
    return (
      <g fill="#080712" stroke={EP.outline} strokeWidth={4}>
        <rect x={-200} y={-200} width={W * 0.08 + 200} height={H + 400} />
        <rect x={W * 0.92} y={-200} width={W * 0.08 + 200} height={H + 400} />
      </g>
    );
  }

  return (
    <g>
      <GroundPlane y={ground} fill="#1A162A" rim="#6A85BC" />
      {/* Bright window */}
      <g transform={`translate(${winX} ${winY}) scale(${u})`}>
        <rect x={-110} y={-130} width={220} height={260} rx={10} fill="#254C88" stroke={EP.outline} strokeWidth={5} />
        <EuropaSphere id={`${id}eu`} cx={25} cy={-25} r={46} t={t} glare={1.1} rays={false} />
        <line x1={0} y1={-130} x2={0} y2={130} stroke={EP.outline} strokeWidth={5} />
        <line x1={-110} y1={0} x2={110} y2={0} stroke={EP.outline} strokeWidth={5} />
      </g>
      <Cone d={`M ${winX - 95 * u} ${winY + 120 * u} L ${winX + 95 * u} ${winY + 120 * u} L ${leftX} ${ground + 80} L ${leftX - 380 * u} ${ground + 80} Z`} o={0.26} />
      {/* Question Card */}
      <g transform={`translate(${cardX} ${cardY + bob}) scale(${heroPop(t) * u})`}>
        <Glow x={0} y={0} r={165} kind="cool" o={0.35} />
        <rect x={-105} y={-88} width={210} height={176} rx={20} fill="#151833" stroke={PALETTE.gold} strokeWidth={4} />
        <BrandLabel x={0} y={14} t={t + 8} text="?" size={92} color={PALETTE.gold} />
        <BrandLabel x={0} y={62} t={t + 8} text="SLEEP?" size={28} color={PALETTE.cream} />
      </g>
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[winX, winY, 460], [cardX, cardY, 360]]} veil={0.3} dust={28} seed={seed} />
    </g>
  );
};

export const CountCalSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, u, stageY } = sceneLayout(W, H);
  const seed = shotSeed(id, 167);
  const cx = vert ? W * 0.54 : W * 0.76;
  const cy = vert ? stageY : Math.max(365, stageY - 50);
  const day = Math.min(30, 1 + Math.floor((t / 8) % 30));
  const flip = Math.sin((t % 16) * (Math.PI / 16)) * 22;

  if (layer === 'far') {
    return <StageFar id={id} t={t} W={W} H={H} seed={seed} accent={EP.cyan} />;
  }
  if (layer === 'near') {
    return <StageEdgeNear W={W} H={H} ground={ground} />;
  }

  return (
    <g>
      <StageMidGround ground={ground} W={W} accent={EP.cyan} />
      <g transform={`translate(${cx} ${cy}) scale(${heroPop(t) * u})`}>
        <Glow x={0} y={0} r={220} kind="cool" o={0.36} />
        {/* Calendar board */}
        <rect x={-135} y={-145} width={270} height={270} rx={22} fill="#18203D" stroke={EP.outline} strokeWidth={5} />
        <rect x={-135} y={-145} width={270} height={64} rx={18} fill={EP.cyan} stroke={EP.outline} strokeWidth={4} />
        {/* Binding rings */}
        {[-70, 0, 70].map((rx, i) => (
          <rect key={i} x={rx - 8} y={-162} width={16} height={36} rx={8} fill="#DCE6FF" stroke={EP.outline} strokeWidth={3.5} />
        ))}
        {/* Flipping bright sheet */}
        <rect x={-114} y={-62 - flip * 0.25} width={228} height={164} rx={12} fill="#F2F7FF" stroke={EP.outline} strokeWidth={3.5} />
        <BrandLabel x={0} y={-104} t={t + 8} text="NIGHTS" size={28} color={EP.outline} />
        <BrandLabel x={0} y={38} t={t + 8} text={`DAY ${day}`} size={58} color={EP.outline} />
        <BrandChip x={0} y={142} t={t + 8} text="BRIGHT EVERY NIGHT" color={PALETTE.gold} />
      </g>
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[cx, cy, 480]]} veil={0.22} dust={24} seed={seed} />
    </g>
  );
};

export const BodyClockSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, u, stageY } = sceneLayout(W, H);
  const seed = shotSeed(id, 173);
  const cx = vert ? W * 0.54 : W * 0.76;
  const cy = vert ? stageY : Math.max(365, stageY - 50);
  const minRot = t * 9;
  const hrRot = -t * 3.5 + Math.sin(t / 7) * 28;

  if (layer === 'far') {
    return <StageFar id={id} t={t} W={W} H={H} seed={seed} accent={EP.cyan} />;
  }
  if (layer === 'near') {
    return <StageEdgeNear W={W} H={H} ground={ground} />;
  }

  return (
    <g>
      <StageMidGround ground={ground} W={W} accent={EP.cyan} />
      <g transform={`translate(${cx} ${cy}) scale(${heroPop(t) * u})`}>
        {/* Flat relentless light bar overhead */}
        <rect x={-175} y={-172} width={350} height={32} rx={12} fill={EP.cyan} stroke={EP.outline} strokeWidth={4} />
        <Glow x={0} y={-156} r={190} kind="cool" o={0.45} />
        <BrandLabel x={0} y={-148} t={t + 8} text="CONSTANT LIGHT" size={20} color={EP.outline} />
        {/* Confused spinning clock face */}
        <circle cx={0} cy={18} r={126} fill="#F2F6FF" stroke={EP.outline} strokeWidth={5} />
        <circle cx={0} cy={18} r={108} fill="#182242" stroke={EP.cyan} strokeWidth={3} />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return <line key={i} x1={Math.cos(a) * 86} y1={18 + Math.sin(a) * 86} x2={Math.cos(a) * 98} y2={18 + Math.sin(a) * 98} stroke="#DCE6FF" strokeWidth={4} strokeLinecap="round" />;
        })}
        {/* Spinning hands */}
        <g transform={`translate(0 18) rotate(${hrRot})`}>
          <line x1={0} y1={8} x2={0} y2={-54} stroke={PALETTE.gold} strokeWidth={7} strokeLinecap="round" />
        </g>
        <g transform={`translate(0 18) rotate(${minRot})`}>
          <line x1={0} y1={10} x2={0} y2={-82} stroke={EP.cyan} strokeWidth={5} strokeLinecap="round" />
        </g>
        <circle cx={0} cy={18} r={9} fill={PALETTE.orange} stroke={EP.outline} strokeWidth={3} />
        <BrandChip x={0} y={168} t={t + 8} text="BODY CLOCK CONFUSED" color={PALETTE.orange} />
      </g>
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[cx, cy, 500]]} veil={0.22} dust={26} seed={seed} />
    </g>
  );
};

export const ThermoSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const { vert, u, stageY } = sceneLayout(W, H);
  const seed = shotSeed(id, 179);
  const cx = vert ? W * 0.54 : W * 0.76;
  const cy = vert ? stageY : Math.max(365, stageY - 50);
  const prog = easeInOut(clamp(t / 40));
  const curTemp = Math.round(lerp(spNum(sp, 'from', -160), spNum(sp, 'to', -105), prog));
  const colTop = lerp(52, -78, prog);

  if (layer === 'far') {
    return (
      <g>
        <rect x={-1400} y={-1600} width={W + 2800} height={H + 3200} fill="#091128" />
        <Glow x={cx} y={cy} r={460} kind="cool" o={0.32} />
      </g>
    );
  }
  if (layer === 'near') {
    // Frost crystals strictly at left/right outer edges
    return (
      <g stroke={EP.cyan} strokeWidth={3.5} fill="#142C52" opacity={0.85}>
        <polygon points={`-200,${H + 200} -200,${ground - 90} ${W * 0.08},${ground - 130} ${W * 0.1},${H + 200}`} />
        <polygon points={`${W + 200},${H + 200} ${W + 200},${ground - 90} ${W * 0.92},${ground - 130} ${W * 0.9},${H + 200}`} />
      </g>
    );
  }

  return (
    <g>
      <GroundPlane y={ground} fill="#11203D" rim={EP.cyan} />
      <g transform={`translate(${cx} ${cy}) scale(${heroPop(t) * u})`}>
        <Glow x={0} y={88} r={140} kind={prog > 0.5 ? 'red' : 'cool'} o={0.45} />
        <rect x={-26} y={-140} width={52} height={224} rx={26} fill="#162040" stroke={EP.outline} strokeWidth={4} />
        <circle cx={0} cy={92} r={44} fill="#162040" stroke={EP.outline} strokeWidth={4} />
        <rect x={-13} y={colTop} width={26} height={92 - colTop} rx={13} fill={prog > 0.5 ? '#FF6E4A' : EP.cyan} />
        <circle cx={0} cy={92} r={30} fill={prog > 0.5 ? '#FF6E4A' : EP.cyan} stroke={EP.outline} strokeWidth={3} />
        {[-100, -60, -20, 20, 60].map((ty, i) => (
          <line key={i} x1={12} y1={ty} x2={24} y2={ty} stroke="#EAF2FF" strokeWidth={3} />
        ))}
        <BrandChip x={0} y={162} t={t + 8} text={`${curTemp}°C WARMING`} color={PALETTE.gold} />
      </g>
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[cx, cy, 460]]} veil={0.22} dust={32} seed={seed} />
    </g>
  );
};

export const EngineOffSet: React.FC<SetProps> = ({ t, W, H, p, layer, id }) => {
  const { vert, u, heroX, heroY } = sceneLayout(W, H);
  const seed = shotSeed(id, 181);
  const ex = vert ? W * 0.54 : heroX;
  const ey = vert ? H * 0.43 : Math.max(365, heroY);
  const r = (vert ? 162 : 168) * u;
  const dim = clamp(1 - p * 0.8);

  if (layer === 'far') {
    return <SpaceFar id={id} t={t} seed={seed} W={W} H={H} />;
  }
  if (layer === 'near') {
    return <SpaceEdgeNear W={W} H={H} t={t} seed={seed} />;
  }

  return (
    <g>
      <EuropaSphere id={`${id}eu`} cx={ex} cy={ey} r={r} t={t} glare={0.45 + 0.55 * dim} crackGlow={0.3 + 0.7 * dim} rays={false} />
      {/* Dimming tidal heat core indicator */}
      <Glow x={ex} y={ey} r={r * 0.9} kind="red" o={0.65 * dim} />
      <circle cx={ex} cy={ey} r={r * 0.25} fill="#F26E3D" opacity={0.8 * dim} stroke={EP.outline} strokeWidth={3} />
      {/* Fading Jupiter flexing squeeze arrows */}
      {[-1, 1].map((side) => (
        <g key={side} transform={`translate(${ex + side * (r + 36 * u)} ${ey}) scale(${side * u} ${u})`} opacity={0.25 + 0.65 * dim}>
          <path d="M 38 -36 Q 8 0 38 36" fill="none" stroke={PALETTE.gold} strokeWidth={6} strokeLinecap="round" />
          <polygon points="10,0 26,-12 26,12" fill={PALETTE.gold} />
        </g>
      ))}
      <BrandChip x={ex} y={ey + r + 38} t={t + 8} text="TIDAL HEAT FADING" color={PALETTE.orange} />
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[ex, ey, 500]]} veil={0.26} dust={24} seed={seed} />
    </g>
  );
};

export const AxisSet: React.FC<SetProps> = ({ t, W, H, layer, id }) => {
  const { vert, u, heroX, heroY } = sceneLayout(W, H);
  const seed = shotSeed(id, 191);
  const cx = vert ? W * 0.54 : heroX;
  const cy = vert ? H * 0.43 : Math.max(365, heroY);
  const wobble = 23.4 + Math.sin(t / 11) * 11;

  if (layer === 'far') {
    return <SpaceFar id={id} t={t} seed={seed} W={W} H={H} />;
  }
  if (layer === 'near') {
    return <SpaceEdgeNear W={W} H={H} t={t} seed={seed} />;
  }

  return (
    <g>
      {/* Precession wobble cone & weak anchor ring */}
      <ellipse cx={cx} cy={cy - 170 * u} rx={68 * u} ry={18 * u} fill="none" stroke={PALETTE.gold} strokeWidth={3} strokeDasharray="8 6" opacity={0.7} />
      <ellipse cx={cx} cy={cy} rx={215 * u} ry={78 * u} fill="none" stroke={EP.cyan} strokeWidth={3} strokeDasharray="10 10" opacity={0.45} />
      <EarthSphere id={`${id}ea`} cx={cx} cy={cy} r={116 * u} t={t} tiltDeg={wobble} showAxis />
      <EuropaSphere id={`${id}eu`} cx={cx + 195 * u} cy={cy + 30 * u} r={34 * u} t={t} glare={0.85} rays={false} />
      <BrandChip x={cx} y={cy + 190 * u} t={t + 8} text="WEAKER AXIS ANCHOR" color={PALETTE.gold} />
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[cx, cy, 520]]} veil={0.22} dust={26} seed={seed} />
    </g>
  );
};

export const SeasonsSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, u, stageY } = sceneLayout(W, H);
  const seed = shotSeed(id, 193);
  const cx = vert ? W * 0.50 : W * 0.72;
  const cy = vert ? stageY : Math.max(365, stageY - 45);
  const panels = [
    { label: 'WINTER', bg: '#163560', accent: EP.cyan },
    { label: 'SPRING', bg: '#1D4446', accent: PALETTE.green },
    { label: 'SUMMER', bg: '#572822', accent: PALETTE.orange },
    { label: 'AUTUMN', bg: '#46321F', accent: PALETTE.gold },
  ];

  if (layer === 'far') {
    return <StageFar id={id} t={t} W={W} H={H} seed={seed} accent={PALETTE.orange} />;
  }
  if (layer === 'near') {
    return <StageEdgeNear W={W} H={H} ground={ground} />;
  }

  return (
    <g>
      <StageMidGround ground={ground} W={W} accent={PALETTE.orange} />
      <g transform={`translate(${cx} ${cy}) scale(${u})`}>
        {panels.map((pn, i) => {
          const px = (i - 1.5) * 114;
          const swing = Math.sin(t / 11 + i * 1.4) * 16;
          return (
            <g key={pn.label} transform={`translate(${px} ${swing}) rotate(${swing * 0.35})`}>
              <rect x={-48} y={-95} width={96} height={190} rx={16} fill={pn.bg} stroke={EP.outline} strokeWidth={4} />
              <circle cx={0} cy={-26} r={24} fill={pn.accent} stroke={EP.outline} strokeWidth={3} />
              <BrandLabel x={0} y={56} t={t + 8} text={pn.label} size={18} color={PALETTE.cream} />
            </g>
          );
        })}
        <BrandChip x={0} y={145} t={t + 8} text="EXTREME SWINGS" color={PALETTE.gold} />
      </g>
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[cx, cy, 520]]} veil={0.22} dust={24} seed={seed} />
    </g>
  );
};

export const EclipseSet: React.FC<SetProps> = ({ t, W, H, ground, p, layer, sp, id }) => {
  const { vert, u, heroX, heroY } = sceneLayout(W, H);
  const seed = shotSeed(id, 197);
  const ex = vert ? W * 0.54 : heroX;
  const ey = vert ? H * 0.42 : Math.max(350, heroY);
  const r = (vert ? 168 : 172) * u;
  const ecl = spNum(sp, 'eclipse', lerp(0.18, 0.94, easeInOut(p)));

  if (layer === 'far') {
    return <NightFar id={id} t={t} W={W} H={H} ground={ground} seed={seed} bright={0.24 * (1 - ecl * 0.7)} starOpacity={0.85} />;
  }
  if (layer === 'near') {
    return <RooftopEdgeNear W={W} H={H} ground={ground} />;
  }

  return (
    <g>
      <RooftopRow W={W} ground={ground} seed={seed} lit={0.8} europaRim={ecl < 0.6} shadowDir={-1} />
      <EuropaSphere id={`${id}eu`} cx={ex} cy={ey} r={r} t={t} glare={1.1} eclipse={ecl} />
      <BrandChip x={ex} y={ey + r + 38} t={t + 8} text="EARTH UMBRA" color={PALETTE.red} />
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[ex, ey, 500]]} veil={0.34} dust={26} seed={seed} />
    </g>
  );
};

export const PhasesSet: React.FC<SetProps> = ({ t, W, H, ground, p, layer, id }) => {
  const { vert, u } = sceneLayout(W, H);
  const seed = shotSeed(id, 199);
  const cy = vert ? H * 0.44 : 365;
  const xs = [0.22, 0.36, 0.5, 0.64, 0.78].map((f) => f * W);
  const active = Math.min(4, Math.floor(p * 5));
  const r = (vert ? 46 : 58) * u;

  if (layer === 'far') {
    return <NightFar id={id} t={t} W={W} H={H} ground={ground} seed={seed} bright={0.45 + 0.12 * active} starOpacity={0.62} />;
  }
  if (layer === 'near') {
    return <RooftopEdgeNear W={W} H={H} ground={ground} />;
  }

  const names = ['NEW', 'CRESCENT', 'HALF', 'GIBBOUS', 'FULL 5X'];

  return (
    <g>
      <RooftopRow W={W} ground={ground} seed={seed} lit={0.45} europaRim shadowDir={-1} />
      {xs.map((px, i) => {
        const cur = i === active;
        const glowAmt = i === 0 ? 0.1 : i / 4;
        return (
          <g key={i}>
            {cur ? <Glow x={px} y={cy} r={r * 2.8} kind="cool" o={0.6} /> : null}
            <defs>
              <clipPath id={`${id}ph${i}`}>
                <circle cx={px} cy={cy} r={r} />
              </clipPath>
            </defs>
            <g clipPath={`url(#${id}ph${i})`}>
              <circle cx={px} cy={cy} r={r} fill={i === 0 ? '#11162B' : EP.iceLight} />
              {i === 1 ? <circle cx={px - r * 0.42} cy={cy} r={r * 1.05} fill="#11162B" opacity={0.9} /> : null}
              {i === 2 ? <rect x={px - r} y={cy - r} width={r} height={r * 2} fill="#11162B" opacity={0.88} /> : null}
              {i === 3 ? (
                <path
                  d={`M ${px - r} ${cy - r} L ${px - r * 0.25} ${cy - r} A ${r * 0.65} ${r} 0 0 0 ${px - r * 0.25} ${cy + r} L ${px - r} ${cy + r} Z`}
                  fill="#11162B"
                  opacity={0.85}
                />
              ) : null}
            </g>
            <circle cx={px} cy={cy} r={r} fill="none" stroke={cur ? PALETTE.gold : EP.outline} strokeWidth={cur ? 5 : 4} />
            <BrandLabel x={px} y={cy + r + 32} t={t + 8} text={names[i]} size={vert ? 16 : 20} color={cur ? PALETTE.gold : PALETTE.cream} />
            {cur && glowAmt > 0.7 ? <BrandChip x={px} y={cy - r - 36} t={t + 8} text="5X GLARE" color={PALETTE.cyan} /> : null}
          </g>
        );
      })}
      <ScenePolish id={id} t={t} W={W} H={H} lights={[[xs[active], cy, 460]]} veil={0.24} dust={28} seed={seed} />
    </g>
  );
};
