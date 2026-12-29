import { topics, question } from "./catalogue.ts";
import {
  limit,
  independent,
  dayMs,
  type State,
  type Attempt,
} from "./practice.ts";
import { decode } from "./storage.ts";

export const maxBytes = 512000;
function requireValid(ok: unknown): asserts ok {
  if (!ok)
    throw Error(
      "Invalid or unsupported backup. Choose a complete Prepverse JSON file.",
    );
}
function fields(
  value: unknown,
  list: string,
): asserts value is Record<string, unknown> {
  requireValid(
    !!value &&
      typeof value === "object" &&
      !Array.isArray(value) &&
      Object.keys(value).length === list.split(" ").length &&
      list.split(" ").every((key) => Object.hasOwn(value, key)),
  );
}
export function exportJSON(state: State) {
  return JSON.stringify({ format: "prepverse-progress", version: 1, state });
}
export function parseBackup(raw: string): State {
  requireValid(
    raw.length <= maxBytes && new TextEncoder().encode(raw).length <= maxBytes,
  );
  const v: unknown = JSON.parse(raw);
  fields(v, "format version state");
  requireValid(v.format === "prepverse-progress" && v.version === 1);
  fields(v.state, "version track seen attempts pending");
  const state = decode(JSON.stringify(v.state));
  for (const arr of [v.state.attempts, v.state.pending]) {
    requireValid(Array.isArray(arr));
    for (const a of arr)
      fields(a, "id itemId topic revision at correct helped late recovered");
  }
  validateHistory(state);
  return state;
}

function validateHistory(state: State) {
  const followups = new Set<string>();
  for (const a of state.attempts) {
    if (question(a.itemId).role === "followup") {
      requireValid(!followups.has(a.itemId));
      followups.add(a.itemId);
    }
  }
  for (const topic of topics) {
    const latest = state.attempts.find(
      (a) => a.topic === topic && (!independent(a) || a.recovered),
    );
    const pending = state.pending.find((a) => a.topic === topic);
    if (latest?.recovered) requireValid(!pending);
    if (pending && latest) requireValid(pending.id === latest.id);
    // v1 reviews legitimately cleared by a later public, independent alternate.
    if (latest && !independent(latest) && !pending)
      requireValid(
        state.attempts
          .slice(0, state.attempts.indexOf(latest))
          .some(
            (a) =>
              a.topic === topic &&
              a.itemId !== latest.itemId &&
              independent(a) &&
              a.at >= latest.at + dayMs,
          ),
      );
  }
}

export function mergeProgress(local: State, incoming: State): State {
  const records = new Map<string, Attempt>();
  const conflict = () => {
    throw Error(
      "Conflicting attempts. Use a matching backup or restore to a clean browser.",
    );
  };
  for (const a of [
    ...local.attempts,
    ...incoming.attempts,
    ...local.pending,
    ...incoming.pending,
  ]) {
    const prev = records.get(a.id);
    if (
      prev &&
      JSON.stringify(prev, Object.keys(prev).sort()) !==
        JSON.stringify(a, Object.keys(a).sort())
    )
      conflict();
    records.set(a.id, a);
  }
  const attempts = [
    ...new Map(
      [...local.attempts, ...incoming.attempts].map((a) => [a.id, a]),
    ).values(),
  ].sort((a, b) => b.at - a.at);
  const reserved = new Set<string>();
  for (const a of records.values()) {
    if (question(a.itemId).role === "followup") {
      if (reserved.has(a.itemId)) conflict();
      reserved.add(a.itemId);
    }
  }
  const pending: Attempt[] = [];
  for (const topic of new Set(
    [...local.pending, ...incoming.pending].map((a) => a.topic),
  )) {
    const candidates = [...local.pending, ...incoming.pending]
      .filter((a) => a.topic === topic)
      .sort((a, b) => b.at - a.at);
    const last = candidates[0];
    if (
      last &&
      !attempts.some((a) => a.topic === topic && a.recovered && a.at > last.at)
    )
      pending.push(last);
  }
  const state: State = {
    version: 2,
    track: incoming.track,
    attempts: attempts.slice(0, limit),
    pending,
    seen: [...new Set([...local.seen, ...incoming.seen])],
  };
  validateHistory(state);
  return state;
}
export function undoMerge(current: State, before: State): State {
  return { ...before, seen: [...new Set([...current.seen, ...before.seen])] };
}
