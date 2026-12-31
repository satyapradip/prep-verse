import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { path, trace, lessons } from "../lib/traces.ts";
import { interviews, secondsLeft } from "../lib/rehearsal.ts";
import { recipes } from "../lib/recipes.ts";
import { items, question, topics, type ItemId } from "../lib/catalogue.ts";
import {
  initial,
  grade,
  openItem,
  planFor,
  dayMs,
  tracks,
  reviewQueue,
  xp,
  type Track,
} from "../lib/practice.ts";
import {
  parseBackup,
  exportJSON,
  mergeProgress,
  undoMerge,
} from "../lib/backup.ts";
import { matchingTopics, recommend } from "../lib/discovery.ts";
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
const slices = <T,>(a: T[]) =>
  a.flatMap((_, i) => a.slice(i).map((_, j) => a.slice(i, i + j + 1)));
const count = (s: string, x: string) =>
  Array.from(s).filter((c) => c === x).length;
function keys(expected: Partial<Record<ItemId, string | number>>) {
  for (const [id, value] of Object.entries(expected)) {
    const q = question(id as ItemId);
    assert.equal(q.choices[q.key], String(value), id);
  }
  assert.equal(Object.keys(expected).length, 8);
}
test("frequency fixtures use paired positions, deficits, counts and parity", () => {
  const scans = "ABBACBA",
    a = [4, 2, 4, 4, 6],
    hand = "EVLEV";
  const left = "XXYZZZZ",
    right = "XXXYY";
  keys({
    "frequency.repeat": Array.from(scans).find(
      (x, i) => count(scans.slice(0, i + 1), x) === 3,
    )!,
    "frequency.stock": sum(
      ["L", "E", "V"].map((x) =>
        Math.max(0, count("LEVEL", x) - count(hand, x)),
      ),
    ),
    "frequency.pairs": a.flatMap((v, i) =>
      a.slice(i + 1).filter((w) => v + w === 8),
    ).length,
    "frequency.remove": [3 - 1, 2 - 2, 1].filter(Boolean).length,
    "frequency.unique": Array.from("seneos").findIndex(
      (x) => count("seneos", x) === 1,
    ),
    "frequency.delete":
      7 - Math.max(...Array.from("7971975", (x) => count("7971975", x))),
    "frequency.mirror":
      Array.from(new Set("abacbda")).filter((x) => count("abacbda", x) % 2)
        .length - 1,
    "frequency.merge": sum(Array.from(left, (x) => count(right, x))),
  });
});
test("window keys agree with exhaustive slices including the signed counterexample", () => {
  const candidates = [
    [2, 3],
    [6, 5],
    [7, -2],
    [4, 2],
  ];
  const fail = candidates.filter((a) => {
    let s = 0,
      i = 0;
    for (const x of a) {
      s += x;
      while (s > 5) s -= a[i++];
      if (s === 5) return false;
    }
    return slices(a).some((w) => sum(w) === 5);
  });
  assert.deepEqual(fail, [[7, -2]]);
  keys({
    "window.shift": sum([8, 1, 3, 6, 5].slice(1, 4)),
    "window.loss": Math.max(
      ...slices([-7, -2, -3, -4])
        .filter((w) => w.length === 2)
        .map(sum),
    ),
    "window.starts": slices(Array.from({ length: 12 })).filter(
      (w) => w.length === 5,
    ).length,
    "window.noise": Math.max(
      ...slices([1, 1, 0, 1, 1, 0, 1])
        .filter((w) => w.length - sum(w) <= 1)
        .map((w) => w.length),
    ),
    "window.signed": "[" + fail[0].join(", ") + "]",
    "window.quota": Math.min(
      ...slices([2, 4, 7, 1])
        .filter((w) => sum(w) >= 11)
        .map((w) => w.length),
    ),
    "window.distinct": slices(Array.from("ABCABAB")).filter(
      (w) => w.length === 3 && new Set(w).size === 3,
    ).length,
    "window.repair": 11 * 4 - (9 * 4 - 14),
  });
});
test("prefix keys against direct summation, edits and circular indexing", () => {
  const totals = (a: number[]) =>
    Array.from({ length: a.length + 1 }, (_, i) => sum(a.slice(0, i)));
  const q = [3, 8, -3, 7, 5],
    r = [2, 8, -6, 5],
    ring = [6, 2, 3, 4, 4],
    split = [4, 0, -2, 2, 4];
  assert.deepEqual(totals(q), [0, 3, 11, 8, 15, 20]);
  assert.deepEqual(totals(r), [0, 2, 10, 4, 9]);
  assert.deepEqual(totals(ring), [0, 6, 8, 11, 15, 19]);
  keys({
    "prefix.boundary": sum([6, -4, 5, 9].slice(0, 3)),
    "prefix.query": sum(q.slice(1, 4)),
    "prefix.recover": r[2],
    "prefix.edit": totals([0, 0, 0, 0, 3, 0]).filter(Boolean).length,
    "prefix.balance": slices([2, -2, 0, 3]).filter((w) => sum(w) === 0).length,
    "prefix.threshold": [0, 4, 9, 9, 13, 18].findIndex((x) => x >= 18 / 2),
    "prefix.split": split
      .slice(1)
      .filter((_, j) => sum(split.slice(0, j + 1)) === sum(split.slice(j + 1)))
      .length,
    "prefix.wrap": sum([3, 4, 5].map((i) => ring[i % 5])),
  });
});
test("all eight traces agree with independent references for 3906 arrays plus examples", () => {
  function reduced(a: number[]): number[] {
    const i = a.findIndex((x, k) => x === a[k + 1]);
    return i < 0 ? a : reduced([...a.slice(0, i), ...a.slice(i + 2)]);
  }
  let checked = 0;
  function verify(a: number[]) {
    const s = a.slice().sort((a, b) => a - b);
    const results = {
      dsa: s.filter((v) => v < 5).length,
      pointers: s.some((x, i) => s.slice(i + 1).includes(10 - x)),
      frequency: new Set(a).size,
      window:
        a.length < 2 ? null : Math.max(...a.slice(1).map((v, i) => a[i] + v)),
      prefix: sum(a.slice(1, 4)),
      stack: reduced(a).length,
      queue: a.slice(-3)[0] ?? null,
      mono: a.filter((x, i) => a.slice(i + 1).some((y) => y > x)).length,
    };
    for (const id of path) {
      const data = id === "dsa" || id === "pointers" ? s : a;
      const { steps, value } = trace(id, data);
      assert.equal(value, results[id]);
      assert.ok(steps.length <= a.length + 1);
      for (const [i, f] of steps.entries()) {
        assert.notEqual(f.answer, f.alternative);
        assert.ok(f.active.every((j) => j >= 0 && j < a.length));
        if (id === "frequency")
          assert.equal(
            Number(f.answer),
            a.slice(0, i + 1).filter((v) => v === a[i]).length,
          );
        if (id === "window")
          assert.equal(Number(f.answer), sum(a.slice(i, i + 2)));
        if (id === "prefix")
          assert.equal(
            Number(f.answer),
            i < a.length ? sum(a.slice(0, i + 1)) : results.prefix,
          );
        if (id === "dsa")
          assert.equal(
            f.answer,
            s[f.active[0]] >= 5
              ? "high → " + f.active[0]
              : "low → " + (f.active[0] + 1),
          );
        if (id === "pointers") {
          const t = sum(f.active.map((j) => s[j]));
          assert.equal(
            f.answer,
            t === 10
              ? "Return true"
              : t < 10
                ? "Advance left"
                : "Retreat right",
          );
        }
      }
    }
  }
  function visit(a: number[]) {
    verify(a);
    checked++;
    if (a.length < 5) for (const n of [-2, 0, 4, 5, 6]) visit([...a, n]);
  }
  visit([]);
  assert.equal(checked, 3906);
  for (const id of path) {
    verify(lessons[id].sample);
    verify(lessons[id].edge);
    assert.equal(interviews[id].hints.length, 2);
    assert.throws(() => trace(id, Array(9).fill(1)));
    for (const x of [NaN, 1.5, 100, -100, Infinity])
      assert.throws(() => trace(id, [x]));
  }
  verify([-99, 99, 4, 5, 6, 0, 3, 3]);
  assert.throws(() => trace("dsa", [1, -1]));
  assert.throws(() => trace("frequency", Array(4)));
  assert.throws(() => trace("pointers", [5, 4]));
});
test("issued recipe definitions and all earlier prompts remain unchanged", () => {
  assert.equal(
    createHash("sha256")
      .update(
        JSON.stringify(Object.fromEntries(Object.entries(recipes).slice(0, 8))),
      )
      .digest("hex"),
    "4436907bf6bbefc0ddc15ac3fad49eca21f7904796228379e563e06231cb6079",
  );
  assert.equal(items.slice(160, 184).length, 24);
  assert.deepEqual(matchingTopics("hashmap", "DSA"), ["frequency"]);
  assert.deepEqual(matchingTopics("rolling sum", ""), ["window"]);
  assert.deepEqual(matchingTopics("cumulative", ""), ["prefix"]);
});
test("every rolling twenty-two-day base covers all 65 skills, with today free for due work", () => {
  const first = openItem(
    initial,
    { topic: "prefix", mode: "practice" },
    "a",
    1,
  );
  const state = grade(first.state, first.opening, 0, false, 0, 2).state;
  for (const track of Object.keys(tracks) as Track[])
    for (let start = 1; start <= topics.length; start++) {
      const s = { ...state, track };
      assert.equal(planFor(s, 0, start * dayMs + 3)[0], "prefix");
      const mix = Array.from({ length: 22 }, (_, i) =>
        planFor(s, i + 1, start * dayMs + 3),
      );
      assert.ok(mix.every((list) => new Set(list).size === 3));
      assert.deepEqual(new Set(mix.flat()), new Set(topics));
    }
});
test("new skills transfer through backup, fresh recovery, undo and history recommendations", () => {
  for (const topic of [
    "window",
    "frequency",
    "prefix",
    "stack",
    "queue",
    "mono",
  ] as const) {
    const first = openItem(initial, { topic, mode: "practice" }, "a", 1);
    const state = grade(
      first.state,
      first.opening,
      question(first.opening.itemId).key,
      true,
      0,
      2,
    ).state;
    const copy = mergeProgress(initial, parseBackup(exportJSON(state)));
    assert.equal(recommend(copy, path)?.topic, topic);
    assert.equal(reviewQueue(copy, dayMs + 1)[0].due, false);
    const check = openItem(copy, { topic, mode: "review" }, "b", 2 + dayMs);
    assert.equal(check.opening.kind, "fresh");
    const end = grade(
      check.state,
      check.opening,
      question(check.opening.itemId).key,
      false,
      0,
      3 + dayMs,
    );
    assert.ok(end.attempt.recovered);
    assert.equal(xp(end.state.attempts), 15);
    assert.deepEqual(undoMerge(end.state, initial).seen, end.state.seen);
  }
});
test("rehearsal timer honours the earlier of wall and monotonic limits", () => {
  const start = { wall: 1000000, mono: 20 };
  assert.equal(secondsLeft(start, 1000000, 20), 300);
  assert.equal(secondsLeft(start, 0, 60020), 240);
  assert.equal(secondsLeft(start, 1299999, 100), 1);
  assert.equal(secondsLeft(start, 1300000, 20), 0);
  assert.equal(secondsLeft(start, 0, 300020), 0);
});
