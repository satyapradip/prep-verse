import type { Topic } from "./skills.ts";
export type Question = {
  id: string;
  topic: Topic;
  revision: number;
  role: "practice" | "followup";
  difficulty?: string;
  objective?: string;
  secondHint?: string;
  prompt: string;
  code: string;
  choices: readonly string[];
  key: number;
  hint: string;
  explanation: string;
};
export type Authored = Question & { reasons: readonly (string | null)[] };
type Option = readonly [choice: string, reason: string | null];
// Put the worked answer on the question. Exactly one choice uses null.
export function item<T extends Topic, S extends string>(
  topic: T,
  slug: S,
  role: Question["role"],
  prompt: string,
  hint: string,
  explanation: string,
  choices: readonly [Option, Option, Option, Option],
  code = "",
) {
  return {
    id: `${topic}.${slug}` as const,
    topic,
    revision: 1,
    role,
    prompt,
    code,
    hint,
    explanation,
    choices: choices.map((c) => c[0]),
    key: choices.findIndex((c) => c[1] === null),
    reasons: choices.map((c) => c[1]),
  } satisfies Authored;
}
