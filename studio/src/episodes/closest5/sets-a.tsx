import React from 'react';
import { BrandChip, BrandLabel, FONTS, GroundPlane, PALETTE } from '../../brand';
import { clamp, easeInOut, easeOut, lerp } from '../../engine/anim';
import { Rays } from '../../engine/kit';
import { Dust, Glow, LightVeil } from '../../engine/light';
import { CounterProp, EarthProp, SunProp, ThermoProp } from './props';
import type { SetProps } from './render';
import {
  DeepSpaceFar,
  DiagramCard,
  GradientSky,
  INK,
  INK_WARM,
  NearCornerSilhouettes,
  NearOrbitEdge,
  SnowField,
  StageFloor,
  byLayer,
  layoutFor,
  shotMeta,
} from './sets-shared';

/** 1. Snow Sun hero: freezing snowfield + tilted Earth + huge gold Sun. */
const SnowSunSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, sp, id }) => {
  const L = layoutFor(W, H);
  const { num, variant, seed } = shotMeta(id, sp);
  const isHero = num === 1 && !variant;
  const sunX = L.vert ? 0.74 * W : 0.8 * W;
  const sunY = L.vert ? 0.46 * H : 0.44 * H;
  const sunR = (L.vert ? 152 : 184) * (variant === 'bright' ? 1.06 : 1);
  const earthX = L.vert ? 0.25 * W : 0.17 * W;
  const earthY = L.vert ? 0.46 * H : 0.37 * H;
  const skyTop = isHero ? '#060514' : num % 2 === 0 ? '#070A1E' : '#080614';
  const skyMid = variant === 'twilight' ? '#1E2D58' : num % 3 === 0 ? '#112244' : '#0E1C3A';
  const skyBot = variant === 'twilight' ? '#365884' : '#1E3F63';
  const wind = num === 1 ? 0.9 : (num % 2 === 0 ? 1.3 : -1.0);
  const rayOpacity = variant === 'seven' || num === 41 ? 0.25 : 0.18;

  return byLayer(
    layer,
    <g>
      <GradientSky id={id} W={W} H={H} horizonY={ground} stops={[['0%', skyTop], ['55%', skyMid], ['100%', skyBot]]} />
      <DeepSpaceFar t={t} W={W} H={H} seed={seed} id={`${id}st`} topCol="transparent" botCol="transparent" />
      <g transform={`translate(${sunX} ${sunY})`}>
        <Glow x={0} y={0} r={sunR * 3.2} kind="warm" o={0.68} />
        <Rays x={0} y={0} t={t} len={sunR * 5.2} n={14} o={rayOpacity} color="#FFD98E" />
        <circle
          cx={0}
          cy={0}
          r={sunR * 1.15}
          fill="none"
          stroke={PALETTE.gold}
          strokeWidth={3.5}
          strokeDasharray="14 12"
          opacity={0.5}
          transform={`rotate(${t * 0.3})`}
        />
        <g transform={`scale(${1 + 0.015 * Math.sin(t / 11)})`}>
          <circle cx={0} cy={0} r={sunR} fill="#FFD166" stroke={INK_WARM} strokeWidth={4} />
          <path
            d={`M ${-sunR * 0.72} ${-sunR * 0.32} A ${sunR * 0.85} ${sunR * 0.85} 0 0 1 ${sunR * 0.42} ${-sunR * 0.72}`}
            fill="none"
            stroke="#FFF4BF"
            strokeWidth={7}
            strokeLinecap="round"
            opacity={0.75}
          />
          <circle cx={sunR * 0.28} cy={sunR * 0.28} r={sunR * 0.65} fill="#FFA82B" opacity={0.45} />
        </g>
      </g>
    </g>,
    <g>
      {/* Plane 1: Distant icy ridges & teal shadows */}
      <path
        d={`M -400 ${ground} L -120 ${ground - 135} L 180 ${ground - 65} L 460 ${ground - 165} L 780 ${ground - 80} L ${W * 0.6} ${ground - 150} L ${W * 0.84} ${ground - 75} L ${W + 300} ${ground - 140} L ${W + 400} ${ground} Z`}
        fill="#142C47"
        stroke="#4A84AD"
        strokeWidth={3}
      />
      <path
        d={`M -120 ${ground - 135} L 60 ${ground - 90} M 460 ${ground - 165} L 620 ${ground - 115} M ${W * 0.6} ${ground - 150} L ${W * 0.72} ${ground - 105}`}
        fill="none"
        stroke="#9ED4FA"
        strokeWidth={4}
        opacity={0.55}
      />

      {/* Plane 2: Tilted Earth + Cold Thermometer + Closest badge */}
      <g transform={`translate(${earthX} ${earthY}) scale(${L.s * 1.1})`}>
        <EarthProp t={t} len={len} p={p} pp={{ size: 1.05, tilt: 23.4, frost: 0.65, nightSide: 'right', label: '23.4° TILT' }} id={`${id}er`} />
      </g>
      <g transform={`translate(${L.vert ? 0.78 * W : 0.13 * W} ${ground - 108 * L.s}) scale(${0.78 * L.s})`}>
        <ThermoProp t={t} len={len} p={p} pp={{ cold: true, level: isHero ? 0.16 : 0.12 + (num % 3) * 0.04, label: num === 8 ? '-11°C' : '-8°C' }} id={`${id}th`} />
      </g>
      <g transform={`translate(${L.vert ? 0.49 * W : 0.47 * W} ${L.vert ? 0.37 * H : 0.33 * H})`}>
        <BrandChip
          x={0}
          y={0}
          t={t + 12}
          text={isHero ? 'CLOSEST • 11 DAYS' : num === 41 ? 'CLOSEST • +7% LIGHT' : 'CLOSEST • FREEZING'}
          color={PALETTE.cyan}
        />
      </g>

      {/* Plane 3: Snowbanks & pale frost rim */}
      <path
        d={`M -400 ${ground + 6} Q ${W * 0.18} ${ground - 46} ${W * 0.42} ${ground + 4} Q ${W * 0.72} ${ground - 38} ${W + 400} ${ground + 8} L ${W + 400} ${ground + 180} L -400 ${ground + 180} Z`}
        fill="#B8D8F5"
        stroke={INK}
        strokeWidth={3.5}
      />
      <GroundPlane y={ground} fill="#DCEBFA" rim="#FFFFFF" />
      {/* Teal shadow bands across the snow */}
      <ellipse cx={W * 0.34} cy={ground + 52} rx={240} ry={22} fill="#2FB7A6" opacity={0.22} />
      <ellipse cx={W * 0.76} cy={ground + 40} rx={210} ry={18} fill="#FFD166" opacity={0.18} />
      <SnowField t={t} seed={seed + 7} W={W} H={H} n={46} wind={wind} />
      <Dust t={t} seed={seed + 13} x0={120} y0={200} w={W - 240} h={ground - 180} n={34} o={0.5} />
      <LightVeil
        id={`${id}lv`}
        lights={[
          [sunX, sunY, sunR * 2.5],
          [earthX, earthY, 260],
          [0.45 * W, ground - 140, 420],
        ]}
        o={0.34}
      />
    </g>,
    <g>
      <NearCornerSilhouettes W={W} H={H} ground={ground} fill="#091529" rim="#84C5F4" />
    </g>,
  );
};

/** 2. Gap 5M set: Earth 147M vs 152M km with stretching 5M KM gap bar. */
const Gap5mSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, sp, id }) => {
  const L = layoutFor(W, H);
  const { num, seed } = shotMeta(id, sp);
  const y = L.vert ? 0.44 * H : 0.37 * H;
  const xL = L.vert ? 0.22 * W : 0.17 * W;
  const xR = L.vert ? 0.78 * W : 0.83 * W;
  const stretch = easeOut(clamp(p / 0.45));
  const barX1 = xL + 84 * L.s;
  const barX2 = lerp(barX1 + 20, xR - 84 * L.s, stretch);

  return byLayer(
    layer,
    <DeepSpaceFar t={t} W={W} H={H} seed={seed} id={id} />,
    <g>
      {/* Plane 1: Faint orbit arc rings */}
      <ellipse cx={L.cx} cy={y + 40} rx={W * 0.44} ry={170} fill="none" stroke="#25345E" strokeWidth={3} strokeDasharray="10 10" />
      <ellipse cx={L.cx} cy={y + 40} rx={W * 0.38} ry={145} fill="none" stroke="#1C2748" strokeWidth={2.5} />

      {/* Plane 2: Jan 147M vs Jul 152M + stretching 5M KM bar */}
      <g transform={`translate(${xL} ${y}) scale(${0.86 * L.s})`}>
        <EarthProp t={t} len={len} p={p} pp={{ frost: 0.6, label: 'JAN • 147M' }} id={`${id}el`} />
      </g>
      <g transform={`translate(${xR} ${y}) scale(${0.86 * L.s})`}>
        <EarthProp t={t} len={len} p={p} pp={{ frost: 0.18, nightSide: 'right', label: 'JUL • 152M' }} id={`${id}er`} />
      </g>

      <line x1={barX1} y1={y} x2={barX2} y2={y} stroke={INK} strokeWidth={14} strokeLinecap="round" />
      <line x1={barX1} y1={y} x2={barX2} y2={y} stroke={PALETTE.gold} strokeWidth={7} strokeLinecap="round" />
      <line x1={barX1} y1={y - 22} x2={barX1} y2={y + 22} stroke={PALETTE.cyan} strokeWidth={4} strokeLinecap="round" />
      <line x1={barX2} y1={y - 22} x2={barX2} y2={y + 22} stroke={PALETTE.orange} strokeWidth={4} strokeLinecap="round" />
      <BrandChip
        x={(barX1 + barX2) / 2}
        y={y - 44}
        t={t + 12}
        text={num === 68 ? 'SAME 5M KM GAP' : '5,000,000 KM GAP'}
        color={PALETTE.gold}
      />

      <StageFloor ground={ground} fill="#0F1429" rim="#6A84C4" />
      <Dust t={t} seed={seed + 5} x0={100} y0={160} w={W - 200} h={ground - 160} n={32} o={0.45} />
      <LightVeil id={`${id}lv`} lights={[[xL, y, 260], [xR, y, 260], [L.cx, ground - 150, 420]]} o={0.36} />
    </g>,
    <NearOrbitEdge W={W} H={H} ground={ground} t={t} color="#344B82" />,
  );
};

/** 3. Seven percent set: sunlight rays thickening to +7% onto Earth. */
const SevenPctSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, sp, id }) => {
  const L = layoutFor(W, H);
  const { num, seed } = shotMeta(id, sp);
  const y = L.vert ? 0.44 * H : 0.37 * H;
  const sunX = L.vert ? 0.2 * W : 0.16 * W;
  const earthX = L.vert ? 0.78 * W : 0.82 * W;
  const thick = lerp(4.5, 11.5, easeOut(clamp(p / 0.65)));

  return byLayer(
    layer,
    <DeepSpaceFar t={t} W={W} H={H} seed={seed} id={id} topCol="#060512" botCol="#141834" />,
    <g>
      {/* Plane 1: Dark intensity grid panel */}
      <rect x={sunX + 40} y={y - 105} width={earthX - sunX - 80} height={210} rx={24} fill="#121833" opacity={0.55} stroke="#283562" strokeWidth={3} />

      {/* Plane 2: Thickening sunlight rays + Counter card + Sun & Earth */}
      {[-56, -28, 0, 28, 56].map((dy, i) => {
        const pulse = Math.sin(t / 8 - i * 0.7) * 1.4;
        return (
          <g key={i}>
            <line x1={sunX + 75} y1={y + dy} x2={earthX - 75} y2={y + dy} stroke={INK} strokeWidth={thick + 6} strokeLinecap="round" />
            <line
              x1={sunX + 75}
              y1={y + dy}
              x2={earthX - 75}
              y2={y + dy}
              stroke={i % 2 === 0 ? PALETTE.gold : '#FFE7A3'}
              strokeWidth={thick + pulse}
              strokeLinecap="round"
              opacity={0.86}
            />
          </g>
        );
      })}
      <g transform={`translate(${sunX} ${y}) scale(${0.86 * L.s})`}>
        <SunProp t={t} len={len} p={p} pp={{ size: 0.95 }} id={`${id}sn`} />
      </g>
      <g transform={`translate(${earthX} ${y}) scale(${0.9 * L.s})`}>
        <EarthProp t={t} len={len} p={p} pp={{ nightSide: 'right', frost: 0.25, label: 'SUNLIT' }} id={`${id}er`} />
      </g>
      <g transform={`translate(${L.cx} ${y - 98 * L.s}) scale(${0.75 * L.s})`}>
        <CounterProp
          t={t}
          len={len}
          p={p}
          pp={{ from: 0, n: 7, decimals: 1, unit: '%', label: num === 112 ? 'GLOBAL BOOST' : 'SUNLIGHT', color: PALETTE.gold }}
          id={`${id}ct`}
        />
      </g>

      <StageFloor ground={ground} fill="#10152B" rim="#7C92CC" />
      <Dust t={t} seed={seed + 3} x0={120} y0={160} w={W - 240} h={ground - 160} n={36} o={0.55} />
      <LightVeil id={`${id}lv`} lights={[[sunX, y, 280], [earthX, y, 260], [L.cx, ground - 150, 440]]} o={0.34} />
    </g>,
    <NearCornerSilhouettes W={W} H={H} ground={ground} fill="#080B1A" rim="#485B94" />,
  );
};

/** 4. Perihelion set: Earth closest to huge Sun on ellipse with snow marker. */
const PerihelionSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, sp, id }) => {
  const L = layoutFor(W, H);
  const { num, seed } = shotMeta(id, sp);
  const cy = L.vert ? 0.44 * H : 0.36 * H;
  const rx = L.vert ? 290 : 340;
  const ry = L.vert ? 135 : 108;
  const orbitCx = L.vert ? 0.5 * W : 0.5 * W;
  const sunX = orbitCx + rx * 0.48;
  const ang = lerp(-0.55, 0.25, easeInOut(p)) + (num % 3) * 0.08;
  const ex = orbitCx + Math.cos(ang) * rx;
  const ey = cy + Math.sin(ang) * ry;

  return byLayer(
    layer,
    <DeepSpaceFar t={t} W={W} H={H} seed={seed} id={id} />,
    <g>
      {/* Plane 1: Elliptical orbit ring */}
      <ellipse cx={orbitCx} cy={cy} rx={rx} ry={ry} fill="none" stroke="#2D3E6B" strokeWidth={4} strokeDasharray="10 8" />
      <path
        d={`M ${orbitCx + rx * 0.65} ${cy - ry * 0.76} A ${rx} ${ry} 0 0 1 ${orbitCx + rx * 0.65} ${cy + ry * 0.76}`}
        fill="none"
        stroke={PALETTE.cyan}
        strokeWidth={6}
        opacity={0.75}
      />

      {/* Plane 2: Sun at focus + Earth nearest + Snow marker */}
      <g transform={`translate(${sunX} ${cy}) scale(${0.86 * L.s})`}>
        <SunProp t={t} len={len} p={p} pp={{ size: 1.0 }} id={`${id}sn`} />
      </g>
      <line x1={sunX} y1={cy} x2={ex} y2={ey} stroke={PALETTE.gold} strokeWidth={3.5} strokeDasharray="6 6" />
      <g transform={`translate(${ex} ${ey}) scale(${0.66 * L.s})`}>
        <EarthProp t={t} len={len} p={p} pp={{ frost: 0.55, nightSide: 'right' }} id={`${id}er`} />
      </g>
      <BrandChip x={orbitCx - rx * 0.52} y={cy - 12} t={t + 12} text="PERIHELION • 3 JAN" color={PALETTE.cyan} />
      <BrandChip x={orbitCx + rx * 0.12} y={cy + ry + 34} t={t + 12} text="147M KM (NEAREST)" color={PALETTE.gold} />

      <StageFloor ground={ground} fill="#101830" rim="#9BC4F0" />
      <SnowField t={t} seed={seed + 9} W={W} H={H} n={22} o={0.5} />
      <LightVeil id={`${id}lv`} lights={[[sunX, cy, 320], [ex, ey, 210], [L.cx, ground - 150, 440]]} o={0.34} />
    </g>,
    <NearOrbitEdge W={W} H={H} ground={ground} t={t} color="#3B5B8C" />,
  );
};

/** 5. Backwards set: Summer/Farthest and Winter/Closest cards swapped with curved arrows. */
const BackwardsSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, sp, id }) => {
  const L = layoutFor(W, H);
  const { seed } = shotMeta(id, sp);
  const y = L.vert ? 0.45 * H : 0.44 * H;
  const xL = L.vert ? 0.27 * W : 0.19 * W;
  const xR = L.vert ? 0.73 * W : 0.81 * W;
  const swap = Math.sin(p * Math.PI) * 14;
  const cw = L.vert ? 235 : 275;
  const ch = L.vert ? 185 : 210;

  return byLayer(
    layer,
    <DeepSpaceFar t={t} W={W} H={H} seed={seed} id={id} topCol="#090716" botCol="#171638" />,
    <g>
      {/* Plane 1: Stage backdrop panel */}
      <rect x={xL - 60} y={y - ch / 2 - 45} width={xR - xL + 120} height={ch + 90} rx={28} fill="#11152D" opacity={0.45} stroke="#28325C" strokeWidth={3} />

      {/* Plane 2: Swapped cards + animated curved swap arrows */}
      <DiagramCard x={xL} y={y + swap} w={cw} h={ch} border={PALETTE.orange}>
        <g transform="translate(0 -32) scale(0.42)">
          <SunProp t={t} len={len} p={p} pp={{ rays: false }} id={`${id}bs`} />
        </g>
        <text x={0} y={24} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={28} fill={PALETTE.orange}>
          SUMMER
        </text>
        <text x={0} y={58} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.cream}>
          FARTHEST • 152M
        </text>
      </DiagramCard>

      <DiagramCard x={xR} y={y - swap} w={cw} h={ch} border={PALETTE.cyan}>
        <g transform="translate(0 -32) scale(0.48)">
          <EarthProp t={t} len={len} p={p} pp={{ frost: 0.75 }} id={`${id}bw`} />
        </g>
        <text x={0} y={24} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={28} fill={PALETTE.cyan}>
          WINTER
        </text>
        <text x={0} y={58} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.cream}>
          CLOSEST • 147M
        </text>
      </DiagramCard>

      {/* Curved swap arrows overhead */}
      <path
        d={`M ${xL + 30} ${y - ch / 2 - 14} Q ${L.cx} ${y - ch / 2 - 86} ${xR - 30} ${y - ch / 2 - 14}`}
        fill="none"
        stroke={PALETTE.gold}
        strokeWidth={5}
        strokeDasharray="12 8"
        strokeDashoffset={-t * 1.8}
      />
      <path
        d={`M ${xR - 30} ${y + ch / 2 + 14} Q ${L.cx} ${y + ch / 2 + 78} ${xL + 30} ${y + ch / 2 + 14}`}
        fill="none"
        stroke={PALETTE.cyan}
        strokeWidth={5}
        strokeDasharray="12 8"
        strokeDashoffset={-t * 1.8}
      />

      <StageFloor ground={ground} fill="#151830" rim="#8D9BC8" />
      <Dust t={t} seed={seed + 1} x0={140} y0={180} w={W - 280} h={ground - 180} n={28} o={0.45} />
      <LightVeil id={`${id}lv`} lights={[[xL, y, 280], [xR, y, 280], [L.cx, ground - 150, 440]]} o={0.35} />
    </g>,
    <NearCornerSilhouettes W={W} H={H} ground={ground} fill="#080A18" rim="#4C5A8C" />,
  );
};

/** 6. Aphelion set: Earth farthest from Sun in July with summer marker. */
const AphelionSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, sp, id }) => {
  const L = layoutFor(W, H);
  const { num, seed } = shotMeta(id, sp);
  const y = L.vert ? 0.44 * H : 0.36 * H;
  const sunX = L.vert ? 0.22 * W : 0.19 * W;
  const earthX = L.vert ? 0.78 * W : 0.81 * W;
  const slowFloat = Math.sin(t / 28) * 10;

  return byLayer(
    layer,
    <DeepSpaceFar t={t} W={W} H={H} seed={seed} id={id} />,
    <g>
      <ellipse cx={(sunX + earthX) / 2 - 40} cy={y} rx={(earthX - sunX) * 0.56} ry={L.vert ? 130 : 100} fill="none" stroke="#31416B" strokeWidth={3.5} strokeDasharray="10 8" />
      <g transform={`translate(${sunX} ${y}) scale(${0.86 * L.s})`}>
        <SunProp t={t} len={len} p={p} pp={{ size: 0.96, label: 'FAR FOCUS' }} id={`${id}sn`} />
      </g>
      <line x1={sunX + 75} y1={y} x2={earthX - 60} y2={y + slowFloat} stroke={PALETTE.orange} strokeWidth={3.5} strokeDasharray="8 6" />
      <g transform={`translate(${earthX} ${y + slowFloat}) scale(${0.82 * L.s})`}>
        <EarthProp t={t} len={len} p={p} pp={{ frost: 0.15, nightSide: 'right', label: num === 114 ? 'GLOBAL WINTER?' : 'JULY • SUMMER' }} id={`${id}er`} />
      </g>
      <BrandChip x={L.cx} y={y - 48} t={t + 12} text="APHELION • 152M KM (FARTHEST)" color={PALETTE.orange} />

      <StageFloor ground={ground} fill="#12162A" rim="#F2B33D" />
      <Dust t={t} seed={seed + 4} x0={100} y0={160} w={W - 200} h={ground - 160} n={30} o={0.45} />
      <LightVeil id={`${id}lv`} lights={[[sunX, y, 270], [earthX, y, 250], [L.cx, ground - 150, 440]]} o={0.35} />
    </g>,
    <NearOrbitEdge W={W} H={H} ground={ground} t={t} color="#7A5A3A" />,
  );
};

/** 7. Thief set: warmth Sun disc in tied canvas sack dragged away across snow (no faces). */
const ThiefSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, sp, id }) => {
  const L = layoutFor(W, H);
  const { seed } = shotMeta(id, sp);
  const tug = easeInOut(clamp((p * 2) % 1)) * 18;
  const sackX = (L.vert ? 0.74 * W : 0.8 * W) + tug;
  const sackY = ground - 90 * L.s;

  return byLayer(
    layer,
    <GradientSky id={id} W={W} H={H} horizonY={ground} stops={[['0%', '#070512'], ['60%', '#141530'], ['100%', '#232B52']]} />,
    <g>
      {/* Distant winter street/fence line */}
      <path d={`M -300 ${ground - 20} L ${W + 300} ${ground - 20}`} stroke="#293961" strokeWidth={8} strokeDasharray="16 24" />

      {/* Dragged glowing warmth Sun-disc in canvas sack (no face) */}
      <line x1={sackX + 45} y1={sackY - 12} x2={W + 250} y2={sackY - 38} stroke={INK} strokeWidth={8} />
      <line x1={sackX + 45} y1={sackY - 12} x2={W + 250} y2={sackY - 38} stroke="#C7A778" strokeWidth={4} />
      <g transform={`translate(${sackX} ${sackY}) scale(${L.s})`}>
        <ellipse cx={0} cy={88} rx={78} ry={16} fill="#080C18" opacity={0.48} />
        <Glow x={-10} y={-55} r={165} kind="warm" o={0.55} />
        {/* Peeking gold Sun edge inside open sack */}
        <g transform="translate(-14 -68) scale(0.62)">
          <SunProp t={t} len={len} p={p} pp={{ rays: true }} id={`${id}ts`} />
        </g>
        <path
          d="M -72 82 Q -84 -10 -44 -58 L 44 -58 Q 84 -10 72 82 Q 0 98 -72 82 Z"
          fill="#8E6C48"
          stroke={INK_WARM}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <path d="M -50 -58 Q 0 -38 50 -58" fill="none" stroke={PALETTE.gold} strokeWidth={5} />
        <BrandLabel x={0} y={24} t={t + 12} text="WARMTH" size={24} color={PALETTE.gold} />
      </g>

      <StageFloor ground={ground} fill="#1C2947" rim="#B8DCFF" />
      <SnowField t={t} seed={seed} W={W} H={H} n={34} o={0.65} />
      <LightVeil id={`${id}lv`} lights={[[sackX, sackY - 40, 290], [0.35 * W, ground - 150, 380]]} o={0.36} />
    </g>,
    <NearCornerSilhouettes W={W} H={H} ground={ground} fill="#0A1024" rim="#6A8CC4" />,
  );
};

/** 8. Tilt set: Earth axis tilted 23.4 deg with parallel gold Sun rays. */
const TiltSet: React.FC<SetProps> = ({ t, len, p, W, H, ground, layer, sp, id }) => {
  const L = layoutFor(W, H);
  const { num, seed } = shotMeta(id, sp);
  const y = L.vert ? 0.44 * H : 0.42 * H;
  const ex = L.vert ? 0.54 * W : 0.78 * W;
  const wobble = Math.sin(t / 18) * 1.2;

  return byLayer(
    layer,
    <DeepSpaceFar t={t} W={W} H={H} seed={seed} id={id} />,
    <g>
      {/* Plane 1: Parallel horizontal golden Sun rays */}
      {[-110, -55, 0, 55, 110].map((dy, i) => (
        <line
          key={i}
          x1={-200}
          y1={y + dy}
          x2={ex - 95 * L.s}
          y2={y + dy}
          stroke={PALETTE.gold}
          strokeWidth={4}
          strokeDasharray="18 12"
          strokeDashoffset={-t * 1.6}
          opacity={0.42 + (i === 2 ? 0.25 : 0)}
        />
      ))}

      {/* Plane 2: Large tilted Earth + 23.4 degree protractor arc */}
      <g transform={`translate(${ex} ${y}) scale(${1.35 * L.s})`}>
        <EarthProp t={t} len={len} p={p} pp={{ tilt: 23.4 + wobble, frost: 0.45, nightSide: 'right' }} id={`${id}er`} />
        <path d="M 0 -92 A 92 92 0 0 1 36 -84" fill="none" stroke={PALETTE.orange} strokeWidth={4} />
        <BrandChip x={68} y={-112} t={t + 12} text="23.4°" color={PALETTE.orange} />
      </g>
      <BrandChip
        x={L.vert ? 0.48 * W : 0.2 * W}
        y={L.vert ? y - 165 : y}
        t={t + 12}
        text={num === 50 ? 'SAME LEAN ALL YEAR' : 'NORTH LEANS AWAY'}
        color={PALETTE.sky}
      />

      <StageFloor ground={ground} fill="#0F162B" rim="#77B6EA" />
      <Dust t={t} seed={seed + 2} x0={100} y0={160} w={W - 200} h={ground - 160} n={32} o={0.5} />
      <LightVeil id={`${id}lv`} lights={[[ex, y, 310], [L.cx, ground - 150, 420]]} o={0.34} />
    </g>,
    <NearOrbitEdge W={W} H={H} ground={ground} t={t} color="#3B5B8C" />,
  );
};

export const SETS_A = {
  snowSun: SnowSunSet,
  gap5m: Gap5mSet,
  sevenpct: SevenPctSet,
  perihelion: PerihelionSet,
  backwards: BackwardsSet,
  aphelion: AphelionSet,
  thief: ThiefSet,
  tilt: TiltSet,
};
