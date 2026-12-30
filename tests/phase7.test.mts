import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import {
  items,
  question,
  skills,
  type ItemId,
  type Topic,
} from "../lib/catalogue.ts";
import {
  initial,
  openItem,
  grade,
  dayMs,
  xp,
  reviewQueue,
  type State,
} from "../lib/practice.ts";
import {
  preset,
  preview,
  startMock,
  transition,
  debrief,
  validateMock,
  areas,
} from "../lib/mock.ts";
import {
  areaResults,
  diagnosticTarget,
  revisionPlan,
} from "../lib/diagnostic.ts";
import {
  exportJSON,
  parseBackup,
  mergeProgress,
  undoMerge,
} from "../lib/backup.ts";
import { blank, readProfile } from "../lib/database.ts";
import { matchingTopics } from "../lib/discovery.ts";
import { recipes } from "../lib/recipes.ts";
import { expose } from "../lib/coverage.ts";

const answer = (id: ItemId) => {
  const q = question(id);
  return q.choices[q.key];
};
const added = items.slice(112, 160);
test("48 placement additions, goals, public roles and alternate search terms", () => {
  assert.equal(
    createHash("sha256")
      .update(JSON.stringify(items.slice(0, 160)))
      .digest("hex"),
    "8a68f43e46c55a9df8e3cfffba08b266cd2810972313b6f4412108187eb87bc7",
  );
  assert.equal(added.length, 48);
  for (const [t, term] of [
    ["mean", "weighted"],
    ["work", "efficiency"],
    ["structure", "para jumbles"],
    ["clarity", "grammar"],
    ["ordering", "seating"],
    ["sufficiency", "data sufficiency"],
  ] as const) {
    assert.deepEqual(matchingTopics(term, ""), [t]);
    assert.equal(
      added.filter((q) => q.topic === t && q.role === "followup").length,
      3,
    );
    assert.equal(
      added.filter((q) => q.topic === t && q.role === "practice").length,
      5,
    );
  }
  assert.deepEqual(recipes.foundation.topics, ["aptitude", "reading", "logic"]);
  assert.deepEqual(recipes.cognitive.topics, ["ratios", "reading", "logic"]);
});
test("numerical keys reproduce totals, weighted means and work rates", () => {
  const expected: [ItemId, number][] = [
    ["mean.merge", (8 * 15 + 2 * 25) / 10],
    ["mean.correction", (48 * 12 - 71 + 17) / 12],
    ["mean.return", 120 / (60 / 30 + 60 / 60)],
    ["mean.depart", 23 * 6 - 21 * 5],
    ["mean.window", (36 * 4 - 21 + 49) / 4],
    ["mean.target", 76 * 6 - 72 * 4 - 81],
    ["mean.overlap", 4 * (18 + 23) - 7 * 20],
    ["work.team", 12 / (2 + 1)],
    ["work.join", (30 - 2 * 3) / (3 + 2)],
    ["work.drain", 24 / (3 - 1)],
    ["work.crew", ((8 - 2) * 6) / 4],
    ["work.split", (900 * 6) / (3 * 2 + 6)],
    ["work.upgrade", 4 + 60 / ((40 / 4) * 1.5)],
  ];
  for (const [id, value] of expected)
    assert.equal(Number(answer(id).replace("₹", "")), value, id);
  const [a, b] = answer("mean.ratio").split(":").map(Number);
  assert.equal((60 * a + 75 * b) / (a + b), 69);
  let done = 0,
    d = 0;
  while (done < 25) done += d++ % 2 ? 3 : 4;
  assert.equal(answer("work.alternate"), String(d));
  assert.equal(answer("work.solo"), 30 / (5 - 2) + " minutes");
});
test("verbal keys preserve referents, transitions, scope, syntax and boundaries", () => {
  const fixtures: [ItemId, string][] = [
    ["structure.bridge", "Even so"],
    ["structure.sequence", "B C A"],
    ["structure.example", "Illustrates the claim"],
    ["structure.insert", "Between B and C"],
    ["structure.focus", "The tyre company began in 1982."],
    ["structure.conclusion", "Measure fuel use on hill routes next."],
    ["structure.parallel", "Comparison of two approaches"],
    ["structure.concession", "It concedes a drawback."],
    ["clarity.owner", "Asha presented the plan to Neha."],
    ["clarity.modifier", "Reviewing the data, the analyst noticed an error."],
    ["clarity.parallel", "training interns"],
    ["clarity.deadline", "Deliver by 5 pm on Friday."],
    ["clarity.agreement", "is"],
    ["clarity.limit", "Only the supervisor may approve refunds."],
    ["clarity.brevity", "Fog delayed the train by two hours."],
    [
      "clarity.condition",
      "Without the client’s agreement, the report is not sent.",
    ],
  ];
  for (const [id, expected] of fixtures) assert.equal(answer(id), expected, id);
});
function orders(chars: string): string[] {
  return chars
    ? [...chars].flatMap((c) =>
        orders(chars.replace(c, "")).map((rest) => c + rest),
      )
    : [""];
}
test("enumerate feasible permutations for all eight ordering situations", () => {
  const four = orders("ABCD"),
    three = orders("ABC");
  const before = (s: string, x: string, y: string) =>
    s.indexOf(x) < s.indexOf(y);
  assert.deepEqual(
    question("ordering.line").choices.filter(
      (s) => s.endsWith("C") && s.includes("B D") && before(s, "A", "C"),
    ),
    [answer("ordering.line")],
  );
  const ranks = orders("ABCDE")
    .filter(
      (s) =>
        before(s, "A", "B") &&
        before(s, "A", "C") &&
        before(s, "D", "A") &&
        s.endsWith("E"),
    )
    .map((s) => s.indexOf("A"));
  assert.deepEqual([...new Set(ranks)], [1]);
  assert.equal(answer("ordering.rank"), "Second");
  const seats = orders("PQRXY").filter(
    (s) => s[3] === "R" && s.indexOf("Q") - s.indexOf("P") === 3,
  );
  assert.ok(
    seats.length &&
      seats.every(
        (s) => "Seat " + (s.indexOf("P") + 1) === answer("ordering.gap"),
      ),
  );
  const chain = four.filter((s) => before(s, "A", "B") && before(s, "B", "C"));
  assert.deepEqual(
    question("ordering.cycle").choices.filter(
      (rule) => !chain.some((s) => before(s, rule[0], rule.at(-1)!)),
    ),
    [answer("ordering.cycle")],
  );
  assert.deepEqual(
    three
      .filter((s) => Math.abs(s.indexOf("A") - s.indexOf("B")) > 1)
      .map((s) => s[1]),
    Array(2).fill(answer("ordering.adjacent")),
  );
  assert.equal(
    four.filter((s) => s.includes("AD") && before(s, "B", "C") && s[2] === "C")
      .length,
    0,
  );
  assert.equal(answer("ordering.window"), "No valid order");
  assert.deepEqual(
    four.filter((s) => s.startsWith("AB") && s[3] === "C").map((s) => s[2]),
    [answer("ordering.circle")],
  );
  assert.equal(
    Number(answer("ordering.count")),
    three.filter((s) => before(s, "A", "B")).length,
  );
});
test("statement sufficiency via finite witnesses plus the worked general arguments", () => {
  const nums = Array.from({ length: 60 }, (_, i) => i + 1);
  const pairs = nums.flatMap((a) => nums.map((b) => [a, b]));
  function classify<T>(
    id: ItemId,
    worlds: T[],
    a: (v: T) => boolean,
    b: (v: T) => boolean,
    value: (v: T) => unknown,
  ) {
    const enough = (filter: (v: T) => boolean) =>
      new Set(worlds.filter(filter).map(value)).size === 1;
    assert.ok(worlds.some((w) => a(w) && b(w)));
    assert.equal(
      answer(id),
      enough(a)
        ? enough(b)
          ? "Each alone"
          : "I alone only"
        : enough(b)
          ? "II alone only"
          : enough((w) => a(w) && b(w))
            ? "Both together only"
            : "Still insufficient together",
      id,
    );
  }
  classify(
    "sufficiency.sum",
    pairs,
    ([x, y]) => x + y === 14,
    ([x, y]) => x - y === 4,
    ([x]) => x,
  );
  classify(
    "sufficiency.parity",
    nums,
    (x) => x % 6 === 0,
    (x) => x % 3 === 0,
    (x) => x % 2 === 0,
  );
  classify(
    "sufficiency.sign",
    nums.map((x) => x - 30),
    (x) => x * x === 16,
    (x) => x < -1,
    (x) => x > 0,
  );
  classify(
    "sufficiency.rectangle",
    pairs,
    ([x, y]) => x + y === 10,
    ([x, y]) => Math.max(x, y) > 5,
    ([x, y]) => x * y,
  );
  classify(
    "sufficiency.ratio",
    pairs,
    ([a, b]) => a === 4 * b,
    ([a, b]) => a + b === 25,
    ([a, b]) => a / b,
  );
  classify(
    "sufficiency.distance",
    pairs,
    ([t]) => t === 3,
    ([, v]) => v === 45,
    ([t, v]) => t * v,
  );
  const scores = [40, 55, 62, 70].flatMap((x) =>
    [45, 56, 65, 75].flatMap((y) =>
      [49, 57, 67, 78].map((z) => [x, y, z].sort((a, b) => a - b)),
    ),
  );
  classify(
    "sufficiency.middle",
    scores,
    (s) => s[1] > 60,
    (s) => s[0] === 55,
    (s) => s[1] > 50,
  );
  classify(
    "sufficiency.remainder",
    nums,
    (x) => x % 2 === 0,
    (x) => x % 6 === 0,
    (x) => x % 4,
  );
});
const config = preset("diagnostic");
test("diagnostic stays balanced through exhaustion and rotates familiar items", () => {
  let state = initial;
  let last: ItemId[] = [];
  for (let i = 0; i < 14; i++) {
    const p = preview(state, config);
    assert.equal(p.available, 50);
    assert.deepEqual(
      p.selected.map((q) => skills[q.topic].subject),
      areas.flatMap((a) => [a, a]),
    );
    assert.equal(new Set(p.selected.map((q) => q.topic)).size, 6);
    assert.ok(
      p.selected.every((q) => q.role === "practice" && !last.includes(q.id)),
    );
    if (i === 0) assert.equal(p.repeats, 0);
    if (i >= 10) assert.equal(p.repeats, 6);
    const s = startMock(state, config, "round" + i, i);
    last = s.mock.plan.map((q) => q.id);
    assert.deepEqual(
      last,
      p.selected.map((q) => q.id),
    );
    state = transition(s, { type: "submit" }, i).state;
  }
  assert.equal(state.seen.length, 50);
  assert.deepEqual(state.pending, []);
});
test("reject altered timing, coverage, recipe and clock rollback in a saved diagnostic", () => {
  for (const bad of [
    { count: 5 },
    { minutes: 10 },
    { subjects: ["SQL"] as const },
    { recipe: "foundation" as const },
  ]) {
    assert.throws(() =>
      startMock(
        initial,
        {
          ...config,
          ...bad,
          subjects: bad.subjects ? [...bad.subjects] : config.subjects,
        },
        "bad",
        1,
      ),
    );
  }
  const s = startMock(initial, { ...config, minutes: 9 }, "clock", 100);
  assert.deepEqual(
    readProfile(JSON.stringify({ ...blank, ...s, token: "a", version: 4 }))
      .mock,
    s.mock,
  );
  assert.throws(() =>
    validateMock({ ...s.mock, plan: s.mock.plan.slice(1) }, s.state),
  );
  assert.throws(() => validateMock({ ...s.mock, deadline: 60100 }, s.state));
  assert.throws(() => transition(s, { type: "submit" }, 99));
});
test("expiry partitions misses, skips and timeouts and schedules exactly one check", () => {
  const s = startMock(initial, { ...config, minutes: 9 }, "expiry", 100);
  const m = transition(
    s,
    { type: "choose", choice: (question(s.mock.plan[0].id).key + 1) % 4 },
    110,
  );
  const skip = transition(
    transition(m, { type: "go", index: 1 }, 120),
    { type: "skip" },
    130,
  );
  const end = transition(skip, { type: "choose", choice: 1 }, 540100);
  assert.deepEqual(transition(end, { type: "expire" }, 550000), end);
  const r = debrief(end.mock!);
  assert.equal(r.skipped, 1);
  assert.equal(r.timedOut, 4);
  const areas = areaResults(r);
  assert.deepEqual(
    areas.map((a) => a.missing.length),
    [2, 1, 1],
  );
  assert.deepEqual(
    areas.map((a) => [a.wrong, a.skips, a.timeouts]),
    [
      [1, 1, 0],
      [0, 0, 2],
      [0, 0, 2],
    ],
  );
  assert.equal(end.state.pending.length, 1);
  assert.equal(xp(end.state.attempts), 0);
  const plan = revisionPlan(end.state, 540100 + dayMs, end.mock);
  assert.equal(plan.steps[0].topic, diagnosticTarget(end.state, r));
  assert.ok(plan.steps[0].fresh);
  assert.equal(
    plan.steps.filter((t) => t.reason.includes("diagnostic")).length,
    6,
  );
});
test("revision projection distinguishes hints, exhausted reserves and late answers after backup and undo", () => {
  const topic: Topic = "work";
  const { opening, state } = openItem(
    initial,
    { mode: "practice", topic },
    "a",
    1,
  );
  const s = grade(
    state,
    opening,
    question(opening.itemId).key,
    true,
    60,
    60001,
  ).state;
  const saved = mergeProgress(initial, parseBackup(exportJSON(s)));
  const p = revisionPlan(saved, 60000 + dayMs, null);
  assert.equal(p.helped, 1);
  assert.equal(p.late, 1);
  assert.equal(p.independent, 0);
  assert.equal(p.steps[0].fresh, false);
  const due = revisionPlan(saved, 60001 + dayMs, null);
  assert.equal(due.steps[0].fresh, true);
  const exhausted = expose(saved, reviewQueue(saved, 60001 + dayMs)[0].unused);
  assert.equal(
    revisionPlan(exhausted, 60001 + dayMs, null).steps[0].fresh,
    false,
  );
  assert.deepEqual(undoMerge(exhausted, initial).seen, exhausted.seen);
  assert.equal(revisionPlan(initial, 10, null).steps.length, 3);
  assert.equal(saved.seen.length, 1);
});
