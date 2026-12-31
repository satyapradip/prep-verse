import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import {
  items,
  skills,
  topics,
  question,
  validateContent,
  type ItemId,
} from "../lib/catalogue.ts";
import { legacy } from "../lib/content/legacy.ts";
import { subjects } from "../lib/content/skills.ts";
import { matchingTopics, lastMinute } from "../lib/discovery.ts";
import {
  initial,
  tracks,
  planFor,
  dayMs,
  reviewQueue,
  openItem,
  grade,
} from "../lib/practice.ts";
import { advance, startSet } from "../lib/session.ts";
import { decode, isLegacyTopic } from "../lib/storage.ts";
import { parseBackup, exportJSON } from "../lib/backup.ts";
function answer(id: ItemId) {
  const q = question(id);
  return q.choices[q.key];
}
test("65 skills span 12 subjects and every wrong choice has a distinct explanation", () => {
  assert.equal(topics.length, 65);
  assert.equal(Object.keys(subjects).length, 12);
  for (const topic of topics) {
    for (const role of ["practice", "followup"])
      assert.ok(
        items.filter((q) => q.topic === topic && q.role === role).length >=
          (role === "practice" ? 5 : 3),
      );
    assert.ok(skills[topic].say.endsWith("?"));
  }
  for (const q of items) {
    assert.equal(q.reasons[q.key], null);
    assert.equal(new Set(q.reasons).size, 4);
  }
  for (const reasons of [
    [null, null, "x", "y"],
    ["x", null, "y", ""],
    ["x", "y", "z", "t"],
  ]) {
    assert.throws(() =>
      validateContent([{ ...items[0], reasons }, ...items.slice(1)]),
    );
  }
});
test("prior catalogue, saved OS round, backups and revisions remain readable", () => {
  assert.equal(
    createHash("sha256")
      .update(JSON.stringify(items.slice(0, 48)))
      .digest("hex"),
    "3b2918999733f78670745887eac7b9855836709b49fd65c59f653d477ec1121d",
  );
  assert.equal(
    createHash("sha256").update(JSON.stringify(legacy)).digest("hex"),
    "15c4a8bb265b79740f40db677cd2a95153f701451f664c77e77087b684f602f7",
  );
  const opened = startSet(
    initial,
    "OS",
    [{ mode: "practice", topic: "os" }],
    0,
    "os-before",
    123,
  );
  assert.equal(opened.session.plan[0].revision, 2);
  opened.session.plan[0].revision = 1;
  assert.notEqual(question("os.order", 1).prompt, question("os.order").prompt);
  const picked = advance(opened, { type: "choose", choice: 3 }, 124, "");
  const saved = advance(picked, { type: "submit" }, 125, "");
  assert.equal(saved.state.attempts[0].revision, 1);
  assert.ok(saved.state.attempts[0].correct);
  const copy = parseBackup(exportJSON(saved.state));
  assert.deepEqual(copy, saved.state);
  assert.deepEqual(decode(JSON.stringify(copy)), saved.state);
  assert.throws(() => question("os.order", 99));
  assert.equal(isLegacyTopic("tcp"), false);
});
test("every target exposes the full library in twenty-two days, aliases and subject filters compose", () => {
  for (const track of Object.keys(tracks) as (keyof typeof tracks)[]) {
    const week = Array.from({ length: 22 }, (_, i) =>
      planFor({ ...initial, track }, i, 1000),
    ).flat();
    assert.deepEqual(new Set(week), new Set(topics));
  }
  for (const [term, expected] of [
    [
      " CN ",
      ["tcp", "base", "links", "routes", "transport", "services", "protection"],
    ],
    [
      "oops",
      [
        "override",
        "objects",
        "boundary",
        "hierarchy",
        "binding",
        "relations",
        "solid",
        "patterns",
      ],
    ],
    [
      "java",
      [
        "strings",
        "jcore",
        "jtypes",
        "failure",
        "containers",
        "workers",
        "pipeline",
        "retention",
      ],
    ],
    ["dbms acid", ["atomicity", "transactions"]],
    ["apti", ["aptitude", "ratios", "mean", "work"]],
    [
      "data structures",
      [
        "dsa",
        "pointers",
        "frequency",
        "window",
        "prefix",
        "stack",
        "queue",
        "mono",
      ],
    ],
  ] as const)
    assert.deepEqual(matchingTopics(term, ""), expected);
  assert.deepEqual(matchingTopics("binary", "DSA"), ["dsa"]);
  assert.deepEqual(matchingTopics("SQL", "Java"), []);
  assert.deepEqual(matchingTopics("", ""), topics);
});
test("last-minute practice uses actual unresolved skills and protects all reserved prompts", () => {
  assert.deepEqual(lastMinute(initial), []);
  let mixed = initial;
  for (const [i, topic] of topics.slice(0, 5).entries()) {
    const started = openItem(
      mixed,
      { mode: "practice", topic },
      "test-" + i,
      i * 2,
    );
    const key = question(started.opening.itemId).key;
    mixed = grade(
      started.state,
      started.opening,
      i === 0 ? key : (key + 1) % 4,
      i === 0,
      0,
      i * 2 + 1,
    ).state;
  }
  assert.deepEqual(lastMinute(mixed), topics.slice(1, 4));
  for (const topic of topics) {
    const started = openItem(initial, { mode: "practice", topic }, "a", 100);
    const key = question(started.opening.itemId).key;
    const miss = grade(
      started.state,
      started.opening,
      (key + 1) % 4,
      false,
      0,
      101,
    ).state;
    assert.deepEqual(lastMinute(miss), [topic]);
    const warmup = startSet(
      miss,
      "Last-minute practice",
      lastMinute(miss).map((topic) => ({ topic, mode: "practice" })),
      0,
      "b",
      101 + dayMs,
    );
    assert.equal(question(warmup.session.opening.itemId).role, "practice");
    assert.equal(reviewQueue(warmup.state, 101 + dayMs)[0].unused.length, 3);
    const fresh = openItem(
      warmup.state,
      { mode: "review", topic },
      "c",
      102 + dayMs,
    );
    const win = grade(
      fresh.state,
      fresh.opening,
      question(fresh.opening.itemId).key,
      false,
      0,
      103 + dayMs,
    );
    assert.equal(win.attempt.recovered, true);
    assert.deepEqual(lastMinute(win.state), []);
  }
});
test("atomicity, constraint failure and savepoints in SQLite", () => {
  const db = new DatabaseSync(":memory:");
  try {
    db.exec(
      "CREATE TABLE seats(id PRIMARY KEY); CREATE TABLE pay(n CHECK(n>0)); BEGIN; INSERT INTO seats VALUES(1)",
    );
    assert.throws(() => db.exec("INSERT INTO pay VALUES(0)"));
    db.exec("ROLLBACK");
    assert.equal(
      db.prepare("SELECT * FROM seats").all().length +
        db.prepare("SELECT * FROM pay").all().length,
      0,
    );
    assert.equal(answer("atomicity.booking"), "Neither row");
    db.exec(
      "CREATE TABLE stock(id PRIMARY KEY,n); INSERT INTO stock VALUES(1,10),(2,20)",
    );
    db.exec(question("atomicity.savepoint").code);
    assert.equal(
      answer("atomicity.savepoint"),
      db
        .prepare("SELECT n FROM stock ORDER BY id")
        .all()
        .map((r) => r.n)
        .join(" and "),
    );
    assert.equal(answer("atomicity.credits"), "Use one transaction for both");
    assert.equal(
      answer("atomicity.outbox"),
      "Insert order and outbox rows together in one transaction",
    );
  } finally {
    db.close();
  }
});
test("enumerating pairs, squares, areas and independent ratio calculations", () => {
  assert.equal(
    answer("pointers.small"),
    "Drop " + [2, 5, 8, 13].filter((x) => x + 13 < 18)[0],
  );
  const pairs = (a: number[]) =>
    a.flatMap((x, i) =>
      a
        .slice(i + 1)
        .map((y, j) => ({ sum: x + y, area: Math.min(x, y) * (j + 1) })),
    );
  assert.ok(pairs([1, 4, 9]).every((p) => p.sum !== 8));
  assert.equal(answer("pointers.self"), "No valid pair");
  assert.equal(
    answer("pointers.squares"),
    String(Math.max(...[-9, -2, 4, 6].map((n) => n * n))),
  );
  assert.equal(Math.max(...pairs([3, 8, 5, 7]).map((p) => p.area)), 14);
  assert.equal(answer("pointers.water"), "Left side of height 3");
  assert.equal(answer("ratios.fund"), "₹" + (840 * 3) / 7);
  assert.equal(answer("ratios.gap"), String((18 / (5 - 2)) * (5 + 2)));
  assert.equal(
    answer("ratios.mix"),
    ((15 * 2) / 5) * 3 - (15 * 3) / 5 + " litres",
  );
  assert.equal(answer("ratios.bridge"), 2 * 4 + " to " + 3 * 5);
});
test("byte stream framing accepts split and combined writes and detects truncation", () => {
  assert.equal(
    answer("tcp.split"),
    "MINT".slice(0, 2) + ", with NT still to come",
  );
  assert.equal(["AB", "CD"].join(""), "ABCD");
  assert.equal(
    answer("tcp.combine"),
    "A normal stream read spanned both writes",
  );
  let buffer = "3CAT2O";
  while (buffer.length > Number(buffer[0]))
    buffer = buffer.slice(1 + Number(buffer[0]));
  assert.equal(answer("tcp.frames"), buffer);
  assert.ok(Buffer.byteLength("MINT") < 6);
  assert.equal(answer("tcp.eof"), "Report an incomplete request");
});
test("Java signature, dispatch, object identity and null-safety reasoning keys", () => {
  // Java uses virtual dispatch for instance calls. super selects the base implementation.
  assert.equal(answer("override.sound"), "Cat.sound");
  assert.equal(answer("override.overload"), "public void send(int count)");
  assert.equal(answer("override.template"), "[B]");
  assert.equal(answer("override.super"), String(4 + 3));
  // new creates a distinct object. intern returns a canonical reference without rebinding b.
  assert.equal(answer("strings.identity"), "false, true");
  assert.equal(answer("strings.missing"), "java.util.Objects.equals(a, b)");
  assert.equal(answer("strings.trim"), "false true");
  assert.equal(answer("strings.pool"), "true false");
});
test("Python alias and shallow copy reference results", () => {
  const a = [2],
    b = a;
  b.push(5);
  assert.equal(answer("mutable.alias"), "[" + a.join(", ") + "]");
  const xs = [1];
  const extend = (v: number[]) => {
    v = v.concat(9);
    return v;
  };
  extend(xs);
  assert.equal(answer("mutable.rebind"), JSON.stringify(xs));
  const outer = [[1]],
    second = outer.slice();
  second[0].push(2);
  second.push([3]);
  assert.equal(
    answer("mutable.nested"),
    JSON.stringify(outer).replace(",", ", "),
  );
  const shared: number[] = [];
  const save = (n: number, list = shared) => list.push(n);
  save(4);
  save(5, []);
  assert.equal(answer("mutable.default"), String(save(6)));
});
