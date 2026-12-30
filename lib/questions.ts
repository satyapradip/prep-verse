import { skills, type Topic } from "./catalogue";
import {
  Database,
  BrainCircuit,
  ChevronsLeftRight,
  Braces,
  Layers3,
  DatabaseZap,
  ArrowLeftRight,
  Scale,
  Network,
  Boxes,
  Coffee,
  ListTree,
} from "lucide-react";
const icons = {
  sql: Database,
  aptitude: BrainCircuit,
  dsa: ChevronsLeftRight,
  js: Braces,
  os: Layers3,
  atomicity: DatabaseZap,
  pointers: ArrowLeftRight,
  ratios: Scale,
  tcp: Network,
  override: Boxes,
  strings: Coffee,
  mutable: ListTree,
  logic: BrainCircuit,
  mean: Scale,
  work: BrainCircuit,
  structure: ListTree,
  clarity: Braces,
  ordering: ArrowLeftRight,
  sufficiency: Database,
  reading: ListTree,
};
export const skill = (id: Topic) => skills[id];
export const iconFor = (id: Topic) => icons[id];
