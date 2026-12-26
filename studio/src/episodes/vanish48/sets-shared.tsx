import React from 'react';
import { clamp, easeOut, rnd } from '../../engine/anim';
import { BrandLabel, PALETTE } from '../../brand';

export const VP = {
  bg: '#080614',
  ink: '#121019',
  inkSoft: '#1D2033',
  dawnTop: '#0B0E24',
  dawnMid: '#212A4F',
  dawnHoriz: '#E69B52',
  dawnGold: '#FFD67A',
  nightTop: '#070918',
  nightMid: '#111938',
  nightHoriz: '#23315E',
  duskTop: '#16112C',
  duskMid: '#3C264C',
  duskHoriz: '#B9644A',
  floodDeep: '#0E2452',
  floodMid: '#1E4DB7',
  floodBright: '#38BDF8',
  floodRim: '#99E2FF',
  leafDark: '#133223',
  leafMid: '#205B3B',
  leafBright: '#3A9A5E',
  leafRim: '#84DB96',
  concreteDark: '#262B3D',
  concreteMid: '#3F465E',
  concreteLight: '#606A86',
  concreteRim: '#C7D0E4',
  rustDark: '#3E1B16',
  rustMid: '#76311E',
  rustBright: '#B84E29',
  rustRim: '#E89260',
  bronze: '#357E6D',
  bronzeDark: '#214F47',
  sandDark: '#7C5A34',
  sandMid: '#B98A4E',
  sandLight: '#DFB676',
  gold: '#F2B33D',
  amber: '#FF8A3D',
  cyan: '#4AE3E8',
  red: '#E84A5F',
  cream: '#F6EFE3',
};

export const shotInfo = (id: string, sp: Record<string, unknown>) => {
  const m = /^S(\d+)/.exec(id);
  const num = m ? parseInt(m[1], 10) : 1;
  const uid = `v48_${id.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const str = (k: string, d = '') => (typeof sp[k] === 'string' ? (sp[k] as string) : d);
  const bool = (k: string, d = false) => (typeof sp[k] === 'boolean' ? (sp[k] as boolean) : d);
  const numVal = (k: string, d = 0) => (typeof sp[k] === 'number' ? (sp[k] as number) : d);
  return { num, uid, sp, str, bool, numVal };
};

export const layoutOf = (W: number, H: number, ground: number) => {
  const vert = H > W;
  const s = Math.min(W, H) / 1080;
  return {
    vert,
    s,
    heroX: vert ? 0.52 * W : 0.78 * W,
    heroY: vert ? ground - 450 : ground,
    flankL: vert ? 0.16 * W : 0.13 * W,
    flankR: vert ? 0.84 * W : 0.82 * W,
    skyMidY: vert ? 0.36 * H : 0.34 * H,
  };
};

export const SkyRect: React.FC<{ uid: string; stops: [string, string, string?]; W: number; H: number }> = ({
  uid, stops, W, H,
}) => (
  <g>
    <defs>
      <linearGradient id={`${uid}_sky`} x1="0" y1={-H * 0.4} x2="0" y2={H * 1.05} gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor={stops[0]} />
        <stop offset="58%" stopColor={stops[1]} />
        <stop offset="100%" stopColor={stops[2] ?? stops[1]} />
      </linearGradient>
    </defs>
    <rect x={-1400} y={-1500} width={W + 2800} height={H + 3000} fill={`url(#${uid}_sky)`} />
  </g>
);

export const GroundBase: React.FC<{ W: number; ground: number; fill: string; rim?: string; rimOpacity?: number }> = ({
  W, ground, fill, rim = VP.concreteRim, rimOpacity = 0.65,
}) => (
  <g>
    <rect x={-1400} y={ground} width={W + 2800} height={2400} fill={fill} />
    <line x1={-1400} y1={ground} x2={W + 1400} y2={ground} stroke={rim} strokeWidth={3.5} opacity={rimOpacity} />
  </g>
);

export const CitySkyline: React.FC<{
  x0?: number; width?: number; y: number; seed: number; fill: string; h?: number; lit?: number; t: number; rim?: string;
}> = ({ x0 = -1200, width = 4400, y, seed, fill, h = 260, lit = 0, t, rim }) => {
  const towers: { x: number; w: number; th: number; spire: boolean }[] = [];
  let cx = x0;
  let i = 0;
  while (cx < x0 + width) {
    const bw = 55 + rnd(seed, i) * 115;
    const th = 75 + rnd(seed + 1, i) * h;
    towers.push({ x: cx, w: bw, th, spire: rnd(seed + 2, i) > 0.72 });
    cx += bw - 4;
    i++;
  }
  return (
    <g>
      {towers.map((b, idx) => (
        <g key={idx}>
          <rect x={b.x} y={y - b.th} width={b.w} height={b.th + 10} fill={fill} stroke={VP.ink} strokeWidth={2.5} />
          {b.spire ? (
            <line x1={b.x + b.w * 0.5} y1={y - b.th} x2={b.x + b.w * 0.5} y2={y - b.th - 34} stroke={fill} strokeWidth={4} />
          ) : null}
          {rim ? (
            <line x1={b.x} y1={y - b.th} x2={b.x + b.w} y2={y - b.th} stroke={rim} strokeWidth={2} opacity={0.4} />
          ) : null}
          {lit > 0
            ? Array.from({ length: 4 }).map((_, wi) => {
                if (rnd(seed + 7, idx * 7 + wi) > lit) return null;
                const wx = b.x + 12 + rnd(seed + 8, idx * 5 + wi) * Math.max(10, b.w - 28);
                const wy = y - b.th + 18 + rnd(seed + 9, idx * 5 + wi) * Math.max(12, b.th - 40);
                const flicker = 0.55 + 0.45 * Math.sin(t * 0.14 + idx + wi * 2.3);
                return <rect key={wi} x={wx} y={wy} width={10} height={13} rx={1.5} fill={VP.dawnGold} opacity={0.75 * flicker} />;
              })
            : null}
        </g>
      ))}
    </g>
  );
};

export const WaterSheet: React.FC<{
  uid: string; W: number; y: number; h?: number; t: number; deep?: string; surface?: string; rim?: string; amp?: number; foam?: boolean;
}> = ({ uid, W, y, h = 900, t, deep = VP.floodDeep, surface = VP.floodMid, rim = VP.floodRim, amp = 7, foam = true }) => {
  const segs = 28;
  const xStart = -1300;
  const xEnd = W + 1300;
  const step = (xEnd - xStart) / segs;
  let d = `M ${xStart} ${y + h} L ${xStart} ${y}`;
  let top = '';
  for (let i = 0; i <= segs; i++) {
    const px = xStart + i * step;
    const wy = y + Math.sin(t * 0.08 + i * 0.75) * amp + Math.cos(t * 0.05 - i * 0.4) * (amp * 0.45);
    d += ` L ${px} ${wy}`;
    top += i === 0 ? `M ${px} ${wy}` : ` L ${px} ${wy}`;
  }
  d += ` L ${xEnd} ${y + h} Z`;
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}_wat`} x1="0" y1={y - 20} x2="0" y2={y + Math.min(h, 420)} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={surface} stopOpacity={0.92} />
          <stop offset="100%" stopColor={deep} stopOpacity={0.98} />
        </linearGradient>
      </defs>
      <path d={d} fill={`url(#${uid}_wat)`} />
      <path d={top} fill="none" stroke={rim} strokeWidth={4} opacity={0.85} />
      {foam ? (
        <g opacity={0.35}>
          {[0.12, 0.28, 0.46, 0.65, 0.84].map((fx, i) => {
            const rx = fx * W + Math.sin(t * 0.04 + i * 2) * 35;
            const ry = y + 36 + i * 22;
            return <line key={i} x1={rx - 48} y1={ry} x2={rx + 48} y2={ry} stroke={rim} strokeWidth={3} strokeLinecap="round" />;
          })}
        </g>
      ) : null}
    </g>
  );
};

export const TreeCanopy: React.FC<{
  x: number; y: number; scale?: number; t: number; seed?: number; trunkH?: number; fill?: string; highlight?: string;
}> = ({ x, y, scale = 1, t, seed = 11, trunkH = 120, fill = VP.leafMid, highlight = VP.leafBright }) => {
  const sway = Math.sin(t * 0.035 + seed) * 2.2;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d={`M -12 0 L -8 ${-trunkH} L 8 ${-trunkH} L 14 0 Z`}
        fill="#2C1E22"
        stroke={VP.ink}
        strokeWidth={3.5}
      />
      <g transform={`translate(0 ${-trunkH}) rotate(${sway})`}>
        <circle cx={-32} cy={-18} r={44} fill={VP.leafDark} stroke={VP.ink} strokeWidth={3.5} />
        <circle cx={34} cy={-14} r={42} fill={VP.leafDark} stroke={VP.ink} strokeWidth={3.5} />
        <circle cx={0} cy={-44} r={54} fill={fill} stroke={VP.ink} strokeWidth={3.5} />
        <circle cx={-16} cy={-56} r={34} fill={highlight} opacity={0.75} />
        <path d="M -38 -58 A 50 50 0 0 1 24 -86" fill="none" stroke={VP.leafRim} strokeWidth={3} opacity={0.65} />
      </g>
    </g>
  );
};

export const VineCluster: React.FC<{ x: number; y: number; h: number; w?: number; t: number; seed?: number }> = ({
  x, y, h, w = 48, t, seed = 5,
}) => {
  const sway = Math.sin(t * 0.04 + seed) * 6;
  const d = `M ${x} ${y} Q ${x - w * 0.6 + sway} ${y + h * 0.35} ${x + sway * 0.5} ${y + h * 0.65} T ${x + sway} ${y + h}`;
  return (
    <g>
      <path d={d} fill="none" stroke={VP.leafDark} strokeWidth={7} strokeLinecap="round" />
      <path d={d} fill="none" stroke={VP.leafMid} strokeWidth={3.5} strokeLinecap="round" />
      {[0.2, 0.42, 0.64, 0.85].map((f, i) => {
        const lx = x + (i % 2 === 0 ? -12 : 12) + sway * f;
        const ly = y + h * f;
        return (
          <ellipse
            key={i}
            cx={lx}
            cy={ly}
            rx={14}
            ry={8}
            transform={`rotate(${i % 2 === 0 ? -25 : 25} ${lx} ${ly})`}
            fill={i % 2 === 0 ? VP.leafBright : VP.leafMid}
            stroke={VP.ink}
            strokeWidth={3}
          />
        );
      })}
    </g>
  );
};

export type AnimalKind = 'deer' | 'stag' | 'wolf' | 'dog' | 'cat' | 'cow' | 'pig' | 'chicken' | 'rat' | 'bird';

/** Clean dark animal silhouettes with ZERO facial features (no eyes, mouths, or noses). */
export const AnimalSilhouette: React.FC<{
  kind: AnimalKind; x: number; y: number; scale?: number; flip?: boolean; t: number; seed?: number; fill?: string; rim?: string; opacity?: number;
}> = ({ kind, x, y, scale = 1, flip = false, t, seed = 1, fill = '#151424', rim = VP.dawnGold, opacity = 1 }) => {
  const bob = Math.sin(t * 0.08 + seed * 2) * 2.5;
  const dir = flip ? -1 : 1;
  const common = { fill, stroke: VP.ink, strokeWidth: 3.5, strokeLinejoin: 'round' as const };
  if (kind === 'bird') {
    const flap = Math.sin(t * 0.28 + seed * 3) * 14;
    return (
      <g transform={`translate(${x} ${y + bob * 2}) scale(${scale * dir} ${scale})`} opacity={opacity}>
        <path d={`M -26 ${-flap} Q -12 -14 0 -2 Q 12 -14 26 ${-flap} Q 10 -4 0 4 Q -10 -4 -26 ${-flap} Z`} fill={fill} stroke={VP.ink} strokeWidth={2.5} />
      </g>
    );
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${scale * dir} ${scale})`} opacity={opacity}>
      {kind === 'deer' || kind === 'stag' ? (
        <g>
          <path d="M -38 0 L -34 -46 L -12 -48 L 20 -52 L 32 -46 L 34 0 L 24 0 L 22 -36 L -22 -34 L -26 0 Z" {...common} />
          <path d="M 22 -48 L 36 -86 L 52 -90 L 50 -78 L 34 -72 L 26 -42 Z" {...common} />
          {kind === 'stag' ? (
            <path d="M 38 -88 L 30 -118 M 34 -102 L 22 -110 M 36 -96 L 48 -114" fill="none" stroke={VP.ink} strokeWidth={4} strokeLinecap="round" />
          ) : null}
          <path d={`M 36 -86 L 52 -90`} stroke={rim} strokeWidth={2.5} opacity={0.55} />
        </g>
      ) : kind === 'wolf' ? (
        <g>
          <path d={`M -44 -26 Q -62 -20 ${-68 + bob} -6 L -40 -18 L -34 0 L -24 0 L -20 -24 L 16 -24 L 24 0 L 34 0 L 32 -30 L 48 ${-48 + bob * 0.5} L 62 -46 L 58 -36 L 40 -32 Z`} {...common} />
          <polygon points="36,-48 40,-60 46,-48" {...common} />
          <path d="M -40 -26 L 26 -30 L 48 -48" fill="none" stroke={rim} strokeWidth={2.5} opacity={0.45} />
        </g>
      ) : kind === 'dog' ? (
        <g>
          <path d={`M -28 0 L -22 -38 Q -8 -44 10 -34 L 14 -64 L 28 -68 L 30 -54 L 18 -48 L 16 0 L 6 0 L 6 -24 L -14 -20 L -18 0 Z`} {...common} />
          <path d={`M -26 -14 Q ${-42 + bob} -24 -36 -36`} fill="none" stroke={VP.ink} strokeWidth={5} strokeLinecap="round" />
        </g>
      ) : kind === 'cat' ? (
        <g>
          <path d={`M -18 0 L -14 -34 Q 0 -38 12 -28 L 14 -48 L 24 -48 L 24 -36 L 14 -28 L 14 0 L 6 0 L 4 -18 L -8 -16 L -10 0 Z`} {...common} />
          <polygon points="14,-48 16,-58 20,-48" {...common} />
          <polygon points="21,-48 25,-58 26,-47" {...common} />
          <path d={`M -16 -6 Q -34 ${-26 + bob * 2} -24 -44`} fill="none" stroke={VP.ink} strokeWidth={4.5} strokeLinecap="round" />
        </g>
      ) : kind === 'cow' ? (
        <g>
          <path d="M -52 0 L -50 -62 L 26 -64 L 46 -72 L 58 -64 L 54 -48 L 34 -44 L 30 0 L 18 0 L 16 -32 L -36 -30 L -38 0 Z" {...common} />
          <path d="M 42 -72 Q 40 -82 32 -84" fill="none" stroke={VP.ink} strokeWidth={4} strokeLinecap="round" />
        </g>
      ) : kind === 'pig' ? (
        <g>
          <path d="M -34 0 L -36 -28 Q -10 -38 22 -30 L 34 -24 L 34 -14 L 24 -12 L 22 0 L 12 0 L 10 -12 L -20 -12 L -24 0 Z" {...common} />
        </g>
      ) : kind === 'chicken' ? (
        <g transform={`translate(0 ${bob * 0.4})`}>
          <path d="M -16 -12 Q -22 -24 -10 -24 Q 4 -24 10 -16 L 14 -28 L 22 -24 L 16 -14 Q 12 -4 0 -4 L 0 0 M -4 -4 L -4 0" {...common} />
        </g>
      ) : (
        <g transform={`translate(${Math.sin(t * 0.16 + seed) * 6} 0)`}>
          <ellipse cx={0} cy={-8} rx={18} ry={8} {...common} />
          <path d="M -16 -6 Q -36 -14 -44 -4" fill="none" stroke={VP.ink} strokeWidth={3} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

export const GaugeBar: React.FC<{
  x: number; y: number; w?: number; h?: number; fillRatio: number; color: string; label?: string; t: number;
}> = ({ x, y, w = 44, h = 210, fillRatio, color, label, t }) => {
  const r = clamp(fillRatio);
  const fh = Math.max(4, (h - 12) * r);
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y={-h} width={w} height={h} rx={10} fill="#121426" stroke={VP.ink} strokeWidth={4} />
      <rect x={-w / 2 + 6} y={-6 - fh} width={w - 12} height={fh} rx={6} fill={color} />
      {[0.25, 0.5, 0.75].map((m, i) => (
        <line key={i} x1={-w / 2 + 4} y1={-h * m} x2={-w / 2 + 14} y2={-h * m} stroke={VP.cream} strokeWidth={2.5} opacity={0.55} />
      ))}
      {label ? <BrandLabel x={0} y={28} t={t + 10} text={label} size={22} color={PALETTE.cream} /> : null}
    </g>
  );
};

export const RainDrops: React.FC<{ t: number; x0: number; y0: number; w: number; h: number; n?: number; color?: string; angle?: number }> = ({
  t, x0, y0, w, h, n = 36, color = '#93C5FD', angle = 14,
}) => (
  <g opacity={0.55}>
    {Array.from({ length: n }).map((_, i) => {
      const sp = 14 + rnd(41, i) * 10;
      const rx = x0 + ((rnd(42, i) * w + t * (angle * 0.25)) % w);
      const ry = y0 + ((rnd(43, i) * h + t * sp) % h);
      return (
        <line
          key={i}
          x1={rx}
          y1={ry}
          x2={rx - angle * 0.4}
          y2={ry + 26 + rnd(44, i) * 18}
          stroke={color}
          strokeWidth={2.5}
          strokeLinecap="round"
        />
      );
    })}
  </g>
);

export const Embers: React.FC<{ t: number; seed?: number; x0: number; y0: number; w: number; h: number; n?: number }> = ({
  t, seed = 88, x0, y0, w, h, n = 28,
}) => (
  <g style={{ mixBlendMode: 'screen' }}>
    {Array.from({ length: n }).map((_, i) => {
      const sp = 1.2 + rnd(seed, i) * 2.1;
      const x = x0 + ((rnd(seed + 1, i) * w + Math.sin(t * 0.08 + i) * 22) % w);
      const y = y0 + h - ((rnd(seed + 2, i) * h + t * sp * 3) % h);
      const pulse = 0.4 + 0.6 * Math.sin(t * 0.2 + i * 1.9);
      return <circle key={i} cx={x} cy={y} r={2 + rnd(seed + 3, i) * 3} fill={i % 2 === 0 ? VP.amber : VP.gold} opacity={pulse} />;
    })}
  </g>
);

export const NearEdges: React.FC<{
  W: number; H: number; ground: number;
  kind: 'rooftops' | 'foliage' | 'cables' | 'tiles' | 'rubble' | 'rails' | 'sand' | 'waves' | 'fence' | 'stars';
  t: number; tint?: string;
}> = ({ W, H, ground, kind, t, tint = '#090813' }) => {
  const sway = Math.sin(t * 0.04) * 8;
  const edgeW = W > H ? 170 : 105;
  if (kind === 'stars') {
    return (
      <g opacity={0.45}>
        {[0.04, 0.08, 0.92, 0.96].map((fx, i) => (
          <circle key={i} cx={fx * W} cy={(0.18 + (i % 2) * 0.56) * H} r={3.2} fill={VP.cream} opacity={0.5 + 0.4 * Math.sin(t * 0.1 + i)} />
        ))}
      </g>
    );
  }
  if (kind === 'waves') {
    return (
      <path
        d={`M -300 ${H + 60} L -300 ${ground + 90} Q ${W * 0.12} ${ground + 50 + sway} ${W * 0.24} ${ground + 115} T ${W * 0.78} ${ground + 105} Q ${W * 0.92} ${ground + 45 - sway} ${W + 300} ${ground + 85} L ${W + 300} ${H + 60} Z`}
        fill="#0A1B42"
        stroke={VP.ink}
        strokeWidth={4}
        opacity={0.85}
      />
    );
  }
  if (kind === 'cables') {
    return (
      <g stroke={tint} strokeWidth={8} fill="none" opacity={0.85}>
        <path d={`M -120 ${H * 0.05} Q ${W * 0.06} ${H * 0.22 + sway} ${edgeW * 0.85} -40`} />
        <path d={`M ${W + 120} ${H * 0.06} Q ${W * 0.94} ${H * 0.25 - sway} ${W - edgeW * 0.85} -40`} />
        <rect x={-120} y={ground + 80} width={edgeW * 1.4} height={400} fill={tint} />
        <rect x={W - edgeW * 0.8} y={ground + 80} width={edgeW * 1.4} height={400} fill={tint} />
      </g>
    );
  }
  if (kind === 'foliage') {
    return (
      <g fill={VP.leafDark} stroke={VP.ink} strokeWidth={4} opacity={0.92}>
        <circle cx={-10 + sway * 0.4} cy={ground + 90} r={105} />
        <circle cx={edgeW * 0.45 + sway * 0.3} cy={ground + 130} r={85} />
        <circle cx={W + 10 - sway * 0.4} cy={ground + 95} r={110} />
        <circle cx={W - edgeW * 0.45 - sway * 0.3} cy={ground + 135} r={85} />
      </g>
    );
  }
  if (kind === 'tiles' || kind === 'rails') {
    return (
      <g fill={tint} stroke={VP.ink} strokeWidth={4}>
        <rect x={-140} y={-80} width={edgeW * 0.72 + 100} height={H + 300} opacity={0.82} />
        <rect x={W - edgeW * 0.45} y={-80} width={edgeW + 140} height={H + 300} opacity={0.82} />
        <rect x={-140} y={ground + 115} width={W + 280} height={500} opacity={0.9} />
      </g>
    );
  }
  if (kind === 'fence') {
    return (
      <g fill={tint} stroke={VP.ink} strokeWidth={4} opacity={0.88}>
        <rect x={-40} y={ground - 60} width={28} height={500} />
        <rect x={W - 20} y={ground - 60} width={28} height={500} />
        <rect x={-140} y={ground + 95} width={W + 280} height={36} />
      </g>
    );
  }
  if (kind === 'sand' || kind === 'rubble') {
    return (
      <g fill={tint} stroke={VP.ink} strokeWidth={4}>
        <polygon points={`-150,${H + 100} -150,${ground + 45} ${edgeW * 1.1},${ground + 115} ${edgeW * 1.6},${H + 100}`} />
        <polygon points={`${W + 150},${H + 100} ${W + 150},${ground + 40} ${W - edgeW * 1.1},${ground + 110} ${W - edgeW * 1.6},${H + 100}`} />
      </g>
    );
  }
  // rooftops default: edge silhouettes at bottom left/right corners
  return (
    <g fill={tint} stroke={VP.ink} strokeWidth={4}>
      <polygon points={`-140,${H + 100} -140,${ground + 35} ${edgeW * 0.65},${ground + 35} ${edgeW * 1.15},${ground + 125} ${edgeW * 1.4},${H + 100}`} />
      <polygon points={`${W + 140},${H + 100} ${W + 140},${ground + 30} ${W - edgeW * 0.65},${ground + 30} ${W - edgeW * 1.15},${ground + 120} ${W - edgeW * 1.4},${H + 100}`} />
    </g>
  );
};

export const countText = (t: number, len: number, target: number, suffix = '') => {
  const v = Math.round(target * easeOut(clamp(t / Math.max(12, len * 0.65))));
  return `${v.toLocaleString('en-US')}${suffix}`;
};
