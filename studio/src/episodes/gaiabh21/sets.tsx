import type { Registry } from './render';
import { VoidSet, MapSet, WobbleSet, Bh21Set, Bh15Set } from './sets-a';
import { GlowSet, FallSet, DwarfSet, CatalogueSet, BigpicSet } from './sets-b';

export const SETS: Registry['sets'] = {
  void: VoidSet,
  map: MapSet,
  wobble: WobbleSet,
  bh21: Bh21Set,
  bh15: Bh15Set,
  glow: GlowSet,
  fall: FallSet,
  dwarf: DwarfSet,
  catalogue: CatalogueSet,
  bigpic: BigpicSet,
};
