import assert from "node:assert/strict";
import { test } from "node:test";
import { createHash } from "node:crypto";
import {
  paths,
  searchPaths,
  timeline,
  validatePaths,
  pageRows,
  pageSize,
  type Path,
} from "../lib/companies.ts";
import { companySetup, recipes } from "../lib/recipes.ts";
import { initial, dayMs, reviewQueue, xp } from "../lib/practice.ts";
import { items, question, type ItemId } from "../lib/catalogue.ts";
import {
  startMock,
  transition,
  validateMock,
  preview,
  debrief,
} from "../lib/mock.ts";
import { readProfile, blank } from "../lib/database.ts";
import {
  parseBackup,
  exportJSON,
  mergeProgress,
  undoMerge,
} from "../lib/backup.ts";

test("publisher, protocol, dates, provenance and recipe validation fail closed", () => {
  validatePaths(paths);
  for (const corrupt of [
    (p: Path) => (p.sources[0].url = "https://www.tcs.com.example.org/x"),
    (p: Path) => (p.sources[0].url = "https://user@www.tcs.com/x"),
    (p: Path) => (p.sources[0].url = "javascript:void(0)"),
    (p: Path) => (p.sources[0].url = "https://www.tcs.com/?id=1"),
    (p: Path) => (p.sources[0].year = 2027),
    (p: Path) => (p.sources[0].checked = "2026-02-29"),
    (p: Path) => (p.sources[1].kind = "paper"),
    (p: Path) => Object.assign(p.sources[1], { kind: "rumour" }),
    (p: Path) => p.sources.push(p.sources[0]),
    (p: Path) => p.rounds.push("qualifier"),
    (p: Path) => (p.exercises[0].checks = []),
    (p: Path) => (p.gap = " "),
  ]) {
    const copy = structuredClone(paths);
    corrupt(copy[0]);
    assert.throws(() => validatePaths(copy));
  }
  assert.throws(() => validatePaths([...paths, paths[0]]));
});
test("edition windows separate unknown years, guidance, samples and papers", () => {
  const [, ion, infy, amazon] = paths;
  const ten = timeline(infy, 10);
  assert.deepEqual(ten.slice(0, 5), timeline(infy, 5));
  assert.equal(ten.at(-1)?.year, 2017);
  assert.deepEqual(
    ten
      .filter((r) => r.sources.some((s) => s.kind === "sample"))
      .map((r) => r.year),
    [2026, 2025, 2024],
  );
  assert.deepEqual(ten.find((r) => r.year === 2023)?.sources, []);
  assert.ok(timeline(amazon, 10).every((r) => r.sources.length === 0));
  assert.deepEqual(
    timeline(ion, 10)
      .filter((r) => r.sources.length)
      .map((r) => r.year),
    [2024, 2020],
  );
  assert.ok(paths.every((p) => timeline(p, 10).every((r) => !r.hasPaper)));
  const fixture = structuredClone(infy);
  fixture.sources.push({
    ...fixture.sources[0],
    kind: "paper",
    year: 2019,
    useEvidence: "Test-only provenance",
  });
  assert.deepEqual(
    timeline(fixture, 10)
      .filter((r) => r.hasPaper)
      .map((r) => r.year),
    [2019],
  );
});
test("company and role search compose, directory rendering stays bounded", () => {
  assert.deepEqual(
    searchPaths(" TCS   NQT ", "").map((p) => p.id),
    ["tcs", "ion"],
  );
  assert.equal(searchPaths("TCS", "Skills assessment")[0].id, "ion");
  assert.equal(searchPaths("engineering", "Startup")[0].id, "posthog");
  assert.equal(searchPaths("coding sde", "")[0].id, "amazon");
  assert.equal(searchPaths("amazon", "Startup").length, 0);
  assert.equal(searchPaths("x".repeat(200000), "").length, 0);
  const many = Array.from({ length: 500 }, (_, i) => paths[i % paths.length]);
  assert.equal(pageRows(many, 0).length, pageSize);
  assert.deepEqual(pageRows(many, 41), many.slice(492));
  assert.deepEqual(pageRows([], 0), []);
  assert.deepEqual(pageRows(many, -1), []);
});
test("each mock covers its displayed skills, rotates 5 full draws, then labels repeats without consuming reviews", () => {
  for (const path of paths)
    for (const id of path.rounds) {
      let state = initial;
      const recipe = recipes[id];
      const setup = companySetup(id, false);
      for (let i = 0; i < 7; i++) {
        const plan = preview(state, setup);
        const opened = startMock(state, setup, "r" + i, i * 2);
        assert.equal(plan.available, 5 * recipe.topics.length);
        assert.deepEqual(
          plan.selected.map((q) => q.topic),
          recipe.topics,
        );
        assert.equal(plan.repeats, i >= 5 ? recipe.topics.length : 0);
        assert.ok(plan.selected.every((q) => q.role === "practice"));
        assert.deepEqual(
          opened.mock.plan.map((s) => s.id),
          plan.selected.map((q) => q.id),
        );
        assert.equal(opened.mock.deadline, null);
        state = transition(opened, { type: "submit" }, i * 2 + 1).state;
      }
      assert.equal(state.attempts.length, 0);
      assert.equal(state.pending.length, 0);
    }
});
test("company mock pins survive profile reads and reject tampering", () => {
  const setup = companySetup("foundation", true);
  const { mock, state } = startMock(initial, setup, "company", 500);
  assert.deepEqual(
    readProfile(
      JSON.stringify({ ...blank, state, mock, version: 4, token: "ok" }),
    ).mock,
    mock,
  );
  assert.throws(() => startMock(initial, { ...setup, minutes: 99 }, "bad", 1));
  assert.throws(() =>
    startMock(initial, { ...setup, subjects: ["SQL"] }, "bad", 1),
  );
  assert.throws(() => validateMock({ ...mock, recipe: "cognitive" }, state));
  assert.throws(() =>
    validateMock({ ...mock, recipe: "constructor" as never }, state),
  );
  assert.throws(() => validateMock({ ...mock, deadline: 60500 }, state));
  assert.throws(() =>
    validateMock({ ...mock, plan: [...mock.plan].reverse() }, state),
  );
});
test("timed expiry only grades saved evidence once, and backup and undo keep new IDs", () => {
  const setup = companySetup("cognitive", true);
  const start = startMock(initial, setup, "timed", 100);
  const deadline = start.mock.deadline!;
  const second = transition(start, { type: "go", index: 1 }, 101);
  const answered = transition(
    second,
    { type: "choose", choice: 0 },
    deadline - 1,
  );
  const result = transition(answered, { type: "choose", choice: 1 }, deadline);
  assert.deepEqual(
    transition(result, { type: "expire" }, deadline + 1),
    result,
  );
  assert.equal(result.state.attempts.length, 1);
  assert.equal(debrief(result.mock!).timedOut, 2);
  assert.equal(result.state.pending[0].topic, "reading");
  assert.equal(xp(result.state.attempts), 0);
  const restored = mergeProgress(
    initial,
    parseBackup(exportJSON(result.state)),
  );
  assert.equal(reviewQueue(restored, deadline + dayMs - 1)[0].due, false);
  assert.equal(reviewQueue(restored, deadline + dayMs)[0].unused.length, 3);
  const undo = undoMerge(restored, initial);
  assert.deepEqual(undo.seen, restored.seen);
  assert.deepEqual(undo.attempts, []);
});
const answer = (id: ItemId) => {
  const q = question(id);
  return q.choices[q.key];
};
test("curriculum digest, verbal scope, context and quantifiers", () => {
  assert.equal(
    createHash("sha256")
      .update(JSON.stringify(items.slice(0, 112)))
      .digest("hex"),
    "4ab3a1731336a168ee40304958a7d523975e4ba9505216332323ab705200804d",
  );
  assert.ok(12 / 20 > 0.5 && 12 / 80 < 0.5);
  assert.equal(answer("reading.survey"), "Most respondents prefer video");
  assert.equal(
    answer("reading.exception"),
    "Closing time is six Monday to Thursday and four on Friday.",
  );
  assert.equal(
    answer("reading.delay"),
    "The traffic change offers another explanation.",
  );
  assert.equal(
    answer("reading.contrast"),
    "An unexpected decision despite the speed result",
  );
  const possibleClosed = [6, 7, 8, 9, 10].map((open) => 10 - open);
  assert.equal(Math.max(...possibleClosed), 4);
  assert.equal(answer("reading.scope"), "At most four are closed.");
  assert.equal(
    answer("reading.forecast"),
    "The council predicts possible savings of ten minutes or less.",
  );
  assert.match(
    answer("reading.comparison"),
    /receipts.*of those were resolved/,
  );
  assert.equal(answer("reading.policy"), "Travel alone");
});
test("logic keys against truth tables and precedence permutations", () => {
  const worlds = Array.from({ length: 8 }, (_, i) => [
    !!(i & 1),
    !!(i & 2),
    !!(i & 4),
  ]);
  assert.equal(
    worlds.filter(([entry, badge]) => badge && (!entry || badge)).length,
    4,
  );
  assert.equal(answer("logic.badge"), "Her entry is undetermined");
  assert.ok(
    worlds
      .filter(([p, r, a]) => (!p || r) && (!r || !a))
      .every(([p, , a]) => !p || !a),
  );
  assert.equal(answer("logic.review"), "No published memo is anonymous");
  assert.deepEqual(
    worlds.filter(([j, k, l]) => j !== k && (!k || l) && !l),
    [[true, false, false]],
  );
  assert.equal(answer("logic.shift"), "Jai alone among the three");
  assert.deepEqual(
    ["BAC", "ACB", "BCA", "CAB"].filter(
      (s) => s.indexOf("A") < s.indexOf("C") && (s[0] !== "B" || s[1] === "C"),
    ),
    [answer("logic.order").replaceAll(" ", "")],
  );
  assert.ok(worlds.filter(([u, r]) => !(!u || r)).every(([u, r]) => u && !r));
  assert.equal(answer("logic.audit"), "Urgent without red");
  assert.deepEqual(
    worlds.filter(([a, b, r]) => (!(a || b) || r) && !r),
    [[false, false, false]],
  );
  assert.equal(answer("logic.backup"), "Neither succeeded");
  assert.deepEqual(
    worlds.filter(([m, d, p]) => m && d && (!d || p)),
    [[true, true, true]],
  );
  assert.equal(answer("logic.mentor"), "Some mentors have portfolios");
  assert.deepEqual(
    worlds.filter(([a, b, o]) => (a && b) === o && a && !o),
    [[true, false, false]],
  );
  assert.equal(answer("logic.keys"), "The second key did not turn");
});
