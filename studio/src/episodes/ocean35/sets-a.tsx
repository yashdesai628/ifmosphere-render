import React from 'react';
import { PALETTE, FONTS, BrandLabel, BrandChip } from '../../brand';
import { clamp, lerp, easeInOut, easeOut, backOut, rnd } from '../../engine/anim';
import { Glow, Cone } from '../../engine/light';
import { Stars, Sun, Rays, Haze, Foreground } from '../../engine/kit';
import type { SetProps } from './render';
import {
  OUTLINE, SW, OPAL, shotTag, heroBox, GradientSky, SpaceFar,
  MidAtmosphere, ShoreGround, NearEdges, MoonGlobe, EarthGlobe, OceanStream,
  WaterColumn, DepthRuler, PanelCard, EverestShape,
} from './scenery';

export const PourSceneSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const { vert } = heroBox(W, H);
  const tag = shotTag(id);
  const ex = vert ? 0.22 * W : 0.16 * W;
  const ey = vert ? 0.35 * H : 0.34 * H;
  const er = vert ? 76 : 100;
  const mx = vert ? 0.72 * W : 0.76 * W;
  const my = vert ? 0.42 * H : 0.45 * H;
  const mr = vert ? 156 : 212;

  if (layer === 'far') {
    return (
      <SpaceFar
        t={t}
        id={id}
        seed={11}
        tint="#163570"
        rays={{ x: mx, y: my, color: '#7AD7FF', o: 0.14 }}
      />
    );
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="rocks" color="#110E20" rim="#52628A" />;
  }
  const boost = tag === 'S2' || Boolean(sp.intense) ? 1.15 : 1;
  return (
    <g>
      {/* Distant dry basin rim silhouettes (back tonal plane) */}
      <path
        d={`M -600 ${ground} L -200 ${ground - 90} L ${0.24 * W} ${ground - 55} L ${0.52 * W} ${ground - 110} L ${0.84 * W} ${ground - 65} L ${W + 500} ${ground} Z`}
        fill="#151930"
        stroke={OUTLINE}
        strokeWidth={3}
      />
      <EarthGlobe id={`${id}e`} x={ex} y={ey} r={er} t={t} />
      <MoonGlobe id={`${id}m`} x={mx} y={my} r={mr} t={t} variant="blue" cracks={tag === 'S5' ? 1 : 0} />
      <OceanStream
        x0={ex + er * 0.78}
        y0={ey - er * 0.12}
        x1={mx - mr * 0.62}
        y1={my - mr * 0.56}
        t={t * boost}
      />
      {tag === 'S5' ? (
        <circle
          cx={mx}
          cy={my}
          r={mr + 24 + Math.sin(t / 10) * 5}
          fill="none"
          stroke={OPAL.oceanFoam}
          strokeWidth={3}
          strokeDasharray="16 14"
          opacity={0.55}
        />
      ) : null}
      <ShoreGround W={W} ground={ground} fill="#252136" subFill="#181526" cracks seed={19} />
      <MidAtmosphere
        id={id}
        t={t}
        W={W}
        H={H}
        ground={ground}
        lights={[[ex, ey, er * 2.5], [mx, my, mr * 2.4]]}
        veil={0.22}
        dustSeed={31}
      />
    </g>
  );
};

export const BlueMoonSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const tag = shotTag(id);
  const fromEarth = tag === 'S59' || tag === 'S60' || Boolean(sp.fromEarth);
  const mr = vert ? 162 : 228;
  const mx = hx;
  const my = vert ? 0.42 * H : 0.45 * H;

  if (layer === 'far') {
    return (
      <SpaceFar
        t={t}
        id={id}
        seed={22}
        tint={fromEarth ? '#102B5C' : '#143878'}
        rays={{ x: mx, y: my, color: '#9BE7FF', o: 0.16 }}
      />
    );
  }
  if (layer === 'near') {
    return (
      <NearEdges
        W={W}
        H={H}
        ground={ground}
        t={t}
        mode={fromEarth ? 'rocks' : 'ice'}
        color="#11162B"
        rim={OPAL.oceanFoam}
      />
    );
  }
  return (
    <g>
      {/* Distant dark headland/rooftop silhouette */}
      <path
        d={
          fromEarth
            ? `M -400 ${ground} L ${0.08 * W} ${ground - 75} L ${0.18 * W} ${ground - 75} L ${0.22 * W} ${ground - 40} L ${0.8 * W} ${ground - 45} L ${0.88 * W} ${ground - 95} L ${W + 400} ${ground} Z`
            : `M -400 ${ground} Q ${0.25 * W} ${ground - 75} ${0.55 * W} ${ground - 35} T ${W + 400} ${ground} Z`
        }
        fill="#131932"
        stroke={OUTLINE}
        strokeWidth={3}
      />
      {/* Tiny Earth in sky when viewing Blue Moon */}
      {!fromEarth ? (
        <EarthGlobe
          id={`${id}re`}
          x={vert ? 0.16 * W : 0.14 * W}
          y={vert ? 0.34 * H : 0.28 * H}
          r={vert ? 32 : 42}
          t={t}
          dry={tag === 'S121' || tag === 'S140'}
        />
      ) : null}
      <MoonGlobe
        id={`${id}bm`}
        x={mx}
        y={my}
        r={mr}
        t={t}
        variant={fromEarth ? 'ice' : 'blue'}
        cracks={fromEarth ? 2 : tag === 'S22' || tag === 'S23' ? 0 : 1}
      />
      {/* 35 KM concentric depth shell indicator */}
      <circle
        cx={mx}
        cy={my}
        r={mr + 18 + Math.sin(t / 12) * 4}
        fill="none"
        stroke={PALETTE.gold}
        strokeWidth={3}
        strokeDasharray="14 14"
        opacity={tag === 'S3' || tag === 'S22' || tag === 'S140' ? 0.72 : 0.36}
      />
      {tag === 'S3' || tag === 'S22' || tag === 'S140' ? (
        <BrandChip x={mx} y={my + mr + 42} t={t} text="35 KM GLOBAL SEA" color={PALETTE.cyan} />
      ) : null}
      <ShoreGround
        W={W}
        ground={ground}
        fill={fromEarth ? '#1C223B' : '#182444'}
        rim={OPAL.oceanFoam}
      />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[mx, my, mr * 2.5]]} veil={0.22} dustSeed={41} />
    </g>
  );
};

export const DryBeachSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const { vert } = heroBox(W, H);
  const tag = shotTag(id);
  const bx = vert ? 0.66 * W : 0.76 * W;
  const by = vert ? 0.48 * H : ground - 36;

  if (layer === 'far') {
    return (
      <g>
        <GradientSky id={`${id}sky`} top="#2B213A" mid="#7A5B57" bot="#C99F79" y1={ground} />
        <Sun x={vert ? 0.24 * W : 0.22 * W} y={vert ? 0.34 * H : 0.28 * H} r={48} t={t} />
        <Haze y={ground - 120} h={280} o={0.38} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="crystals" color="#3D2B2A" rim={OPAL.salt} />;
  }
  return (
    <g>
      {/* Distant dry seabed shelves */}
      <path
        d={`M -400 ${ground} L -100 ${ground - 135} L ${0.35 * W} ${ground - 80} L ${0.72 * W} ${ground - 145} L ${W + 400} ${ground - 70} L ${W + 400} ${ground} Z`}
        fill="#5C443D"
        stroke={OUTLINE}
        strokeWidth={3.5}
      />
      <path
        d={`M -400 ${ground} Q ${0.3 * W} ${ground - 58} ${0.75 * W} ${ground - 42} L ${W + 400} ${ground} Z`}
        fill="#8A6853"
        stroke={OUTLINE}
        strokeWidth={3.5}
      />
      {/* Stranded boat tilted in dry basin */}
      <g transform={`translate(${bx} ${by}) rotate(-11)`}>
        <ellipse cx={0} cy={38} rx={125} ry={18} fill="#1A1215" opacity={0.4} />
        <path
          d="M -115 -18 L 122 -18 L 88 32 L -84 32 Z"
          fill="#6C493C"
          stroke={OUTLINE}
          strokeWidth={SW}
          strokeLinejoin="round"
        />
        <rect x={-48} y={-58} width={64} height={40} rx={6} fill="#CFC6BA" stroke={OUTLINE} strokeWidth={SW} />
        <line x1={38} y1={-18} x2={38} y2={-95} stroke={OUTLINE} strokeWidth={5} />
        <line x1={12} y1={-72} x2={64} y2={-72} stroke={OUTLINE} strokeWidth={4} />
      </g>
      {/* Ghost water level line on S127 or sp.ghost */}
      {tag === 'S127' || Boolean(sp.ghost) ? (
        <g opacity={0.55}>
          <line x1={-200} y1={ground - 165} x2={W + 200} y2={ground - 165} stroke={OPAL.oceanFoam} strokeWidth={3} strokeDasharray="16 14" />
          <BrandLabel x={vert ? 0.72 * W : 0.84 * W} y={ground - 185} t={t} text="FORMER SEA LEVEL" size={22} color={OPAL.oceanFoam} />
        </g>
      ) : null}
      <ShoreGround W={W} ground={ground} fill="#B39B84" subFill="#7D6252" rim={OPAL.salt} cracks seed={67} />
      {/* Salt crystal clusters on ground */}
      {[0.14 * W, 0.86 * W].map((sx, i) => (
        <g key={i} transform={`translate(${sx} ${ground + 16})`}>
          <polygon points="-24,0 -10,-28 6,0" fill={OPAL.salt} stroke={OUTLINE} strokeWidth={3} />
          <polygon points="0,0 16,-36 30,0" fill="#FFFFFF" stroke={OUTLINE} strokeWidth={3} />
        </g>
      ))}
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[bx, by, 340]]} veil={0.18} dustSeed={73} dustO={0.5} />
    </g>
  );
};

export const GuessCardsSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const tag = shotTag(id);
  const crossed = tag === 'S8' || Boolean(sp.crossed);

  if (layer === 'far') {
    return <SpaceFar t={t} id={id} seed={33} tint="#181238" rays={{ x: hx, y: hy, color: '#FFB84D', o: 0.12 }} />;
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="rocks" color="#0F0D1D" rim="#3B3A5E" />;
  }
  const cards = [
    { label: '10 M', sub: 'DEEP POOL', dy: -135 },
    { label: '100 M', sub: 'GREAT LAKE', dy: 0 },
    { label: '4 KM', sub: 'EARTH SEA', dy: 135 },
  ];
  return (
    <g>
      <rect x={-400} y={ground - 460} width={W + 800} height={460} fill="#100E20" opacity={0.6} />
      {cards.map((c, i) => {
        const pop = backOut(clamp((t - i * 4) / 8));
        const cx = vert ? 0.54 * W : 0.74 * W;
        const cy = (vert ? 0.43 * H : 0.48 * H) + c.dy * (vert ? 0.85 : 1);
        const strike = crossed ? clamp((t - 4 - i * 4) / 8) : 0;
        return (
          <g key={i} transform={`translate(${cx} ${cy}) scale(${pop})`}>
            <Glow x={0} y={0} r={210} kind={crossed ? 'red' : 'cool'} o={0.28} />
            <rect x={-190} y={-48} width={380} height={96} rx={16} fill={OPAL.stage} stroke={crossed ? OPAL.alertRed : OPAL.oceanFoam} strokeWidth={SW} />
            <text x={-155} y={10} fontFamily={FONTS.ui} fontWeight={700} fontSize={36} fill={PALETTE.gold}>
              {c.label}
            </text>
            <text x={-20} y={8} fontFamily={FONTS.ui} fontSize={24} fill={PALETTE.cream} letterSpacing={2}>
              {c.sub}
            </text>
            {strike > 0 ? (
              <g stroke={OPAL.alertRed} strokeWidth={7} strokeLinecap="round">
                <line x1={-175} y1={-32} x2={lerp(-175, 175, easeOut(strike))} y2={lerp(-32, 32, easeOut(strike))} />
                <line x1={175} y1={-32} x2={lerp(175, -175, easeOut(strike))} y2={lerp(-32, 32, easeOut(strike))} />
              </g>
            ) : null}
          </g>
        );
      })}
      {crossed ? (
        <BrandChip x={vert ? 0.54 * W : 0.74 * W} y={(vert ? 0.43 * H : 0.48 * H) + 215} t={t - 10} text="TOO SHALLOW!" color={PALETTE.red} />
      ) : null}
      <ShoreGround W={W} ground={ground} fill="#1C1930" rim={PALETTE.gold} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 460]]} veil={0.24} dustSeed={53} />
    </g>
  );
};

export const EverestSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert } = heroBox(W, H);
  const tag = shotTag(id);
  const colX = vert ? 0.52 * W : 0.65 * W;
  const colW = vert ? 340 : 420;
  const colH = vert ? 540 : 540;
  const colTop = vert ? 0.34 * H : ground - colH;
  const stackBase = colTop + colH;
  const eachH = 120;

  if (layer === 'far') {
    return (
      <g>
        <GradientSky id={`${id}evsky`} top="#070E22" mid="#132B56" bot="#1E4B8A" y1={ground} />
        <Stars seed={91} x0={-800} y0={-800} w={3400} h={1600} t={t} n={75} o={0.6} />
        <Rays x={colX + colW / 2} y={colTop - 80} t={t} color="#9BE7FF" o={0.13} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="bubbles" />;
  }
  return (
    <g>
      <path
        d={`M -400 ${ground} L ${0.1 * W} ${ground - 130} L ${0.28 * W} ${ground - 40} L ${W + 400} ${ground - 90} L ${W + 400} ${ground} Z`}
        fill="#152142"
        stroke={OUTLINE}
        strokeWidth={3}
      />
      <WaterColumn id={`${id}wc`} x={colX} y={colTop} w={colW} h={colH} t={t} seed={29} />
      {/* 4 stacked Everests inside water column */}
      {[0, 1, 2, 3].map((i) => {
        const drop = backOut(clamp((t - i * 3) / 9));
        return (
          <g key={i} transform={`translate(0 ${(1 - drop) * -35})`} opacity={drop}>
            <EverestShape x={colX + colW * 0.48} y={stackBase - i * eachH} w={185 - i * 10} h={eachH + 6} />
          </g>
        );
      })}
      {/* Room above surface marker on S10 / S26 */}
      <line x1={colX - 24} y1={colTop} x2={colX + colW + 24} y2={colTop} stroke={OPAL.icePale} strokeWidth={4} />
      <DepthRuler
        x={colX + colW + 30}
        y0={colTop}
        y1={stackBase}
        t={t}
        maxKm={35}
        color={tag === 'S10' || tag === 'S26' ? PALETTE.cyan : PALETTE.gold}
      />
      <ShoreGround W={W} ground={ground} fill="#141C36" rim={OPAL.oceanFoam} />
      <MidAtmosphere
        id={id}
        t={t}
        W={W}
        H={H}
        ground={ground}
        lights={[[colX + colW / 2, colTop + colH / 2, 460]]}
        veil={0.22}
        dustSeed={88}
      />
    </g>
  );
};

export const CountCalSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const tag = shotTag(id);
  const cx = vert ? 0.52 * W : 0.72 * W;
  const cy = vert ? 0.42 * H : 0.48 * H;
  const target = tag === 'S139' ? 35000 : 35;
  const unit = tag === 'S139' ? 'METRES' : 'KM DEEP';
  const countVal = Math.round(target * easeOut(clamp(t / 24)));

  if (layer === 'far') {
    return <SpaceFar t={t} id={id} seed={45} tint="#18173D" rays={{ x: cx, y: cy, color: '#FFD466', o: 0.14 }} />;
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="rocks" color="#0F0D1E" rim={PALETTE.gold} />;
  }
  return (
    <g>
      <circle cx={cx} cy={cy} r={270} fill="none" stroke={OPAL.oceanBright} strokeWidth={2.5} strokeDasharray="12 18" opacity={0.35} />
      {tag === 'S12' ? (
        <g>
          {[
            { n: '01', txt: 'DEPTH', col: PALETTE.cyan, dy: -120 },
            { n: '02', txt: 'BOILING', col: PALETTE.orange, dy: 0 },
            { n: '03', txt: 'LOSS', col: PALETTE.red, dy: 120 },
          ].map((b, i) => (
            <PanelCard key={i} x={cx} y={cy + b.dy} w={370} h={94} t={t - i * 4} accent={b.col}>
              <text x={-145} y={12} fontFamily={FONTS.ui} fontWeight={700} fontSize={36} fill={b.col}>
                {b.n}
              </text>
              <text x={-60} y={12} fontFamily={FONTS.title} fontWeight={800} fontSize={34} fill={PALETTE.cream} letterSpacing={2}>
                {b.txt}
              </text>
            </PanelCard>
          ))}
        </g>
      ) : (
        <PanelCard x={cx} y={cy} w={420} h={230} t={t} accent={PALETTE.gold}>
          <circle cx={-168} cy={-74} r={8} fill={Math.sin(t / 6) > 0 ? PALETTE.gold : PALETTE.cyan} />
          <text x={-146} y={-65} fontFamily={FONTS.ui} fontSize={22} fill={PALETTE.cream} letterSpacing={3}>
            OCEAN MOON READOUT
          </text>
          <text x={0} y={24} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={84} fill={PALETTE.gold}>
            {countVal.toLocaleString()}
          </text>
          <text x={0} y={76} textAnchor="middle" fontFamily={FONTS.ui} fontSize={26} fill={PALETTE.cyan} letterSpacing={3}>
            {unit}
          </text>
        </PanelCard>
      )}
      <ShoreGround W={W} ground={ground} fill="#18152C" rim={PALETTE.gold} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 450]]} veil={0.22} dustSeed={109} />
    </g>
  );
};

export const EarthOceansSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const tag = shotTag(id);
  const er = vert ? 160 : 196;
  const ex = hx;
  const ey = vert ? 0.42 * H : 0.46 * H;
  const showThin = tag === 'S16' || tag === 'S126' || Boolean(sp.thin);

  if (layer === 'far') {
    return (
      <SpaceFar
        t={t}
        id={id}
        seed={55}
        tint="#11346E"
        sun={{ x: vert ? 0.16 * W : 0.14 * W, y: vert ? 0.34 * H : 0.28 * H, r: 46 }}
      />
    );
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="rocks" color="#0F1326" rim={OPAL.oceanFoam} />;
  }
  return (
    <g>
      <circle cx={ex} cy={ey} r={er + 48} fill="none" stroke={OPAL.oceanFoam} strokeWidth={2} strokeDasharray="8 14" opacity={0.35} />
      <EarthGlobe id={`${id}eo`} x={ex} y={ey} r={er} t={t} />
      {showThin ? (
        <g>
          <circle
            cx={ex}
            cy={ey}
            r={er + 8}
            fill="none"
            stroke={PALETTE.cyan}
            strokeWidth={6}
            opacity={0.75 + 0.2 * Math.sin(t / 8)}
          />
          <BrandChip x={ex} y={ey + er + 44} t={t} text="~4 KM THIN FILM" color={PALETTE.cyan} />
        </g>
      ) : null}
      {tag === 'S15' ? (
        <PanelCard x={ex - er - 110} y={ey - 40} w={210} h={115} t={t} accent={PALETTE.cyan}>
          <text x={0} y={-6} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={36} fill={PALETTE.gold}>
            1.3B
          </text>
          <text x={0} y={32} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={PALETTE.cream}>
            KM CUBED
          </text>
        </PanelCard>
      ) : null}
      <ShoreGround W={W} ground={ground} fill="#141C35" rim={OPAL.oceanFoam} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[ex, ey, er * 2.5]]} veil={0.22} dustSeed={115} />
    </g>
  );
};

export const MarianaSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const { vert } = heroBox(W, H);
  const tag = shotTag(id);
  const dry = tag === 'S64' || Boolean(sp.dry);
  const tx = vert ? 0.56 * W : 0.71 * W;
  const topY = vert ? 0.34 * H : 0.29 * H;
  const botY = vert ? 0.58 * H : ground - 26;

  if (layer === 'far') {
    return dry ? (
      <GradientSky id={`${id}mdry`} top="#211820" mid="#5A3D35" bot="#8D6450" y1={ground} />
    ) : (
      <GradientSky id={`${id}mwet`} top="#051129" mid="#0B2454" bot="#11387A" y1={ground} />
    );
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode={dry ? 'rocks' : 'bubbles'} color="#23191A" rim="#6A4D44" />;
  }
  return (
    <g>
      {!dry ? (
        <rect x={-400} y={topY} width={W + 800} height={botY - topY + 200} fill={OPAL.oceanMid} opacity={0.45} />
      ) : null}
      {/* V-shaped Mariana Trench walls */}
      <path
        d={`M -400 ${topY} L ${tx - 240} ${topY} L ${tx - 95} ${lerp(topY, botY, 0.55)} L ${tx - 32} ${botY} L ${tx + 32} ${botY} L ${tx + 95} ${lerp(topY, botY, 0.55)} L ${tx + 240} ${topY} L ${W + 400} ${topY} L ${W + 400} ${ground + 300} L -400 ${ground + 300} Z`}
        fill={dry ? '#5C4136' : '#122142'}
        stroke={OUTLINE}
        strokeWidth={SW}
        strokeLinejoin="round"
      />
      <path
        d={`M ${tx - 190} ${topY + 45} L ${tx - 70} ${lerp(topY, botY, 0.6)} L ${tx} ${botY - 8} L ${tx + 70} ${lerp(topY, botY, 0.6)} L ${tx + 190} ${topY + 45}`}
        fill="none"
        stroke={dry ? '#9E7760' : '#294985'}
        strokeWidth={4}
      />
      {!dry ? (
        <Cone d={`M ${tx - 60} ${topY} L ${tx + 60} ${topY} L ${tx + 28} ${botY} L ${tx - 28} ${botY} Z`} o={0.28} />
      ) : null}
      <DepthRuler
        x={tx + 190}
        y0={topY}
        y1={botY}
        t={t}
        maxKm={11}
        color={dry ? PALETTE.orange : PALETTE.cyan}
      />
      {tag === 'S28' ? (
        <BrandChip x={tx} y={topY - 28} t={t} text="< 1/3 OF 35 KM" color={PALETTE.gold} />
      ) : null}
      <ShoreGround W={W} ground={ground} fill={dry ? '#785546' : '#101B36'} rim={dry ? OPAL.salt : OPAL.oceanFoam} cracks={dry} />
      <MidAtmosphere
        id={id}
        t={t}
        W={W}
        H={H}
        ground={ground}
        lights={[[tx, (topY + botY) / 2, 420]]}
        veil={0.24}
        dustSeed={122}
      />
    </g>
  );
};

export const MoonCompareSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert } = heroBox(W, H);
  const tag = shotTag(id);
  const quietGrey = tag === 'S137' || tag === 'S138';
  const ey = vert ? 0.41 * H : 0.45 * H;
  const ex = vert ? 0.34 * W : 0.64 * W;
  const mx = vert ? 0.72 * W : 0.85 * W;

  if (layer === 'far') {
    return <SpaceFar t={t} id={id} seed={63} tint="#151E42" rays={{ x: mx, y: ey, color: '#D5DCF0', o: 0.12 }} />;
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="rocks" color="#121426" rim={OPAL.moonRim} />;
  }
  return (
    <g>
      {quietGrey ? (
        <g>
          <MoonGlobe id={`${id}qm`} x={vert ? 0.56 * W : 0.74 * W} y={ey} r={vert ? 155 : 210} t={t} variant="grey" />
          {tag === 'S138' ? (
            <circle
              cx={vert ? 0.56 * W : 0.74 * W}
              cy={ey}
              r={(vert ? 155 : 210) + 18}
              fill="none"
              stroke={OPAL.oceanBright}
              strokeWidth={4}
              strokeDasharray="18 16"
              opacity={0.35 + 0.3 * Math.sin(t / 10)}
            />
          ) : null}
        </g>
      ) : (
        <g>
          <EarthGlobe id={`${id}ce`} x={ex} y={ey} r={vert ? 125 : 155} t={t} />
          <MoonGlobe id={`${id}cm`} x={mx} y={ey} r={vert ? 46 : 56} t={t} variant="grey" />
          {tag === 'S19' ? (
            <g>
              <circle cx={mx} cy={ey} r={vert ? 64 : 74} fill="none" stroke={PALETTE.gold} strokeWidth={3} strokeDasharray="10 8" />
              <BrandChip x={mx} y={ey + 106} t={t} text="38M KM2" color={PALETTE.gold} />
            </g>
          ) : null}
        </g>
      )}
      <ShoreGround W={W} ground={ground} fill="#1E2238" rim={OPAL.moonRim} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[mx, ey, 360], [ex, ey, 380]]} veil={0.22} dustSeed={133} />
    </g>
  );
};

export const CalculatorSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const tag = shotTag(id);
  const res = Math.round(35 * easeOut(clamp((t - 4) / 18)));

  if (layer === 'far') {
    return <SpaceFar t={t} id={id} seed={71} tint="#151C45" rays={{ x: hx, y: hy, color: '#FFD466', o: 0.14 }} />;
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="rocks" color="#0F0E1F" rim={PALETTE.cyan} />;
  }
  return (
    <g>
      <PanelCard x={hx} y={hy} w={vert ? 460 : 520} h={310} t={t} accent={tag === 'S21' ? PALETTE.gold : PALETTE.cyan}>
        <text x={0} y={-88} textAnchor="middle" fontFamily={FONTS.ui} fontSize={26} fill={PALETTE.cyan} letterSpacing={2}>
          1,335,000,000 KM3
        </text>
        <text x={0} y={-44} textAnchor="middle" fontFamily={FONTS.ui} fontSize={24} fill={PALETTE.cream} letterSpacing={3}>
          DIVIDED BY 38,000,000 KM2
        </text>
        <line x1={-185} y1={-14} x2={185} y2={-14} stroke={PALETTE.gold} strokeWidth={4} strokeLinecap="round" />
        <text x={0} y={76} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={86} fill={PALETTE.gold}>
          = {res} KM
        </text>
      </PanelCard>
      <ShoreGround W={W} ground={ground} fill="#18172E" rim={PALETTE.cyan} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 480]]} veil={0.22} dustSeed={144} />
    </g>
  );
};

export const PlaneSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert } = heroBox(W, H);
  const tag = shotTag(id);
  const px = vert ? 0.56 * W : 0.72 * W;
  const py = vert ? 0.46 * H : 0.54 * H;
  const bob = Math.sin(t / 12) * 8;
  const surfY = vert ? 0.30 * H : 0.27 * H;

  if (layer === 'far') {
    return <GradientSky id={`${id}psky`} top="#071330" mid="#133B78" bot="#1D5EB2" y1={ground} />;
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="clouds" color="#B8E4FF" />;
  }
  return (
    <g>
      {tag === 'S30' ? (
        <WaterColumn id={`${id}pw`} x={-200} y={surfY} w={W + 400} h={ground - surfY + 120} t={t} seed={52} />
      ) : (
        <line x1={-200} y1={surfY} x2={W + 200} y2={surfY} stroke={OPAL.icePale} strokeWidth={4} strokeDasharray="16 14" opacity={0.75} />
      )}
      <BrandChip x={px} y={surfY - 26} t={t} text="35 KM SURFACE" color={PALETTE.cyan} />
      {/* Flat-vector cruising airliner */}
      <g transform={`translate(${px} ${py + bob})`}>
        <Glow x={0} y={0} r={190} kind="cool" o={0.38} />
        <line x1={-260} y1={8} x2={-90} y2={8} stroke="#FFFFFF" strokeWidth={5} opacity={0.4} strokeDasharray="24 12" />
        <path
          d="M -110 8 L 95 8 C 138 8 152 -6 125 -16 L -85 -16 L -120 -52 L -140 -52 L -125 -8 Z"
          fill={OPAL.salt}
          stroke={OUTLINE}
          strokeWidth={SW}
          strokeLinejoin="round"
        />
        <polygon points="-20,2 24,2 -46,44 -68,44" fill="#B5C7E0" stroke={OUTLINE} strokeWidth={SW} strokeLinejoin="round" />
        {[-55, -30, -5, 20, 45, 70].map((wx, i) => (
          <circle key={i} cx={wx} cy={-5} r={4} fill={PALETTE.cyan} />
        ))}
        <BrandChip x={0} y={76} t={t} text="CRUISE 10 KM" color={PALETTE.gold} />
      </g>
      <ShoreGround W={W} ground={ground} fill="#101D3B" rim={OPAL.oceanFoam} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[px, py, 360]]} veil={0.2} dustSeed={155} />
    </g>
  );
};

export const StackedSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert } = heroBox(W, H);
  const sx = vert ? 0.56 * W : 0.72 * W;
  const topY = vert ? 0.31 * H : ground - 530;
  const botY = vert ? 0.59 * H : ground - 10;
  const h3 = (botY - topY) / 3;

  if (layer === 'far') {
    return <GradientSky id={`${id}ssky`} top="#050D24" mid="#0D2658" bot="#153E85" y1={ground} />;
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="bubbles" />;
  }
  return (
    <g>
      <WaterColumn id={`${id}sw`} x={sx - 180} y={topY} w={360} h={botY - topY} t={t} seed={66} />
      {[0, 1, 2].map((i) => {
        const y0 = botY - (i + 1) * h3;
        const pop = easeOut(clamp((t - i * 4) / 10));
        return (
          <g key={i} opacity={pop}>
            <polygon
              points={`${sx - 170},${y0} ${sx - 55},${y0 + h3} ${sx + 55},${y0 + h3} ${sx + 170},${y0} ${sx + 170},${y0 + h3} ${sx - 170},${y0 + h3}`}
              fill={i === 0 ? '#16284D' : i === 1 ? '#1C3668' : '#244785'}
              stroke={OUTLINE}
              strokeWidth={3.5}
              opacity={0.85}
            />
            <line x1={sx - 175} y1={y0} x2={sx + 175} y2={y0} stroke={PALETTE.cyan} strokeWidth={2.5} strokeDasharray="10 8" />
          </g>
        );
      })}
      <DepthRuler x={sx + 195} y0={topY} y1={botY} t={t} maxKm={35} color={PALETTE.gold} />
      <ShoreGround W={W} ground={ground} fill="#0F1936" rim={OPAL.oceanFoam} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[sx, (topY + botY) / 2, 420]]} veil={0.22} dustSeed={166} />
    </g>
  );
};

export const FootprintSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const fx = vert ? 0.56 * W : 0.72 * W;
  const fy = vert ? 0.45 * H : ground - 80;

  if (layer === 'far') {
    return (
      <g>
        <GradientSky id={`${id}fsky`} top="#050E24" mid="#0D2658" bot="#16428A" y1={ground} />
        <Rays x={fx} y={-200} t={t} color="#9BE7FF" o={0.14} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="bubbles" />;
  }
  return (
    <g>
      <rect x={-400} y={-400} width={W + 800} height={ground + 400} fill={OPAL.oceanMid} opacity={0.32} />
      {/* Submerged regolith slab with Apollo bootprint */}
      <g transform={`translate(${fx} ${fy})`}>
        <Glow x={0} y={0} r={260} kind="cool" o={0.42} />
        <ellipse cx={0} cy={18} rx={210} ry={78} fill={OPAL.moonSlate} stroke={OUTLINE} strokeWidth={SW} />
        <ellipse cx={0} cy={10} rx={192} ry={66} fill={OPAL.moonGrey} />
        {/* Ribbed bootprint impression */}
        <g transform="rotate(-12)">
          <rect x={-82} y={-34} width={164} height={68} rx={32} fill="#363B4D" stroke={OUTLINE} strokeWidth={3.5} />
          {[-56, -34, -12, 10, 32, 54].map((rx, i) => (
            <line key={i} x1={rx} y1={-24} x2={rx} y2={24} stroke={OPAL.moonRim} strokeWidth={4} opacity={0.65} />
          ))}
        </g>
        <BrandChip x={0} y={-96} t={t} text="35 KM UNDERWATER" color={PALETTE.cyan} />
      </g>
      <ShoreGround W={W} ground={ground} fill="#1E2740" rim={OPAL.oceanFoam} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 420], [fx, fy, 320]]} veil={0.22} dustSeed={177} />
    </g>
  );
};

export const CraterSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const cx = vert ? 0.56 * W : 0.72 * W;
  const cy = vert ? 0.45 * H : ground - 40;
  const wave = Math.sin(t / 9) * 8;

  if (layer === 'far') {
    return <SpaceFar t={t} id={id} seed={81} tint="#12306A" rays={{ x: cx, y: cy - 180, color: '#9BE7FF', o: 0.14 }} />;
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="rocks" color="#13192D" rim={OPAL.oceanFoam} />;
  }
  return (
    <g>
      <g transform={`translate(${cx} ${cy})`}>
        <Glow x={0} y={-20} r={280} kind="cool" o={0.5} />
        {/* Drowned crater bowl filled with layered blue water */}
        <path
          d="M -250 -45 L -165 65 L 165 65 L 250 -45 L 290 85 L -290 85 Z"
          fill={OPAL.moonSlate}
          stroke={OUTLINE}
          strokeWidth={SW}
          strokeLinejoin="round"
        />
        <path
          d={`M -235 -38 Q -110 ${-46 + wave} 0 ${-38 - wave} T 235 -38 L 162 62 L -162 62 Z`}
          fill={OPAL.oceanBright}
          stroke={OUTLINE}
          strokeWidth={3.5}
        />
        <path
          d={`M -235 -38 Q -110 ${-46 + wave} 0 ${-38 - wave} T 235 -38`}
          fill="none"
          stroke={OPAL.icePale}
          strokeWidth={4}
        />
      </g>
      <ShoreGround W={W} ground={ground} fill="#1E2744" rim={OPAL.oceanFoam} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 440]]} veil={0.22} dustSeed={188} />
    </g>
  );
};

export const SeamountSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert } = heroBox(W, H);
  const tag = shotTag(id);
  const sx = vert ? 0.56 * W : 0.72 * W;
  const surfY = vert ? 0.30 * H : 0.25 * H;
  const wave = Math.sin(t / 9) * 8;

  if (layer === 'far') {
    return (
      <g>
        <GradientSky id={`${id}smsky`} top="#051026" mid="#0E2C62" bot="#174A9A" y1={ground} />
        <Rays x={sx} y={surfY - 80} t={t} color="#9BE7FF" o={0.14} />
      </g>
    );
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="bubbles" />;
  }
  return (
    <g>
      <path
        d={`M -300 ${surfY + wave} Q ${0.25 * W} ${surfY - wave} ${0.55 * W} ${surfY + wave} T ${W + 300} ${surfY + wave} L ${W + 300} ${ground + 200} L -300 ${ground + 200} Z`}
        fill={OPAL.oceanMid}
        opacity={0.42}
      />
      <line x1={-300} y1={surfY + wave} x2={W + 300} y2={surfY + wave} stroke={OPAL.icePale} strokeWidth={4} opacity={0.85} />
      {/* Submerged lunar massif */}
      <EverestShape x={sx} y={vert ? 0.58 * H : ground} w={vert ? 320 : 410} h={vert ? 260 : 340} />
      <BrandChip x={sx} y={surfY - 30} t={t} text={tag === 'S36' ? 'NOTHING POKES THROUGH' : 'SUBMERGED PEAK'} color={PALETTE.cyan} />
      <ShoreGround W={W} ground={ground} fill="#0F1C3A" rim={OPAL.oceanFoam} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[sx, 0.45 * H, 450]]} veil={0.22} dustSeed={199} />
    </g>
  );
};

export const NoAirSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const jitter = Math.sin(t * 0.9) * 2;

  if (layer === 'far') {
    return (
      <SpaceFar
        t={t}
        id={id}
        seed={93}
        sun={{ x: vert ? 0.16 * W : 0.14 * W, y: vert ? 0.34 * H : 0.27 * H, r: 44 }}
      />
    );
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="rocks" color="#1B1E2E" rim={OPAL.moonRim} />;
  }
  return (
    <g>
      <path
        d={`M -400 ${ground} L ${0.1 * W} ${ground - 95} L ${0.34 * W} ${ground - 40} L ${0.72 * W} ${ground - 115} L ${W + 400} ${ground} Z`}
        fill="#33384C"
        stroke={OUTLINE}
        strokeWidth={SW}
      />
      <PanelCard x={hx} y={hy} w={360} h={210} t={t} accent={PALETTE.red}>
        <text x={0} y={-55} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={PALETTE.cream} letterSpacing={2.5}>
          ATMOSPHERE PRESSURE
        </text>
        {/* Empty dial arc */}
        <path d="M -95 40 A 95 95 0 0 1 95 40" fill="none" stroke="#2D334D" strokeWidth={14} strokeLinecap="round" />
        <line
          x1={0}
          y1={40}
          x2={-82}
          y2={34 + jitter}
          stroke={PALETTE.red}
          strokeWidth={6}
          strokeLinecap="round"
        />
        <circle cx={0} cy={40} r={10} fill={PALETTE.red} />
        <text x={0} y={82} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={28} fill={PALETTE.red}>
          0.00 ATM (VACUUM)
        </text>
      </PanelCard>
      <ShoreGround W={W} ground={ground} fill="#464C63" subFill="#2D3245" rim={OPAL.moonRim} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 420]]} veil={0.22} dustSeed={205} />
    </g>
  );
};

export const BoilSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const bx = vert ? 0.56 * W : 0.72 * W;
  const by = vert ? 0.48 * H : ground - 35;

  if (layer === 'far') {
    return <SpaceFar t={t} id={id} seed={103} tint="#122B59" />;
  }
  if (layer === 'near') {
    return <NearEdges W={W} H={H} ground={ground} t={t} mode="steam" />;
  }
  return (
    <g>
      <WaterColumn id={`${id}boilw`} x={bx - 240} y={by - 120} w={480} h={160} t={t * 2.4} seed={71} />
      {/* Violent boiling bubbles and rising steam puffs */}
      <g>
        {Array.from({ length: 14 }).map((_, i) => {
          const px = bx - 200 + rnd(31, i) * 400;
          const rise = ((t * (2.6 + rnd(32, i) * 1.6) + i * 35) % 240);
          const py = by - 120 - rise;
          const r = 10 + (rise / 240) * 26;
          return (
            <circle
              key={i}
              cx={px + Math.sin(t / 7 + i) * 12}
              cy={py}
              r={r}
              fill={OPAL.icePale}
              opacity={0.55 * (1 - rise / 240)}
              stroke={OUTLINE}
              strokeWidth={2.5}
            />
          );
        })}
      </g>
      <BrandChip x={bx} y={by - 280} t={t} text="VACUUM BOILING!" color={PALETTE.orange} />
      <ShoreGround W={W} ground={ground} fill="#252A40" rim={OPAL.oceanFoam} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 460]]} veil={0.22} dustSeed={211} />
    </g>
  );
};

export const SunHotSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const { vert, hx, hy } = heroBox(W, H);
  const tx = vert ? 0.62 * W : 0.78 * W;
  const ty = vert ? 0.43 * H : 0.46 * H;
  const temp = Math.round(127 * easeOut(clamp(t / 20)));

  if (layer === 'far') {
    return (
      <SpaceFar
        t={t}
        id={id}
        seed={113}
        tint="#4D2418"
        sun={{ x: vert ? 0.24 * W : 0.22 * W, y: vert ? 0.34 * H : 0.27 * H, r: 78 }}
        rays={{ x: vert ? 0.24 * W : 0.22 * W, y: vert ? 0.34 * H : 0.27 * H, color: '#FFD466', o: 0.2 }}
      />
    );
  }
  if (layer === 'near') {
    return (
      <Foreground blur={8}>
        <circle cx={0.04 * W} cy={0.35 * H} r={120} fill="#FFB84D" opacity={0.18} />
        <circle cx={0.96 * W} cy={0.42 * H} r={140} fill="#FF8A3D" opacity={0.16} />
      </Foreground>
    );
  }
  return (
    <g>
      <WaterColumn id={`${id}shw`} x={-200} y={ground - 90} w={W + 400} h={130} t={t * 2} seed={83} />
      {/* Thermometer surging to 127 C */}
      <PanelCard x={tx} y={ty} w={230} h={285} t={t} accent={PALETTE.orange}>
        <rect x={-16} y={-95} width={32} height={145} rx={16} fill="#1E182E" stroke={OUTLINE} strokeWidth={3.5} />
        <rect
          x={-9}
          y={lerp(35, -84, easeInOut(clamp(t / 20)))}
          width={18}
          height={lerp(20, 130, easeInOut(clamp(t / 20)))}
          rx={9}
          fill="#FF6B4A"
        />
        <circle cx={0} cy={52} r={24} fill="#FF6B4A" stroke={OUTLINE} strokeWidth={3.5} />
        <Glow x={0} y={0} r={120} kind="warm" o={0.48} />
        <text x={0} y={114} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={36} fill={PALETTE.orange}>
          +{temp}°C
        </text>
      </PanelCard>
      <ShoreGround W={W} ground={ground} fill="#362833" rim={PALETTE.gold} />
      <MidAtmosphere id={id} t={t} W={W} H={H} ground={ground} lights={[[hx, hy, 450]]} veil={0.18} dustSeed={223} />
    </g>
  );
};

export const SETS_A = {
  pourhero: PourSceneSet,
  bluemoon: BlueMoonSet,
  drybeach: DryBeachSet,
  guesscards: GuessCardsSet,
  everest: EverestSet,
  countcal: CountCalSet,
  earthoceans: EarthOceansSet,
  mariana: MarianaSet,
  mooncompare: MoonCompareSet,
  calculator: CalculatorSet,
  plane: PlaneSet,
  stacked: StackedSet,
  footprint: FootprintSet,
  crater: CraterSet,
  seamount: SeamountSet,
  noair: NoAirSet,
  boil: BoilSet,
  sunhot: SunHotSet,
};
