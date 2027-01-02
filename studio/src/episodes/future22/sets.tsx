// Registry of all 144 layered sets for Future22, split cleanly across chapters A..D.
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
