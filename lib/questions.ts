import { skills, type Topic } from "./catalogue";
import {
  Database,
  BrainCircuit,
  ChevronsLeftRight,
  Braces,
  Layers3,
} from "lucide-react";
const icons = {
  sql: Database,
  aptitude: BrainCircuit,
  dsa: ChevronsLeftRight,
  js: Braces,
  os: Layers3,
};
export const skill = (id: Topic) => skills[id];
export const iconFor = (id: Topic) => icons[id];
