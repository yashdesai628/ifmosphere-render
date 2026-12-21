// Episode moon14 sets C (8 sets): micromoon, compare, horizon, rooftops, word, alignment, counting, faintstars.
import React from 'react';
import type { SetProps } from './render';
import { PALETTE, FONTS } from '../../brand';
import { Glow, LightVeil, Dust } from '../../engine/light';
import { Rays, Sun } from '../../engine/kit';
import { clamp, easeInOut, easeOut, backOut, rnd } from '../../engine/anim';
import {
  INK, MOON_BASE,
  shotHash, countUp, fmtInt, SkyWash, FloorPlane, MoonOrb, EarthOrb, RooftopRow, EdgeSilhouettes, WorldCard,
} from './shared';

/** 18. micromoon: Soft May night sky, distant small full Moon high up, spring rolling hills, 406,000 km counter. */
const MicroMoonSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const vert = H > W;
  const h = shotHash(id);
  const mx = vert ? W * 0.68 : W * 0.7;
  const my = vert ? H * 0.39 : H * 0.36;
  if (layer === 'far') {
    return (
      <SkyWash id={id} W={W} H={H} top="#080B1C" mid="#131E3E" bottom="#24355E" t={t} seed={501 + h} starCount={115} starOpacity={0.86} moonWash={{ x: mx, y: my, r: 240, o: 0.3 }} />
    );
  }
  if (layer === 'near') return <EdgeSilhouettes W={W} H={H} ground={ground} t={t} kind="pines" />;
  const km = countUp(p, 384400, 406000, 0.65);
  return (
    <g>
      {/* Rolling late-spring May hills */}
      <path d={`M ${-W * 0.3} ${ground} Q ${W * 0.12} ${ground - 130} ${W * 0.45} ${ground - 75} T ${W * 1.4} ${ground - 110} L ${W * 1.4} ${ground} Z`} fill="#192A47" stroke={INK} strokeWidth={3.5} />
      <path d={`M ${-W * 0.3} ${ground} Q ${W * 0.32} ${ground - 68} ${W * 0.72} ${ground - 40} T ${W * 1.4} ${ground - 55} L ${W * 1.4} ${ground} Z`} fill="#1E364D" stroke={INK} strokeWidth={3.5} />
      {/* Visibly small distant Micromoon with dashed supermoon size-ghost for contrast */}
      <circle cx={mx} cy={my} r={vert ? 72 : 84} fill="none" stroke={PALETTE.gold} strokeWidth={2.5} strokeDasharray="8 8" opacity={0.35} />
      <MoonOrb x={mx} y={my} r={vert ? 54 : 62} t={t} id={id} glowScale={2.0} glowOpacity={0.44} />
      {/* May + 406,000 km counter */}
      <WorldCard x={vert ? W * 0.28 : W * 0.24} y={vert ? H * 0.48 : H * 0.44} w={290} h={104} title="MAY MICROMOON" value={`${fmtInt(km)} KM`} accent={PALETTE.sky} scale={backOut(clamp(p / 0.25))} />
      <FloorPlane W={W} H={H} ground={ground} fill="#1B3447" subFill="#122433" rim="#8FC8D4" />
      <LightVeil id={`${id}v`} lights={[[mx, my, 320], [W * 0.44, ground - 100, 460]]} o={0.32} />
      <Dust t={t} seed={601 + h} x0={0} y0={140} w={W} h={ground - 140} n={34} o={0.42} />
    </g>
  );
};

/** 19. compare: Dark comparison stage with side-by-side Moons (Super vs Average vs Micro) & animated caliper percentages. */
const CompareSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const vert = H > W;
  const h = shotHash(id);
  const focusAvg = id.startsWith('S45') || id.startsWith('S77');
  if (layer === 'far') {
    return (
      <g>
        <SkyWash id={id} W={W} H={H} top="#060512" mid="#0D1126" bottom="#172042" t={t} seed={512 + h} starCount={75} starOpacity={0.62} />
        <Rays x={W * 0.5} y={H * 0.45} t={t} len={1500} n={12} o={0.08} color="#C4D8FF" />
      </g>
    );
  }
  if (layer === 'near') return <EdgeSilhouettes W={W} H={H} ground={ground} t={t} kind="stars" />;
  const cy = vert ? H * 0.49 : H * 0.46;
  const items = [
    { x: vert ? W * 0.2 : W * 0.22, r: vert ? 84 : 112, title: 'PERIGEE', pct: '+14%', col: PALETTE.gold },
    { x: W * 0.5, r: vert ? 76 : 101, title: 'AVERAGE', pct: focusAvg ? '+7% DIFF' : '0%', col: PALETTE.cream },
    { x: vert ? W * 0.8 : W * 0.78, r: vert ? 70 : 94, title: 'APOGEE', pct: 'MIN', col: PALETTE.sky },
  ];
  const lineW = easeOut(clamp(p / 0.5));
  return (
    <g>
      {/* Horizontal caliper baseline */}
      <line x1={W * 0.1} y1={cy - (vert ? 92 : 122)} x2={W * (0.1 + 0.8 * lineW)} y2={cy - (vert ? 92 : 122)} stroke={PALETTE.gold} strokeWidth={2.5} strokeDasharray="10 8" opacity={0.55} />
      <line x1={W * 0.1} y1={cy + (vert ? 92 : 122)} x2={W * (0.1 + 0.8 * lineW)} y2={cy + (vert ? 92 : 122)} stroke={PALETTE.sky} strokeWidth={2.5} strokeDasharray="10 8" opacity={0.55} />
      {items.map((it, i) => {
        const pop = backOut(clamp((p - i * 0.1) / 0.24));
        return (
          <g key={it.title} transform={`translate(${it.x} ${cy}) scale(${pop})`}>
            <circle cx={0} cy={0} r={it.r + 12} fill="none" stroke={it.col} strokeWidth={2.5} strokeDasharray="8 8" strokeDashoffset={(i % 2 ? 1 : -1) * t * 0.5} opacity={0.48} />
            <MoonOrb x={0} y={0} r={it.r} t={t} id={`${id}c${i}`} glowScale={2.0} glowOpacity={i === 0 ? 0.62 : 0.36} />
            <text y={it.r + 42} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={PALETTE.cream} letterSpacing={2}>{it.title}</text>
            <text y={it.r + 74} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={30} fill={it.col}>{it.pct}</text>
          </g>
        );
      })}
      <FloorPlane W={W} H={H} ground={ground} fill="#151C36" subFill="#0D1226" rim="#B4C8EE" />
      <LightVeil id={`${id}v`} lights={[[W * 0.22, cy, 380], [W * 0.5, cy, 380], [W * 0.78, cy, 340], [W * 0.45, ground - 100, 440]]} o={0.28} />
      <Dust t={t} seed={612 + h} x0={0} y0={150} w={W} h={ground - 150} n={34} o={0.42} />
    </g>
  );
};

/** 20. horizon: Sunset-to-indigo eastern gradient, perspective grid converging to a huge rising Moon over rooftops/trees. */
const HorizonSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const vert = H > W;
  const h = shotHash(id);
  const mx = vert ? W * 0.64 : W * 0.66;
  const my = ground - (vert ? 165 : 195) - 35 * easeOut(clamp(p / 0.85));
  if (layer === 'far') {
    return (
      <g>
        <SkyWash id={id} W={W} H={H} top="#0B112E" mid="#2B2758" bottom="#8B4B59" t={t} seed={523 + h} starCount={60} starOpacity={0.55} moonWash={{ x: mx, y: my, r: 460, o: 0.52 }} />
        <Rays x={mx} y={my} t={t} len={1500} n={14} o={0.14} color="#FFD9A0" />
      </g>
    );
  }
  if (layer === 'near') return <EdgeSilhouettes W={W} H={H} ground={ground} t={t} kind="roofs" />;
  return (
    <g>
      {/* Perspective sightlines radiating from the eastern horizon point */}
      <g stroke="#FFB87A" strokeWidth={2} strokeDasharray="12 12" strokeDashoffset={-t * 0.8} opacity={0.34}>
        {[-0.45, -0.25, -0.1, 0.1, 0.25, 0.45].map((off, i) => (
          <line key={i} x1={mx} y1={ground - 20} x2={mx + W * off * 1.4} y2={H * 1.2} />
        ))}
        {[-0.35, -0.18, 0.18, 0.35].map((off, i) => (
          <line key={`s${i}`} x1={mx} y1={ground - 20} x2={mx + W * off * 1.5} y2={H * 0.12} />
        ))}
      </g>
      {/* Huge warm amber-silver rising Moon */}
      <MoonOrb x={mx} y={my} r={vert ? 170 : 210} t={t} id={id} warm glowScale={2.6} glowOpacity={0.66} />
      <RooftopRow W={W} ground={ground} seed={92 + (h % 5)} t={t} fill="#1A1A36" roofFill="#2C274D" snow={false} warmWindows scale={vert ? 0.74 : 0.88} />
      <FloorPlane W={W} H={H} ground={ground} fill="#1F1E3B" subFill="#14142B" rim="#F4BA8A" />
      <LightVeil id={`${id}v`} lights={[[mx, my, 480], [W * 0.42, ground - 100, 440]]} o={0.28} />
      <Dust t={t} seed={623 + h} x0={0} y0={150} w={W} h={ground - 120} n={36} o={0.45} />
    </g>
  );
};

/** 21. rooftops: Layered winter townscape — chimneys, gables, winter trees framing a giant low Moon right behind them. */
const RooftopsSet: React.FC<SetProps> = ({ t, W, H, ground, layer, id }) => {
  const vert = H > W;
  const h = shotHash(id);
  const mx = vert ? W * 0.56 : W * 0.62;
  const my = ground - (vert ? 235 : 250);
  if (layer === 'far') {
    return (
      <g>
        <SkyWash id={id} W={W} H={H} top="#070818" mid="#131B3C" bottom="#243360" t={t} seed={534 + h} starCount={95} starOpacity={0.78} moonWash={{ x: mx, y: my, r: 520, o: 0.55 }} />
        <Rays x={mx} y={my} t={t} len={1600} n={14} o={0.14} color="#DCE8FF" />
      </g>
    );
  }
  if (layer === 'near') return <EdgeSilhouettes W={W} H={H} ground={ground} t={t} kind="roofs" />;
  return (
    <g>
      {/* Back distant roofline plane */}
      <RooftopRow W={W} ground={ground - 40} seed={31 + (h % 5)} t={t} fill="#131A36" roofFill="#1E2950" snow={false} warmWindows={false} scale={0.72} />
      {/* Enormous low Moon framed directly behind the foreground town rooftops */}
      <MoonOrb x={mx} y={my} r={vert ? 195 : 235} t={t} id={id} glowScale={2.7} glowOpacity={0.68} />
      {/* Foreground richly detailed snowy rooftops with warm windows & chimney wisps */}
      <RooftopRow W={W} ground={ground + 10} seed={64 + (h % 5)} t={t} fill="#1C2442" roofFill="#2B3761" snow warmWindows scale={vert ? 0.88 : 1.05} />
      {/* Silhouetted winter street trees framing the skyline */}
      {[W * 0.16, W * 0.84].map((tx, i) => (
        <g key={i} transform={`translate(${tx} ${ground})`}>
          <line x1={0} y1={0} x2={0} y2={-160} stroke="#141A33" strokeWidth={12} strokeLinecap="round" />
          <polygon points="-58,-72 0,-210 58,-72" fill="#16213E" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <polygon points="-44,-135 0,-248 44,-135" fill="#1D2B4E" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        </g>
      ))}
      <FloorPlane W={W} H={H} ground={ground} fill="#202A4A" subFill="#151C36" rim="#D9E6FA" snow />
      <LightVeil id={`${id}v`} lights={[[mx, my, 520], [W * 0.4, ground - 100, 440]]} o={0.3} />
      <Dust t={t} seed={634 + h} x0={0} y0={120} w={W} h={ground - 100} n={38} o={0.46} />
    </g>
  );
};

/** 22. word: Dark archival observatory stage: SUPERMOON typography card, 1979 desk calendar, rotating geometric star wheel. */
const WordSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const vert = H > W;
  const h = shotHash(id);
  const scienceName = id.startsWith('S68') || id.startsWith('S70');
  if (layer === 'far') {
    return (
      <g>
        <SkyWash id={id} W={W} H={H} top="#080614" mid="#13132B" bottom="#211F42" t={t} seed={545 + h} starCount={80} starOpacity={0.62} />
        <Rays x={W * 0.64} y={H * 0.45} t={t} len={1300} n={12} o={0.09} color="#FFE0A0" />
      </g>
    );
  }
  if (layer === 'near') return <EdgeSilhouettes W={W} H={H} ground={ground} t={t} kind="stars" />;
  const wheelX = vert ? W * 0.72 : W * 0.74;
  const wheelY = vert ? H * 0.48 : H * 0.46;
  const cardX = vert ? W * 0.34 : W * 0.32;
  const cardY = vert ? H * 0.46 : H * 0.42;
  return (
    <g>
      {/* Library / observatory arched shelves backdrop */}
      <g opacity={0.35}>
        {[0.14, 0.38, 0.62, 0.86].map((fx, i) => (
          <path key={i} d={`M ${W * fx - 90} ${ground} L ${W * fx - 90} ${H * 0.25} A 90 90 0 0 1 ${W * fx + 90} ${H * 0.25} L ${W * fx + 90} ${ground} Z`} fill="#191B38" stroke={INK} strokeWidth={3.5} />
        ))}
      </g>
      {/* Rotating geometric brass astrolabe & star chart (strictly geometric rings & stars, no faces) */}
      <g transform={`translate(${wheelX} ${wheelY})`}>
        <Glow x={0} y={0} r={240} kind="warm" o={0.32} />
        <g transform={`rotate(${t * 0.35})`}>
          <circle cx={0} cy={0} r={vert ? 145 : 175} fill="#141833" stroke={PALETTE.gold} strokeWidth={4.5} />
          <circle cx={0} cy={0} r={vert ? 115 : 140} fill="none" stroke="#89A4E0" strokeWidth={2.5} strokeDasharray="8 8" />
          <circle cx={0} cy={0} r={vert ? 72 : 88} fill="none" stroke={PALETTE.gold} strokeWidth={2.5} opacity={0.75} />
          {Array.from({ length: 12 }).map((_, i) => (
            <g key={i} transform={`rotate(${i * 30})`}>
              <line x1={0} y1={-(vert ? 115 : 140)} x2={0} y2={-(vert ? 145 : 175)} stroke={PALETTE.gold} strokeWidth={3} />
              <circle cx={0} cy={-(vert ? 95 : 114)} r={4} fill={PALETTE.cream} />
            </g>
          ))}
        </g>
        <MoonOrb x={0} y={0} r={vert ? 40 : 48} t={t} id={`${id}wm`} glowScale={1.8} glowOpacity={0.45} />
      </g>
      {/* Featured Word Card ("SUPERMOON" or "PERIGEE SYZYGY") + 1979 Calendar badge */}
      <WorldCard
        x={cardX}
        y={cardY}
        w={vert ? 360 : 420}
        h={124}
        title={scienceName ? 'ASTRONOMY TERM' : 'COINED IN 1979'}
        value={scienceName ? 'PERIGEE SYZYGY' : 'SUPERMOON'}
        accent={scienceName ? PALETTE.cyan : PALETTE.gold}
        scale={backOut(clamp(p / 0.25))}
      />
      <g transform={`translate(${cardX + (vert ? 80 : 120)} ${cardY + 112}) rotate(${-4 + Math.sin(t / 22) * 2}) scale(${backOut(clamp((p - 0.12) / 0.25))})`}>
        <rect x={-64} y={-44} width={128} height={88} rx={12} fill="#F5EEE1" stroke={INK} strokeWidth={4} />
        <rect x={-64} y={-44} width={128} height={26} rx={8} fill="#C94A3E" stroke={INK} strokeWidth={3.5} />
        <text y={-24} textAnchor="middle" fontFamily={FONTS.ui} fontSize={16} fill={PALETTE.cream}>YEAR</text>
        <text y={26} textAnchor="middle" fontFamily={FONTS.title} fontWeight={800} fontSize={38} fill={PALETTE.pill}>1979</text>
      </g>
      <FloorPlane W={W} H={H} ground={ground} fill="#1B1B38" subFill="#111126" rim="#E2C38E" />
      <LightVeil id={`${id}v`} lights={[[wheelX, wheelY, 400], [cardX, cardY, 380], [W * 0.48, ground - 100, 440]]} o={0.32} />
      <Dust t={t} seed={645 + h} x0={0} y0={140} w={W} h={ground - 140} n={36} o={0.44} />
    </g>
  );
};

/** 23. alignment: Deep space Syzygy — Sun, Earth (with dual tidal bulges), and Full Moon locked on one glowing axis. */
const AlignmentSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const vert = H > W;
  const h = shotHash(id);
  const cy = vert ? H * 0.49 : H * 0.46;
  const sx = W * 0.14;
  const ex = W * 0.54;
  const mx = W * 0.84;
  if (layer === 'far') {
    return (
      <g>
        <SkyWash id={id} W={W} H={H} top="#05040E" mid="#090D22" bottom="#121A3B" t={t} seed={556 + h} starCount={135} starOpacity={0.92} />
        <Rays x={sx} y={cy} t={t} len={1700} n={14} o={0.14} color="#FFE09E" />
      </g>
    );
  }
  if (layer === 'near') return <EdgeSilhouettes W={W} H={H} ground={ground} t={t} kind="stars" />;
  const beamP = easeOut(clamp(p / 0.5));
  return (
    <g>
      {/* Glowing Syzygy alignment axis */}
      <line x1={sx + 80} y1={cy} x2={sx + 80 + (mx - sx - 80) * beamP} y2={cy} stroke={PALETTE.gold} strokeWidth={4.5} strokeDasharray="14 10" strokeDashoffset={-t * 1.4} opacity={0.85} />
      {/* Sun at left */}
      <Sun x={sx} y={cy} r={vert ? 70 : 96} t={t} rays={false} />
      <circle cx={sx} cy={cy} r={vert ? 70 : 96} fill="none" stroke={INK} strokeWidth={4} />
      <text x={sx} y={cy + (vert ? 110 : 138)} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={PALETTE.gold} letterSpacing={2}>SUN</text>
      {/* Earth in center with exaggerated dual teal ocean tide bulges */}
      <EarthOrb x={ex} y={cy} r={vert ? 64 : 80} t={t} id={`${id}e`} bulge={0.85 + 0.15 * Math.sin(t / 12)} />
      <text x={ex} y={cy + (vert ? 110 : 138)} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={PALETTE.cyan} letterSpacing={2}>EARTH</text>
      {/* Full Moon at right */}
      <MoonOrb x={mx} y={cy} r={vert ? 46 : 58} t={t} id={`${id}m`} glowScale={2.4} glowOpacity={0.65} />
      <text x={mx} y={cy + (vert ? 110 : 138)} textAnchor="middle" fontFamily={FONTS.ui} fontSize={22} fill={PALETTE.cream} letterSpacing={2}>MOON</text>
      {/* Force pull arrows toward both sides of Earth */}
      <g stroke={PALETTE.cyan} strokeWidth={4} strokeLinecap="round" opacity={0.75 * beamP}>
        <line x1={ex - 110} y1={cy - 44} x2={ex - 148} y2={cy - 44} />
        <line x1={ex + 110} y1={cy - 44} x2={ex + 148} y2={cy - 44} />
      </g>
      <FloorPlane W={W} H={H} ground={ground} fill="#10152B" subFill="#090D1D" rim={PALETTE.gold} />
      <LightVeil id={`${id}v`} lights={[[sx, cy, 420], [ex, cy, 380], [mx, cy, 320], [W * 0.5, ground - 100, 440]]} o={0.28} />
      <Dust t={t} seed={656 + h} x0={0} y0={120} w={W} h={ground - 120} n={36} o={0.44} />
    </g>
  );
};

/** 24. counting: Dark measurement stage with glowing counter cards (14%, 30%, 7%) & animated tally marks. */
const CountingSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const vert = H > W;
  const h = shotHash(id);
  if (layer === 'far') {
    return (
      <g>
        <SkyWash id={id} W={W} H={H} top="#060512" mid="#0E1229" bottom="#1A2245" t={t} seed={567 + h} starCount={65} starOpacity={0.55} />
        <Rays x={W * 0.5} y={H * 0.42} t={t} len={1300} n={10} o={0.08} color="#B6CEF8" />
      </g>
    );
  }
  if (layer === 'near') return <EdgeSilhouettes W={W} H={H} ground={ground} t={t} kind="stars" />;
  const rowY = vert ? H * 0.47 : H * 0.43;
  const cards = [
    { x: vert ? W * 0.22 : W * 0.24, label: 'WIDTH', val: `${Math.round(countUp(p, 0, 14, 0.5))}%`, col: PALETTE.gold, tallies: 4 },
    { x: W * 0.5, label: 'LIGHT', val: `${Math.round(countUp(p, 0, 30, 0.6))}%`, col: PALETTE.cyan, tallies: 5 },
    { x: vert ? W * 0.78 : W * 0.76, label: 'VS AVG', val: `${Math.round(countUp(p, 0, 7, 0.55))}%`, col: PALETTE.orange, tallies: 3 },
  ];
  return (
    <g>
      {/* Subtle ruler background strip */}
      <rect x={W * 0.08} y={rowY + 110} width={W * 0.84} height={46} rx={10} fill="#141B36" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 24 }).map((_, i) => (
        <line key={i} x1={W * 0.1 + i * (W * 0.8 / 23)} y1={rowY + 110} x2={W * 0.1 + i * (W * 0.8 / 23)} y2={rowY + (i % 4 === 0 ? 142 : 128)} stroke={PALETTE.gold} strokeWidth={2.5} opacity={0.65} />
      ))}
      {cards.map((c, i) => {
        const pop = backOut(clamp((p - i * 0.1) / 0.24));
        const bob = Math.sin(t / 16 + i * 1.4) * 4;
        return (
          <g key={c.label} transform={`translate(${c.x} ${rowY + bob}) scale(${pop})`}>
            <Glow x={0} y={0} r={160} kind={i === 1 ? 'cool' : 'warm'} o={0.28} />
            <WorldCard x={0} y={0} w={vert ? 235 : 270} h={134} title={c.label} value={c.val} accent={c.col} />
            {/* Animated tally marks beneath card */}
            <g transform="translate(-44 92)" stroke={c.col} strokeWidth={4.5} strokeLinecap="round">
              {Array.from({ length: c.tallies }).map((__, k) => {
                const show = clamp((p - 0.25 - k * 0.07) / 0.1);
                if (k === 4) {
                  return <line key={k} x1={-4} y1={14} x2={68} y2={-14} opacity={show} />;
                }
                return <line key={k} x1={k * 18} y1={-14} x2={k * 18} y2={14} opacity={show} />;
              })}
            </g>
          </g>
        );
      })}
      <FloorPlane W={W} H={H} ground={ground} fill="#171D38" subFill="#0F1326" rim="#B4C8EE" />
      <LightVeil id={`${id}v`} lights={[[W * 0.24, rowY, 340], [W * 0.5, rowY, 360], [W * 0.76, rowY, 340], [W * 0.5, ground - 100, 440]]} o={0.3} />
      <Dust t={t} seed={667 + h} x0={0} y0={140} w={W} h={ground - 140} n={32} o={0.44} />
    </g>
  );
};

/** 25. faintstars: Blazing bright Moon whose expanding moonlight wash visibly fades out surrounding faint stars. */
const FaintStarsSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, id }) => {
  const vert = H > W;
  const h = shotHash(id);
  const mx = vert ? W * 0.64 : W * 0.68;
  const my = vert ? H * 0.43 : H * 0.39;
  const wash = easeInOut(clamp(p / 0.8));
  if (layer === 'far') {
    return (
      <g>
        <SkyWash
          id={id}
          W={W}
          H={H}
          top="#0A132C"
          mid="#182A54"
          bottom="#314C82"
          t={t}
          seed={578 + h}
          starCount={130}
          starOpacity={0.85 * (1 - 0.68 * wash)}
          moonWash={{ x: mx, y: my, r: 420 + 360 * wash, o: 0.45 + 0.35 * wash }}
        />
        <Rays x={mx} y={my} t={t} len={1700} n={16} o={0.14 + 0.1 * wash} color="#E6F0FF" />
      </g>
    );
  }
  if (layer === 'near') return <EdgeSilhouettes W={W} H={H} ground={ground} t={t} kind="pines" />;
  return (
    <g>
      <path d={`M ${-W * 0.3} ${ground} Q ${W * 0.3} ${ground - 95} ${W * 0.7} ${ground - 60} T ${W * 1.4} ${ground - 85} L ${W * 1.4} ${ground} Z`} fill="#1D2F57" stroke={INK} strokeWidth={3.5} />
      {/* Ring of named faint stars fading out sequentially as moonlight expands */}
      {Array.from({ length: 18 }).map((_, i) => {
        const sx = W * (0.1 + rnd(580 + h, i) * 0.78);
        const sy = H * (0.24 + rnd(581 + h, i) * 0.34);
        const d = Math.hypot(sx - mx, sy - my);
        const op = clamp((d / 620) - wash * 0.85 + 0.15) * (0.65 + 0.35 * Math.sin(t / 8 + i));
        return (
          <g key={i} opacity={op}>
            <circle cx={sx} cy={sy} r={3.5} fill="#EEF4FF" />
            <line x1={sx - 9} y1={sy} x2={sx + 9} y2={sy} stroke="#EEF4FF" strokeWidth={1.6} />
            <line x1={sx} y1={sy - 9} x2={sx} y2={sy + 9} stroke="#EEF4FF" strokeWidth={1.6} />
          </g>
        );
      })}
      {/* Expanding glare wave */}
      <circle cx={mx} cy={my} r={160 + 340 * wash} fill={MOON_BASE} opacity={0.12 * wash} />
      <MoonOrb x={mx} y={my} r={vert ? 145 : 175} t={t} id={id} glowScale={3.4} glowOpacity={0.78} />
      <FloorPlane W={W} H={H} ground={ground} fill="#21325C" subFill="#162342" rim="#E2EEFF" snow />
      <LightVeil id={`${id}v`} lights={[[mx, my, 560], [W * 0.4, ground - 100, 440]]} o={0.26} />
      <Dust t={t} seed={678 + h} x0={0} y0={120} w={W} h={ground - 100} n={38} o={0.48} />
    </g>
  );
};

export const SETS_C: Record<string, React.FC<SetProps>> = {
  micromoon: MicroMoonSet,
  compare: CompareSet,
  horizon: HorizonSet,
  rooftops: RooftopsSet,
  word: WordSet,
  alignment: AlignmentSet,
  counting: CountingSet,
  faintstars: FaintStarsSet,
};
