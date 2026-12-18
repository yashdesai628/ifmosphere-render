import type { Registry } from './render';
import {
  TinyGalaxySet,
  MilkyWaySet,
  StardustSet,
  PrimordialSet,
  CoolingSet,
  FirstStarsSet,
  PollutedSet,
} from './sets-a';
import {
  ShadowSet,
  TelescopeSet,
  PristineSet,
  GiantStarsSet,
  CosmicWebSet,
  FutureSet,
  BigPicSet,
} from './sets-b';

export const SETS: Registry['sets'] = {
  tinygalaxy: TinyGalaxySet,
  milkyway: MilkyWaySet,
  stardust: StardustSet,
  primordial: PrimordialSet,
  cooling: CoolingSet,
  firststars: FirstStarsSet,
  polluted: PollutedSet,
  shadow: ShadowSet,
  telescope: TelescopeSet,
  pristine: PristineSet,
  giantstars: GiantStarsSet,
  cosmicweb: CosmicWebSet,
  future: FutureSet,
  bigpic: BigPicSet,
};
