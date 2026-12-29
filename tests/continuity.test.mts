import assert from "node:assert/strict";
import test from "node:test";
import { startSet, advance, validateSession } from "../lib/session.ts";
import {
  exportJSON,
  parseBackup,
  mergeProgress,
  undoMerge,
  maxBytes,
} from "../lib/backup.ts";
import { dayMs, initial, type State, type Request } from "../lib/practice.ts";

const req: Request = { mode: "practice", topic: "sql" };
const daily = startSet(
  initial,
  "Daily mix",
  [req, { mode: "practice", topic: "js" }],
  60,
  "event1",
  1000,
);
const selected = advance(daily, { type: "choose", choice: 1 }, 2000, "");
const helped = advance(selected, { type: "hint" }, 3000, "");
const missed = advance(helped, { type: "submit" }, 61000, "");
const copy = (s: State) => parseBackup(exportJSON(s));

test("plan order, reserved deadline, selection and hint survive resume and grading", () => {
  const resumed = advance(
    structuredClone(helped),
    { type: "resume" },
    61000,
    "",
  );
  assert.equal(resumed.session?.deadline, 61000);
  assert.equal(resumed.session?.choice, 1);
  assert.equal(resumed.session?.helped, true);
  const saved = advance(resumed, { type: "submit" }, 61000, "");
  assert.deepEqual(saved, missed);
  assert.ok(saved.state.attempts[0].late && saved.state.attempts[0].helped);
  for (const type of ["submit", "hint"] as const)
    assert.throws(() => advance(saved, { type }, 62000, ""));
  assert.throws(() => advance(saved, { type: "resume" }, 60999, ""));
  const next = advance(saved, { type: "next" }, 65000, "event2");
  assert.equal(next.session?.opening.itemId, daily.session.plan[1].itemId);
  assert.equal(next.session?.deadline, 125000);
  assert.equal(next.session?.choice, null);
  assert.equal(next.session?.helped, false);
  assert.equal(next.state.seen.length, 2);
});

test("corrupt or expired session metadata cannot unlock an alternative answer", () => {
  for (const change of [
    { deadline: 1 },
    { seconds: 120 },
    { choice: 4 },
    { index: 4 },
    { plan: [{ itemId: "sql.club" as const, revision: 99 }] },
    { challenge: true },
  ]) {
    assert.throws(() =>
      validateSession({ ...daily.session, ...change }, daily.state),
    );
  }
  assert.ok(missed.session);
  const tampered = { ...missed.session, helped: false };
  assert.throws(() => validateSession(tampered, missed.state));
});

test("fresh resume keeps the reservation and abandoned checks stay consumed through rollback", () => {
  const now = dayMs + 61000;
  const fresh = startSet(
    missed.state,
    "Review",
    [{ mode: "review", topic: "sql" }],
    0,
    "fresh",
    now,
  );
  assert.equal(fresh.session.opening.kind, "fresh");
  const resumed = advance(fresh, { type: "resume" }, now + 100, "");
  const solved = advance(
    advance(resumed, { type: "choose", choice: 2 }, now + 101, ""),
    { type: "submit" },
    now + 105,
    "",
  );
  assert.equal(solved.state.attempts[0].recovered, true);
  const imported = mergeProgress(copy(missed.state), copy(solved.state));
  assert.equal(imported.pending.length, 0);
  const undo = undoMerge(imported, missed.state);
  assert.deepEqual(undo.seen, fresh.state.seen);
  assert.deepEqual(undo.pending, missed.state.pending);
  const another = startSet(
    undo,
    "Review",
    [{ mode: "review", topic: "sql" }],
    0,
    "next",
    now + 200,
  );
  assert.notEqual(another.session.opening.itemId, fresh.session.opening.itemId);
});

test("backups reject invalid shapes, unknown records, duplicates, inconsistent flags and oversized input", () => {
  const a = missed.state.attempts[0];
  for (const raw of [
    "{",
    " ".repeat(maxBytes + 1),
    JSON.stringify({ version: 4 }),
    exportJSON(missed.state).replace('"state":', '"extra":1,"state":'),
    ...[
      { ...missed.state, attempts: [a, a] },
      { ...missed.state, attempts: [{ ...a, unknown: true }] },
      { ...missed.state, pending: [] },
      { ...missed.state, seen: ["unknown"] },
      { ...missed.state, seen: [] },
      { ...missed.state, version: 99 },
    ].map((state) =>
      JSON.stringify({ format: "prepverse-progress", version: 1, state }),
    ),
  ]) {
    assert.throws(() => parseBackup(raw));
  }
});

test("events merge once, reject matching IDs with conflicting data and cap at 500", () => {
  const one = copy(missed.state);
  const merged = mergeProgress(initial, one);
  assert.deepEqual(mergeProgress(merged, one), one);
  const changed = structuredClone(one);
  changed.attempts[0].correct = false;
  changed.pending[0].correct = false;
  assert.throws(() => mergeProgress(merged, changed));
  const history = (offset: number): State => ({
    ...initial,
    seen: ["sql.club"],
    attempts: Array.from({ length: 500 }, (_, i) => ({
      ...one.attempts[0],
      id: "n" + (offset - i),
      at: offset - i,
      late: false,
      correct: true,
      helped: false,
    })),
  });
  const full = mergeProgress(copy(history(500)), copy(history(700)));
  assert.equal(full.attempts.length, 500);
  assert.equal(full.attempts.at(-1)?.at, 201);
  assert.equal(full.attempts[0].at, 700);
});
