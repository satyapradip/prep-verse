import test from "node:test";
import assert from "node:assert/strict";
import {
  dayMs,
  initial,
  grade,
  independent,
  openItem,
  result,
  planFor,
  shiftDate,
  reviewQueue,
  xp,
  type State,
  type Request,
} from "../lib/practice.ts";
import { question } from "../lib/catalogue.ts";
import {
  decode,
  loadStudy,
  persist,
  resetStudy,
  storageKey,
  legacyKey,
} from "../lib/storage.ts";

const early = { topic: "sql", mode: "practice" } as const;
const retry = { topic: "sql", mode: "review" } as const;
let serial = 0;
function play(
  state: State,
  request: Request,
  at: number,
  wrong = false,
  help = false,
) {
  const opened = openItem(state, request, "a" + ++serial, at);
  const key = question(opened.opening.itemId).key;
  return grade(
    opened.state,
    opened.opening,
    wrong ? (key + 1) % 4 : key,
    help,
    0,
    at,
  );
}
const miss = play(initial, early, 1000, true).state;
const due = dayMs + 1000;
test("no double submission, hint and timeout overlap, best score per item", () => {
  const { state, opening } = openItem(initial, early, "first", 100);
  const graded = grade(state, opening, 0, true, 60, 60100);
  assert.equal(result(graded.attempt), "Missed · With a hint · Over time");
  assert.equal(independent(graded.attempt), false);
  assert.equal(
    grade(graded.state, opening, 1, false, 0, 70000).state,
    graded.state,
  );
  const fixed = { mode: "challenge", itemId: "sql.club" } as const;
  const helped = play(initial, fixed, 100, false, true).state;
  assert.equal(xp(helped.attempts), 5);
  assert.equal(
    xp(play(play(helped, fixed, 200).state, fixed, 300).state.attempts),
    10,
  );
});
test("early, regular and challenge questions cannot expose reserved checks or clear reviews", () => {
  let s = play(miss, retry, due - 1).state;
  assert.equal(s.attempts[0].itemId, "sql.deliveries");
  s = play(s, early, due).state;
  s = play(s, { mode: "challenge", itemId: "sql.club" }, due + 1).state;
  assert.equal(s.pending.length, 1);
  assert.equal(s.seen.length, 3);
  assert.throws(() =>
    openItem(s, { mode: "challenge", itemId: "sql.repairs" }, "unsafe", due),
  );
});
test("24h boundary, first independent success and reload", () => {
  assert.equal(reviewQueue(miss, due - 1)[0].due, false);
  const success = play(miss, retry, due);
  assert.equal(success.attempt.recovered, true);
  assert.deepEqual(decode(JSON.stringify(success.state)).pending, []);
  assert.equal(success.attempt.itemId, "sql.attendance");
});
test("a hint or late correct answer resets the clock and consumes a fresh check", () => {
  for (const [help, seconds] of [
    [true, 0],
    [false, 1],
  ] as const) {
    const a = openItem(miss, retry, "retry1", due);
    const next = grade(a.state, a.opening, 2, help, seconds, due + 1000);
    assert.equal(next.attempt.recovered, false);
    assert.equal(reviewQueue(next.state, due + dayMs)[0].due, false);
    assert.equal(
      play(next.state, retry, due + dayMs + 1000).attempt.itemId,
      "sql.repairs",
    );
  }
});
test("exposure and unresolved reviews survive abandoned questions, reload and 500-attempt eviction", () => {
  const first = openItem(miss, retry, "abandon", due);
  let s = decode(JSON.stringify(first.state));
  const second = openItem(s, retry, "abandon2", due + 1);
  assert.notEqual(first.opening.itemId, second.opening.itemId);
  const third = openItem(second.state, retry, "abandon3", due + 2);
  assert.equal(third.opening.itemId, "sql.names");
  s = third.state;
  for (let i = 0; i < 501; i++)
    s = play(s, { mode: "practice", topic: "js" }, due + 2 + i).state;
  assert.equal(s.attempts.length, 500);
  s = decode(JSON.stringify(s));
  assert.equal(reviewQueue(s, due + 999)[0].unused.length, 0);
  assert.equal(
    openItem(s, retry, "unseen", due + 999).opening.kind,
    "practice",
  );
  for (let i = 0; i < 4; i++) s = play(s, retry, due + 999).state;
  const repeat = openItem(s, retry, "third", due + 999);
  assert.equal(repeat.opening.kind, "repeat");
  const again = play(s, retry, due + 999);
  assert.equal(again.attempt.recovered, false);
  assert.equal(again.state.pending.length, 1);
  const reset = play(s, retry, due + 1000, true);
  assert.equal(
    openItem(reset.state, retry, "early-repeat", due + 1001).opening.kind,
    "repeat",
  );
});
test("planner priority, rotation and uniqueness", () => {
  const s = { ...miss, track: "Amazon" as const };
  assert.equal(planFor(s, 0, 1000)[0], "dsa");
  assert.equal(planFor(s, 0, due)[0], "sql");
  for (let offset = 0; offset < 7; offset++)
    assert.equal(new Set(planFor(s, offset, due)).size, 3);
  const base = play(initial, early, 1000).state;
  assert.deepEqual(
    planFor(base, 1, 1000),
    planFor(base, 0, shiftDate(1000, 1).getTime()),
  );
});
const oldMiss = {
  id: "old1",
  topic: "sql",
  variant: 0,
  correct: false,
  at: 1000,
  helped: false,
  late: false,
};
const oldHelp = {
  ...oldMiss,
  id: "old2",
  topic: "js",
  variant: 1,
  correct: true,
  helped: true,
  at: 2500,
};
const legacy = JSON.stringify({ attempts: [oldHelp, oldMiss], track: "TCS" });
function store() {
  const m = new Map([[legacyKey, legacy]]);
  return {
    getItem: (key: string) => m.get(key) ?? null,
    setItem: (key: string, value: string) => {
      m.set(key, value);
    },
    removeItem: (key: string) => {
      m.delete(key);
    },
  };
}
test("idempotent v1 migration preserves queue, IDs, target, XP and rollback bytes", () => {
  const disk = store();
  const saved = loadStudy(disk);
  assert.deepEqual(loadStudy(disk), saved);
  assert.equal(disk.getItem(legacyKey), legacy);
  assert.deepEqual(
    saved.state.attempts.map((a) => [a.id, a.itemId]),
    [
      ["old2", "js.loop"],
      ["old1", "sql.club"],
    ],
  );
  assert.equal(saved.state.track, "TCS");
  assert.equal(xp(saved.state.attempts), 5);
  assert.equal(saved.state.pending.length, 2);
  const win = play(saved.state, retry, due);
  persist(disk, win.state, saved.raw);
  assert.equal(loadStudy(disk).state.pending.length, 1);
  assert.throws(() => persist(disk, initial, saved.raw));
  resetStudy(disk);
  assert.deepEqual(loadStudy(disk).state, initial);
});
test("legacy independent alternate cleared under v1 stays cleared without a fake fresh win", () => {
  const old = decode(
    JSON.stringify({
      track: "General",
      attempts: [
        { ...oldMiss, variant: 1, correct: true, at: due, id: "old3" },
        oldMiss,
      ],
    }),
    true,
  );
  assert.deepEqual(old.pending, []);
  assert.equal(old.attempts[0].recovered, false);
});
test("failed writes leave recovery bytes and can retry, broken or newer state never falls back silently", () => {
  const disk = store();
  assert.throws(() =>
    loadStudy({
      ...disk,
      setItem() {
        throw Error("quota");
      },
    }),
  );
  assert.equal(disk.getItem(legacyKey), legacy);
  const saved = loadStudy(disk);
  assert.equal(saved.state.track, "TCS");
  for (const raw of [
    "{",
    "x".repeat(200001),
    JSON.stringify({ ...initial, version: 3 }),
    JSON.stringify({ ...miss, seen: [] }),
    JSON.stringify({ ...miss, pending: [{ ...miss.pending[0], at: 0 }] }),
    JSON.stringify({ ...initial, track: "__proto__" }),
    JSON.stringify({ ...miss, attempts: [...miss.attempts, ...miss.attempts] }),
  ]) {
    disk.setItem(storageKey, raw);
    assert.throws(() => loadStudy(disk));
    assert.equal(disk.getItem(storageKey), raw);
  }
  for (const bad of [
    { ...oldMiss, variant: 4 },
    { ...oldMiss, correct: "true" },
  ])
    assert.throws(() =>
      decode(JSON.stringify({ track: "TCS", attempts: [bad] }), true),
    );
});
