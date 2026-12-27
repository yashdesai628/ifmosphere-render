import React from 'react';
import { PALETTE, FONTS, BrandLabel, BrandChip } from '../../brand';
import { clamp, lerp, easeInOut, easeOut, backOut, rnd } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { Sun, Rays, Haze, Foreground } from '../../engine/kit';
import type { SetProps } from './render';
import {
  OUTLINE, SW, OPAL, shotTag, heroBox, GradientSky, SpaceFar,
  MidAtmosphere, ShoreGround, NearEdges, MoonGlobe, EarthGlobe,
  WaterColumn, PanelCard,
} from './scenery';

export const NightColdSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const tx = vert ? 0.60 * W : 0.76 * W;
  const ty = vert ? 0.43 * H : 0.46 * H;
  const temp = -Math.round(173 * easeOut(clamp(t / 20)));

  if (layer === 'far') {
    return <SpaceFar t={t} id={id} seed={127} tint="#0C244A" rays={{ x: tx, y: ty, color: '#9BE7FF', o: 0.14 }} />;
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="ice" />;
  }
  return (
    <g>
      <path
        d={`M -400 ${ground} L ${0.15 * W} ${ground - 85} L ${0.42 * W} ${ground - 35} L ${0.76 * W} ${ground - 110} L ${W + 400} ${ground} Z`}
        fill="#132B4F"
        stroke={OUTLINE}
        strokeWidth={SW}
      />
      <PanelCard x={tx} y={ty} w={240} h={285} t={t} accent={PALETTE.cyan}>
        <rect x={-16} y={-95} width={32} height={145} rx={16} fill="#0E172E" stroke={OUTLINE} strokeWidth={3.5} />
        <rect
          x={-9}
          y={lerp(-60, 22, easeInOut(clamp(t / 20)))}
          width={18}
          height={lerp(110, 28, easeInOut(clamp(t / 20)))}
          rx={9}
          fill={OPAL.iceCyan}
        />
        <circle cx={0} cy={52} r={24} fill={OPAL.iceCyan} stroke={OUTLINE} strokeWidth={3.5} />
        <Glow x={0} y={0} r={120} kind="cool" o={0.55} />
        <text x={0} y={114} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={36} fill={PALETTE.cyan}>
          {temp}°C
        </text>
      </PanelCard>
      <ShoreGround W={W} ground={ground} fill="#1D416E" subFill="#12274A" rim={OPAL.icePale} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 440]]} veil={0.22} dustSeed={233} />
    </g>
  );
};

export const BoilFreezeSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const tag = shotTag(id);
  const bx = vert ? 0.56 * W : 0.72 * W;
  const by = vert ? 0.44 * H : 0.52 * H;
  const tankW = vert ? 390 : 450;

  if (layer === 'far') {
    return (
      <g>
        <defs>
          <linearGradient id={`${id}bfsplit`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3B1A1D" />
            <stop offset="50%" stopColor="#141936" />
            <stop offset="100%" stopColor="#081330" />
          </linearGradient>
        </defs>
        <rect x={-1500} y={-1500} width={5000} height={4500} fill={`url(#${id}bfsplit)`} />
        <Sun x={vert ? 0.18 * W : 0.16 * W} y={vert ? 0.34 * H : 0.27 * H} r={48} t={t} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="steam" />;
  }
  return (
    <g>
      <g transform={`translate(${bx} ${by})`}>
        {/* Left half boiling ocean */}
        <WaterColumn id={`${id}bfw`} x={-tankW / 2} y={-80} w={tankW / 2} h={180} t={t * 2.2} seed={43} />
        {Array.from({ length: 6 }).map((_, i) => {
          const rise = ((t * 2.4 + i * 32) % 150);
          return (
            <circle
              key={i}
              cx={-tankW * 0.42 + i * 32}
              cy={-84 - rise}
              r={10 + (rise / 150) * 14}
              fill="#FFD4B0"
              opacity={0.58 * (1 - rise / 150)}
              stroke={OUTLINE}
              strokeWidth={2}
            />
          );
        })}
        {/* Right half freezing ice plate */}
        <rect x={0} y={-80} width={tankW / 2} height={180} fill={OPAL.oceanDark} stroke={OUTLINE} strokeWidth={SW} />
        <polygon
          points={`0,-88 ${tankW / 2},-88 ${tankW / 2},-34 0,-34`}
          fill={OPAL.iceCyan}
          stroke={OUTLINE}
          strokeWidth={SW}
        />
        <polyline points={`18,-62 ${tankW * 0.25},-46 ${tankW * 0.44},-72`} fill="none" stroke="#FFFFFF" strokeWidth={3} />
        {tag === 'S45' ? (
          <BrandChip x={0} y={-145} t={t} text="EVAPORATION CHILLS WATER" color={PALETTE.gold} />
        ) : (
          <g>
            <BrandLabel x={-tankW / 4} y={136} t={t} text="BOILING" size={26} color={PALETTE.orange} />
            <BrandLabel x={tankW / 4} y={136} t={t} text="FREEZING" size={26} color={PALETTE.cyan} />
          </g>
        )}
      </g>
      <ShoreGround W={W} ground={ground} fill="#1E243C" rim={OPAL.icePale} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 460]]} veil={0.22} dustSeed={241} />
    </g>
  );
};

export const SteamSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const mx = vert ? 0.56 * W : 0.72 * W;
  const my = vert ? 0.46 * H : 0.52 * H;
  const mr = vert ? 140 : 175;

  if (layer === 'far') {
    return <SpaceFar t={t} id={id} seed={139} tint="#122854" rays={{ x: mx, y: my, color: '#DCF8FF', o: 0.14 }} />;
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="steam" />;
  }
  return (
    <g>
      <MoonGlobe id={`${id}stm`} x={mx} y={my} r={mr} t={t} variant="blue" />
      {/* Rising billowing steam plumes */}
      {Array.from({ length: 12 }).map((_, i) => {
        const prog = ((t * 0.025 + i * 0.083) % 1);
        const angle = -Math.PI * 0.8 + (rnd(71, i) - 0.5) * 1.4;
        const dist = mr + prog * 195;
        const px = mx + Math.cos(angle) * dist + Math.sin(t / 11 + i) * 14;
        const py = my + Math.sin(angle) * dist;
        const r = 18 + prog * 34;
        return (
          <circle
            key={i}
            cx={px}
            cy={py}
            r={r}
            fill={OPAL.icePale}
            opacity={0.62 * (1 - prog)}
            stroke={OUTLINE}
            strokeWidth={2.5}
          />
        );
      })}
      <ShoreGround W={W} ground={ground} fill="#182038" rim={OPAL.icePale} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 450]]} veil={0.22} dustSeed={251} />
    </g>
  );
};

export const IceLidSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const tag = shotTag(id);
  const ix = vert ? 0.56 * W : 0.72 * W;
  const iy = vert ? 0.44 * H : 0.49 * H;
  const w = vert ? 390 : 480;
  const lidFrac = tag === 'S48' ? easeOut(clamp(t / 22)) : 1;

  if (layer === 'far') {
    return (
      <g>
        <GradientSky id={`${id}ilsky`} top="#08122E" mid="#143266" bot="#1F4D8C" y1={ground} />
        <Rays x={ix} y={iy - 220} t={t} color="#B8F2FF" o={0.14} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="ice" />;
  }
  return (
    <g>
      <g transform={`translate(${ix} ${iy})`}>
        <Glow x={0} y={-85} r={240} kind="cool" o={0.48} />
        {/* Deep insulated liquid beneath */}
        <rect x={-w / 2} y={-50} width={w} height={210} rx={12} fill={OPAL.deepBlue} stroke={OUTLINE} strokeWidth={SW} />
        <path
          d={`M ${-w / 2 + 20} 35 Q ${-w * 0.15} ${22 + Math.sin(t / 11) * 8} 0 35 T ${w / 2 - 20} 35`}
          fill="none"
          stroke={OPAL.oceanBright}
          strokeWidth={5}
          opacity={0.7}
        />
        {/* Growing / locked insulating ice lid */}
        <rect
          x={-w / 2}
          y={-96}
          width={w * lidFrac}
          height={54}
          rx={8}
          fill={OPAL.iceCyan}
          stroke={OUTLINE}
          strokeWidth={SW}
        />
        <line x1={-w / 2 + 16} y1={-76} x2={-w / 2 + w * lidFrac - 16} y2={-76} stroke="#FFFFFF" strokeWidth={4} opacity={0.75} />
        <BrandChip x={0} y={-130} t={t} text={tag === 'S50' ? 'INSULATED LIQUID BELOW' : 'SOLID ICE LID'} color={PALETTE.cyan} />
      </g>
      <ShoreGround W={W} ground={ground} fill="#172A4D" rim={OPAL.icePale} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 450]]} veil={0.22} dustSeed={263} />
    </g>
  );
};

export const SaltSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const sx = vert ? 0.56 * W : 0.72 * W;
  const sy = vert ? 0.43 * H : 0.47 * H;

  if (layer === 'far') {
    return <SpaceFar t={t} id={id} seed={151} tint="#123060" rays={{ x: sx, y: sy, color: '#DCF8FF', o: 0.14 }} />;
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="crystals" />;
  }
  return (
    <g>
      <g transform={`translate(${sx} ${sy})`}>
        <Glow x={0} y={0} r={240} kind="cool" o={0.45} />
        {/* Translucent ice crystal block with liquid brine veins & salt cubes */}
        <rect x={-190} y={-135} width={380} height={270} rx={24} fill="#143D75" stroke={OUTLINE} strokeWidth={SW} />
        <path
          d="M -160 -45 C -60 -20 40 -75 160 -35 M -150 55 C -40 20 70 75 155 40"
          fill="none"
          stroke={OPAL.oceanFoam}
          strokeWidth={14}
          strokeLinecap="round"
          opacity={0.45}
        />
        {[
          [-95, -55, 36],
          [35, -75, 42],
          [-25, 45, 44],
          [105, 35, 34],
        ].map(([cx, cy, sz], i) => {
          const rot = Math.sin(t / 16 + i) * 6;
          return (
            <g key={i} transform={`translate(${cx} ${cy}) rotate(${rot})`}>
              <rect x={-sz / 2} y={-sz / 2} width={sz} height={sz} rx={6} fill={OPAL.salt} stroke={OUTLINE} strokeWidth={3.5} />
              <line x1={-sz / 4} y1={-sz / 4} x2={sz / 4} y2={-sz / 4} stroke="#FFFFFF" strokeWidth={3} />
            </g>
          );
        })}
        <BrandChip x={0} y={-165} t={t} text="BRINE RESISTS FREEZING" color={PALETTE.cyan} />
      </g>
      <ShoreGround W={W} ground={ground} fill="#1C355E" rim={OPAL.salt} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 440]]} veil={0.22} dustSeed={271} />
    </g>
  );
};

export const UnderIceSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const ceilY = vert ? 0.28 * H : 0.26 * H;
  const drift = Math.sin(t / 14) * 18;

  if (layer === 'far') {
    return (
      <g>
        <GradientSky id={`${id}uisky`} top="#08244D" mid="#07183B" bot="#040B1F" y1={ground} />
        <Rays x={0.62 * W} y={ceilY - 40} t={t} color="#8CE6FF" o={0.14} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="bubbles" />;
  }
  return (
    <g>
      {/* Glowing jagged ice ceiling above */}
      <path
        d={`M -400 -300 L ${W + 400} -300 L ${W + 400} ${ceilY} L ${0.84 * W} ${ceilY + 46} L ${0.66 * W} ${ceilY + 12} L ${0.5 * W} ${ceilY + 58} L ${0.32 * W} ${ceilY + 14} L ${0.12 * W} ${ceilY + 42} L -400 ${ceilY} Z`}
        fill={OPAL.iceCyan}
        stroke={OUTLINE}
        strokeWidth={SW}
        opacity={0.88}
      />
      {/* Slow deep underwater currents */}
      <g opacity={0.42} fill="none" stroke={OPAL.oceanBright} strokeWidth={8} strokeLinecap="round">
        <path d={`M ${-100 + drift} ${0.46 * H} Q ${0.35 * W} ${0.42 * H} ${0.85 * W + drift} ${0.48 * H}`} />
        <path d={`M ${0.15 * W - drift} ${0.58 * H} Q ${0.55 * W} ${0.54 * H} ${W + 100 - drift} ${0.60 * H}`} />
      </g>
      <ShoreGround W={W} ground={ground} fill="#0A1632" rim={OPAL.oceanFoam} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, ceilY + 90, 520]]} veil={0.28} dustSeed={281} />
    </g>
  );
};

export const TideSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert } = heroBox(W, H);
  const ex = vert ? 0.22 * W : 0.18 * W;
  const ey = vert ? 0.37 * H : 0.36 * H;
  const mx = vert ? 0.72 * W : 0.75 * W;
  const my = vert ? 0.45 * H : 0.47 * H;
  const angle = Math.atan2(ey - my, ex - mx) * (180 / Math.PI);

  if (layer === 'far') {
    return <SpaceFar t={t} id={id} seed={163} tint="#12306E" rays={{ x: mx, y: my, color: '#7AD7FF', o: 0.14 }} />;
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="rocks" color="#11162B" rim={OPAL.oceanFoam} />;
  }
  return (
    <g>
      {/* Gravitational pull arc */}
      <line
        x1={ex + 105}
        y1={ey}
        x2={mx - 175}
        y2={my}
        stroke={PALETTE.gold}
        strokeWidth={4}
        strokeDasharray="16 14"
        strokeDashoffset={t * 6}
        opacity={0.75}
      />
      <EarthGlobe id={`${id}te`} x={ex} y={ey} r={vert ? 76 : 96} t={t} />
      <MoonGlobe id={`${id}tm`} x={mx} y={my} r={vert ? 132 : 168} t={t} variant="tidal" tideAngle={angle} />
      <BrandChip x={(ex + mx) * 0.52} y={ey - 44} t={t} text="GRAVITY TIDE BULGE" color={PALETTE.gold} />
      <ShoreGround W={W} ground={ground} fill="#16213F" rim={OPAL.oceanFoam} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[ex, ey, 280], [mx, my, 380]]} veil={0.22} dustSeed={293} />
    </g>
  );
};

export const CracksSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const tag = shotTag(id);
  const lightCracks = tag === 'S95';
  const cx = vert ? 0.56 * W : 0.72 * W;
  const cy = vert ? 0.44 * H : ground - 45;
  const pulse = 0.75 + 0.25 * Math.sin(t / 8);

  if (layer === 'far') {
    return (
      <g>
        <GradientSky id={`${id}crsky`} top="#07112B" mid="#143260" bot="#224C84" y1={ground} />
        <Rays x={cx} y={-120} t={t} color={lightCracks ? '#FFD466' : '#9BE7FF'} o={0.16} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="ice" />;
  }
  return (
    <g>
      <path
        d={`M -400 ${ground} L ${0.18 * W} ${ground - 65} L ${0.55 * W} ${ground - 25} L ${0.86 * W} ${ground - 80} L ${W + 400} ${ground} Z`}
        fill="#2C5687"
        stroke={OUTLINE}
        strokeWidth={SW}
      />
      {/* Glowing jagged ice rift */}
      <g transform={`translate(${cx} ${cy})`}>
        <Glow x={0} y={0} r={240} kind={lightCracks ? 'warm' : 'cool'} o={0.62 * pulse} />
        <polygon points="-220,30 -40,-20 12,-55 68,-12 220,25 140,42 15,-6 -95,44" fill={lightCracks ? PALETTE.gold : OPAL.oceanFoam} stroke={OUTLINE} strokeWidth={SW} />
        {/* Vapour plumes escaping crack */}
        {!lightCracks ? [0, 1, 2, 3].map((i) => {
          const rise = ((t * 2 + i * 45) % 180);
          return (
            <circle
              key={i}
              cx={-40 + i * 36 + Math.sin(t / 9 + i) * 10}
              cy={-35 - rise}
              r={14 + (rise / 180) * 24}
              fill={OPAL.icePale}
              opacity={0.6 * (1 - rise / 180)}
            />
          );
        }) : null}
      </g>
      <ShoreGround W={W} ground={ground} fill="#6EAED1" subFill="#3D77A3" rim="#FFFFFF" />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 440], [cx, cy, 340]]} veil={0.22} dustSeed={307} />
    </g>
  );
};

export const DryEarthSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const er = vert ? 156 : 190;
  const ex = hx;
  const ey = vert ? 0.42 * H : 0.46 * H;

  if (layer === 'far') {
    return <SpaceFar t={t} id={id} seed={179} tint="#3D2218" rays={{ x: ex, y: ey, color: '#FFB84D', o: 0.14 }} />;
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="rocks" color="#261A1B" rim="#9C735B" />;
  }
  return (
    <g>
      <MoonGlobe
        id={`${id}bmcorner`}
        x={vert ? 0.18 * W : 0.16 * W}
        y={vert ? 0.34 * H : 0.28 * H}
        r={vert ? 48 : 58}
        t={t}
        variant="blue"
      />
      <EarthGlobe id={`${id}de`} x={ex} y={ey} r={er} t={t} dry />
      <BrandChip x={ex} y={ey + er + 44} t={t} text="0% SURFACE OCEAN" color={PALETTE.orange} />
      <ShoreGround W={W} ground={ground} fill="#5C4134" subFill="#3D2820" rim="#C99E79" cracks seed={87} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[ex, ey, er * 2.5]]} veil={0.22} dustSeed={313} />
    </g>
  );
};

export const SaltFlatSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert } = heroBox(W, H);

  if (layer === 'far') {
    return (
      <g>
        <GradientSky id={`${id}sfsky`} top="#2B2238" mid="#7A5B57" bot="#D9B693" y1={ground} />
        <Sun x={vert ? 0.72 * W : 0.76 * W} y={vert ? 0.34 * H : 0.28 * H} r={54} t={t} />
        <Haze y={ground - 90} h={240} o={0.42} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="crystals" color="#4E3B36" rim={OPAL.salt} />;
  }
  return (
    <g>
      {/* Exposed dry continental shelf mesas */}
      <path
        d={`M -400 ${ground} L ${0.08 * W} ${ground - 135} L ${0.26 * W} ${ground - 135} L ${0.34 * W} ${ground - 45} L ${0.65 * W} ${ground - 45} L ${0.76 * W} ${ground - 150} L ${0.95 * W} ${ground - 150} L ${W + 400} ${ground} Z`}
        fill="#705147"
        stroke={OUTLINE}
        strokeWidth={SW}
      />
      <BrandChip x={vert ? 0.56 * W : 0.74 * W} y={ground - 190} t={t} text="CONTINENTS JOINED" color={PALETTE.gold} />
      <ShoreGround W={W} ground={ground} fill={OPAL.salt} subFill={OPAL.saltShade} rim="#FFFFFF" cracks seed={99} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[0.5 * W, ground - 160, 540]]} veil={0.16} dustSeed={331} />
    </g>
  );
};

export const ShipSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert } = heroBox(W, H);
  const tag = shotTag(id);
  const sx = vert ? 0.58 * W : 0.73 * W;
  const sy = vert ? 0.45 * H : ground - 50;

  if (layer === 'far') {
    return (
      <g>
        <GradientSky id={`${id}shsky`} top="#241B30" mid="#6B504C" bot="#B88D70" y1={ground} />
        <Haze y={ground - 110} h={240} o={0.36} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="rocks" color="#3B2B29" rim={OPAL.salt} />;
  }
  return (
    <g>
      {tag === 'S66' ? (
        <g stroke={OUTLINE} strokeWidth={4} fill="#463E4A">
          <path d={`M ${0.14 * W} ${ground} L ${0.14 * W} ${ground - 220} L ${0.24 * W} ${ground - 220}`} fill="none" strokeWidth={8} />
          <path d={`M ${0.86 * W} ${ground} L ${0.86 * W} ${ground - 240} L ${0.76 * W} ${ground - 240}`} fill="none" strokeWidth={8} />
        </g>
      ) : null}
      {/* Stranded cargo ship tilted on cracked seabed */}
      <g transform={`translate(${sx} ${sy}) rotate(-8)`}>
        <ellipse cx={0} cy={46} rx={190} ry={22} fill="#181114" opacity={0.42} />
        <polygon points="-175,-28 190,-28 145,42 -150,42" fill="#4E3843" stroke={OUTLINE} strokeWidth={SW} strokeLinejoin="round" />
        <rect x={-160} y={-28} width={332} height={18} fill="#B84B45" stroke={OUTLINE} strokeWidth={3} />
        <rect x={-110} y={-76} width={78} height={48} rx={4} fill={OPAL.salt} stroke={OUTLINE} strokeWidth={SW} />
        <rect x={-15} y={-68} width={52} height={40} rx={4} fill={PALETTE.orange} stroke={OUTLINE} strokeWidth={3} />
        <rect x={44} y={-68} width={52} height={40} rx={4} fill={PALETTE.sky} stroke={OUTLINE} strokeWidth={3} />
      </g>
      <ShoreGround W={W} ground={ground} fill="#A38B78" subFill="#6F584D" rim={OPAL.salt} cracks seed={111} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[sx, sy, 420]]} veil={0.18} dustSeed={347} />
    </g>
  );
};

export const NoRainSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const cx = vert ? 0.56 * W : 0.72 * W;
  const cy = vert ? 0.40 * H : 0.36 * H;
  const drift = Math.sin(t / 18) * 14;

  if (layer === 'far') {
    return (
      <g>
        <GradientSky id={`${id}nrsky`} top="#2A1828" mid="#7C4438" bot="#CC8256" y1={ground} />
        <Sun x={vert ? 0.22 * W : 0.18 * W} y={vert ? 0.34 * H : 0.27 * H} r={54} t={t} red={0.4} />
        <Haze y={ground - 90} h={220} o={0.38} />
      </g>
    );
  }
  if (layer === 'near') {
    return (
      <Foreground blur={8}>
        <ellipse cx={0.04 * W} cy={ground + 40} rx={160} ry={45} fill="#8C593A" opacity={0.4} />
        <ellipse cx={0.96 * W} cy={ground + 35} rx={170} ry={50} fill="#8C593A" opacity={0.4} />
      </Foreground>
    );
  }
  return (
    <g>
      {/* Withered empty ghost cloud outline */}
      <g transform={`translate(${cx + drift} ${cy})`}>
        <path
          d="M -135 28 C -160 28 -165 -14 -128 -22 C -120 -68 -55 -80 -22 -46 C 8 -82 88 -66 94 -18 C 138 -14 142 28 102 28 Z"
          fill="#4A353B"
          opacity={0.45}
          stroke={OPAL.salt}
          strokeWidth={4}
          strokeDasharray="14 12"
        />
        <line x1={-60} y1={-40} x2={60} y2={48} stroke={PALETTE.red} strokeWidth={8} strokeLinecap="round" />
        <line x1={60} y1={-40} x2={-60} y2={48} stroke={PALETTE.red} strokeWidth={8} strokeLinecap="round" />
        <BrandChip x={0} y={88} t={t} text="0 MM RAINFALL" color={PALETTE.orange} />
      </g>
      <ShoreGround W={W} ground={ground} fill="#7A523B" subFill="#4D3025" rim={OPAL.dryTan} cracks seed={123} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 440]]} veil={0.18} dustSeed={353} />
    </g>
  );
};

export const VerdictSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const tag = shotTag(id);
  const vx = vert ? 0.54 * W : 0.72 * W;
  const vy = vert ? 0.43 * H : 0.48 * H;
  const tilt = tag === 'S129' ? 9 : Math.sin(t / 15) * 4;

  if (layer === 'far') {
    return <SpaceFar t={t} id={id} seed={191} tint="#1A173B" rays={{ x: vx, y: vy, color: '#FFD466', o: 0.14 }} />;
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="rocks" color="#100E20" rim={PALETTE.gold} />;
  }
  return (
    <g>
      <g transform={`translate(${vx} ${vy})`}>
        {/* Scale pillar & pivoting balance beam */}
        <line x1={0} y1={-90} x2={0} y2={165} stroke={PALETTE.gold} strokeWidth={10} strokeLinecap="round" />
        <polygon points="-64,165 64,165 40,142 -40,142" fill="#2A2644" stroke={OUTLINE} strokeWidth={SW} />
        <g transform={`translate(0 -75) rotate(${tilt})`}>
          <line x1={-165} y1={0} x2={165} y2={0} stroke={PALETTE.cream} strokeWidth={8} strokeLinecap="round" />
          <g transform={`translate(-155 68) rotate(${-tilt})`}>
            <line x1={0} y1={-68} x2={0} y2={-48} stroke={PALETTE.cream} strokeWidth={3} />
            <MoonGlobe id={`${id}vm`} x={0} y={0} r={54} t={t} variant="blue" />
          </g>
          <g transform={`translate(155 68) rotate(${-tilt})`}>
            <line x1={0} y1={-68} x2={0} y2={-48} stroke={PALETTE.cream} strokeWidth={3} />
            <EarthGlobe id={`${id}ve`} x={0} y={0} r={54} t={t} dry />
          </g>
        </g>
        <BrandChip
          x={0}
          y={-155}
          t={t}
          text={tag === 'S72' ? 'PLANET THERMOSTAT' : 'BLUE MOON VS DRY EARTH'}
          color={PALETTE.gold}
        />
      </g>
      <ShoreGround W={W} ground={ground} fill="#18162E" rim={PALETTE.gold} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 480]]} veil={0.22} dustSeed={367} />
    </g>
  );
};

export const SeabedSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const tag = shotTag(id);
  const ax = vert ? 0.56 * W : 0.72 * W;
  const ay = vert ? 0.43 * H : 0.46 * H;
  const press = Math.sin(t / 10) * 6;

  if (layer === 'far') {
    return (
      <g>
        <GradientSky id={`${id}sbsky`} top="#020714" mid="#071636" bot="#0E285C" y1={ground} />
        <Rays x={ax} y={-200} t={t} color="#5CE1FF" o={0.12} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="rocks" color="#081126" rim={OPAL.oceanBright} />;
  }
  return (
    <g>
      <path
        d={`M -400 ${ground} L ${0.14 * W} ${ground - 95} L ${0.46 * W} ${ground - 55} L ${0.8 * W} ${ground - 120} L ${W + 400} ${ground} Z`}
        fill="#0F1F44"
        stroke={OUTLINE}
        strokeWidth={SW}
      />
      {/* Pressing water weight arrows */}
      {[-95, 0, 95].map((dx, i) => (
        <g key={i} transform={`translate(${ax + dx} ${ay + press})`} opacity={0.8}>
          <line x1={0} y1={-110} x2={0} y2={65} stroke={OPAL.oceanFoam} strokeWidth={8} strokeLinecap="round" />
          <polygon points="-20,45 20,45 0,85" fill={OPAL.oceanFoam} stroke={OUTLINE} strokeWidth={3} />
        </g>
      ))}
      <BrandChip x={ax} y={ay - 145} t={t} text={tag === 'S84' ? 'NEW OCEAN FLOOR' : '35 KM WATER WEIGHT'} color={PALETTE.cyan} />
      <ShoreGround W={W} ground={ground} fill="#142954" subFill="#0A1733" rim={OPAL.oceanFoam} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 440]]} veil={0.26} dustSeed={379} />
    </g>
  );
};

export const PressureSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const tag = shotTag(id);
  const triple = tag === 'S79';
  const target = triple ? 1700 : 570;
  const val = Math.round(target * easeOut(clamp(t / 22)));
  const ang = lerp(-130, 125, easeOut(clamp(t / 22)));

  if (layer === 'far') {
    return <SpaceFar t={t} id={id} seed={211} tint="#0D2250" rays={{ x: hx, y: hy, color: '#5CE1FF', o: 0.14 }} />;
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="bubbles" />;
  }
  return (
    <g>
      <PanelCard x={hx} y={hy} w={370} h={310} t={t} accent={triple ? PALETTE.red : PALETTE.cyan}>
        <text x={0} y={-105} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={PALETTE.cream} letterSpacing={2.5}>
          {triple ? 'EARTH DEPTH PRESSURE' : 'LUNAR SEABED PRESSURE'}
        </text>
        <circle cx={0} cy={10} r={96} fill="#0B132B" stroke={OUTLINE} strokeWidth={SW} />
        <path d="M -74 52 A 84 84 0 1 1 74 52" fill="none" stroke={triple ? PALETTE.red : PALETTE.cyan} strokeWidth={10} strokeLinecap="round" />
        <g transform={`translate(0 10) rotate(${ang})`}>
          <line x1={0} y1={12} x2={0} y2={-72} stroke={PALETTE.gold} strokeWidth={6} strokeLinecap="round" />
        </g>
        <circle cx={0} cy={10} r={12} fill={PALETTE.gold} />
        <text x={0} y={118} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={42} fill={PALETTE.gold}>
          {val} BAR
        </text>
      </PanelCard>
      <ShoreGround W={W} ground={ground} fill="#121C3A" rim={PALETTE.cyan} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 460]]} veil={0.22} dustSeed={389} />
    </g>
  );
};

export const GravitySet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const gx = vert ? 0.56 * W : 0.72 * W;
  const gy = vert ? 0.43 * H : 0.47 * H;
  const bounce = Math.abs(Math.sin(t / 14)) * 95;

  if (layer === 'far') {
    return <SpaceFar t={t} id={id} seed={223} tint="#151D3E" rays={{ x: gx, y: gy, color: '#D5DCF0', o: 0.13 }} />;
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="rocks" color="#1A1D2E" rim={OPAL.moonRim} />;
  }
  return (
    <g>
      <PanelCard x={gx} y={gy} w={370} h={280} t={t} accent={PALETTE.gold}>
        <text x={0} y={-95} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={PALETTE.cream} letterSpacing={2.5}>
          GRAVITY COMPARISON
        </text>
        {/* Earth 1G short bounce vs Moon 1/6G high float bounce */}
        <line x1={-130} y1={85} x2={130} y2={85} stroke={OPAL.moonRim} strokeWidth={4} />
        <circle cx={-68} cy={66 - bounce * 0.16} r={18} fill={OPAL.oceanBright} stroke={OUTLINE} strokeWidth={3.5} />
        <circle cx={68} cy={66 - bounce} r={18} fill={OPAL.iceCyan} stroke={OUTLINE} strokeWidth={3.5} />
        <text x={-68} y={118} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.cream}>
          1.0 G
        </text>
        <text x={68} y={118} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={22} fill={PALETTE.gold}>
          1/6 G
        </text>
      </PanelCard>
      <ShoreGround W={W} ground={ground} fill="#343A52" subFill="#22273A" rim={OPAL.moonRim} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 440]]} veil={0.22} dustSeed={397} />
    </g>
  );
};

export const RockPoresSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const rx = vert ? 0.56 * W : 0.72 * W;
  const ry = vert ? 0.44 * H : 0.49 * H;
  const fillProg = easeInOut(clamp(t / 24));

  if (layer === 'far') {
    return <GradientSky id={`${id}rpsky`} top="#070E21" mid="#111C38" bot="#1B2848" y1={ground} />;
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="rocks" color="#191D2E" rim={OPAL.oceanFoam} />;
  }
  return (
    <g>
      <g transform={`translate(${rx} ${ry})`}>
        <Glow x={0} y={0} r={250} kind="cool" o={0.44} />
        <rect x={-205} y={-140} width={410} height={280} rx={22} fill="#3D4359" stroke={OUTLINE} strokeWidth={SW} />
        {/* Branching rock pore channels flooding with blue seawater */}
        <path
          d="M -180 -60 L -60 -35 L 25 -80 L 165 -30 M -60 -35 L -10 45 L 155 75 M -165 65 L -75 30 L -10 45"
          fill="none"
          stroke="#191D2C"
          strokeWidth={24}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M -180 -60 L -60 -35 L 25 -80 L 165 -30 M -60 -35 L -10 45 L 155 75 M -165 65 L -75 30 L -10 45"
          fill="none"
          stroke={OPAL.oceanBright}
          strokeWidth={14}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="600"
          strokeDashoffset={600 * (1 - fillProg)}
        />
        <BrandChip x={0} y={-172} t={t} text="REGOLITH ABSORPTION" color={PALETTE.cyan} />
      </g>
      <ShoreGround W={W} ground={ground} fill="#2B3147" rim={OPAL.oceanFoam} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 440]]} veil={0.22} dustSeed={409} />
    </g>
  );
};

export const ChemistrySet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const cx = vert ? 0.56 * W : 0.72 * W;
  const cy = vert ? 0.44 * H : 0.49 * H;
  const grow = backOut(clamp(t / 14));

  if (layer === 'far') {
    return (
      <g>
        <GradientSky id={`${id}chsky`} top="#050F26" mid="#0B224A" bot="#12386E" y1={ground} />
        <Rays x={cx} y={cy - 160} t={t} color="#5CE1FF" o={0.14} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="crystals" color="#112A4A" rim={PALETTE.cyan} />;
  }
  return (
    <g>
      <g transform={`translate(${cx} ${cy + 95}) scale(${grow})`}>
        <Glow x={0} y={-85} r={250} kind="cool" o={0.55} />
        {/* Growing mineral crystal clusters */}
        <polygon points="-110,0 -82,-145 -38,0" fill={PALETTE.green} stroke={OUTLINE} strokeWidth={SW} />
        <polygon points="-40,0 -8,-195 36,0" fill={PALETTE.cyan} stroke={OUTLINE} strokeWidth={SW} />
        <polygon points="32,0 74,-155 112,0" fill={PALETTE.gold} stroke={OUTLINE} strokeWidth={SW} />
        {[0, 1, 2, 3, 4].map((i) => {
          const rise = ((t * 1.6 + i * 38) % 160);
          return (
            <circle
              key={i}
              cx={-75 + i * 38}
              cy={-80 - rise}
              r={7}
              fill={OPAL.icePale}
              opacity={0.75 * (1 - rise / 160)}
            />
          );
        })}
      </g>
      <ShoreGround W={W} ground={ground} fill="#142B4F" rim={PALETTE.cyan} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 450]]} veil={0.22} dustSeed={419} />
    </g>
  );
};

export const SETS_B = {
  nightcold: NightColdSet,
  boilfreeze: BoilFreezeSet,
  steam: SteamSet,
  icelid: IceLidSet,
  salt: SaltSet,
  underice: UnderIceSet,
  tide: TideSet,
  cracks: CracksSet,
  dryearth: DryEarthSet,
  saltflat: SaltFlatSet,
  ship: ShipSet,
  norain: NoRainSet,
  verdict: VerdictSet,
  seabed: SeabedSet,
  pressure: PressureSet,
  gravity: GravitySet,
  rockpores: RockPoresSet,
  chemistry: ChemistrySet,
};
