import type { Registry } from './render';
import { SETS_CH0 } from './sets-ch0';
import { SETS_CH2 } from './sets-ch2';
import { SETS_CH4 } from './sets-ch4';
import { SETS_CH6 } from './sets-ch6';
import { SETS_CH8 } from './sets-ch8';
import { SETS_CH10 } from './sets-ch10';

export const SETS: Registry['sets'] = {
  ...SETS_CH0,
  ...SETS_CH2,
  ...SETS_CH4,
  ...SETS_CH6,
  ...SETS_CH8,
  ...SETS_CH10,
};
