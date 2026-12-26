import type { Registry } from './render';

// shots.json declares no custom shots or custom actions; all segments use SpecShot + SETS.
export const ACTIONS: NonNullable<Registry['actions']> = {};
export const CUSTOM: NonNullable<Registry['custom']> = {};
