import { coverageFor } from "./coverage.ts";
import {
  skills,
  topics,
  subjects,
  keywords,
  goals,
  type Topic,
} from "./content/skills.ts";
import type { State } from "./practice.ts";
const words = (text: string) =>
  text
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
const index = topics.map((id) => {
  const { name, subject } = skills[id];
  return {
    id,
    subject,
    tokens: words(
      [name, subject, ...subjects[subject], keywords[id]].join(" "),
    ),
  };
});
export function matchingTopics(query: string, subject: string) {
  const terms = words(query);
  return index
    .filter(
      (row) =>
        (!subject || row.subject === subject) &&
        terms.every((term) =>
          row.tokens.some((w) =>
            term === "java" ? w === term : w.startsWith(term),
          ),
        ),
    )
    .map((row) => row.id);
}
// A quick warm-up favours actual misses, oldest first. It never opens the reserve.
export function lastMinute(state: State): Topic[] {
  return [...state.pending]
    .sort((a, b) => Number(a.correct) - Number(b.correct) || a.at - b.at)
    .slice(0, 3)
    .map((a) => a.topic);
}

// Recommend within the active filter. Use unresolved results only as evidence,
// never a skipped question or an estimate of ability.
export function recommend(state: State, list: readonly Topic[]) {
  if (!list.length) return null;
  const candidates = list.map((topic) => {
    const { unseen } = coverageFor(state, [topic]);
    const pending = state.pending.find((a) => a.topic === topic);
    const last = state.seen.reduce(
      (n, id, i) => (id.startsWith(topic + ".") ? i : n),
      -1,
    );
    return { topic, unseen, pending, last };
  });
  candidates.sort(
    (a, b) =>
      Number(!a.unseen) - Number(!b.unseen) ||
      Number(!a.pending) - Number(!b.pending) ||
      Number(!!a.pending?.correct) - Number(!!b.pending?.correct) ||
      (a.pending?.at ?? 0) - (b.pending?.at ?? 0) ||
      b.unseen - a.unseen ||
      a.last - b.last,
  );
  const { topic, unseen, pending } = candidates[0];
  return {
    topic,
    repeat: !unseen,
    title: !unseen
      ? "All examples seen"
      : pending
        ? "From your review queue"
        : "Suggested next",
    reason: !unseen
      ? "These practice questions are familiar. Rehearse one and explain your first step aloud."
      : pending
        ? (pending.correct
            ? "You used help or extra time."
            : "You missed an earlier example.") +
          " Try a different one. Only a fresh check in Review can clear it."
        : goals[topic],
  };
}
