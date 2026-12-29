import {
  isTopic,
  isItem,
  question,
  topics,
  items,
  type ItemId,
  type Topic,
} from "./catalogue.ts";
import {
  dayMs,
  independent,
  initial,
  limit,
  isTrack,
  type Attempt,
  type State,
} from "./practice.ts";
export const storageKey = "prepverse.study.v2";
export const legacyKey = "prepverse.study.v1";
export const legacyItems = {
  sql: ["sql.club", "sql.deliveries"],
  aptitude: ["aptitude.price", "aptitude.discount"],
  dsa: ["dsa.discard", "dsa.stall"],
  js: ["js.binding", "js.loop"],
  os: ["os.order", "os.release"],
} as const satisfies Partial<Record<Topic, readonly [ItemId, ItemId]>>;
export const isLegacyTopic = (t: Topic): t is keyof typeof legacyItems =>
  Object.hasOwn(legacyItems, t);
function valid(ok: unknown): asserts ok {
  if (!ok) throw Error("Unreadable study data");
}
function object(v: unknown): v is Record<string, unknown> {
  return v !== null && typeof v === "object" && !Array.isArray(v);
}
function attempt(v: unknown, legacy: boolean): Attempt {
  valid(object(v));
  const { id, topic, at, correct, helped, late } = v;
  valid(
    isTopic(topic) &&
      typeof id === "string" &&
      id.length > 0 &&
      id.length <= 80 &&
      typeof at === "number" &&
      Number.isSafeInteger(at) &&
      at >= 0 &&
      at <= 8640000000000000 - dayMs &&
      typeof correct === "boolean" &&
      typeof helped === "boolean" &&
      typeof late === "boolean",
  );
  if (legacy)
    valid(isLegacyTopic(topic) && (v.variant === 0 || v.variant === 1));
  const itemId =
    legacy && isLegacyTopic(topic)
      ? legacyItems[topic][v.variant === 1 ? 1 : 0]
      : v.itemId;
  valid(isItem(itemId) && question(itemId).topic === topic);
  const revision = legacy ? 1 : v.revision,
    recovered = legacy ? false : v.recovered;
  valid(
    typeof revision === "number" &&
      revision === question(itemId, revision).revision &&
      typeof recovered === "boolean",
  );
  const a = {
    id,
    topic,
    itemId,
    revision,
    at,
    correct,
    helped,
    late,
    recovered,
  };
  valid(!recovered || (question(itemId).role === "followup" && independent(a)));
  return a;
}
export function decode(raw: string, legacy = false): State {
  valid(raw.length <= 200000);
  const v: unknown = JSON.parse(raw);
  valid(
    object(v) &&
      isTrack(v.track) &&
      Array.isArray(v.attempts) &&
      v.attempts.length <= limit,
  );
  valid(legacy ? v.version === undefined || v.version === 1 : v.version === 2);
  const attempts = v.attempts.map((a: unknown) => attempt(a, legacy));
  valid(new Set(attempts.map((a) => a.id)).size === attempts.length);
  if (legacy) {
    // Reconstruct the exact v1 queue before switching to the stricter fresh-only policy.
    const pending = new Map<Topic, Attempt>();
    for (const a of [...attempts].reverse()) {
      const prev = pending.get(a.topic);
      if (!independent(a)) pending.set(a.topic, a);
      else if (prev && a.at >= prev.at + dayMs && a.itemId !== prev.itemId)
        pending.delete(a.topic);
    }
    return {
      ...initial,
      track: v.track,
      attempts,
      seen: [...new Set(attempts.map((a) => a.itemId))],
      pending: [...pending.values()],
    };
  }
  valid(
    Array.isArray(v.seen) &&
      v.seen.length <= items.length &&
      v.seen.every(isItem) &&
      Array.isArray(v.pending) &&
      v.pending.length <= topics.length,
  );
  const seen: ItemId[] = v.seen;
  const pending = v.pending.map((a: unknown) => attempt(a, false));
  valid(
    new Set(seen).size === seen.length &&
      new Set(pending.map((a) => a.id)).size === pending.length &&
      new Set(pending.map((a) => a.topic)).size === pending.length,
  );
  for (const review of pending) {
    const original = attempts.find((a) => a.id === review.id);
    // Older unresolved attempts may have rolled out of the retained history.
    valid(!original || JSON.stringify(original) === JSON.stringify(review));
  }
  valid(
    [...attempts, ...pending].every((a) => seen.includes(a.itemId)) &&
      pending.every((a) => !independent(a)),
  );
  return { version: 2, track: v.track, attempts, pending, seen };
}
type Store = Pick<Storage, "getItem" | "setItem" | "removeItem">;
export function persist(store: Store, state: State, expected: string | null) {
  const raw = JSON.stringify(state);
  decode(raw);
  if (store.getItem(storageKey) !== expected)
    throw Error("Storage changed in another tab");
  store.setItem(storageKey, raw);
  if (store.getItem(storageKey) !== raw)
    throw Error("Write verification failed");
  return raw;
}
export function loadStudy(store: Store) {
  const raw = store.getItem(storageKey);
  if (raw !== null) return { state: decode(raw), raw };
  const legacy = store.getItem(legacyKey);
  if (legacy === null) return { state: initial, raw: null };
  const state = decode(legacy, true);
  // Leave the source bytes in place as a rollback copy until explicit reset.
  return { state, raw: persist(store, state, null) };
}
export function resetStudy(store: Store) {
  store.removeItem(legacyKey);
  store.removeItem(storageKey);
}
