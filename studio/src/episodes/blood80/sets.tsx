import type { Registry } from './render';
import {
  BlooddropSet,
  VesselSet,
  NeuronSet,
  GenefilmSet,
  IntronbinSet,
  RepeatloopSet,
  GuardroomSet,
} from './sets-a';
import {
  LabSet,
  SignatureSet,
  PlasmaSet,
  SplitlabSet,
  ClockroomSet,
  TrialSet,
  BigpicSet,
} from './sets-b';

export const SETS: Registry['sets'] = {
  blooddrop: BlooddropSet,
  vessel: VesselSet,
  neuron: NeuronSet,
  genefilm: GenefilmSet,
  intronbin: IntronbinSet,
  repeatloop: RepeatloopSet,
  guardroom: GuardroomSet,
  lab: LabSet,
  signature: SignatureSet,
  plasma: PlasmaSet,
  splitlab: SplitlabSet,
  clockroom: ClockroomSet,
  trial: TrialSet,
  bigpic: BigpicSet,
};
