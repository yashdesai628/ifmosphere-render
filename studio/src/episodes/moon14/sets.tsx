// Episode moon14 sets registry (33 sets combined from sets-a..sets-d).
import type { Registry } from './render';
import { SETS_A } from './sets-a';
import { SETS_B } from './sets-b';
import { SETS_C } from './sets-c';
import { SETS_D } from './sets-d';

export const SETS: Registry['sets'] = {
  ...SETS_A,
  ...SETS_B,
  ...SETS_C,
  ...SETS_D,
};
