import type { Registry } from './render';
import { PROPS_A, DragonflyCraft } from './props-a';
import { PROPS_B } from './props-b';

export { DragonflyCraft };

export const PROPS: Registry['props'] = {
  ...PROPS_A,
  ...PROPS_B,
};
