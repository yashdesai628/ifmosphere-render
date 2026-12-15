import type { Registry } from './render';
import { HeartVoidSet, MovieSet, DotsSet, TwistSet, CrowdSet, DnaSet } from './sets-a';
import { CellsSet, LifeSet, RiskSet, ScanSet, FutureSet, BigPicSet } from './sets-b';

export const SETS: Registry['sets'] = {
  heartvoid: HeartVoidSet,
  movie: MovieSet,
  dots: DotsSet,
  twist: TwistSet,
  crowd: CrowdSet,
  dna: DnaSet,
  cells: CellsSet,
  life: LifeSet,
  risk: RiskSet,
  scan: ScanSet,
  future: FutureSet,
  bigpic: BigPicSet,
};
