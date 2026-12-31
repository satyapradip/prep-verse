import {
  pyItems,
  javaItems,
  netItems,
  osItems,
  dbItems,
  oopItems,
} from "./subjectBank.ts";
import { patterns } from "./content/patterns.ts";
import { linear } from "./content/linear.ts";
import { legacy } from "./content/legacy.ts";
import { feedback } from "./content/feedback.ts";
import { systems } from "./content/systems.ts";
import { languages } from "./content/languages.ts";
import { reasoning } from "./content/reasoning.ts";
import { dataCases } from "./content/dataCases.ts";
import { runtimeCases } from "./content/runtimeCases.ts";
import { numerical } from "./content/numerical.ts";
import { verbal } from "./content/verbal.ts";
import { deduction } from "./content/deduction.ts";
import { placement } from "./content/placement.ts";
import { logicCases } from "./content/logicCases.ts";
import { goals, skills, topics, subjects } from "./content/skills.ts";
import type { Authored } from "./content/author.ts";
export { skills, topics, type Topic } from "./content/skills.ts";
export type { Question } from "./content/author.ts";

const original = legacy.map((q) => ({
  ...q,
  reasons: q.choices.map((_, i) =>
    i === q.key ? null : feedback[q.id][i < q.key ? i : i - 1],
  ),
}));
const additions = [
  ...systems,
  ...languages,
  ...reasoning,
  ...dataCases,
  ...runtimeCases,
  ...logicCases,
  ...placement,
  ...numerical,
  ...verbal,
  ...deduction,
  ...patterns,
  ...linear,
  ...oopItems,
  ...dbItems,
  ...osItems,
  ...netItems,
  ...javaItems,
  ...pyItems,
];
export type ItemId =
  (typeof legacy)[number]["id"] | (typeof additions)[number]["id"];
type Entry = Authored & { id: ItemId };
// Keep revision 1 scoreable for saved rounds. Revision 2 clarifies the ordering constraint.
const versions: readonly Entry[] = [
  ...original,
  ...additions,
  ...original
    .filter((q) => q.id === "os.order")
    .map((q) => ({
      ...q,
      revision: 2,
      prompt:
        "Every thread requests locks in strictly increasing order of unique lock ID. Which deadlock condition does this rule prevent?",
    })),
];
const latest = new Map<ItemId, Entry>();
const history = new Map<string, Entry>();
for (const q of versions) {
  const prev = latest.get(q.id);
  if (
    q.revision !== (prev?.revision ?? 0) + 1 ||
    (prev && (prev.topic !== q.topic || prev.role !== q.role))
  )
    throw Error("Invalid item lineage " + q.id);
  latest.set(q.id, q);
  history.set(q.id + "@" + q.revision, q);
}
export const items: readonly Entry[] = [...latest.values()];
export function question(id: ItemId, revision?: number) {
  const found =
    revision === undefined ? latest.get(id) : history.get(id + "@" + revision);
  if (!found) throw Error("Unknown or expired question revision");
  return found;
}
export const challengeIds = [
  "sql.club",
  "aptitude.price",
  "dsa.discard",
] as const satisfies readonly ItemId[];
export const editorialStatus = "awaiting independent review";

export function validateContent(bank: readonly Authored[], indexOnly = false) {
  const ids = new Set<string>(),
    prompts = new Set<string>();
  for (const q of bank) {
    if (indexOnly && q.difficulty) {
      if (ids.has(q.id) || q.key < 0 || q.key > 3 || !topics.includes(q.topic))
        throw Error("Invalid index");
      ids.add(q.id);
      continue;
    }
    const text = [q.prompt, q.hint, q.explanation, ...q.choices];
    if (
      !topics.includes(q.topic) ||
      !q.id.startsWith(q.topic + ".") ||
      !/^\w+\.[a-z-]+$/.test(q.id) ||
      ids.has(q.id) ||
      !Number.isSafeInteger(q.revision) ||
      q.revision < 1 ||
      !["practice", "followup"].includes(q.role) ||
      typeof q.code !== "string" ||
      !Array.isArray(q.reasons) ||
      q.reasons.length !== 4 ||
      new Set(q.reasons.map((reason) => reason?.trim())).size !== 4 ||
      q.reasons.some((reason, i) =>
        i === q.key
          ? reason !== null
          : typeof reason !== "string" || !reason.trim(),
      ) ||
      text.some((s) => typeof s !== "string" || !s.trim()) ||
      q.choices.length !== 4 ||
      new Set(q.choices.map((s) => s.trim())).size !== 4 ||
      !Number.isInteger(q.key) ||
      !q.choices[q.key] ||
      prompts.has(q.prompt + q.code)
    )
      throw Error("Invalid question " + q.id);
    ids.add(q.id);
    prompts.add(q.prompt + q.code);
  }
  for (const t of topics) {
    if (
      !Object.hasOwn(subjects, skills[t].subject) ||
      skills[t].id !== t ||
      !goals[t]?.trim() ||
      Object.values(skills[t]).some((v) => !v.trim())
    )
      throw Error("Invalid skill " + t);
    for (const role of ["practice", "followup"]) {
      if (
        bank.filter((q) => q.topic === t && q.role === role).length <
        (role === "practice" ? 5 : 3)
      )
        throw Error("Incomplete " + t + " " + role + " bank");
    }
  }
  for (const id of challengeIds)
    if (!bank.some((q) => q.id === id && q.role === "practice"))
      throw Error("Unsafe challenge");
}
validateContent([...original, ...additions], true);
validateContent(items, true);

export const publicItems = items.filter((q) => q.role === "practice");
export const isTopic = (id: unknown): id is (typeof topics)[number] =>
  topics.some((t) => t === id);
export const isItem = (id: unknown): id is ItemId =>
  typeof id === "string" && history.has(id + "@1");
