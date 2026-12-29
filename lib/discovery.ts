import {
  skills,
  topics,
  subjects,
  keywords,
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
