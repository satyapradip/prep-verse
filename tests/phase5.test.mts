import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { createHash } from "node:crypto";
import {
  items,
  publicItems,
  question,
  topics,
  skills,
  validateContent,
  type ItemId,
} from "../lib/catalogue.ts";
import { goals, subjects, type Subject } from "../lib/content/skills.ts";
import {
  type State,
  initial,
  openItem,
  reviewQueue,
  grade,
  dayMs,
} from "../lib/practice.ts";
import { coverageFor, expose } from "../lib/coverage.ts";
import { matchingTopics, recommend } from "../lib/discovery.ts";
import {
  startMock,
  preview,
  transition,
  preset,
  debrief,
  type Setup,
} from "../lib/mock.ts";
import {
  parseBackup,
  exportJSON,
  mergeProgress,
  undoMerge,
} from "../lib/backup.ts";

function answer(id: ItemId) {
  const q = question(id);
  return q.choices[q.key];
}
test("1285 active prompts meet the five plus three contract and all goals are present", () => {
  assert.equal(
    createHash("sha256")
      .update(JSON.stringify(items.slice(0, 96)))
      .digest("hex"),
    "bd65ff6d610e1d251d8d923fddba73bd602e16f307c4315f8180f571d52b5db1",
  );
  assert.equal(items.length, 1285);
  assert.equal(publicItems.length, 1090);
  assert.equal(items.flatMap((q) => q.reasons.filter(Boolean)).length, 3855);
  for (const t of topics) {
    assert.ok(goals[t].trim());
    const n = publicItems.filter((q) => q.topic === t).length;
    assert.ok(n >= 5);
    assert.deepEqual(coverageFor(initial, [t]), { available: n, unseen: n });
    for (const role of ["practice", "followup"]) {
      const remove = items
        .filter((q) => q.topic === t && q.role === role)
        .slice(role === "practice" ? 4 : 2);
      assert.throws(() =>
        validateContent(items.filter((q) => !remove.includes(q))),
      );
    }
  }
});
test("joins with fanout, missing rows, nullable fields and shared names use SQLite results", () => {
  const db = new DatabaseSync(":memory:");
  try {
    db.exec(
      "CREATE TABLE posts(id); INSERT INTO posts VALUES(1); CREATE TABLE comments(id,post); INSERT INTO comments VALUES(1,1),(2,1);CREATE TABLE tags(id,comment);INSERT INTO tags VALUES(1,1),(2,1),(3,1);CREATE TABLE venues(id);INSERT INTO venues VALUES(1);CREATE TABLE events(id,title,venue);INSERT INTO events VALUES(1,NULL,1),(2,'show',1);CREATE TABLE authors(id);INSERT INTO authors VALUES(1),(2),(3);CREATE TABLE books(id,author);INSERT INTO books VALUES(10,1),(11,3),(12,3);CREATE TABLE teams(id,name);INSERT INTO teams VALUES(1,'East'),(2,'East'),(3,'West');CREATE TABLE players(id,team);INSERT INTO players VALUES(1,1),(2,1),(3,2)",
    );
    const rows = (id: ItemId) =>
      db
        .prepare(question(id).code.replace(/\/\* .*? \*\//, answer(id)))
        .all()
        .map((x) => Object.values(x));
    assert.deepEqual(rows("sql.tags"), [[1, 2]]);
    assert.equal(answer("sql.optional"), rows("sql.optional")[0].join(", "));
    assert.deepEqual(rows("sql.empty"), [[2]]);
    assert.equal(
      answer("sql.names"),
      rows("sql.names")
        .map((x) => x.join(" "))
        .join(", "),
    );
  } finally {
    db.close();
  }
});
test("outer rollback, committed balance, missing destination and external side effect", () => {
  const db = new DatabaseSync(":memory:");
  try {
    db.exec("CREATE TABLE wallet(n);INSERT INTO wallet VALUES(100)");
    const balance = () => String(db.prepare("SELECT n FROM wallet").get()!.n);
    for (const id of ["atomicity.boundary", "atomicity.release"] as const) {
      db.exec("UPDATE wallet SET n=100");
      db.exec(question(id).code);
      assert.equal(answer(id), balance());
    }
    db.exec("BEGIN;UPDATE wallet SET n=n-5");
    assert.equal(
      db.prepare("UPDATE wallet SET n=n+5 WHERE rowid=2").run().changes,
      0,
    );
    db.exec("ROLLBACK");
    assert.equal(balance(), "100");
    assert.equal(answer("atomicity.zero"), "Roll back on the missing credit");
    const external: string[] = [];
    db.exec("BEGIN; INSERT INTO wallet VALUES(20)");
    external.push("accepted");
    db.exec("ROLLBACK");
    assert.equal(db.prepare("SELECT COUNT(*) AS n FROM wallet").get()!.n, 1);
    assert.equal(external.length, 1);
    assert.equal(answer("atomicity.external"), "Only the INSERT");
  } finally {
    db.close();
  }
});
test("stream parsing handles split CRLF, byte lengths, partial send and partial next header", () => {
  assert.equal(
    answer("tcp.delimiter"),
    ["go\r", "\nup\r\n"].join("").split("\r\n").slice(0, -1).join(" and "),
  );
  assert.equal(answer("tcp.unicode"), String(Buffer.byteLength("A€B")));
  assert.equal(answer("tcp.partial"), "NOTEBOOK".slice(3));
  const buf = Buffer.from([0, 2, 65, 66, 0]);
  assert.equal(
    answer("tcp.header"),
    buf.subarray(2 + buf.readUInt16BE(0)).toString("hex"),
  );
});
test("OS wait dependencies and multiplicity reasoning", () => {
  // Multiple readers can enter at once. Retrying workers execute, but never finish.
  assert.equal(answer("os.shared"), "Mutual exclusion");
  assert.equal(answer("os.trylock"), "Livelock");
  const dependencies = new Map([
    [1, 2],
    [2, 3],
  ]);
  assert.equal(dependencies.has(3), false);
  assert.equal(answer("os.chain"), "Temporary blocking without a cycle");
  // R holds the other B instance. P can acquire that instance, then release A for Q.
  const held = new Map([
    ["P", "A"],
    ["Q", "B"],
    ["R", "B"],
  ]);
  const wants = new Map([
    ["P", "B"],
    ["Q", "A"],
  ]);
  const freed: string[] = [];
  const order: string[] = [];
  while (held.size) {
    const ready = [...held.keys()].find(
      (p) => !wants.has(p) || freed.includes(wants.get(p)!),
    )!;
    assert.ok(ready);
    order.push(ready);
    freed.push(held.get(ready)!);
    held.delete(ready);
  }
  assert.equal(answer("os.instances"), order.join(", then ") + " can finish");
});
test("closures use lexical scope, shared mutation, argument values and per-iteration bindings", () => {
  const tag = "outer",
    read = () => tag;
  function call() {
    const tag = "inner";
    assert.equal(tag, "inner");
    return read();
  }
  assert.equal(answer("js.shadow"), call());
  let total = 1;
  const add = () => (total += 3),
    get = () => total;
  add();
  add();
  assert.equal(answer("js.siblings"), String(get()));
  let n = 4;
  const capture = (x: number) => () => x;
  const stored = capture(n);
  n = 9;
  assert.equal(answer("js.parameters"), String(stored()));
  const fs = [];
  for (let i = 1; i <= 3; i++) fs.push(() => i);
  assert.equal(answer("js.iteration"), String(fs[0]() * fs[2]()));
});
test("Python reference model distinguishes outer containers, identity and mutation", () => {
  const rows = Array<number[]>(3).fill([0]);
  rows[0][0] = 8;
  assert.equal(answer("mutable.repeat"), String(rows[2][0]));
  const a = [1, 2],
    b = a;
  a.splice(0, a.length, 9);
  assert.equal(answer("mutable.slice"), JSON.stringify(b));
  const inside: number[] = [1];
  const fixed = Object.freeze([inside, 2] as const);
  fixed[0].push(3);
  assert.deepEqual(fixed, [[1, 3], 2]);
  assert.equal(answer("mutable.tuple"), "t[0].append(3)");
  const box = { x: [5] },
    old = box.x;
  box.x = [];
  old.push(6);
  assert.equal(
    answer("mutable.lookup"),
    "[" + old.join(", ") + "] " + JSON.stringify(box.x),
  );
});
test("Java reference checks cover access, static hiding, covariant returns, overloads and equality", () => {
  // A public primitive method cannot narrow visibility or widen its return.
  assert.equal(answer("override.visibility"), "public int size()");
  // Static calls use the declared type. Integer is a Number. An overload changes parameters.
  assert.equal(answer("override.static"), "Base");
  assert.equal(answer("override.covariant"), "Integer price()");
  assert.equal(
    answer("override.finality"),
    "public void lock(boolean wait) {}",
  );
  const same = (s: string, t: string) => s === t;
  assert.equal(
    answer("strings.case"),
    [same("File", "file"), same("File".toLowerCase(), "file")].join(", "),
  );
  // String.equals requires a String argument. A literal receiver is non-null.
  assert.equal(answer("strings.builder"), "false true");
  assert.equal(answer("strings.literal"), '"OK".equals(code)');
  assert.equal(
    answer("strings.set"),
    String(new Set(["api", "api", "API"]).size),
  );
});
test("percentages and ratios agree with independent arithmetic", () => {
  assert.equal(answer("aptitude.tax"), "₹" + (500 - 100 + 400 / 20));
  assert.equal(4 * 5, 4 * 1.25 * (5 * 0.8));
  assert.equal(answer("aptitude.area"), "Unchanged");
  let amount = 1000,
    years = 0;
  while (amount <= 1320) {
    amount *= 1.1;
    years++;
  }
  assert.equal(answer("aptitude.threshold"), String(years));
  assert.equal(answer("aptitude.retention"), String(500 - 500 * 0.8 * 0.75));
  assert.equal(answer("ratios.scale"), (8 * 25000) / 100000 + " km");
  assert.equal(answer("ratios.inverse"), (6 * 4) / 8 + " hours");
  assert.equal(
    answer("ratios.join"),
    String(
      Array.from({ length: 50 }, (_, i) => i).find(
        (x) => 2 * x === 3 * (x - 6),
      ),
    ),
  );
  const red = 12 / 3 + (20 * 3) / 5;
  assert.equal(red, 32 - red);
  assert.equal(answer("ratios.combine"), "1 to 1");
});
test("boundaries and two pointers agree with exhaustive or linear references", () => {
  assert.equal(
    answer("dsa.upper"),
    String([1, 4, 4, 4, 6].findIndex((n) => n > 4)),
  );
  assert.equal(
    answer("dsa.absent"),
    String([2, 5, 9].filter((n) => n < 12).length),
  );
  let reads = 0,
    lo = 0,
    hi = 0;
  while (lo < hi) {
    reads++;
    lo++;
  }
  assert.deepEqual([lo, reads], [0, 0]);
  assert.equal(answer("dsa.empty"), "It returns 0 without reading an element");
  const jobs = [4, 2, 3],
    sum = (a: number[]) => a.reduce((a, b) => a + b, 0);
  const caps = jobs.map((_, i) =>
    Math.max(sum(jobs.slice(i)), sum(jobs.slice(0, i))),
  );
  assert.equal(answer("dsa.capacity"), String(Math.min(...caps)));
  assert.equal(
    answer("pointers.merge"),
    "Emit " + [2, 7, 3, 5].sort((a, b) => a - b)[2],
  );
  assert.equal(
    answer("pointers.compact"),
    "[" + [0, 3, 0, 2, 5].filter(Boolean).join(", ") + "]",
  );
  const palindrome = (s: string) => s === [...s].reverse().join("");
  assert.ok(
    palindrome("aca") &&
      palindrome("aba") &&
      !palindrome("bbab") &&
      palindrome("abba"),
  );
  assert.equal(
    answer("pointers.palindrome"),
    "Check either single-end deletion for a palindrome",
  );
  const values = [1, 2, 4, 7];
  assert.equal(
    answer("pointers.count"),
    String(
      values.flatMap((x, i) => values.slice(i + 1).filter((y) => x + y < 8))
        .length,
    ),
  );
});

const all: Setup = {
  preset: "custom",
  subjects: Object.keys(subjects) as Subject[],
  count: 24,
  minutes: 0,
};
test("all filters, warm-up recommendations and mock draws stay in the public pool", () => {
  for (const t of topics) {
    let state = initial;
    const n = coverageFor(initial, [t]).available;
    for (let i = 0; i < n; i++) {
      const q = openItem(state, { topic: t, mode: "practice" }, "test-" + i, i);
      assert.equal(q.opening.kind, "practice");
      assert.equal(question(q.opening.itemId).role, "practice");
      state = q.state;
      assert.equal(coverageFor(state, [t]).unseen, n - 1 - i);
    }
    assert.equal(new Set(state.seen).size, n);
    assert.equal(recommend(state, [t])?.repeat, true);
    const first = openItem(state, { topic: t, mode: "practice" }, "repeat", 20);
    const second = openItem(
      first.state,
      { topic: t, mode: "practice" },
      "another",
      21,
    );
    assert.equal(first.opening.kind, "repeat");
    assert.notEqual(first.opening.itemId, second.opening.itemId);
  }
  for (const subject of all.subjects) {
    const list = matchingTopics("", subject);
    const result = preview(initial, { ...all, subjects: [subject] });
    assert.equal(
      result.available,
      subject === "OOP" ||
        subject === "DBMS" ||
        subject === "OS" ||
        subject === "Java" ||
        subject === "Python" ||
        subject === "Networks"
        ? 165
        : 5 * list.length,
    );
    assert.equal(result.unseen, result.available);
    assert.deepEqual(
      result.selected.map((q) => q.role),
      Array(Math.min(24, result.available)).fill("practice"),
    );
  }
  assert.equal(recommend(initial, []), null);
});
test("forty-five 24-question rounds are disjoint, the next takes remaining unseen first, previews stay pinned", () => {
  let state = initial;
  for (const [i, expected] of [...Array(45).fill(0), 14].entries()) {
    const p = preview(state, all);
    const started = startMock(state, all, "r" + i, 100 + i);
    assert.equal(p.repeats, expected);
    assert.deepEqual(
      started.mock.plan.map((q) => [q.id, q.revision]),
      p.selected.map((q) => [q.id, q.revision]),
    );
    assert.equal(new Set(started.mock.plan.map((q) => q.id)).size, 24);
    assert.ok(
      started.mock.plan.slice(0, 24 - expected).every((q) => !q.repeat),
    );
    state = transition(started, { type: "submit" }, 101 + i).state;
  }
  assert.equal(coverageFor(state).unseen, 0);
  assert.equal(state.attempts.length, 0);
  assert.equal(state.seen.length, 1090);
  assert.ok(state.seen.every((id) => question(id).role === "practice"));
});
test("subject and skill rotation handle small and exhausted mocks without immediate reuse", () => {
  let state = initial;
  const covered = new Set<string>();
  for (let i = 0; i < 6; i++) {
    const start = startMock(state, { ...all, count: 2 }, "r" + i, i);
    for (const q of start.mock.plan)
      covered.add(skills[question(q.id).topic].subject);
    state = transition(start, { type: "submit" }, i).state;
  }
  assert.equal(covered.size, 12);
  const mix: Setup = { ...all, subjects: ["DSA", "Aptitude"], count: 4 };
  assert.equal(
    new Set(preview(initial, mix).selected.map((q) => q.topic)).size,
    4,
  );
  state = expose(
    initial,
    publicItems.map((q) => q.id),
  );
  const prior = new Set<ItemId>();
  for (let i = 0; i < 10; i++) {
    const start = startMock(state, mix, "a" + i, i);
    assert.ok(start.mock.plan.every((p) => p.repeat && !prior.has(p.id)));
    prior.clear();
    for (const p of start.mock.plan) prior.add(p.id);
    state = transition(start, { type: "submit" }, i).state;
  }
  const previous = state.seen[0];
  const opened = openItem(
    state,
    { mode: "challenge", itemId: previous },
    "old",
    10,
  );
  const graded = grade(opened.state, opened.opening, 0, false, 0, 11).state;
  // The older build retained first-seen order even on a graded revisit.
  const oldProfile = { ...graded, seen: state.seen };
  assert.ok(
    !preview(oldProfile, {
      ...all,
      count: 1,
      subjects: [skills[question(previous).topic].subject],
    }).selected.some((q) => q.id === previous),
  );
});
test("a previously exhausted Phase 4 skill gains one genuinely fresh check, without resetting its clock", () => {
  const before = openItem(
    initial,
    { mode: "practice", topic: "sql" },
    "old",
    1,
  );
  const miss = grade(before.state, before.opening, 0, false, 0, 10).state;
  const old = expose(miss, ["sql.attendance", "sql.repairs"]);
  const imported = parseBackup(exportJSON(old));
  const request = { mode: "review", topic: "sql" } as const;
  const early = openItem(imported, request, "soon", dayMs + 9);
  assert.equal(early.opening.kind, "practice");
  const due = openItem(early.state, request, "fresh", dayMs + 10);
  assert.equal(due.opening.itemId, "sql.names");
  assert.equal(due.opening.kind, "fresh");
  assert.equal(
    grade(
      due.state,
      due.opening,
      question("sql.names").key,
      false,
      0,
      dayMs + 11,
    ).attempt.recovered,
    true,
  );
});
test("recommendations explain misses, keep the delay and respect filters and backup undo", () => {
  const q = openItem(initial, { topic: "tcp", mode: "practice" }, "lost", 10);
  const s = grade(q.state, q.opening, 0, false, 0, 11).state;
  assert.equal(recommend(s, topics)?.topic, "tcp");
  assert.equal(recommend(s, ["sql"])?.topic, "sql");
  const r = openItem(
    s,
    { topic: "tcp", mode: "practice" },
    "retry",
    dayMs + 12,
  );
  const correct = grade(
    r.state,
    r.opening,
    question(r.opening.itemId).key,
    false,
    0,
    dayMs + 13,
  ).state;
  assert.equal(reviewQueue(correct, dayMs + 14)[0].unused.length, 3);
  const incoming = parseBackup(exportJSON(correct));
  const merged = mergeProgress(initial, incoming);
  assert.equal(coverageFor(merged, ["tcp"]).unseen, 3);
  assert.deepEqual(
    coverageFor(undoMerge(merged, initial)),
    coverageFor(correct),
  );
});
test("a report prioritises the most frequent missed skill, ignoring unanswered items", () => {
  const s = startMock(
    initial,
    { ...preset("placement"), subjects: ["SQL", "JavaScript"], count: 5 },
    "frequency",
    10,
  );
  let snapshot: { state: State; mock: typeof s.mock | null } = s;
  for (const i of [0, 1, 3]) {
    snapshot = transition(snapshot, { type: "go", index: i }, 12 + i);
    snapshot = transition(
      snapshot,
      { type: "choose", choice: (question(s.mock.plan[i].id).key + 1) % 4 },
      13 + i,
    );
  }
  const result = transition(snapshot, { type: "submit" }, 20);
  assert.equal(debrief(result.mock!).target, "js");
  assert.equal(result.state.pending.length, 2);
});
