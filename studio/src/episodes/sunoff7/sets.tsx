// Episode sets registry: combines all 35 layered sets for sunoff7.
import type { Registry } from './render';
import {
  SunoffheroSet, EightminSet, NoonblackSet, WeekcalSet, NormaldaySet,
  StarsnoonSet, MoonblackSet, CitylightsSet, SolarstopSet,
} from './sets-a';
import {
  LightpathSet, PhotosynSet, PlantreserveSet, CropsSet, BigtreeSet,
  AnimalsdarkSet, HeatescapeSet, ThermodropSet, FrostfieldsSet,
} from './sets-b';
import {
  DeepcoldSet, OceaniceSet, IcecapSet, IceprotectSet, DeepoceanSet,
  VentsSet, CorefurnaceSet, OxygenSet, FreezefaceSet,
} from './sets-c';
import {
  SurviveqSet, ShelterSet, FrozenpipesSet, DaysevenSet, SunreturnSet,
  DamageSet, VerdictSet, EuropamoonSet,
} from './sets-d';

export const SETS: Registry['sets'] = {
  sunoffhero: SunoffheroSet,
  eightmin: EightminSet,
  noonblack: NoonblackSet,
  weekcal: WeekcalSet,
  normalday: NormaldaySet,
  starsnoon: StarsnoonSet,
  moonblack: MoonblackSet,
  citylights: CitylightsSet,
  solarstop: SolarstopSet,
  lightpath: LightpathSet,
  photosyn: PhotosynSet,
  plantreserve: PlantreserveSet,
  crops: CropsSet,
  bigtree: BigtreeSet,
  animalsdark: AnimalsdarkSet,
  heatescape: HeatescapeSet,
  thermodrop: ThermodropSet,
  frostfields: FrostfieldsSet,
  deepcold: DeepcoldSet,
  oceanice: OceaniceSet,
  icecap: IcecapSet,
  iceprotect: IceprotectSet,
  deepocean: DeepoceanSet,
  vents: VentsSet,
  corefurnace: CorefurnaceSet,
  oxygen: OxygenSet,
  freezeface: FreezefaceSet,
  surviveq: SurviveqSet,
  shelter: ShelterSet,
  frozenpipes: FrozenpipesSet,
  dayseven: DaysevenSet,
  sunreturn: SunreturnSet,
  damage: DamageSet,
  verdict: VerdictSet,
  europamoon: EuropamoonSet,
};
