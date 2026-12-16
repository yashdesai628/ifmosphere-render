import { Registry } from './render';
import { BoosterFallSet, CatchGripSet, LaunchSet, OceanSet, SplitSet, TowerSet } from './sets-a';
import { BigPicSet, ClockSet, ControlSet, HeatshieldSet, OrbitSet, SatellitesSet } from './sets-b';

export const SETS: Registry['sets'] = {
  tower: TowerSet,
  launch: LaunchSet,
  split: SplitSet,
  boosterfall: BoosterFallSet,
  catcharms: CatchGripSet,
  ocean: OceanSet,
  orbit: OrbitSet,
  satellites: SatellitesSet,
  heatshield: HeatshieldSet,
  clockset: ClockSet,
  control: ControlSet,
  bigpic: BigPicSet,
};
