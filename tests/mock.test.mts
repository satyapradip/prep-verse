import test from "node:test";
import assert from "node:assert/strict";
import { question, items } from "../lib/catalogue.ts";
import { subjects, type Subject } from "../lib/content/skills.ts";
import {
  initial,
  xp,
  dayMs,
  reviewQueue,
  type State,
} from "../lib/practice.ts";
import { readProfile, blank } from "../lib/database.ts";
import { startSet } from "../lib/session.ts";
import {
  exportJSON,
  parseBackup,
  mergeProgress,
  undoMerge,
} from "../lib/backup.ts";
import {
  startMock,
  transition,
  preview,
  preset,
  debrief,
  validateMock,
  type Action,
  type Setup,
} from "../lib/mock.ts";

const all: Setup = {
  preset: "custom",
  subjects: Object.keys(subjects) as Subject[],
  count: 24,
  minutes: 0,
};
const start = (minutes = 0, state: State = initial, id = "demo") =>
  startMock(state, { ...preset("placement"), minutes }, id, 1000);
type Active = ReturnType<typeof start>;
function act(prev: Active, action: Action, now = 1001): Active {
  const next = transition(prev, action, now);
  assert.ok(next.mock);
  return { state: next.state, mock: next.mock };
}
test("complete pool, presets, scarcity and unseen preference protect the reserve", () => {
  for (const name of ["placement", "backend"] as const) {
    const config = preset(name);
    const p = preview(initial, config);
    assert.deepEqual(p.coverage, config.subjects);
    assert.equal(p.selected.length, config.count);
  }
  const full = preview(initial, all);
  assert.equal(full.available, 930);
  assert.equal(new Set(full.selected.map((q) => q.id)).size, 24);
  assert.ok(full.selected.every((q) => q.role === "practice"));
  const seen = items
    .filter(
      (q) => q.role === "practice" && !full.selected.slice(20).includes(q),
    )
    .map((q) => q.id);
  const next = preview({ ...initial, seen }, { ...all, count: 6 });
  assert.equal(next.repeats, 2);
  assert.deepEqual(
    next.selected
      .slice(0, 4)
      .map((q) => q.id)
      .sort(),
    full.selected
      .slice(20)
      .map((q) => q.id)
      .sort(),
  );
  assert.equal(
    startMock(initial, { ...all, subjects: ["Python"] }, "x", 100).mock.plan
      .length,
    5,
  );
  for (const config of [
    { subjects: [] },
    { subjects: ["SQL", "SQL"] as Subject[] },
    { count: 0 },
    { count: 25 },
    { minutes: -1 },
    { minutes: 181 },
    { minutes: 0.5 },
  ]) {
    assert.throws(() => startMock(initial, { ...all, ...config }, "x", 0));
  }
});
test("flag, skip, return, clear, resume and abandon preserve only visited exposure", () => {
  let s = start(5);
  assert.equal(s.state.seen.length, 1);
  s = act(s, { type: "flag" });
  s = act(s, { type: "skip" });
  s = act(s, { type: "go", index: 4 });
  s = act(s, { type: "choose", choice: 1 });
  s = act(s, { type: "leave" });
  s = act(s, { type: "resume" }, 2000);
  assert.equal(s.mock.deadline, 301000);
  assert.equal(s.mock.plan[0].flagged, true);
  assert.equal(s.mock.plan[0].skipped, true);
  assert.equal(s.mock.plan[4].choice, 1);
  assert.equal(s.state.attempts.length, 0);
  assert.equal(xp(s.state.attempts), 0);
  assert.throws(() => debrief(s.mock));
  s = act(s, { type: "clear" }, 2001);
  assert.equal(s.mock.plan[4].choice, null);
  const abandoned = transition(s, { type: "discard" }, 2002);
  assert.equal(abandoned.mock, null);
  assert.equal(abandoned.state.seen.length, 3);
  assert.deepEqual(abandoned.state.pending, []);
});
test("absolute expiry rejects late edits and grades exactly once, skipped blanks have no diagnosis", () => {
  let s = start(1);
  s = act(s, { type: "choose", choice: 1 }, 2000);
  assert.throws(() => act(s, { type: "go", index: 1 }, 1999), /backwards/);
  s = act(s, { type: "go", index: 1 }, 3000);
  s = act(s, { type: "skip" }, 60999);
  s = act(s, { type: "choose", choice: 1 }, 61000);
  const r = debrief(s.mock);
  assert.deepEqual(
    [r.answered, r.correct, r.skipped, r.timedOut, r.elapsed],
    [1, 1, 1, 3, 60000],
  );
  assert.equal(s.state.attempts.length, 1);
  assert.equal(s.state.attempts[0].at, 61000);
  assert.equal(s.state.pending.length, 0);
  assert.equal(xp(s.state.attempts), 10);
  assert.deepEqual(act(s, { type: "expire" }, 62000), s);
  assert.deepEqual(act(s, { type: "submit" }, 62000), s);
  assert.throws(() => act(s, { type: "choose", choice: 3 }, 62000));
  assert.ok(act(start(1), { type: "discard" }, 1000000).mock.submitted);
});
test("untimed submission, choice revision, error evidence, XP caps and delayed review", () => {
  let s = act(start(), { type: "choose", choice: 1 });
  s = act(s, { type: "choose", choice: 0 });
  s = act(s, { type: "submit" }, 1500);
  const r = debrief(s.mock);
  assert.deepEqual(
    [r.answered, r.correct, r.skipped, r.timedOut],
    [1, 0, 4, 0],
  );
  assert.equal(r.rows[0].outcome, "Incorrect");
  assert.ok(r.rows[0].q.reasons[0]);
  assert.equal(r.target, "sql");
  assert.deepEqual(r.evidence[1], {
    topic: "aptitude",
    answered: 0,
    correct: 0,
  });
  assert.equal(reviewQueue(s.state, 1500 + dayMs - 1)[0].due, false);
  const config: Setup = { ...all, subjects: ["SQL"] };
  for (const id of ["two", "three"]) {
    s = startMock(s.state, config, id, dayMs + 1500);
    for (const [i, p] of s.mock.plan.entries()) {
      s = act(s, { type: "go", index: i }, dayMs + 1501 + i);
      s = act(
        s,
        { type: "choose", choice: question(p.id).key },
        dayMs + 1502 + i,
      );
    }
    s = act(s, { type: "submit" }, dayMs + 1600);
  }
  assert.equal(xp(s.state.attempts), 50);
  const [pending] = reviewQueue(s.state, 2 * dayMs);
  assert.equal(pending.unused.length, 3);
  assert.equal(pending.due, true);
});
test("empty submission, all answers, report retention and backup/undo invariants", () => {
  const skipped = act(start(), { type: "submit" });
  assert.equal(debrief(skipped.mock).skipped, 5);
  assert.deepEqual(skipped.state.attempts, []);
  let s = startMock(initial, all, "round", 1000);
  for (let index = 0; index < 24; index++) {
    s = act(s, { type: "go", index });
    s = act(s, { type: "choose", choice: 0 });
  }
  s = act(s, { type: "submit" });
  assert.equal(s.state.attempts.length, 24);
  assert.equal(s.state.seen.length, 24);
  const raw = exportJSON(s.state);
  assert.ok(!raw.includes("choice") && !raw.includes("plan"));
  const restored = mergeProgress(initial, parseBackup(raw));
  assert.equal(restored.attempts.length, 24);
  assert.equal(mergeProgress(restored, parseBackup(raw)).attempts.length, 24);
  assert.deepEqual(undoMerge(restored, initial), {
    ...initial,
    seen: s.state.seen,
  });
});
test("v3 open profile remains usable, v4 drafts pin old revisions and reject corrupt or overlapping data", () => {
  const open = startSet(
    initial,
    "Old set",
    [{ mode: "practice", topic: "sql" }],
    60,
    "old",
    100,
  );
  const old = { version: 3, rollback: null, token: "before", ...open };
  const profile = readProfile(JSON.stringify(old));
  assert.equal(profile.mock, null);
  assert.equal(profile.session?.deadline, 60100);
  const s = start();
  const raw = { ...blank, ...s, version: 4, token: "new" };
  assert.deepEqual(readProfile(JSON.stringify(raw)), raw);
  assert.throws(() =>
    readProfile(JSON.stringify({ ...raw, session: open.session })),
  );
  const os = s.mock.plan.find((p) => p.id === "os.order")!;
  os.revision = 1;
  validateMock(s.mock, s.state);
  const reserve = items.find((q) => q.role === "followup")!;
  for (const edit of [
    { id: reserve.id },
    { revision: 999 },
    { id: s.mock.plan[0].id },
    { choice: 3 },
    { flagged: true },
    { repeat: true },
  ]) {
    const m = structuredClone(s.mock);
    Object.assign(m.plan[1], edit);
    assert.throws(() => validateMock(m, s.state));
  }
  for (const edit of [
    { index: -1 },
    { lastAt: 1 },
    { preset: "unknown" },
    { deadline: 1100 },
    { plan: [] },
    { submitted: true },
  ]) {
    assert.throws(() =>
      readProfile(JSON.stringify({ ...raw, mock: { ...s.mock, ...edit } })),
    );
  }
  assert.throws(() => act(s, { type: "go", index: 99 }));
  assert.throws(() => act(s, { type: "choose", choice: 4 }));
});
