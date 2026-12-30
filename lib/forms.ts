import { concepts, levels, codes, oopItems } from "./oop.ts";
import type { Setup } from "./mock.ts";
import type { ItemId } from "./catalogue.ts";

// These categories classify the tested decision, never the learner’s intent.
const mistakes = [
  "Choosing the model",
  "Object identity",
  "Method effects",
  "Construction order",
  "Resource lifetime",
  "Equality contract",
  "State ownership",
  "Invariant protection",
  "Visibility",
  "Defensive copying",
  "State updates",
  "Contract design",
  "Base behaviour",
  "Interface contract",
  "Class hierarchy",
  "Class hierarchy",
  "Class hierarchy",
  "Class hierarchy",
  "Shared base state",
  "Parent calls",
  "Receiver selection",
  "Signature selection",
  "Override rules",
  "Dispatch",
  "Class-wide state",
  "Mutation limits",
  "Mutation limits",
  "Relationship direction",
  "Ownership and lifetime",
  "Ownership and lifetime",
  "Dependency boundaries",
  "Responsibility boundaries",
  "Responsibility boundaries",
  "Extension points",
  "Substitution",
  "Client capabilities",
  "Dependency direction",
  "Instance scope",
  "Creation policy",
  "Event delivery",
];
export function formAnalysis(
  rows: ReadonlyArray<{
    q: { id: ItemId };
    slot: { choice: number | null };
    outcome: string;
  }>,
) {
  const concepts = new Map<number, { right: number; total: number }>();
  const errors = new Map<string, number>();
  for (const { q, slot, outcome } of rows) {
    const i = conceptFor(q.id);
    if (i === undefined) throw Error("Unknown form concept");
    const entry = concepts.get(i) ?? { right: 0, total: 0 };
    if (slot.choice !== null) entry.total++;
    if (outcome === "Correct") entry.right++;
    if (outcome === "Incorrect") {
      const tag = mistakes[i];
      errors.set(tag, (errors.get(tag) ?? 0) + 1);
    }
    concepts.set(i, entry);
  }
  return { concepts, errors: [...errors].sort((a, b) => b[1] - a[1]) };
}
export const chapters = [
  "Foundations",
  "Encapsulation and abstraction",
  "Inheritance",
  "Polymorphism and modifiers",
  "Relationships and design",
];
const boundaries = [7, 14, 21, 27, 40];
const forms = new Map<string, { name: string; items: typeof oopItems }>();
const full = oopItems.filter((q) => q.role === "practice");
export const formId = (level: number, group: string) =>
  "oop-v1-" +
  codes[level] +
  "-" +
  (group ? chapters.indexOf(group) + 1 : "all");
export const drillId = (i: number) => "oop-v1-topic-" + concepts[i].slug;
for (const [l, level] of levels.entries()) {
  const items = full.filter((q) => q.difficulty === level);
  forms.set(formId(l, ""), { name: level, items });
  for (const [i, group] of chapters.entries()) {
    forms.set(formId(l, group), {
      name: level + " · " + group,
      items: items.slice(boundaries[i - 1] ?? 0, boundaries[i]),
    });
  }
}
for (const [i, c] of concepts.entries()) {
  const items = levels.map((_, l) => full[concepts.length * l + i]);
  forms.set(drillId(i), { name: "Topic · " + c.slug, items });
}
export function form(id: unknown) {
  return typeof id === "string" ? forms.get(id) : undefined;
}
export function formSetup(id: string, timed: boolean): Setup {
  const f = form(id);
  if (!f) throw Error("Invalid OOP form");
  return {
    preset: "custom",
    form: id,
    subjects: ["OOP"],
    count: f.items.length,
    minutes: timed ? Math.ceil(f.items.length * 1.5) : 0,
  };
}
const conceptById = new Map<ItemId, number>();
for (const [i, q] of full.entries()) conceptById.set(q.id, i % concepts.length);
export const conceptFor = (id: ItemId) => conceptById.get(id);
export function nextOnConcept(id: ItemId, seen: ItemId[]) {
  const index = conceptFor(id);
  if (index === undefined) return;
  const pool = forms.get(drillId(index))!.items;
  return (
    pool.find((q) => !seen.includes(q.id)) ??
    pool
      .filter((q) => q.id !== id)
      .sort((a, b) => seen.indexOf(a.id) - seen.indexOf(b.id))[0]
  );
}
