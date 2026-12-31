import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { items, question, type ItemId } from "../lib/catalogue.ts";
import { recipes } from "../lib/recipes.ts";
import { lessons, trace, path } from "../lib/traces.ts";
import { secondsLeft } from "../lib/rehearsal.ts";
import { scenarios, choices, shuffled } from "../lib/recognition.ts";
import { matchingTopics } from "../lib/discovery.ts";
import { subjects, cards, alternatives } from "../lib/content/books.ts";
import {
  initial,
  grade,
  openItem,
  tracks,
  planFor,
  dayMs,
  topics,
  type Track,
} from "../lib/practice.ts";

function key(id: ItemId, want: string | number) {
  const q = question(id);
  assert.equal(q.choices[q.key], String(want), id);
}
const hash = (v: unknown) =>
  createHash("sha256").update(JSON.stringify(v)).digest("hex");
test("preserve the Phase 8 catalogue and ten recipe definitions", () => {
  assert.equal(
    hash(items.slice(0, 184)),
    "1c579e3cae2a16640b4620b934ad8a0ccfc5d97f915fc9e88ded5fba6d78fd28",
  );
  assert.equal(
    hash(Object.fromEntries(Object.entries(recipes).slice(0, 10))),
    "6e7a14e17fd40f80a85725d8abf8d10fa95fe02ab3e0394aaad35d5010b2b059",
  );
  assert.deepEqual(matchingTopics("lifo", ""), ["stack"]);
  assert.deepEqual(matchingTopics("fifo", ""), ["queue", "memory"]);
  assert.deepEqual(matchingTopics("fifo", "DSA"), ["queue"]);
  assert.deepEqual(matchingTopics("next greater", ""), ["mono"]);
});
test("stack answers via edit replay, capacity, exhaustive interleavings and prefix minima", () => {
  let text = "";
  for (const x of ["a", "b", "-", "c", "-", "-"])
    text = x === "-" ? text.slice(0, -1) : text + x;
  key("stack.undo", text || "Empty");
  key("stack.postfix", 9 / (5 - 2));
  key("stack.brackets", "([]})".indexOf("}"));
  const line: number[] = [];
  for (const n of [7, 4, 8, 0, 6]) {
    if (!n) line.pop();
    else if (line.length < 2) line.push(n);
  }
  key("stack.limit", line.pop()!);
  key(
    "stack.calls",
    Math.max(...["A", "AB", "ABC", "AB", "ABD", "ABDE"].map((s) => s.length)),
  );
  const orders = new Set<string>();
  function visit(todo: string, held: string, out: string) {
    if (todo) visit(todo.slice(1), todo[0] + held, out);
    if (held) visit(todo, held.slice(1), out + held[0]);
    if (out.length === 4) orders.add(out);
  }
  visit("1234", "", "");
  const q = question("stack.order");
  assert.deepEqual(
    q.choices.filter((s) => !orders.has(s)),
    [q.choices[q.key]],
  );
  key("stack.minimum", Math.min(...[8, 3, 3, 6].slice(0, -2)));
  key(
    "stack.path",
    new URL("/../logs/../app/./tmp", "https://example.invalid").pathname,
  );
});
test("queue answers via service rounds, shortest layers, wrap and overflow", () => {
  key("queue.desk", "ABCD".slice(3));
  key("queue.ring", [4, 0, 1, 2].at(-1)!);
  key("queue.breadth", ["S", "AB", "DC"].join("")[3]);
  const times = [3, 1, 2]
    .map((n, i) => ({ id: "ABC"[i], n }))
    .sort((a, b) => a.n - b.n);
  key("queue.cycle", times[1].id);
  const d = ["A", "B"];
  d.unshift("C");
  d.pop();
  key("queue.deque", d.shift()!);
  key("queue.transfer", ["AB", "CD"].join("").length);
  const q: string[] = [];
  for (const v of "ABCD--EF") {
    if (v === "-") q.shift();
    else if (q.length < 3) q.push(v);
  }
  key("queue.overflow", q.join(" "));
  key("queue.distance", Math.min(...["SACZ", "SBZ"].map((x) => x.length - 1)));
});
test("monotonic keys checked with direct searches, spans and accounting", () => {
  key(
    "mono.first",
    [2, 4, 6, 9].find((x) => x > 4)!,
  );
  key("mono.wait", [19, 22, 20, 22, 24].findIndex((x) => x > 22) - 1);
  key("mono.pops", [9, 7, 5, 3, 1].filter((x) => x < 7).length);
  key(
    "mono.span",
    [8, 5, 4, 6, 6].reverse().findIndex((x) => x > 6),
  );
  const a = [7, 1, 7, 3];
  key(
    "mono.pending",
    a
      .flatMap((x, i) => (a.slice(i + 1).every((v) => v <= x) ? [i] : []))
      .join(", "),
  );
  const heights = [2, 4, 6, 4, 5, 1];
  const widths = heights.flatMap((_, i) =>
    heights
      .slice(i)
      .map((_, j) =>
        i <= 2 && i + j >= 2 && Math.min(...heights.slice(i, i + j + 1)) >= 4
          ? j + 1
          : 0,
      ),
  );
  key("mono.bars", Math.max(...widths));
  key("mono.circle", [2, 5, 8].findIndex((x) => x > 6) + 1);
  key("mono.budget", 30 + (30 - 7));
});
test("new frames predict intermediate state including ties and evictions", () => {
  for (let n = 1; n <= 6; n++)
    for (let mask = 0; mask < 3 ** n; mask++) {
      const a = Array.from(
        { length: n },
        (_, i) => Math.floor(mask / 3 ** i) % 3,
      );
      const q = trace("queue", a),
        s = trace("stack", a),
        m = trace("mono", a);
      let kept = "";
      for (let i = 0; i < n; i++) {
        const x = String(a[i]);
        assert.equal(q.steps[i].answer, String(a[Math.max(0, i - 2)]));
        assert.equal(s.steps[i].answer, kept.endsWith(x) ? "Pop" : "Push");
        kept = kept.endsWith(x) ? kept.slice(0, -1) : kept + x;
        const resolved = a
          .slice(0, i)
          .filter((v, j) => v < a[i] && a.slice(j + 1, i).every((y) => y <= v));
        assert.equal(m.steps[i].answer, String(resolved.length));
      }
    }
});
test("two original scenarios per pattern, no diagnostic labels, bounded timing", () => {
  assert.equal(scenarios.length, 16);
  assert.equal(new Set(scenarios.map((s) => s.prompt)).size, 16);
  for (const id of path)
    assert.equal(scenarios.filter((s) => s.id === id).length, 2);
  for (const s of scenarios) {
    assert.ok(!items.some((q) => q.prompt === s.prompt));
    assert.ok(s.example.length > 60);
    for (const p of choices(s)) assert.ok(p[0] && p[1] && p[0] !== p[1]);
    for (const l of Object.values(lessons))
      assert.ok(!s.prompt.toLowerCase().includes(l.name.toLowerCase()));
  }
  assert.deepEqual(
    shuffled(16).sort((a, b) => a - b),
    Array.from(scenarios.keys()),
  );
  const start = { wall: 10, mono: 10 };
  assert.equal(secondsLeft(start, 10, 10, 90000), 90);
  assert.equal(secondsLeft(start, 90009, 11, 90000), 1);
  assert.equal(secondsLeft(start, 1, 90010, 90000), 0);
});
test("all seven supplied subjects have forty complete concept cards", () => {
  assert.equal(subjects.length, 7);
  for (const s of subjects) {
    const list = cards(s);
    assert.equal(list.length, 40);
    for (const c of cards(s)) {
      const alternativesForCard = alternatives(list, c, shuffled(list.length));
      assert.equal(alternativesForCard.length, 39);
      assert.ok(alternativesForCard.every((x) => x.term !== c.term));
      assert.equal(alternativesForCard[0].group, c.group);
    }
    for (const k of ["term", "note", "cue"] as const)
      assert.equal(new Set(list.map((c) => c[k])).size, 40);
    for (const c of list)
      assert.ok(
        c.group && c.term && c.cue.endsWith("?") && c.note.length > 30,
        c.term,
      );
  }
});
test("three independent checks fill today and all 58 skills remain scheduled", () => {
  let s = initial;
  for (const topic of ["stack", "queue", "mono"] as const) {
    const a = openItem(s, { mode: "practice", topic }, topic, 2);
    s = grade(a.state, a.opening, 0, true, 0, 3).state;
  }
  for (const track of Object.keys(tracks) as Track[]) {
    const state = { ...s, track };
    assert.deepEqual(
      new Set(planFor(state, 0, dayMs + 4)),
      new Set(["stack", "mono", "queue"]),
    );
    assert.deepEqual(
      new Set(
        Array.from({ length: 20 }, (_, i) =>
          planFor(state, i + 1, dayMs + 4),
        ).flat(),
      ),
      new Set(topics),
    );
  }
});
