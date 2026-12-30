import {
  publicItems,
  skills,
  topics,
  question,
  type ItemId,
  type Topic,
} from "./catalogue.ts";
import type { State } from "./practice.ts";
import type { Subject } from "./content/skills.ts";

// Index once. Focused drills and per-skill coverage need only their own public pool.
const bySkill = new Map(
  topics.map((t) => [t, [] as (typeof publicItems)[number][]]),
);
for (const q of publicItems) bySkill.get(q.topic)!.push(q);

// This is the existing exposure set, ordered oldest to newest. Moving an ID
// never changes its membership, revision, credit or review eligibility.
export function expose(state: State, ids: readonly ItemId[]): State {
  const seen = new Set(state.seen);
  for (const id of ids) {
    seen.delete(id);
    seen.add(id);
  }
  return { ...state, seen: [...seen] };
}
export function coverageFor(state: State, list: readonly Topic[] = topics) {
  const selected = new Set(list),
    seen = new Set(state.seen);
  const pool = [...selected].flatMap((t) => bySkill.get(t) ?? []);
  const unseen = pool.filter((q) => !seen.has(q.id)).length;
  return { available: pool.length, unseen };
}

type Entry = (typeof publicItems)[number];
// Compare subject and skill use within this round before rotating ties by
// previous visits. Old profiles also contain graded attempts from before
// exposure order tracked revisits. Deprioritise the latest graded batch.
export function selectPublic(
  state: State,
  subjects: readonly Subject[],
  count: number,
  only?: Topic,
  distinctSkills = false,
) {
  const recent = new Map(state.seen.map((id, i) => [id, i]));
  const latest = new Set<ItemId>();
  for (const a of state.attempts) {
    if (a.at !== state.attempts[0].at) break;
    if (question(a.itemId).role === "practice") latest.add(a.itemId);
  }
  const ranks = new Map(subjects.map((s, i) => [s, i]));
  const subjectLast = new Map<Subject, number>(),
    skillLast = new Map<Topic, number>();
  state.seen.forEach((id, i) => {
    const q = question(id);
    if (q.role !== "practice") return;
    subjectLast.set(skills[q.topic].subject, i);
    skillLast.set(q.topic, i);
  });
  const pool = (only ? bySkill.get(only)! : publicItems).filter(
    (q) => ranks.has(skills[q.topic].subject) && (!only || q.topic === only),
  );
  const subjectCount = new Map<Subject, number>(),
    skillCount = new Map<Topic, number>();
  const selected: Entry[] = [];
  function compare(a: Entry, b: Entry) {
    const x = skills[a.topic].subject,
      y = skills[b.topic].subject;
    return (
      Number(recent.has(a.id)) - Number(recent.has(b.id)) ||
      (subjectCount.get(x) ?? 0) - (subjectCount.get(y) ?? 0) ||
      (subjectLast.get(x) ?? -1) - (subjectLast.get(y) ?? -1) ||
      ranks.get(x)! - ranks.get(y)! ||
      (skillCount.get(a.topic) ?? 0) - (skillCount.get(b.topic) ?? 0) ||
      Number(latest.has(a.id)) - Number(latest.has(b.id)) ||
      (skillLast.get(a.topic) ?? -1) - (skillLast.get(b.topic) ?? -1) ||
      (recent.get(a.id) ?? -1) - (recent.get(b.id) ?? -1)
    );
  }
  while (selected.length < count && pool.length) {
    let best = 0;
    for (let i = 1; i < pool.length; i++)
      if (compare(pool[i], pool[best]) < 0) best = i;
    const [q] = pool.splice(best, 1);
    const subject = skills[q.topic].subject;
    subjectCount.set(subject, (subjectCount.get(subject) ?? 0) + 1);
    skillCount.set(q.topic, (skillCount.get(q.topic) ?? 0) + 1);
    selected.push(q);
    if (distinctSkills)
      for (let i = pool.length - 1; i >= 0; i--)
        if (pool[i].topic === q.topic) pool.splice(i, 1);
  }
  return selected;
}
