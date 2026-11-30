import { clamp, lerp, easeInOut, easeOut, backOut, settle } from '../../engine/anim';
import type { Pose } from '../../brand';
import type { ActionArgs, Registry } from './render';

const mixLimb = (a: { a: number; b: number }, b: { a: number; b: number }, k: number) => ({
  a: lerp(a.a, b.a, k),
  b: lerp(a.b, b.b, k),
});

export const ACTIONS: Registry['actions'] = {
  lookup: ({ from, to, t, len, p }: ActionArgs): Pose => {
    const f = from.facing ?? 1;
    const ant = clamp(p / 0.2);
    const m = clamp((p - 0.2) / 0.28);
    const k = backOut(m);
    const sway = Math.sin(t / 14) * 2.5;
    return {
      ...from,
      armL: { a: lerp(from.armL.a, 14 + sway, k), b: lerp(from.armL.b, -12, k) },
      armR: { a: lerp(from.armR.a, 18 - sway, k), b: lerp(from.armR.b, -12, k) },
      legL: mixLimb(from.legL, to.legL, k),
      legR: mixLimb(from.legR, to.legR, k),
      headTilt: lerp(from.headTilt, -20 * f, k) + 4 * Math.sin(Math.PI * ant) * (1 - m) + settle(t - 0.48 * len, 3.5),
      look: lerp(from.look, 0.35 * f, k),
      tilt: sway * 0.7,
      squash: 0.05 * Math.sin(Math.PI * ant) * (1 - m),
    };
  },

  duck: ({ from, t, len, p }: ActionArgs): Pose => {
    const f = from.facing ?? 1;
    const ant = clamp(p / 0.15);
    const m = clamp((p - 0.15) / 0.18);
    const k = backOut(m);
    const hold = p > 0.33 ? 1 : 0;
    const tremble = hold * Math.sin(t * 2.1);
    return {
      ...from,
      x: from.x + tremble * 1.8 * from.scale,
      squash: lerp(0, 0.28, k) - 0.05 * Math.sin(Math.PI * ant) * (1 - m) + settle(t - 0.33 * len, 0.04),
      legL: mixLimb(from.legL, { a: 34, b: -66 }, k),
      legR: mixLimb(from.legR, { a: -34, b: -66 }, k),
      armL: mixLimb(from.armL, { a: 156 + tremble * 3.5, b: 84 }, k),
      armR: mixLimb(from.armR, { a: 156 - tremble * 3.5, b: 84 }, k),
      headTilt: lerp(from.headTilt, 15 * f, k),
      tilt: lerp(from.tilt, 6 * f, k) + tremble * 1.4,
    };
  },

  spin: ({ from, t, p }: ActionArgs): Pose => {
    const e = easeInOut(p);
    const sw = Math.sin(t / 7) * 14;
    return {
      ...from,
      y: from.y - 22 * from.scale * Math.sin(p * Math.PI),
      spin: lerp(0, 360, e),
      yaw: Math.sin(p * Math.PI * 2) * 0.65,
      look: Math.sin(p * Math.PI * 3) * 0.85,
      armL: { a: 55 + sw, b: -20 },
      armR: { a: 55 - sw, b: -20 },
      legL: { a: 14, b: -22 },
      legR: { a: -14, b: -22 },
    };
  },

  flinch: ({ from, to, t, len, p }: ActionArgs): Pose => {
    const f = from.facing ?? 1;
    const ant = clamp(p / 0.2);
    const hit = clamp((p - 0.2) / 0.16);
    const rec = easeInOut(clamp((p - 0.36) / 0.34));
    const impact = backOut(hit) * (1 - rec);
    return {
      ...from,
      ...(p > 0.5 ? { handL: to.handL, handR: to.handR } : {}),
      x: lerp(from.x, to.x, rec) - 28 * from.scale * f * impact,
      squash: lerp(from.squash, to.squash, rec) + 0.22 * impact + 0.04 * Math.sin(Math.PI * ant) * (1 - hit),
      tilt: lerp(from.tilt, to.tilt, rec) - 18 * f * impact + settle(t - 0.7 * len, 4.5),
      headTilt: lerp(from.headTilt, to.headTilt, rec) - 14 * f * impact,
      armL: mixLimb(mixLimb(from.armL, { a: 132, b: 48 }, backOut(hit)), to.armL, rec),
      armR: mixLimb(mixLimb(from.armR, { a: 142, b: 56 }, backOut(hit)), to.armR, rec),
      legL: mixLimb(mixLimb(from.legL, { a: 22, b: -44 }, backOut(hit)), to.legL, rec),
      legR: mixLimb(mixLimb(from.legR, { a: -22, b: -44 }, backOut(hit)), to.legR, rec),
    };
  },

  pointup: ({ from, to, t, len, p }: ActionArgs): Pose => {
    const f = from.facing ?? 1;
    const ant = clamp(p / 0.2);
    const m = clamp((p - 0.2) / 0.25);
    const k = backOut(m);
    const antDip = Math.sin(Math.PI * ant) * (1 - m);
    return {
      ...from,
      ...(m > 0.45 ? { handR: 'point' as const } : {}),
      armR: { a: lerp(from.armR.a - 16 * antDip, 168, k) + settle(t - 0.45 * len, 4), b: lerp(from.armR.b, 0, k) },
      armL: mixLimb(from.armL, { a: 14, b: -12 }, k),
      legL: mixLimb(from.legL, to.legL, k),
      legR: mixLimb(from.legR, to.legR, k),
      headTilt: lerp(from.headTilt, -13 * f, k) + settle(t - 0.45 * len, 3),
      squash: 0.06 * antDip,
    };
  },

  shiver: ({ from, t, p }: ActionArgs): Pose => {
    const f = from.facing ?? 1;
    const amp = easeOut(clamp((p - 0.1) / 0.15));
    const jit = Math.sin(t * 2.7) * amp;
    return {
      ...from,
      x: from.x + jit * 4.5 * from.scale,
      tilt: jit * 3.4,
      squash: 0.08 * amp,
      headTilt: 10 * f * amp + jit * 2.5,
      armL: { a: 34, b: 118 + jit * 4 },
      armR: { a: 34, b: 118 - jit * 4 },
      legL: { a: 10, b: -18 },
      legR: { a: -10, b: -18 },
    };
  },

  hang: ({ from, t }: ActionArgs): Pose => {
    const sway = Math.sin(t / 13);
    const kick = Math.sin(t / 9);
    return {
      ...from,
      x: from.x + sway * 14 * from.scale,
      y: from.y - 24 * from.scale + Math.abs(Math.cos(t / 13)) * 8 * from.scale,
      tilt: sway * 6 + settle(t, 4),
      headTilt: -sway * 4,
      armL: { a: 168 + sway * 3, b: -10 },
      armR: { a: 168 - sway * 3, b: -10 },
      legL: { a: 12 + kick * 14, b: -24 - Math.cos(t / 10) * 10 },
      legR: { a: -10 - Math.sin(t / 9 + 0.7) * 14, b: -20 + Math.cos(t / 10) * 10 },
    };
  },
};

export const CUSTOM: Registry['custom'] = {};
