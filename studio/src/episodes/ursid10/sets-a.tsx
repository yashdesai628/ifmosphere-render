import React from 'react';
import { clamp, lerp, easeOut, rnd } from '../../engine/anim';
import { Glow } from '../../engine/light';
import { GroundPlane, PALETTE, FONTS } from '../../brand';
import type { SetProps } from './render';
import {
  INK,
  DEEP_NAVY,
  hashId,
  isShot,
  spBool,
  spNum,
  heroLayout,
  DeepSkyFar,
  MoonOrb,
  MeteorStreaks,
  LittleDipperGraph,
  SnowHills,
  PineEdges,
  ObservatorySilhouette,
  CounterCard,
  VeilAndDust,
} from './sets-kit';

/** 1. ursidhero: Hero deep navy night sky, huge near-full Moon (or dark no-Moon variant), Little Dipper, faint gold streaks. */
export const UrsidMainSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const seed = hashId(id);
  const { vert, hxR, hyR, skyX, skyY } = heroLayout(W, H, ground);
  const noMoon = spBool(sp, 'noMoon', isShot(id, 'S109', 'S110') || spBool(sp, 'dark', false));
  const brightestOnly = spBool(sp, 'brightestOnly', isShot(id, 'S10'));
  const glare = noMoon ? 0 : spNum(sp, 'glare', 0.72);
  const moonR = vert ? 172 : 180;
  const streakCount = spNum(sp, 'streaks', noMoon ? 10 : brightestOnly ? 3 : 5);
  const dipperX = vert ? 0.31 * W : 0.34 * W;
  const dipperY = vert ? 0.36 * H : 0.34 * H;
  const dipperScale = vert ? 0.85 : 0.96;
  const radiantX = dipperX + 112 * dipperScale;
  const radiantY = dipperY - 18 * dipperScale;

  if (layer === 'far') {
    return (
      <DeepSkyFar
        id={id}
        t={t}
        W={W}
        H={H}
        ground={ground}
        seed={seed}
        topColor={DEEP_NAVY}
        midColor={noMoon ? '#0B0F24' : '#111B38'}
        horizonColor={noMoon ? '#141D3D' : '#24355E'}
        starCount={noMoon ? 155 : 88}
        starOpacity={noMoon ? 0.95 : 0.65}
        milkyWay={noMoon}
        rays={noMoon ? { x: radiantX, y: radiantY, color: '#FFD88A', o: 0.08 } : { x: hxR, y: hyR, color: '#DCE8FF', o: 0.16 }}
      />
    );
  }

  if (layer === 'mid') {
    return (
      <g>
        <SnowHills
          W={W}
          ground={ground}
          backFill={noMoon ? '#0E142A' : '#141D38'}
          midFill={noMoon ? '#141C38' : '#1E2C52'}
          groundFill={noMoon ? '#192242' : '#25345E'}
          rimColor={noMoon ? '#8DA4DC' : '#D5E2FF'}
        />
        {/* Subtle distant cabin glow on Christmas wrapping beat S23 */}
        {isShot(id, 'S23') ? (
          <g transform={`translate(${0.15 * W} ${ground - 32})`}>
            <rect x={-16} y={-14} width={32} height={18} fill="#141322" stroke={INK} strokeWidth={2.5} />
            <rect x={-8} y={-10} width={7} height={7} fill="#FFC866" />
            <rect x={3} y={-10} width={7} height={7} fill="#FFC866" />
            <Glow x={0} y={-6} r={42} kind="warm" o={0.55} />
          </g>
        ) : null}

        <LittleDipperGraph cx={dipperX} cy={dipperY} scale={dipperScale} t={t} highlightKochab />

        {/* Tiny faint gold meteor streaks fanning from Kochab */}
        <MeteorStreaks
          uid={`${id}ms`}
          rx={radiantX}
          ry={radiantY}
          t={t}
          seed={seed + 7}
          count={streakCount}
          minDist={75}
          maxDist={vert ? 460 : 540}
          angleMin={15}
          angleMax={155}
          bright={noMoon ? 0.92 : brightestOnly ? 0.95 : 0.62}
          tailLen={brightestOnly ? 165 : 115}
          speedScale={0.85}
        />

        {!noMoon ? <MoonOrb uid={`${id}moon`} x={hxR} y={hyR} r={moonR} t={t} phase={0.91} glow={glare} /> : null}

        <VeilAndDust
          id={id}
          lights={noMoon ? [[radiantX, radiantY, 540], [W * 0.45, ground - 120, 460]] : [[hxR, hyR, 680], [skyX, skyY, 440]]}
          veil={noMoon ? 0.44 : 0.28}
          t={t}
          W={W}
          H={H}
          seed={seed + 19}
          dustCount={36}
          dustOpacity={noMoon ? 0.45 : 0.55}
        />
      </g>
    );
  }

  return <PineEdges W={W} H={H} ground={ground} t={t} fill="#070611" rim={noMoon ? '#556FA8' : '#A9C2F5'} />;
};

/** 2. moonbright: Washed pale blue-grey sky, enormous waxing gibbous Moon flooding rooftops silver. */
export const MoonBrightSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const seed = hashId(id);
  const { vert, hxR, hyR } = heroLayout(W, H, ground);
  const phase = spNum(sp, 'phase', isShot(id, 'S6') ? 0.89 : isShot(id, 'S7', 'S4') ? 0.96 : 0.92);
  const moonR = vert ? 192 : 206;

  if (layer === 'far') {
    return (
      <DeepSkyFar
        id={id}
        t={t}
        W={W}
        H={H}
        ground={ground}
        seed={seed}
        topColor="#1B284B"
        midColor="#324773"
        horizonColor="#5C74A3"
        starCount={38}
        starOpacity={0.25}
        rays={{ x: hxR, y: hyR, color: '#EEF4FF', o: 0.26 }}
      />
    );
  }

  if (layer === 'mid') {
    const roofs = [-0.08, 0.14, 0.72, 0.9].map((xf, i) => ({
      x: xf * W,
      w: (vert ? 0.22 : 0.16) * W,
      h: 72 + (i % 2) * 38,
    }));
    return (
      <g>
        {/* Distant silver-lit neighborhood rooftops */}
        <g>
          {roofs.map((rf, i) => (
            <g key={i} transform={`translate(${rf.x} ${ground})`}>
              <rect x={0} y={-rf.h} width={rf.w} height={rf.h + 12} fill="#2B3B60" stroke={INK} strokeWidth={3.5} />
              <polygon
                points={`${-14},${-rf.h} ${rf.w / 2},${-rf.h - 58} ${rf.w + 14},${-rf.h}`}
                fill="#394B78"
                stroke={INK}
                strokeWidth={3.5}
              />
              {/* Bright silver moon-facing roof edge */}
              <line x1={rf.w / 2} y1={-rf.h - 58} x2={rf.w + 14} y2={-rf.h} stroke="#EBF2FF" strokeWidth={4} opacity={0.8} />
            </g>
          ))}
        </g>

        {/* Huge glaring Moon + diffraction lens cross flare */}
        <MoonOrb uid={`${id}mb`} x={hxR} y={hyR} r={moonR} t={t} phase={phase} glow={1.0} />
        <g transform={`translate(${hxR} ${hyR})`} opacity={0.28 + 0.08 * Math.sin(t / 12)} style={{ mixBlendMode: 'screen' }}>
          <ellipse cx={0} cy={0} rx={moonR * 2.5} ry={10} fill="#FFFFFF" />
          <ellipse cx={0} cy={0} rx={10} ry={moonR * 2.2} fill="#FFFFFF" />
        </g>

        {/* 1-2 washed-out ghost meteors barely visible against the glare */}
        <MeteorStreaks
          uid={`${id}gm`}
          rx={vert ? 0.25 * W : 0.28 * W}
          ry={vert ? 0.34 * H : 0.28 * H}
          t={t}
          seed={seed + 3}
          count={2}
          minDist={50}
          maxDist={340}
          angleMin={35}
          angleMax={120}
          bright={0.26}
          tailLen={80}
        />

        <GroundPlane y={ground} fill="#465A86" rim="#F0F5FF" />
        <VeilAndDust id={id} lights={[[hxR, hyR, 920]]} veil={0.18} t={t} W={W} H={H} seed={seed + 11} dustCount={42} dustOpacity={0.62} />
      </g>
    );
  }

  return <PineEdges W={W} H={H} ground={ground} t={t} fill="#16213B" rim="#DCE8FF" />;
};

/** 3. geminid: Contrast dark sky dense with 120/hr meteor storm and animated 120 counter card. */
export const GeminidSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const seed = hashId(id);
  const { vert, hxR, hyR } = heroLayout(W, H, ground);
  const rate = spNum(sp, 'rate', 120);
  const radX = vert ? 0.36 * W : 0.42 * W;
  const radY = vert ? 0.34 * H : 0.27 * H;

  if (layer === 'far') {
    return (
      <DeepSkyFar
        id={id}
        t={t}
        W={W}
        H={H}
        ground={ground}
        seed={seed}
        topColor="#060816"
        midColor="#0E1532"
        horizonColor="#1E284E"
        starCount={140}
        starOpacity={0.92}
        rays={{ x: radX, y: radY, color: '#FFE099', o: 0.11 }}
      />
    );
  }

  if (layer === 'mid') {
    return (
      <g>
        <SnowHills W={W} ground={ground} backFill="#10162E" midFill="#172042" groundFill="#1E284F" rimColor="#FFE0A3" />
        {/* Faint Gemini Twins Castor & Pollux anchor */}
        <g transform={`translate(${radX} ${radY})`}>
          <Glow x={-18} y={-8} r={34} kind="cool" o={0.45} />
          <Glow x={22} y={12} r={38} kind="warm" o={0.5} />
          <line x1={-18} y1={-8} x2={22} y2={12} stroke="#8BB4FF" strokeWidth={2} strokeDasharray="5 5" opacity={0.55} />
          <circle cx={-18} cy={-8} r={6.5} fill="#E4F2FF" stroke={INK} strokeWidth={2.5} />
          <circle cx={22} cy={12} r={7.5} fill="#FFE29A" stroke={INK} strokeWidth={2.5} />
        </g>

        {/* Rich storm of fast gold + cyan meteor streaks */}
        <MeteorStreaks
          uid={`${id}g1`}
          rx={radX}
          ry={radY}
          t={t}
          seed={seed + 5}
          count={18}
          minDist={55}
          maxDist={vert ? 700 : 880}
          angleMin={15}
          angleMax={165}
          bright={0.96}
          color="#FFD875"
          tailLen={175}
          speedScale={1.25}
        />
        <MeteorStreaks
          uid={`${id}g2`}
          rx={radX}
          ry={radY}
          t={t}
          seed={seed + 17}
          count={8}
          minDist={90}
          maxDist={vert ? 640 : 780}
          angleMin={25}
          angleMax={155}
          bright={0.85}
          color="#8BE9FF"
          tailLen={145}
          speedScale={1.38}
        />

        {/* 120/HR Counter badge */}
        <CounterCard
          x={hxR}
          y={vert ? hyR + 30 : hyR}
          t={t}
          p={p}
          from={0}
          to={rate}
          label="GEMINIDS / HR"
          accent={PALETTE.orange}
          textColor={PALETTE.gold}
          scale={vert ? 0.9 : 0.95}
        />

        <VeilAndDust id={id} lights={[[radX, radY, 640], [hxR, hyR, 420]]} veil={0.34} t={t} W={W} H={H} seed={seed + 29} dustCount={44} dustOpacity={0.62} />
      </g>
    );
  }

  return <PineEdges W={W} H={H} ground={ground} t={t} fill="#070611" rim="#FFD794" />;
};

/** 4. littledipper: North sky Ursa Minor constellation lines, gold Kochab, Polaris, compass horizon. */
export const LittleDipperSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const seed = hashId(id);
  const { vert } = heroLayout(W, H, ground);
  const showBear = spBool(sp, 'showBear', true);
  const cx = vert ? 0.52 * W : 0.52 * W;
  const cy = vert ? 0.41 * H : 0.36 * H;
  const sc = vert ? 1.18 : 1.32;
  const polarisX = cx - 165 * sc;
  const polarisY = cy - 62 * sc;
  const kochabX = cx + 112 * sc;
  const kochabY = cy - 18 * sc;

  if (layer === 'far') {
    return (
      <g>
        <DeepSkyFar
          id={id}
          t={t}
          W={W}
          H={H}
          ground={ground}
          seed={seed}
          topColor="#060714"
          midColor="#0C1430"
          horizonColor="#18254A"
          starCount={135}
          starOpacity={0.9}
          rays={{ x: polarisX, y: polarisY, color: '#9CC4FF', o: 0.1 }}
        />
        {/* Faint concentric polar star-trail arcs centered on Polaris */}
        <g transform={`translate(${polarisX} ${polarisY})`} opacity={0.18}>
          {[180, 290, 410].map((r, i) => (
            <circle
              key={i}
              cx={0}
              cy={0}
              r={r}
              fill="none"
              stroke="#7EA9F5"
              strokeWidth={1.8}
              strokeDasharray="18 28"
              transform={`rotate(${t * (0.08 + i * 0.03)})`}
            />
          ))}
        </g>
      </g>
    );
  }

  if (layer === 'mid') {
    return (
      <g>
        <SnowHills W={W} ground={ground} backFill="#111832" midFill="#172244" groundFill="#1E2C52" rimColor="#A7C4F8" />
        {/* Compass markers along the northern horizon */}
        {[
          { x: vert ? 0.18 * W : 0.2 * W, lbl: 'NW' },
          { x: polarisX, lbl: 'N' },
          { x: vert ? 0.82 * W : 0.8 * W, lbl: 'NE' },
        ].map((c) => (
          <g key={c.lbl} transform={`translate(${c.x} ${ground - 26})`}>
            <line x1={0} y1={12} x2={0} y2={26} stroke="#8FB4F5" strokeWidth={2.5} opacity={0.65} />
            <text y={0} textAnchor="middle" fontFamily={FONTS.ui} fontSize={20} fill={c.lbl === 'N' ? PALETTE.gold : PALETTE.sky} letterSpacing={2}>
              {c.lbl}
            </text>
          </g>
        ))}

        <LittleDipperGraph cx={cx} cy={cy} scale={sc} t={t} highlightKochab showBearOutline={showBear} labels />

        {/* Subtle golden Ursid streaks originating near Kochab */}
        <MeteorStreaks
          uid={`${id}ld`}
          rx={kochabX}
          ry={kochabY}
          t={t}
          seed={seed + 9}
          count={6}
          minDist={55}
          maxDist={vert ? 460 : 520}
          angleMin={25}
          angleMax={165}
          bright={0.82}
          tailLen={125}
        />

        <VeilAndDust id={id} lights={[[kochabX, kochabY, 520], [polarisX, polarisY, 380]]} veil={0.36} t={t} W={W} H={H} seed={seed + 23} dustCount={32} dustOpacity={0.5} />
      </g>
    );
  }

  // Near layer: pine edges + subtle telescope eyepiece silhouette on extreme left
  return (
    <g>
      <PineEdges W={W} H={H} ground={ground} t={t} fill="#070611" rim="#6D8BD1" />
      <g transform={`translate(${vert ? 48 : 88} ${ground + 18}) scale(${vert ? 0.85 : 1.0})`} opacity={0.85}>
        <line x1={0} y1={0} x2={-22} y2={95} stroke={INK} strokeWidth={9} />
        <line x1={0} y1={0} x2={24} y2={95} stroke={INK} strokeWidth={9} />
        <line x1={-24} y1={14} x2={34} y2={-38} stroke="#1B223C" strokeWidth={18} strokeLinecap="round" />
      </g>
    </g>
  );
};

/** 5. radiant: Radiant point near Kochab with perspective projection lines and streaks fanning out in all directions. */
export const RadiantSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const seed = hashId(id);
  const { vert } = heroLayout(W, H, ground);
  const high = spBool(sp, 'high', isShot(id, 'S105'));
  const radX = vert ? 0.54 * W : 0.62 * W;
  const radY = vert ? (high ? 0.34 * H : 0.42 * H) : high ? 0.28 * H : 0.36 * H;
  const pulse = 1 + 0.1 * Math.sin(t / 10);

  if (layer === 'far') {
    return (
      <DeepSkyFar
        id={id}
        t={t}
        W={W}
        H={H}
        ground={ground}
        seed={seed}
        topColor="#060714"
        midColor="#0D1430"
        horizonColor="#1A264A"
        starCount={125}
        starOpacity={0.88}
        rays={{ x: radX, y: radY, color: '#FFD882', o: 0.13 }}
      />
    );
  }

  if (layer === 'mid') {
    return (
      <g>
        <SnowHills W={W} ground={ground} backFill="#101730" midFill="#172244" groundFill="#1E2B52" rimColor="#C7D8FF" />
        {/* 360-degree dashed perspective vanishing lines */}
        <g transform={`translate(${radX} ${radY})`}>
          {Array.from({ length: 16 }).map((_, i) => {
            const a = (i / 16) * Math.PI * 2;
            const len = Math.max(W, H) * 0.72;
            return (
              <line
                key={i}
                x1={Math.cos(a) * 32}
                y1={Math.sin(a) * 32}
                x2={Math.cos(a) * len}
                y2={Math.sin(a) * len}
                stroke="#6F95E6"
                strokeWidth={1.8}
                strokeDasharray="10 14"
                opacity={0.28 + 0.08 * Math.sin(t / 15 + i)}
              />
            );
          })}
          {/* Radiant target reticle */}
          <Glow x={0} y={0} r={85 * pulse} kind="warm" o={0.62} />
          <circle cx={0} cy={0} r={28 * pulse} fill="none" stroke={PALETTE.gold} strokeWidth={3} />
          <circle cx={0} cy={0} r={11} fill={PALETTE.gold} stroke={INK} strokeWidth={3} />
          <text x={0} y={-40} textAnchor="middle" fontFamily={FONTS.ui} fontSize={19} fill={PALETTE.gold} letterSpacing={2.5}>
            RADIANT · KOCHAB
          </text>
        </g>

        {/* Meteors radiating outward in all directions (perspective acceleration) */}
        <MeteorStreaks
          uid={`${id}rad`}
          rx={radX}
          ry={radY}
          t={t}
          seed={seed + 13}
          count={14}
          minDist={44}
          maxDist={vert ? 580 : 720}
          angleMin={0}
          angleMax={360}
          bright={0.94}
          tailLen={150}
          speedScale={1.08}
        />

        <VeilAndDust id={id} lights={[[radX, radY, 640]]} veil={0.35} t={t} W={W} H={H} seed={seed + 31} dustCount={32} dustOpacity={0.5} />
      </g>
    );
  }

  return <PineEdges W={W} H={H} ground={ground} t={t} fill="#070611" rim="#8DAEEB" />;
};

/** 6. outburst: Night sky exploding with meteor storm, observatory dome silhouette, climbing outburst counter. */
export const OutburstSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const seed = hashId(id);
  const { vert, hxR, hyR, hxL, hyL } = heroLayout(W, H, ground);
  const year = spNum(
    sp,
    'year',
    isShot(id, 'S62', 'S63', 'S125', 'S10') ? 1945 : isShot(id, 'S65', 'S66') ? 1986 : isShot(id, 'S67') ? 2000 : 1945,
  );
  const rate = spNum(
    sp,
    'rate',
    isShot(id, 'S62', 'S63', 'S125', 'S10')
      ? 169
      : isShot(id, 'S65', 'S66')
      ? 120
      : isShot(id, 'S67')
      ? 90
      : isShot(id, 'S69')
      ? 25
      : 169,
  );
  const radX = vert ? 0.34 * W : 0.32 * W;
  const radY = vert ? 0.36 * H : 0.3 * H;
  const obsX = vert ? 0.8 * W : 0.84 * W;

  if (layer === 'far') {
    return (
      <DeepSkyFar
        id={id}
        t={t}
        W={W}
        H={H}
        ground={ground}
        seed={seed}
        topColor="#09071A"
        midColor="#171940"
        horizonColor="#2C275A"
        starCount={135}
        starOpacity={0.9}
        rays={{ x: radX, y: radY, color: '#FFD882', o: 0.22 }}
      />
    );
  }

  if (layer === 'mid') {
    return (
      <g>
        <SnowHills W={W} ground={ground} backFill="#12142D" midFill="#1A1E3E" groundFill="#22274E" rimColor="#FFD68A" />
        {/* Observatory silhouette on right hill */}
        <ObservatorySilhouette x={obsX} y={ground - 6} scale={vert ? 0.72 : 0.92} t={t} />

        {/* Radiant outburst core + shock halo */}
        <g transform={`translate(${radX} ${radY})`}>
          <Glow x={0} y={0} r={145 + 18 * Math.sin(t / 7)} kind="warm" o={0.75} />
          <circle cx={0} cy={0} r={34 + 6 * Math.sin(t / 5)} fill="none" stroke="#FFE196" strokeWidth={2.5} opacity={0.55} />
        </g>

        {/* Explosive barrage of bright gold & white-hot meteors */}
        <MeteorStreaks
          uid={`${id}ob1`}
          rx={radX}
          ry={radY}
          t={t}
          seed={seed + 5}
          count={24}
          minDist={38}
          maxDist={vert ? 760 : 960}
          angleMin={5}
          angleMax={175}
          bright={1.0}
          color="#FFD875"
          tailLen={190}
          speedScale={1.35}
        />
        <MeteorStreaks
          uid={`${id}ob2`}
          rx={radX}
          ry={radY}
          t={t}
          seed={seed + 19}
          count={8}
          minDist={60}
          maxDist={vert ? 640 : 820}
          angleMin={20}
          angleMax={160}
          bright={0.92}
          color="#FFF2B8"
          tailLen={150}
          speedScale={1.55}
        />

        {/* Climbing Outburst Counter Card */}
        <CounterCard
          x={vert ? hxR + 20 : hxR}
          y={vert ? hyR + 30 : hyR - 10}
          t={t}
          p={p}
          from={10}
          to={rate}
          label={`${year} OUTBURST`}
          suffix="/HR"
          accent={PALETTE.orange}
          textColor={PALETTE.gold}
          scale={vert ? 0.86 : 0.92}
        />

        <VeilAndDust
          id={id}
          lights={[[radX, radY, 720], [obsX, ground - 100, 320], [hxR, hyR, 420]]}
          veil={0.28}
          t={t}
          W={W}
          H={H}
          seed={seed + 41}
          dustCount={46}
          dustOpacity={0.68}
        />
      </g>
    );
  }

  return <PineEdges W={W} H={H} ground={ground} t={t} fill="#070611" rim="#FFC87A" />;
};

/** 7. faint: Washed moonlit sky swallowing faint ghost streaks, with one bright survivor streak. */
export const FaintSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const seed = hashId(id);
  const { vert, hxR, hyR } = heroLayout(W, H, ground);
  const empty = spBool(sp, 'empty', isShot(id, 'S90', 'S91'));
  const survivor = spBool(sp, 'survivor', !empty);
  const radX = vert ? 0.34 * W : 0.32 * W;
  const radY = vert ? 0.38 * H : 0.3 * H;

  if (layer === 'far') {
    return (
      <DeepSkyFar
        id={id}
        t={t}
        W={W}
        H={H}
        ground={ground}
        seed={seed}
        topColor="#1C294A"
        midColor="#2E416C"
        horizonColor="#4F6694"
        starCount={24}
        starOpacity={0.18}
        rays={{ x: hxR + 90, y: hyR - 40, color: '#DCE8FF', o: 0.16 }}
      />
    );
  }

  if (layer === 'mid') {
    // One bright crisp survivor streak cutting across the glare
    const cycle = 75;
    const u = ((t + 26) % cycle) / cycle;
    const survP = easeOut(clamp(u / 0.65));
    const survEnv = u < 0.65 ? Math.sin(Math.PI * (u / 0.65)) : 0;
    const sx0 = vert ? 0.2 * W : 0.22 * W;
    const sy0 = vert ? 0.38 * H : 0.28 * H;
    const sx1 = sx0 + survP * (vert ? 420 : 540);
    const sy1 = sy0 + survP * (vert ? 260 : 210);
    const tx = sx0 + Math.max(0, survP - 0.3) * (vert ? 420 : 540);
    const ty = sy0 + Math.max(0, survP - 0.3) * (vert ? 260 : 210);

    return (
      <g>
        <SnowHills W={W} ground={ground} backFill="#223154" midFill="#2D3F6A" groundFill="#394B78" rimColor="#D8E4FF" />

        {/* Subtle glare blob from off-right Moon */}
        <Glow x={hxR + 110} y={hyR - 50} r={vert ? 420 : 560} kind="cool" o={0.55} />

        {/* Ghostly barely-there faint meteors disappearing into glare */}
        <MeteorStreaks
          uid={`${id}fnt`}
          rx={radX}
          ry={radY}
          t={t}
          seed={seed + 3}
          count={empty ? 2 : 6}
          minDist={60}
          maxDist={380}
          angleMin={25}
          angleMax={130}
          bright={0.22}
          color="#DCE8FF"
          tailLen={90}
        />

        {/* One bright survivor streak */}
        {survivor && survEnv > 0.02 ? (
          <g opacity={survEnv}>
            <line x1={tx} y1={ty} x2={sx1} y2={sy1} stroke={INK} strokeWidth={9} strokeLinecap="round" opacity={0.55} />
            <line x1={tx} y1={ty} x2={sx1} y2={sy1} stroke={PALETTE.gold} strokeWidth={5} strokeLinecap="round" />
            <circle cx={sx1} cy={sy1} r={7.5} fill="#FFFDF4" stroke={INK} strokeWidth={2.5} />
            <Glow x={sx1} y={sy1} r={42} kind="warm" o={0.75 * survEnv} />
          </g>
        ) : null}

        <VeilAndDust id={id} lights={[[hxR, hyR, 640], [sx1, sy1, 280]]} veil={0.24} t={t} W={W} H={H} seed={seed + 17} dustCount={28} dustOpacity={0.38} />
      </g>
    );
  }

  return <PineEdges W={W} H={H} ground={ground} t={t} fill="#16213C" rim="#C2D4FA" />;
};

/** 8. supermoon: Colossal full Moon rising over snowy Christmas Eve rooftops. */
export const SupermoonSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const seed = hashId(id);
  const { vert } = heroLayout(W, H, ground);
  const rise = spNum(sp, 'rise', 1);
  const moonR = vert ? 235 : 270;
  const moonX = vert ? 0.62 * W : 0.72 * W;
  const moonY = (vert ? 0.44 * H : 0.49 * H) - lerp(-24, 24, easeOut(p)) * rise;

  if (layer === 'far') {
    return (
      <DeepSkyFar
        id={id}
        t={t}
        W={W}
        H={H}
        ground={ground}
        seed={seed}
        topColor="#0B0F26"
        midColor="#1D2B54"
        horizonColor="#4B659A"
        starCount={42}
        starOpacity={0.32}
        rays={{ x: moonX, y: moonY, color: '#EEF4FF', o: 0.24 }}
      />
    );
  }

  if (layer === 'mid') {
    return (
      <g>
        {/* Colossal Supermoon positioned rising behind rooftop ridge */}
        <MoonOrb uid={`${id}sup`} x={moonX} y={moonY} r={moonR} t={t} phase={0.995} glow={1.0} />

        {/* Distant rooftop skyline silhouetting across the lower limb of the Supermoon */}
        <g>
          {[-0.08, 0.09, 0.7, 0.86].map((xf, i) => {
            const x = xf * W;
            const w = (vert ? 0.2 : 0.14) * W;
            const h = 65 + (i % 2) * 35;
            return (
              <g key={i} transform={`translate(${x} ${ground})`}>
                <rect x={0} y={-h} width={w} height={h + 12} fill="#141932" stroke={INK} strokeWidth={3.5} />
                <polygon points={`${-12},${-h} ${w / 2},${-h - 48} ${w + 12},${-h}`} fill="#1B2342" stroke={INK} strokeWidth={3.5} />
                <line x1={-12} y1={-h} x2={w / 2} y2={-h - 48} stroke="#E4EEFF" strokeWidth={3.5} opacity={0.75} />
                {/* Cozy warm window dot */}
                <rect x={w * 0.35} y={-h * 0.65} width={16} height={20} rx={3} fill="#FFD06E" stroke={INK} strokeWidth={2} />
                <Glow x={w * 0.35 + 8} y={-h * 0.65 + 10} r={32} kind="warm" o={0.45} />
              </g>
            );
          })}
        </g>

        <GroundPlane y={ground} fill="#31416B" rim="#F2F6FF" />
        <VeilAndDust id={id} lights={[[moonX, moonY, 820]]} veil={0.22} t={t} W={W} H={H} seed={seed + 23} dustCount={36} dustOpacity={0.55} />
      </g>
    );
  }

  // Near layer: snowy rooftop & chimney edge silhouettes strictly in outer margins
  return (
    <g>
      <path
        d={`M -120 ${ground + 90} L -120 ${ground - 95} L ${vert ? 75 : 130} ${ground - 20} L ${vert ? 75 : 130} ${ground + 90} Z`}
        fill="#080714"
        stroke="#88A4E0"
        strokeWidth={2.5}
        strokeOpacity={0.35}
      />
      <path
        d={`M ${W + 120} ${ground + 90} L ${W + 120} ${ground - 110} L ${W - (vert ? 70 : 140)} ${ground - 15} L ${W - (vert ? 70 : 140)} ${ground + 90} Z`}
        fill="#080714"
        stroke="#88A4E0"
        strokeWidth={2.5}
        strokeOpacity={0.35}
      />
    </g>
  );
};
