import React from 'react';
import { clamp, lerp, easeInOut, easeOut } from '../../engine/anim';
import { Glow, LightVeil, Dust, Cone } from '../../engine/light';
import { NightSky, Stars, Rays } from '../../engine/kit';
import { GroundPlane, BrandLabel, BrandChip, PALETTE, FONTS } from '../../brand';
import type { SetProps } from './render';
import {
  DARK,
  SPACE_BG,
  parseShotId,
  SpaceVoidFar,
  EdgeSilhouettesNear,
  GalaxyBubble,
  SpiralGalaxyArt,
  PeriodicTile,
  QuasarArt,
} from './sets-shared';

/** 8. SHADOW: blazing quasar backlight right, tiny galaxy silhouette crossing, spectrum absorption lines below. */
export const ShadowSet: React.FC<SetProps> = ({ t, p, W, H, ground, layer, sp, id }) => {
  const vert = H > W;
  const { num } = parseShotId(id);
  const mode =
    (sp.mode as string | undefined) ??
    ([73, 74, 9].includes(num)
      ? 'invisible'
      : [77, 78].includes(num)
        ? 'quasar'
        : num === 88
          ? 'ghost'
          : [113, 116].includes(num)
            ? 'camo'
            : 'absorb');

  if (layer === 'far') {
    return <SpaceVoidFar t={t} W={W} H={H} seed={808 + num} starCount={28} starOpacity={0.42} nebulaTint="#151332" nebulaOpacity={0.22} />;
  }
  if (layer === 'near') {
    return <EdgeSilhouettesNear t={t} W={W} H={H} ground={ground} kind="rocks" tint="#070510" />;
  }

  const qx = vert ? 0.78 * W : 0.84 * W;
  const qy = vert ? 0.37 * H : 0.34 * H;
  const beamEndX = vert ? 0.24 * W : 0.57 * W;
  const gx = lerp(vert ? 0.60 * W : 0.73 * W, vert ? 0.50 * W : 0.68 * W, easeInOut(p));
  const gy = qy;
  const specX = vert ? 0.52 * W : 0.77 * W;
  const specY = vert ? 0.48 * H : 0.49 * H;
  const specW = vert ? 420 : 320;
  const quasarOn = mode !== 'invisible';
  const showShadow = mode === 'absorb' || mode === 'ghost' || mode === 'camo';
  const lineDepth = showShadow ? easeOut(clamp(p * 1.4)) : 0;

  return (
    <g>
      <defs>
        <linearGradient id={`${id}spec`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3B6EFF" />
          <stop offset="32%" stopColor="#45DFD0" />
          <stop offset="68%" stopColor="#FFE066" />
          <stop offset="100%" stopColor="#FF5E4A" />
        </linearGradient>
        <linearGradient id={`${id}beam`} x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stopColor="#FFE6A3" stopOpacity={0.55} />
          <stop offset="100%" stopColor="#8EC5FF" stopOpacity={0.04} />
        </linearGradient>
      </defs>

      {/* Plane 1: distant dark horizon slab */}
      <path d={`M -600 ${ground} L ${W * 0.35} ${ground - 34} L ${W * 0.78} ${ground - 20} L ${W + 600} ${ground} Z`} fill="#110E22" stroke={DARK} strokeWidth={3.5} />

      {/* Plane 2: quasar backlight, crossing galaxy shadow, absorption spectrum */}
      {quasarOn ? (
        <g>
          <path d={`M ${qx} ${qy - 18} L ${beamEndX} ${qy - 64} L ${beamEndX} ${qy + 64} L ${qx} ${qy + 18} Z`} fill={`url(#${id}beam)`} />
          {showShadow ? (
            <path
              d={`M ${gx} ${gy - 22} L ${beamEndX} ${gy - 28} L ${beamEndX} ${gy + 28} L ${gx} ${gy + 22} Z`}
              fill="#070512"
              opacity={0.75 * lineDepth}
            />
          ) : null}
          <QuasarArt x={qx} y={qy} size={vert ? 0.78 : 0.72} angle={-24} t={t} />
        </g>
      ) : null}

      {/* Crossing tiny galaxy silhouette */}
      {mode === 'invisible' ? (
        <g transform={`translate(${gx} ${gy})`}>
          <ellipse cx={0} cy={0} rx={52} ry={34} fill="#10142C" opacity={0.35} stroke="#5F79B8" strokeWidth={2.5} strokeDasharray="6 6" />
          <BrandChip x={0} y={56} t={t + 3} text="TOO FAINT" color={PALETTE.sky} />
        </g>
      ) : (
        <g transform={`translate(${gx} ${gy})`}>
          {mode === 'ghost' ? <ellipse cx={0} cy={0} rx={64} ry={44} fill="none" stroke={PALETTE.cyan} strokeWidth={3} strokeDasharray="8 6" opacity={0.65} /> : null}
          <ellipse cx={0} cy={0} rx={46} ry={30} fill="#090714" stroke={showShadow ? PALETTE.cyan : '#4E659E'} strokeWidth={3.5} opacity={0.95} />
          {mode === 'camo' ? (
            <path d="M -90 -36 Q -10 12 95 -28" fill="none" stroke="#5378C8" strokeWidth={12} opacity={0.45} strokeLinecap="round" />
          ) : null}
        </g>
      )}

      {/* Spectrum bar with dark absorption lines */}
      <g transform={`translate(${specX} ${specY})`}>
        <rect x={-specW / 2} y={-24} width={specW} height={48} rx={10} fill={`url(#${id}spec)`} stroke={DARK} strokeWidth={4} />
        <rect x={-specW / 2} y={-24} width={specW} height={48} rx={10} fill="none" stroke="#D5DCF0" strokeWidth={2} opacity={0.45} />
        {showShadow
          ? [-0.34, -0.18, 0.04, 0.22, 0.36].map((frac, idx) => (
              <rect
                key={idx}
                x={frac * specW - 3}
                y={-22}
                width={idx === 0 ? 10 : 5}
                height={44 * lineDepth}
                fill="#070512"
                opacity={0.92}
              />
            ))
          : null}
        <BrandLabel x={0} y={44} t={t + 4} text={showShadow ? 'ABSORPTION LINES' : 'QUASAR SPECTRUM'} size={18} color={PALETTE.gold} />
      </g>

      {/* Plane 3: ground */}
      <GroundPlane y={ground} fill="#141126" rim="#FFD98E" />
      <LightVeil
        id={`${id}veil`}
        lights={[
          [qx, qy, 340],
          [specX, specY, 280],
          [W * 0.44, ground - 150, 450],
        ]}
        o={0.42}
      />
      <Dust t={t} seed={88 + num} x0={0} y0={180} w={W} h={ground - 180} n={22} o={0.38} />
    </g>
  );
};

/** 9. TELESCOPE: Chilean mountain night sky, Gemini South 8.1m dome on Cerro Pachon ridge, beam, GHOST. */
export const TelescopeSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const vert = H > W;
  const { num } = parseShotId(id);
  const mode =
    (sp.mode as string | undefined) ??
    (num === 86 ? 'mirror' : num === 87 ? 'ghost' : num === 127 ? 'vlt' : num === 76 ? 'miss' : 'gemini');

  if (layer === 'far') {
    return (
      <g>
        <NightSky id={`${id}sky`} x0={-W} y0={-H} w={W * 3} h={H * 3} horizonY={ground} />
        <Stars seed={909 + num} x0={-W * 0.6} y0={-H * 0.6} w={W * 2.2} h={ground + H * 0.6} t={t} n={145} o={0.92} />
        {/* Far Andes mountain silhouette */}
        <path
          d={`M -600 ${ground} L -180 ${ground - 135} L 220 ${ground - 75} L 680 ${ground - 150} L 1240 ${ground - 88} L 1820 ${ground - 140} L 2500 ${ground} Z`}
          fill="#182040"
          opacity={0.75}
        />
      </g>
    );
  }
  if (layer === 'near') {
    return <EdgeSilhouettesNear t={t} W={W} H={H} ground={ground} kind="rocks" tint="#090B18" />;
  }

  const dx = vert ? 0.72 * W : 0.78 * W;
  const dy = vert ? 0.46 * H : ground - 8;
  const targetX = vert ? 0.28 * W : 0.60 * W;
  const targetY = vert ? 0.36 * H : 0.24 * H;
  const beaconOn = Math.sin(t / 8) > 0 ? 1 : 0.25;
  const beamDrift = Math.sin(t / 34) * 8;

  return (
    <g>
      {/* Plane 1: Cerro Pachon dark rocky ridge supporting the observatory */}
      <path
        d={`M -500 ${ground} L ${W * 0.42} ${ground - 24} L ${dx - 165} ${dy + 14} L ${dx + 150} ${dy + 14} L ${W + 500} ${ground} Z`}
        fill="#1D2342"
        stroke={DARK}
        strokeWidth={4}
      />

      {/* Plane 2: observatory dome(s), sky laser beam, GHOST or 8.1m mirror inset */}
      <g>
        {/* Observation beam to target quasar/galaxy */}
        <Cone
          d={`M ${dx - 24} ${dy - 118} L ${dx + 16} ${dy - 118} L ${targetX + 34 + beamDrift} ${targetY} L ${targetX - 34 + beamDrift} ${targetY} Z`}
          o={0.22}
        />
        <line
          x1={dx - 6}
          y1={dy - 118}
          x2={targetX + beamDrift}
          y2={targetY}
          stroke={PALETTE.cyan}
          strokeWidth={2.5}
          strokeDasharray="10 10"
          strokeDashoffset={t * 1.4}
          opacity={0.75}
        />
        {/* Target point */}
        <g transform={`translate(${targetX + beamDrift} ${targetY})`}>
          <Glow x={0} y={0} r={42} kind="cool" o={0.6} />
          <circle cx={0} cy={0} r={10} fill="none" stroke={mode === 'miss' ? PALETTE.red : PALETTE.gold} strokeWidth={2.5} strokeDasharray={mode === 'miss' ? '4 4' : undefined} />
          {mode !== 'miss' ? <circle cx={0} cy={0} r={4} fill="#FFFDF5" /> : null}
        </g>

        {mode === 'vlt' ? (
          <g transform={`translate(${dx} ${dy})`}>
            {[-95, -32, 32, 95].map((ox, i) => (
              <g key={i} transform={`translate(${ox} 0)`}>
                <rect x={-22} y={-56} width={44} height={56} rx={6} fill="#364266" stroke={DARK} strokeWidth={3.5} />
                <rect x={-10} y={-48} width={20} height={28} rx={3} fill="#14182D" />
                <line x1={0} y1={-48} x2={-18} y2={-120} stroke={PALETTE.cyan} strokeWidth={2} opacity={0.45} />
              </g>
            ))}
            <BrandChip x={0} y={-88} t={t + 4} text="VLT • X-SHOOTER" color={PALETTE.cyan} />
          </g>
        ) : (
          <g transform={`translate(${dx} ${dy})`}>
            {/* Dome base */}
            <rect x={-96} y={-48} width={192} height={48} rx={6} fill="#2A3352" stroke={DARK} strokeWidth={4} />
            {/* Main 8.1m silver-slate hemisphere */}
            <path d="M -86 -48 A 86 86 0 0 1 86 -48 Z" fill="#4B5982" stroke={DARK} strokeWidth={4} />
            <path d="M 10 -132 A 86 86 0 0 1 86 -48 L 16 -48 Z" fill="#2A3452" opacity={0.7} />
            {/* Open shutter slit + glowing telescope tube */}
            <path d="M -28 -52 L -14 -128 L 18 -124 L 6 -52 Z" fill="#10152A" stroke={DARK} strokeWidth={3.5} />
            <circle cx={-6} cy={-86} r={14} fill="#8FD6FF" opacity={0.55} />
            {/* Blinking red warning beacon */}
            <circle cx={0} cy={-140} r={5.5} fill={PALETTE.red} opacity={beaconOn} stroke={DARK} strokeWidth={2} />
            <Glow x={0} y={-140} r={24} kind="red" o={0.5 * beaconOn} />

            {mode === 'mirror' ? (
              <g transform={`translate(0 ${vert ? -168 : -195})`}>
                <Glow x={0} y={0} r={74} kind="cool" o={0.55} />
                <circle cx={0} cy={0} r={46} fill="#8EC6FF" stroke={DARK} strokeWidth={4} />
                <circle cx={0} cy={0} r={34} fill="none" stroke="#EAF4FF" strokeWidth={2.5} opacity={0.75} />
                <circle cx={0} cy={0} r={10} fill="#18203B" stroke={DARK} strokeWidth={3} />
                <BrandChip x={0} y={64} t={t + 3} text="8.1 m MIRROR" color={PALETTE.sky} />
              </g>
            ) : null}

            {mode === 'ghost' ? (
              <g transform="translate(-140 -76)">
                <Glow x={0} y={0} r={66} kind="cool" o={0.65} />
                <rect x={-46} y={-32} width={92} height={64} rx={10} fill="#141B38" stroke={DARK} strokeWidth={4} />
                <polygon points="-16,14 0,-18 16,14" fill="#8CF2FF" stroke={DARK} strokeWidth={3} />
                <line x1={-36} y1={-4} x2={-8} y2={-4} stroke="#FFF" strokeWidth={2.5} />
                <line x1={8} y1={-8} x2={36} y2={-16} stroke={PALETTE.cyan} strokeWidth={2.5} />
                <line x1={8} y1={4} x2={36} y2={12} stroke={PALETTE.gold} strokeWidth={2.5} />
                <BrandChip x={0} y={48} t={t + 3} text="GHOST" color={PALETTE.cyan} />
              </g>
            ) : null}
          </g>
        )}
      </g>

      {/* Plane 3: rocky ground plane */}
      <GroundPlane y={ground} fill="#161A30" rim="#7AA2E3" />
      <LightVeil
        id={`${id}veil`}
        lights={[
          [dx, dy - 75, 360],
          [W * 0.45, ground - 150, 460],
        ]}
        o={0.38}
      />
      <Dust t={t} seed={99 + num} x0={0} y0={180} w={W} h={ground - 180} n={24} o={0.36} />
    </g>
  );
};

/** 10. PRISTINE: giant H/He orbs vs tiny lone Carbon speck, 11,000x scale bars, O/C ratio gauge. */
export const PristineSet: React.FC<SetProps> = ({ t, len, W, H, ground, layer, sp, id }) => {
  const vert = H > W;
  const { num } = parseShotId(id);
  const mode =
    (sp.mode as string | undefined) ??
    ([5, 6, 91, 4].includes(num)
      ? 'bars'
      : [96, 100].includes(num)
        ? 'gauge'
        : [92, 93].includes(num)
          ? 'record'
          : [22, 23, 48].includes(num)
            ? 'metals'
            : num === 128
              ? 'vltmetals'
              : num === 82
                ? 'fingerprint'
                : num === 114
                  ? 'trace'
                  : 'sanctuary');

  if (layer === 'far') {
    return <SpaceVoidFar t={t} W={W} H={H} seed={1010 + num} starCount={42} starOpacity={0.48} nebulaTint="#15204A" nebulaOpacity={0.22} />;
  }
  if (layer === 'near') {
    return <EdgeSilhouettesNear t={t} W={W} H={H} ground={ground} kind="wisps" tint="#080816" />;
  }

  const cx = vert ? 0.54 * W : 0.76 * W;
  const cy = vert ? 0.43 * H : 0.41 * H;
  const grow = easeOut(clamp(t / Math.min(24, Math.max(10, len * 0.4))));

  return (
    <g>
      {/* Plane 1: dark instrument backdrop disc */}
      <circle cx={cx} cy={cy} r={vert ? 142 : 185} fill="#101533" opacity={0.78} stroke={DARK} strokeWidth={4} />

      {/* Plane 2: chemistry diagrams / scale bars / O-C ratio gauge */}
      <g transform={`translate(${cx} ${cy})`}>
        <Glow x={0} y={0} r={180} kind="cool" o={0.48} />

        {mode === 'bars' ? (
          <g>
            <text x={-74} y={-88} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.gold}>
              SUN
            </text>
            <rect x={-96} y={70 - 140 * grow} width={44} height={140 * grow} rx={6} fill={PALETTE.gold} stroke={DARK} strokeWidth={3.5} />
            <text x={74} y={-88} textAnchor="middle" fontFamily={FONTS.ui} fontSize={18} fill={PALETTE.cyan}>
              GALAXY
            </text>
            <rect x={52} y={64} width={44} height={6} rx={3} fill={PALETTE.cyan} stroke={DARK} strokeWidth={2.5} />
            <BrandChip x={0} y={108} t={t + 3} text="11,000x LESS C" color={PALETTE.gold} />
          </g>
        ) : mode === 'gauge' ? (
          <g>
            <path d="M -110 24 A 110 110 0 0 1 110 24" fill="none" stroke="#24305E" strokeWidth={22} strokeLinecap="round" />
            <path d="M 10 -86 A 110 110 0 0 1 110 24" fill="none" stroke={PALETTE.gold} strokeWidth={22} strokeLinecap="round" />
            <g transform={`translate(0 24) rotate(${lerp(-65, 58, grow)})`}>
              <line x1={0} y1={0} x2={0} y2={-92} stroke={PALETTE.cream} strokeWidth={5} strokeLinecap="round" />
              <circle cx={0} cy={0} r={12} fill={PALETTE.orange} stroke={DARK} strokeWidth={3.5} />
            </g>
            <BrandLabel x={-95} y={58} t={t + 4} text="C" size={24} color={PALETTE.sky} />
            <BrandLabel x={95} y={58} t={t + 4} text="O" size={24} color={PALETTE.gold} />
            <BrandChip x={0} y={104} t={t + 4} text="HIGH O / C RATIO" color={PALETTE.gold} />
          </g>
        ) : mode === 'metals' || mode === 'vltmetals' ? (
          <g>
            <PeriodicTile x={-96} y={-24} symbol={mode === 'vltmetals' ? 'Fe' : 'C'} atomic={mode === 'vltmetals' ? '26' : '6'} color={PALETTE.gold} scale={0.85} />
            <PeriodicTile x={0} y={-24} symbol={mode === 'vltmetals' ? 'Al' : 'O'} atomic={mode === 'vltmetals' ? '13' : '8'} color={PALETTE.sky} scale={0.85} />
            <PeriodicTile x={96} y={-24} symbol={mode === 'vltmetals' ? 'Mg' : 'Fe'} atomic={mode === 'vltmetals' ? '12' : '26'} color={PALETTE.orange} scale={0.85} />
            <BrandChip x={0} y={76} t={t + 4} text={mode === 'vltmetals' ? 'GIANT SIGNATURES' : '"METALS"'} color={PALETTE.gold} />
          </g>
        ) : mode === 'record' ? (
          <g>
            <rect x={-110} y={-44} width={220 * 0.72 * grow} height={24} rx={6} fill="#5C709E" stroke={DARK} strokeWidth={3.5} />
            <rect x={-110} y={6} width={220 * 0.18 * grow} height={24} rx={6} fill={PALETTE.cyan} stroke={DARK} strokeWidth={3.5} />
            <BrandChip x={0} y={84} t={t + 4} text="4x PURER RECORD" color={PALETTE.cyan} />
          </g>
        ) : mode === 'fingerprint' || mode === 'trace' ? (
          <g>
            <rect x={-120} y={-46} width={240} height={58} rx={10} fill="#14234A" stroke={DARK} strokeWidth={4} />
            {[-84, -44, -10, 28, 66, 94].map((lx, i) => (
              <line key={i} x1={lx} y1={-40} x2={lx} y2={6} stroke={i % 2 === 0 ? PALETTE.cyan : PALETTE.gold} strokeWidth={i === 2 ? 7 : 3} opacity={0.85} />
            ))}
            <BrandChip x={0} y={64} t={t + 4} text={mode === 'trace' ? 'IDENTICAL H TRACE' : 'FINGERPRINT'} color={PALETTE.sky} />
          </g>
        ) : (
          <g>
            <circle cx={-56} cy={-8 + Math.sin(t / 15) * 6} r={44} fill="#3FA9F5" stroke={DARK} strokeWidth={4} />
            <text x={-56} y={3 + Math.sin(t / 15) * 6} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={30} fill={PALETTE.cream}>
              H
            </text>
            <circle cx={34} cy={10 - Math.sin(t / 15) * 6} r={34} fill="#F2B33D" stroke={DARK} strokeWidth={4} />
            <text x={34} y={20 - Math.sin(t / 15) * 6} textAnchor="middle" fontFamily={FONTS.ui} fontWeight={700} fontSize={26} fill={PALETTE.cream}>
              He
            </text>
            <line x1={68} y1={10} x2={122} y2={-48} stroke={PALETTE.sky} strokeWidth={2.5} strokeDasharray="5 5" />
            <circle cx={126} cy={-52} r={7} fill={PALETTE.orange} stroke={DARK} strokeWidth={2.5} />
            <BrandLabel x={126} y={-70} t={t + 4} text="C" size={18} color={PALETTE.orange} />
          </g>
        )}
      </g>

      {/* Plane 3: ground */}
      <GroundPlane y={ground} fill="#13162D" rim="#6EC6FF" />
      <LightVeil
        id={`${id}veil`}
        lights={[
          [cx, cy, 380],
          [W * 0.45, ground - 150, 460],
        ]}
        o={0.4}
      />
      <Dust t={t} seed={110 + num} x0={0} y0={180} w={W} h={ground - 180} n={24} o={0.4} />
    </g>
  );
};

/** 11. GIANTSTARS: enormous blue giant stars dwarfing a tiny Sun for scale, no small stars. */
export const GiantStarsSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const vert = H > W;
  const { num } = parseShotId(id);
  const mode =
    (sp.mode as string | undefined) ??
    ([10, 103, 5].includes(num) ? 'nosun' : [97, 129, 130].includes(num) ? 'fusion' : 'scale');

  if (layer === 'far') {
    // Explicitly NO field of small stars: only dark pristine gas ribbons
    return <SpaceVoidFar t={t} W={W} H={H} seed={1111 + num} starCount={0} nebulaTint="#111A3D" nebulaOpacity={0.34} />;
  }
  if (layer === 'near') {
    return <EdgeSilhouettesNear t={t} W={W} H={H} ground={ground} kind="wisps" tint="#060814" />;
  }

  const gx = vert ? 0.57 * W : 0.75 * W;
  const gy = vert ? 0.40 * H : 0.39 * H;
  const giantR = vert ? 96 : 108;
  const pulse = 1 + 0.045 * Math.sin(t / 7);

  return (
    <g>
      {/* Plane 1: dark horizon hill */}
      <path d={`M -600 ${ground} Q ${W * 0.5} ${ground - 48} ${W + 600} ${ground} Z`} fill="#101530" stroke={DARK} strokeWidth={3.5} />

      {/* Plane 2: colossal blue giant + companion + tiny Sun for scale */}
      <g transform={`translate(${gx} ${gy})`}>
        <Glow x={0} y={0} r={giantR * 2.4} kind="cool" o={0.82} />
        <Rays x={0} y={0} t={t} len={giantR * 2.9} n={12} o={0.14} color="#C4E4FF" />

        {/* Secondary giant */}
        <g transform="translate(-145 -48) scale(0.96)">
          <Glow x={0} y={0} r={96} kind="cool" o={0.58} />
          <circle cx={0} cy={0} r={42} fill="#89C4FF" stroke={DARK} strokeWidth={4} />
          <circle cx={-10} cy={-10} r={16} fill="#E6F4FF" opacity={0.75} />
        </g>

        {/* Primary giant */}
        <g transform={`scale(${pulse})`}>
          <circle cx={0} cy={0} r={giantR} fill="#96CCFF" stroke={DARK} strokeWidth={4} />
          <circle cx={0} cy={0} r={giantR * 0.7} fill="#D9EEFF" opacity={0.85} />
          <circle cx={-26} cy={-26} r={giantR * 0.25} fill="#FFFFFF" opacity={0.8} />
          {mode === 'fusion' ? (
            <g>
              <circle cx={0} cy={0} r={giantR * 0.52} fill="none" stroke={PALETTE.gold} strokeWidth={3.5} strokeDasharray="8 6" />
              <circle cx={0} cy={0} r={giantR * 0.26} fill={PALETTE.orange} stroke={DARK} strokeWidth={3} />
              <BrandLabel x={0} y={6} t={t + 4} text="Fe Al Mg" size={18} color={PALETTE.cream} />
            </g>
          ) : null}
        </g>

        {/* Tiny Sun comparison orb */}
        <g transform={`translate(${-giantR - 64} ${giantR - 14})`} opacity={mode === 'nosun' ? 0.35 : 1}>
          <Glow x={0} y={0} r={34} kind="warm" o={0.5} />
          <circle cx={0} cy={0} r={11} fill="#F2B33D" stroke={DARK} strokeWidth={3} strokeDasharray={mode === 'nosun' ? '4 3' : undefined} />
          {mode === 'nosun' ? (
            <g>
              <line x1={-15} y1={-15} x2={15} y2={15} stroke={PALETTE.red} strokeWidth={3.5} />
              <line x1={15} y1={-15} x2={-15} y2={15} stroke={PALETTE.red} strokeWidth={3.5} />
            </g>
          ) : null}
          <BrandLabel x={0} y={34} t={t + 4} text={mode === 'nosun' ? 'NO SUN' : '1 SUN'} size={18} color={PALETTE.gold} />
        </g>
      </g>

      {/* Plane 3: ground */}
      <GroundPlane y={ground} fill="#101530" rim="#8AC6FF" />
      <LightVeil
        id={`${id}veil`}
        lights={[
          [gx, gy, 420],
          [W * 0.45, ground - 150, 450],
        ]}
        o={0.38}
      />
      <Dust t={t} seed={121 + num} x0={0} y0={180} w={W} h={ground - 180} n={20} o={0.38} />
    </g>
  );
};

/** 12. COSMICWEB: glowing gas filaments connecting galaxies and quasars, sightlines crossing. */
export const CosmicWebSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const vert = H > W;
  const { num } = parseShotId(id);
  const mode =
    (sp.mode as string | undefined) ??
    ([83, 110, 111, 11].includes(num) ? 'survey' : num === 72 ? 'broken' : [62, 89].includes(num) ? 'time' : 'web');

  if (layer === 'far') {
    return <SpaceVoidFar t={t} W={W} H={H} seed={1212 + num} starCount={46} starOpacity={0.5} nebulaTint="#1A1B48" nebulaOpacity={0.3} />;
  }
  if (layer === 'near') {
    return <EdgeSilhouettesNear t={t} W={W} H={H} ground={ground} kind="filaments" tint="#080816" />;
  }

  const cx = vert ? 0.54 * W : 0.76 * W;
  const cy = vert ? 0.41 * H : 0.39 * H;
  const nodes: [number, number][] = [
    [-145, -72],
    [135, -66],
    [0, -10],
    [-118, 76],
    [122, 82],
  ];

  return (
    <g>
      {/* Plane 1: glowing filament mesh */}
      <g transform={`translate(${cx} ${cy})`}>
        {[
          [0, 2],
          [1, 2],
          [2, 3],
          [2, 4],
          [0, 3],
          [1, 4],
          [0, 1],
        ].map(([a, b], idx) => (
          <g key={idx}>
            <line x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="#273978" strokeWidth={12} strokeLinecap="round" opacity={0.65} />
            <line
              x1={nodes[a][0]}
              y1={nodes[a][1]}
              x2={nodes[b][0]}
              y2={nodes[b][1]}
              stroke={mode === 'broken' && idx % 2 === 0 ? PALETTE.red : '#78B6FF'}
              strokeWidth={3.5}
              strokeDasharray={mode === 'broken' ? '8 8' : '16 10'}
              strokeDashoffset={-t * (0.9 + (idx % 3) * 0.2)}
              opacity={0.85}
            />
          </g>
        ))}

        {/* Plane 2: quasar nodes + survey dots */}
        {nodes.map(([nx, ny], idx) => (
          <g key={idx} transform={`translate(${nx} ${ny})`}>
            <Glow x={0} y={0} r={44} kind={idx === 2 ? 'cool' : 'warm'} o={0.65} />
            <circle cx={0} cy={0} r={idx === 2 ? 15 : 10} fill={idx === 2 ? '#9ED8FF' : PALETTE.gold} stroke={DARK} strokeWidth={3.5} />
          </g>
        ))}

        {mode === 'survey' ? (
          <g transform="translate(0 112)">
            {Array.from({ length: num === 83 ? 30 : 63 }).map((_, i) => {
              const col = i % 15;
              const row = Math.floor(i / 15);
              const hit = num === 83 && i === 14;
              return (
                <circle
                  key={i}
                  cx={(col - 7) * 16}
                  cy={row * 14}
                  r={hit ? 5 : 3}
                  fill={hit ? PALETTE.gold : PALETTE.sky}
                  opacity={hit ? 1 : 0.45 + 0.25 * Math.sin(t / 10 + i)}
                />
              );
            })}
          </g>
        ) : null}

        {mode === 'time' ? (
          <BrandChip x={0} y={114} t={t + 3} text={num === 89 ? '12.6B YR LIGHT' : 't = 1.1B YR'} color={PALETTE.gold} />
        ) : null}
      </g>

      {/* Plane 3: ground */}
      <GroundPlane y={ground} fill="#11122A" rim="#6EA8FF" />
      <LightVeil
        id={`${id}veil`}
        lights={[
          [cx, cy, 400],
          [W * 0.45, ground - 150, 460],
        ]}
        o={0.4}
      />
      <Dust t={t} seed={132 + num} x0={0} y0={180} w={W} h={ground - 180} n={26} o={0.42} />
    </g>
  );
};

/** 13. FUTURE: JWST gold honeycomb mirror array, VLT domes, and huge ELT dome under construction. */
export const FutureSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const vert = H > W;
  const { num } = parseShotId(id);
  const mode = (sp.mode as string | undefined) ?? ([126, 131, 132].includes(num) ? 'elt' : 'jwst');

  if (layer === 'far') {
    return (
      <g>
        <NightSky id={`${id}sky`} x0={-W} y0={-H} w={W * 3} h={H * 3} horizonY={ground} />
        <Stars seed={1313 + num} x0={-W * 0.6} y0={-H * 0.6} w={W * 2.2} h={ground + H * 0.6} t={t} n={125} o={0.88} />
      </g>
    );
  }
  if (layer === 'near') {
    return <EdgeSilhouettesNear t={t} W={W} H={H} ground={ground} kind="rocks" tint="#080A14" />;
  }

  const fx = vert ? 0.56 * W : 0.77 * W;
  const fy = vert ? 0.41 * H : 0.42 * H;
  const beacon = Math.sin(t / 7) > 0 ? 1 : 0.2;
  const hexPts = (cx0: number, cy0: number, r: number) =>
    Array.from({ length: 6 })
      .map((_, i) => {
        const a = (i * Math.PI) / 3 + Math.PI / 6;
        return `${cx0 + Math.cos(a) * r},${cy0 + Math.sin(a) * r}`;
      })
      .join(' ');

  return (
    <g>
      {/* Plane 1: distant VLT Paranal ridge silhouettes */}
      <path d={`M -500 ${ground} L ${W * 0.3} ${ground - 36} L ${W * 0.8} ${ground - 52} L ${W + 500} ${ground} Z`} fill="#191D38" stroke={DARK} strokeWidth={3.5} />

      {/* Plane 2: JWST gold mirror OR huge ELT under construction */}
      {mode === 'jwst' ? (
        <g transform={`translate(${fx} ${fy})`}>
          <Glow x={0} y={0} r={175} kind="warm" o={0.62} />
          {/* 5-layer silver sunshield kite */}
          <polygon points="-115,48 0,24 115,48 0,88" fill="#5D6B94" stroke={DARK} strokeWidth={4} />
          <polygon points="-102,42 0,20 102,42 0,74" fill="#9BB0DE" stroke={DARK} strokeWidth={3} />
          {/* 7-hex JWST-inspired gold array */}
          {[
            [0, -24],
            [-32, -42],
            [32, -42],
            [-32, -6],
            [32, -6],
            [0, -60],
            [0, 12],
          ].map(([hx, hy], idx) => (
            <polygon key={idx} points={hexPts(hx, hy, 18)} fill="#F2B33D" stroke={DARK} strokeWidth={3.5} />
          ))}
          {/* Secondary mirror struts */}
          <line x1={0} y1={-60} x2={0} y2={-98} stroke={DARK} strokeWidth={5} />
          <line x1={-46} y1={-8} x2={0} y2={-98} stroke="#B8C8EB" strokeWidth={3} />
          <line x1={46} y1={-8} x2={0} y2={-98} stroke="#B8C8EB" strokeWidth={3} />
          <circle cx={0} cy={-98} r={7} fill={PALETTE.gold} stroke={DARK} strokeWidth={3} />
          <BrandChip x={0} y={114} t={t + 3} text="JWST" color={PALETTE.gold} />
        </g>
      ) : (
        <g transform={`translate(${fx} ${vert ? fy + 48 : ground - 8})`}>
          {/* Small VLT dome beside ELT for dramatic scale */}
          <rect x={-165} y={-40} width={44} height={40} rx={4} fill="#364266" stroke={DARK} strokeWidth={3.5} />
          <BrandLabel x={-143} y={-54} t={t + 4} text="VLT" size={16} color={PALETTE.sky} />
          {/* Huge ELT dome skeleton under construction */}
          <path d="M -100 0 L -100 -88 A 110 105 0 0 1 120 -88 L 120 0 Z" fill="#2A3352" stroke={DARK} strokeWidth={4} />
          <path d="M -70 -88 A 80 78 0 0 1 90 -88" fill="none" stroke={PALETTE.gold} strokeWidth={4} strokeDasharray="10 8" />
          <line x1={10} y1={0} x2={10} y2={-190} stroke="#4C5A85" strokeWidth={3.5} />
          {/* Construction crane arm + blinking lamp */}
          <line x1={128} y1={0} x2={128} y2={-225} stroke="#D49538" strokeWidth={6} />
          <line x1={128} y1={-220} x2={15} y2={-206} stroke="#D49538" strokeWidth={5} />
          <circle cx={15} cy={-206} r={6} fill={PALETTE.red} opacity={beacon} stroke={DARK} strokeWidth={2} />
          <Glow x={15} y={-206} r={26} kind="red" o={0.5 * beacon} />
          <BrandChip x={10} y={vert ? 32 : -235} t={t + 4} text="ELT • 39 m" color={PALETTE.gold} />
        </g>
      )}

      {/* Plane 3: ground */}
      <GroundPlane y={ground} fill="#181930" rim="#F2B33D" />
      <LightVeil
        id={`${id}veil`}
        lights={[
          [fx, fy, 400],
          [W * 0.45, ground - 150, 460],
        ]}
        o={0.38}
      />
      <Dust t={t} seed={142 + num} x0={0} y0={180} w={W} h={ground - 180} n={22} o={0.38} />
    </g>
  );
};

/** 14. BIGPIC: crowded Milky Way left vs tiny pure galaxy right, light rays, and solstice Earth tilt hint. */
export const BigPicSet: React.FC<SetProps> = ({ t, W, H, ground, layer, sp, id }) => {
  const vert = H > W;
  const { num } = parseShotId(id);
  const solstice = Boolean(sp.solstice) || [142, 143].includes(num);

  if (layer === 'far') {
    return (
      <g>
        <rect x={-W} y={-H} width={W * 3} height={H * 3} fill={SPACE_BG} />
        <ellipse cx={W * 0.2} cy={H * 0.4} rx={W * 0.34} ry={H * 0.3} fill="#2B1C42" opacity={0.4} />
        <ellipse cx={W * 0.8} cy={H * 0.4} rx={W * 0.32} ry={H * 0.28} fill="#111C3D" opacity={0.45} />
        <Stars seed={1414 + num} x0={-W * 0.6} y0={-H * 0.6} w={W * 2.2} h={H * 1.9} t={t} n={85} o={0.72} />
      </g>
    );
  }
  if (layer === 'near') {
    return <EdgeSilhouettesNear t={t} W={W} H={H} ground={ground} kind="rocks" tint="#07050F" />;
  }

  const lx = vert ? 0.26 * W : 0.16 * W;
  const ly = vert ? 0.40 * H : 0.42 * H;
  const rx = vert ? 0.75 * W : 0.80 * W;
  const ry = vert ? 0.40 * H : 0.42 * H;

  return (
    <g>
      {/* Plane 1: soft central horizon & gentle rays */}
      <Rays x={W * 0.5} y={H * 0.12} t={t} len={H * 1.1} n={10} o={0.075} color="#CFE2FF" />
      <path d={`M -500 ${ground} Q ${W * 0.5} ${ground - 38} ${W + 500} ${ground} Z`} fill="#131229" stroke={DARK} strokeWidth={3.5} />

      {/* Plane 2: Crowded vs Pure OR Solstice Earth Tilt */}
      {solstice ? (
        <g transform={`translate(${vert ? 0.56 * W : 0.78 * W} ${ry})`}>
          <Glow x={0} y={0} r={175} kind="cool" o={0.55} />
          <g transform={`rotate(${23.5 + Math.sin(t / 24) * 1.5})`}>
            {/* Axial tilt rod */}
            <line x1={0} y1={-115} x2={0} y2={115} stroke={PALETTE.gold} strokeWidth={5} strokeLinecap="round" />
            {/* Earth globe */}
            <circle cx={0} cy={0} r={74} fill="#2FB7A6" stroke={DARK} strokeWidth={4} />
            {/* Winter darkness hemisphere */}
            <path d="M 0 -74 A 74 74 0 0 1 0 74 A 34 74 0 0 0 0 -74 Z" fill="#10152E" opacity={0.78} />
            <ellipse cx={-20} cy={-16} rx={24} ry={12} fill="#8AF0E2" opacity={0.55} />
          </g>
          <BrandChip x={0} y={122} t={t + 3} text="23.5° SOLSTICE TILT" color={PALETTE.gold} />
        </g>
      ) : (
        <g>
          <SpiralGalaxyArt x={lx} y={ly} rx={vert ? 120 : 145} ry={vert ? 64 : 74} t={t} seed={140} />
          <BrandChip x={lx} y={ly + 98} t={t + 4} text="CROWDED" color={PALETTE.gold} />
          <GalaxyBubble x={rx} y={ry} rx={68} ry={48} t={t} seed={141} starCount={30} />
          <BrandChip x={rx} y={ry + 98} t={t + 5} text="PURE" color={PALETTE.sky} />
        </g>
      )}

      {/* Plane 3: ground */}
      <GroundPlane y={ground} fill="#16142C" rim="#C8D6FF" />
      <LightVeil
        id={`${id}veil`}
        lights={[
          [lx, ly, 260],
          [rx, ry, 260],
          [W * 0.45, ground - 150, 450],
        ]}
        o={0.38}
      />
      <Dust t={t} seed={148 + num} x0={0} y0={180} w={W} h={ground - 180} n={26} o={0.42} />
    </g>
  );
};
