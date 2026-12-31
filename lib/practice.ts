import { pySkills } from "./content/pythonIndex.ts";
import { javaSkills } from "./content/javaIndex.ts";
import { netSkills } from "./content/netIndex.ts";
import { osSkills } from "./content/osIndex.ts";
import { dbSkills } from "./content/dbIndex.ts";
import { oopSkills } from "./content/oopIndex.ts";
import { expose, selectPublic } from "./coverage.ts";
import {
  skills,
  topics,
  items,
  question,
  type ItemId,
  type Topic,
} from "./catalogue.ts";
export { topics, type Topic } from "./catalogue.ts";
export const tracks = {
  General: [
    "sql",
    "dsa",
    "aptitude",
    "js",
    "os",
    "atomicity",
    "pointers",
    "ratios",
    "tcp",
    "override",
    "strings",
    "mutable",
    "reading",
    "logic",
    "mean",
    "structure",
    "ordering",
    "work",
    "clarity",
    "sufficiency",
    "frequency",
    "window",
    "prefix",
    "stack",
    "queue",
    "mono",
    ...oopSkills,
    ...dbSkills,
    ...osSkills,
    ...netSkills,
    ...javaSkills,
    ...pySkills,
  ],
  TCS: [
    "aptitude",
    "dsa",
    "sql",
    "ratios",
    "os",
    "js",
    "strings",
    "atomicity",
    "pointers",
    "tcp",
    "override",
    "mutable",
    "reading",
    "logic",
    "mean",
    "structure",
    "ordering",
    "work",
    "clarity",
    "sufficiency",
    "frequency",
    "window",
    "prefix",
    "stack",
    "queue",
    "mono",
    ...oopSkills,
    ...dbSkills,
    ...osSkills,
    ...netSkills,
    ...javaSkills,
    ...pySkills,
  ],
  Amazon: [
    "dsa",
    "js",
    "os",
    "pointers",
    "sql",
    "aptitude",
    "tcp",
    "override",
    "mutable",
    "atomicity",
    "ratios",
    "strings",
    "reading",
    "logic",
    "mean",
    "structure",
    "ordering",
    "work",
    "clarity",
    "sufficiency",
    "frequency",
    "window",
    "prefix",
    "stack",
    "queue",
    "mono",
    ...oopSkills,
    ...dbSkills,
    ...osSkills,
    ...netSkills,
    ...javaSkills,
    ...pySkills,
  ],
} as const satisfies Record<string, readonly Topic[]>;
export type Track = keyof typeof tracks;

export function isTrack(v: unknown): v is Track {
  return typeof v === "string" && Object.hasOwn(tracks, v);
}
export const dayMs = 86400000;
export const limit = 500;
export type Attempt = {
  id: string;
  topic: Topic;
  itemId: ItemId;
  revision: number;
  at: number;
  correct: boolean;
  helped: boolean;
  late: boolean;
  recovered: boolean;
};
export type State = {
  version: 2;
  track: Track;
  attempts: Attempt[];
  seen: ItemId[];
  pending: Attempt[];
};
export const initial: State = {
  version: 2,
  track: "General",
  attempts: [],
  seen: [],
  pending: [],
};
export function independent(a: Attempt) {
  return a.correct && !a.helped && !a.late;
}
export function result(a: Attempt) {
  if (independent(a)) return "Independent";
  return [
    !a.correct && "Missed",
    a.helped && "With a hint",
    a.late && "Over time",
  ]
    .filter(Boolean)
    .join(" · ");
}

export function xp(attempts: Attempt[]) {
  const earned = new Map<ItemId, number>();
  for (const a of attempts)
    earned.set(
      a.itemId,
      Math.max(
        earned.get(a.itemId) ?? 0,
        independent(a) ? 10 : a.correct ? 5 : 0,
      ),
    );
  return [...earned.values()].reduce((sum, n) => sum + n, 0);
}
const reserves = new Map<Topic, ItemId[]>();
for (const q of items)
  if (q.role === "followup") {
    const pool = reserves.get(q.topic) ?? [];
    pool.push(q.id);
    reserves.set(q.topic, pool);
  }
export function reviewQueue(state: State, now: number) {
  const seen = new Set(state.seen);
  return state.pending
    .map((a) => ({
      ...a,
      due: now >= a.at + dayMs,
      unused: (reserves.get(a.topic) ?? []).filter((id) => !seen.has(id)),
    }))
    .sort(
      (a, b) =>
        Number(b.unused.length > 0) - Number(a.unused.length > 0) ||
        a.at - b.at,
    );
}
export type Request =
  | { mode: "practice" | "review"; topic: Topic }
  | { mode: "challenge"; itemId: ItemId }
  | { mode: "focused"; itemId: ItemId };
export type Opening = {
  id: string;
  itemId: ItemId;
  at: number;
  kind: "practice" | "fresh" | "repeat";
  reviewId?: string;
};

// Reserve only the item actually entering the viewport, never the rest of a set.
export function openItem(
  state: State,
  request: Request,
  id: string,
  at: number,
) {
  let itemId: ItemId;
  let reviewId: string | undefined;
  if (request.mode === "challenge" || request.mode === "focused") {
    itemId = request.itemId;
    if (question(itemId).role !== "practice")
      throw Error("Private review item");
  } else {
    const { topic } = request;
    const review =
      request.mode === "review"
        ? reviewQueue(state, at).find((r) => r.topic === topic)
        : undefined;
    if (review?.due && review.unused.length) {
      itemId = review.unused[0];
      reviewId = review.id;
    } else {
      itemId = selectPublic(state, [skills[topic].subject], 1, topic)[0].id;
    }
  }
  const seen = state.seen.includes(itemId);
  const opening: Opening = {
    id,
    itemId,
    at,
    reviewId,
    kind: reviewId ? "fresh" : seen ? "repeat" : "practice",
  };
  return {
    opening,
    state: expose(state, [itemId]),
  };
}
export function grade(
  state: State,
  opening: Opening,
  choice: number,
  helped: boolean,
  seconds: number,
  at: number,
  revision?: number,
) {
  const { id, itemId } = opening;
  const previous = state.attempts.find((a) => a.id === id);
  if (previous) return { state, attempt: previous };
  const q = question(itemId, revision);
  if (
    !Number.isInteger(choice) ||
    choice < 0 ||
    choice >= 4 ||
    !state.seen.includes(itemId)
  )
    throw Error("Invalid submission");
  const a: Attempt = {
    id,
    itemId,
    revision: q.revision,
    topic: q.topic,
    at,
    correct: choice === q.key,
    helped,
    late: seconds > 0 && at >= opening.at + seconds * 1000,
    recovered: false,
  };
  const pending = state.pending.find((p) => p.topic === a.topic);
  a.recovered =
    !!pending &&
    opening.kind === "fresh" &&
    opening.reviewId === pending.id &&
    q.role === "followup" &&
    opening.at >= pending.at + dayMs &&
    at >= opening.at &&
    independent(a);
  const other = state.pending.filter((p) => p.topic !== a.topic);
  return {
    attempt: a,
    state: {
      ...state,
      attempts: [a, ...state.attempts].slice(0, limit),
      pending: a.recovered
        ? other
        : independent(a)
          ? state.pending
          : [...other, a],
    },
  };
}
export const forecastDays = 1 + Math.ceil(topics.length / 3);
export function planFor(state: State, offset: number, now: number) {
  const order = tracks[state.track];
  // Anchor rotation to the oldest retained attempt, using local calendar days.
  const calendarDay = (at: number) => {
    const d = new Date(at);
    return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / dayMs;
  };
  const elapsed = Math.max(
    0,
    calendarDay(now) - calendarDay(state.attempts.at(-1)?.at ?? now),
  );
  const rotate = ((elapsed + offset) * 3) % order.length;
  const planned = [...order.slice(rotate), ...order.slice(0, rotate)];
  const due = reviewQueue(state, now)
    .filter((a) => a.due && a.unused.length)
    .map((a) => a.topic);
  return Array.from(new Set([...(offset === 0 ? due : []), ...planned])).slice(
    0,
    3,
  );
}
export function shiftDate(now: number, days: number) {
  const d = new Date(now);
  d.setDate(d.getDate() + days);
  return d;
}
export function onDay(at: number, date: Date) {
  return new Date(at).toDateString() === date.toDateString();
}
