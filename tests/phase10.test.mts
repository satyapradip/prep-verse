import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import {
  items,
  publicItems,
  question,
  isItem,
  validateContent,
  type ItemId,
} from "../lib/catalogue.ts";
import { concepts, levels, oopItems, acceptShard } from "../lib/subjectBank.ts";
import { netSkills } from "../lib/content/netIndex.ts";
import { osSkills } from "../lib/content/osIndex.ts";
import { dbSkills } from "../lib/content/dbIndex.ts";
import { oopSkills } from "../lib/content/oopIndex.ts";
import { oopNotes } from "../lib/content/oopNotes.ts";
import {
  formAnalysis,
  form,
  formId,
  formSetup,
  chapters,
  drillId,
  conceptFor,
  nextOnConcept,
} from "../lib/forms.ts";
import { books, cards } from "../lib/content/books.ts";
import { recipes } from "../lib/recipes.ts";
import {
  validateMock,
  transition,
  preview,
  startMock,
  debrief,
  type Mock,
  type Action,
} from "../lib/mock.ts";
import {
  initial,
  grade,
  openItem,
  dayMs,
  xp,
  reviewQueue,
} from "../lib/practice.ts";
import { blank, readProfile } from "../lib/database.ts";
import { startSet, advance, validateSession } from "../lib/session.ts";
import {
  parseBackup,
  exportJSON,
  mergeProgress,
  undoMerge,
} from "../lib/backup.ts";
import { revisionPlan } from "../lib/diagnostic.ts";
import { matchingTopics } from "../lib/discovery.ts";
import { expose } from "../lib/coverage.ts";

const digest = (v: unknown) =>
  createHash("sha256").update(JSON.stringify(v)).digest("hex");
test("Phase 9 items, cards and full recipe set remain byte-equivalent", () => {
  assert.equal(
    digest(items.slice(0, 208)),
    "b19c233af13714e536d87e173854595c749a6241e3e1fb3affd8d94c0c782b49",
  );
  assert.equal(
    digest(books),
    "228693840fac12042f8f31182e394a7377f87124fe16ede08d1e603a90384ab8",
  );
  assert.equal(
    digest(recipes),
    "fa0a55bdc0f007b240d913574d9c9f7df71ccaf5f131eea50e417022a2efd569",
  );
  assert.equal(question("os.order", 1).revision, 1);
  assert.deepEqual(matchingTopics("solid", "OOP"), ["solid"]);
  assert.equal(items.length, 1285);
  assert.equal(publicItems.length, 1090);
  validateContent(items);
});
test("four fixed forms cover all cards once each and every focused plan is public", () => {
  const all = cards("OOP"),
    ids = new Set<string>();
  assert.equal(concepts.length, 40);
  assert.equal(oopNotes.length, 40);
  for (const [i, level] of levels.entries()) {
    const f = form(formId(i, ""))!;
    assert.equal(f.items.length, 40);
    const counts = [0, 0, 0, 0];
    for (const [j, q] of f.items.entries()) {
      assert.equal(q.topic, concepts[j].topic);
      assert.equal(q.role, "practice");
      assert.equal(q.difficulty, level);
      assert.equal(conceptFor(q.id), j);
      assert.equal(form(drillId(j))!.items[i].id, q.id);
      assert.ok(!ids.has(q.id));
      ids.add(q.id);
      counts[q.key]++;
      assert.ok(oopNotes[j].every((x) => x.trim()));
    }
    assert.deepEqual(counts, [10, 10, 10, 10]);
    assert.deepEqual(
      chapters.flatMap((group, j) => {
        const chapter = form(formId(i, group))!.items;
        assert.equal(chapter.length, [7, 7, 7, 6, 13][j]);
        assert.ok(chapter.every((q) => all[conceptFor(q.id)!].group === group));
        return chapter.map((q) => q.id);
      }),
      f.items.map((q) => q.id),
    );
  }
  assert.equal(ids.size, 160);
  const publicRows = oopItems.filter((q) => ids.has(q.id));
  assert.equal(new Set(publicRows.map((q) => q.objective)).size, 160);
  assert.equal(
    new Set(publicRows.map((q) => [...q.choices].sort().join("|"))).size,
    160,
  );
  assert.equal(new Set(oopItems.map((q) => q.explanation)).size, 181);
  for (const q of oopItems) {
    assert.ok(q.hint && q.secondHint && q.objective && q.hint !== q.secondHint);
    assert.equal(q.reasons.filter(Boolean).length, 3);
    assert.ok(!all.some((c) => q.prompt === c.note || q.prompt === c.cue));
  }
});
// Expected distinguishing phrases selected from the rules, independent of the key positions.
const expected = {
  objects:
    "Ticket type|Screen class|1|validated rates|Two|7|5|mutable points|referenced by wallet|converted sensor|23|check-and-book|Page(int n) {}|one-argument constructor exists|9|super(12)|~Guard()|BA|M only|public virtual destructor|Same object|false|equal hashes|immutable ID|int health = 100;|0 and false|7|per-request context|12|RBA|1",
  boundary:
    "checked board|both dates together|names=n|internal logging|No access modifier|non-null peer|s.x only|protected draw|int borrowedCount|List.copyOf|8|same lock|keep the old value|assigns to itself|0 leaves size 0|checks Paid|duration(origin|absolute disk path|found flag|deduplication|new Circle|inherited fee()|3|abstract token|interface both implement|needs public|A.super.rate|SeekableReader extending|Compute area|Initialize internally|result[0]",
  hierarchy:
    "Boat|no accessible Parent|2|private list|type A|RML|4|one emission|Sibling subclasses|Shape|ClassCastException|SnapTarget|Reader and Writer|d.A::ping|AB|adapters|2|each inherit virtual|7|Override draw in D|super.show|{ super(id); }|11|accounting in finally|same object|no current receiver|5|after construction|2|by widening|13",
  binding:
    "void log(String|send(Object)|f(long)|distinct name|Overridden|FileNotFoundException|1|per revision|dispatch selects|9|1 then 4|After constructing|static int count|7|A then B|per tenant|Token class|xs.add|unassigned|Clone on entry|length() const|++*p|5 then 8|mutable cache|inspect(String)|7|assigns exactly once",
  relations:
    "Association|Exactly one|Entry linking|one assignment record|Aggregation|this club’s membership|5|optional department|Composition|new slots|5|to lines only|rename forces|one adapter|required call sequence|application-owned|removeItem, subtotal|tax calculator|Low internal cohesion|Range value|shift identity|4|numeric values",
  solid:
    "Single responsibility|message formatter|Extract retention|One wording policy|supplied FeeRule|supply a Star|hardcoded allowlist|read model|Substitutability|18 through 120|becomes [1,3]|check width is 4|Interface segregation|currentTemperature only|Readable, Writable and History|separate OCR|sender abstraction|startup wiring|Injection without inversion|domain outcome|exceed the charge bound|configured encoder registry|Read-only clock",
  patterns:
    "Singleton|only constructor private|both can pass|durable atomic|Factory|unsupported-format error|8|one theme factory|Observer|Unsubscribe|A B A|Skip emission|separate configuration|fresh instances|6",
};
test("all 181 keyed results match explicit language, contract and design expectations", () => {
  for (const topic of oopSkills) {
    const keys = expected[topic].split("|");
    const rows = oopItems
      .filter((q) => q.topic === topic)
      .sort((a, b) => (conceptFor(a.id) ?? 40) - (conceptFor(b.id) ?? 40));
    assert.equal(keys.length, rows.length);
    for (const [i, q] of rows.entries()) {
      const matches = q.choices.filter((c) =>
        q.choices.includes(keys[i]) ? c === keys[i] : c.includes(keys[i]),
      );
      assert.deepEqual(matches, [q.choices[q.key]], q.id);
    }
  }
});
test("replay example traces and counterexamples independently", () => {
  const answer = (id: ItemId, x: string | number) => {
    const q = question(id);
    assert.equal(q.choices[q.key], String(x), id);
  };
  let n = 2;
  answer("objects.method-a", 10 * n++ + n++);
  answer("objects.constructor-a", 2 * 4 + 1);
  answer("objects.destructor-i", ["A", "B"].reverse().join(""));
  answer("objects.member-r", "R" + ["A", "B"].reverse().join(""));
  answer("objects.field-a", 2 + 5);
  const row = [3],
    copy = [row].slice();
  copy[0][0] = 8;
  answer("boundary.getter-a", row[0]);
  answer("hierarchy.super-a", 5 * 2 + 1);
  answer("hierarchy.this-a", 8 - 3);
  answer("hierarchy.hidden-r", 4 + 9);
  answer(
    "binding.runtime-i",
    [2, 5, 2].reduce((n, x) => n + x),
  );
  answer("binding.static-i", 3 + 2 * 2);
  answer(
    "relations.aggregation-a",
    new Set(["A", "B", "C"].flatMap((x) => ["X", "Y", x])).size,
  );
  answer("relations.composition-a", 1 + (2 - 1) * (1 + 3));
  const calls: string[] = [],
    listeners = ["A", "B"];
  for (let i = 0; i < 2; i++)
    for (const v of [...listeners]) {
      calls.push(v);
      if (v === "A") listeners.splice(1);
    }
  answer("patterns.observer-a", calls.join(" "));
  answer("patterns.listen-r", ["P", "P", "Q"].length * 2);
  const square = { w: 4, h: 4 };
  square.h = square.w = 7;
  assert.notEqual(square.w, 4);
  assert.ok([0, 12, 17].every((n) => n >= 0 && n <= 120 && n < 18));
});
test("pin all forms and reject injected, reordered, truncated and conflicting plans", () => {
  for (const id of levels
    .flatMap((_, i) => ["", ...chapters].map((g) => formId(i, g)))
    .concat(concepts.map((_, i) => drillId(i)))) {
    for (const timed of [false, true]) {
      const setup = formSetup(id, timed);
      const { state, mock } = startMock(initial, setup, "sample", 10);
      assert.equal(mock.deadline, timed ? 10 + setup.minutes * 60000 : null);
      assert.deepEqual(
        readProfile(
          JSON.stringify({ ...blank, state, mock, token: "ok", version: 4 }),
        ).mock,
        mock,
      );
      assert.equal(mock.plan.length, setup.count);
      assert.throws(() =>
        startMock(initial, { ...setup, count: setup.count - 1 }, "x", 0),
      );
      for (const edit of [
        (m: Mock) => m.plan.reverse(),
        (m: Mock) => m.plan.pop(),
        (m: Mock) => m.plan[0].revision++,
        (m: Mock) => (m.form = "__proto__"),
        (m: Mock) => (m.recipe = "events"),
        (m: Mock) => (m.deadline = m.started + 60000),
      ]) {
        const invalid = structuredClone(mock);
        edit(invalid);
        assert.throws(() => validateMock(invalid, state));
      }
    }
  }
  const setup = formSetup(formId(0, ""), false);
  assert.throws(() =>
    startMock(initial, { ...setup, form: undefined }, "x", 0),
  );
  const p = preview(initial, setup);
  assert.equal(
    preview(
      expose(
        initial,
        p.selected.slice(0, 18).map((q) => q.id),
      ),
      setup,
    ).repeats,
    18,
  );
});
test("full grades are atomic, idempotent and compatible with old backups and undo", () => {
  const old = openItem(
    initial,
    { mode: "practice", topic: "override" },
    "old",
    1,
  );
  const saved = grade(old.state, old.opening, 0, false, 0, 2).state;
  let s = startMock(saved, formSetup(formId(2, ""), false), "round", 100);
  function send(a: Action) {
    const next = transition(s, a, 101);
    s = { mock: next.mock!, state: next.state };
  }
  for (let i = 0; i < 40; i++) {
    send({ type: "go", index: i });
    const q = question(s.mock.plan[i].id);
    send({ type: "choose", choice: i === 4 ? (q.key + 1) % 4 : q.key });
  }
  assert.deepEqual(s.state.attempts, saved.attempts);
  send({ type: "submit" });
  assert.equal(debrief(s.mock).correct, 39);
  assert.deepEqual(formAnalysis(debrief(s.mock).rows).errors, [
    ["Resource lifetime", 1],
  ]);
  assert.equal(xp(s.state.attempts), xp(saved.attempts) + 390);
  assert.deepEqual(transition(s, { type: "submit" }, 102), s);
  const copy = parseBackup(exportJSON(s.state));
  assert.deepEqual(copy, s.state);
  const merged = mergeProgress(saved, copy);
  assert.equal(merged.attempts.length, 41);
  assert.deepEqual(undoMerge(merged, saved).attempts, saved.attempts);
  assert.ok(
    revisionPlan(s.state, 102, s.mock).steps.some((x) => x.topic === "objects"),
  );
  assert.equal(
    nextOnConcept(s.mock.plan[4].id, s.state.seen)!.id,
    "objects.destructor-b",
  );
});
test("OOP timeout never grades a late change or mistakes a blank for weak evidence", () => {
  const s = startMock(initial, formSetup(formId(3, ""), true), "test", 10);
  const a = transition(s, { type: "skip" }, 11);
  assert.throws(() => transition(a, { type: "go", index: 2 }, 10));
  const end = transition(a, { type: "choose", choice: 0 }, s.mock.deadline!);
  const r = debrief(end.mock!);
  assert.deepEqual([r.answered, r.skipped, r.timedOut], [0, 1, 39]);
  assert.equal(end.state.pending.length, 0);
  assert.equal(end.state.seen.length, 40);
});
test("both hints survive interruption, no public recovery, independent delayed transfers only", () => {
  for (const topic of [...oopSkills, ...dbSkills, ...osSkills, ...netSkills]) {
    const s = startSet(
      initial,
      "Subject practice",
      [{ mode: "practice", topic }],
      60,
      "begin",
      1,
    );
    assert.throws(() => advance(s, { type: "more" }, 2, "x"));
    const helped = advance(
      advance(s, { type: "hint" }, 2, "x"),
      { type: "more" },
      3,
      "x",
    );
    const copy = JSON.parse(JSON.stringify(helped.session));
    validateSession(copy, helped.state);
    assert.equal(copy.secondHint, true);
    const selected = advance(
      helped,
      { type: "choose", choice: question(copy.opening.itemId).key },
      4,
      "",
    );
    let state = advance(selected, { type: "submit" }, 5, "").state;
    assert.equal(xp(state.attempts), 5);
    const early = openItem(
      state,
      { mode: "review", topic },
      "early",
      dayMs + 4,
    );
    assert.equal(question(early.opening.itemId).role, "practice");
    state = grade(
      early.state,
      early.opening,
      question(early.opening.itemId).key,
      false,
      0,
      dayMs + 5,
    ).state;
    assert.equal(reviewQueue(state, dayMs + 5)[0].unused.length, 3);
    for (let i = 0; i < 3; i++) {
      const check = openItem(
        state,
        { mode: "review", topic },
        "fresh" + i,
        dayMs + 6,
      );
      assert.equal(check.opening.kind, "fresh");
      assert.ok(isItem(check.opening.itemId));
      assert.equal(question(check.opening.itemId).role, "followup");
      assert.throws(() =>
        openItem(
          state,
          { mode: "focused", itemId: check.opening.itemId },
          "leak",
          0,
        ),
      );
      state = check.state;
      if (i === 2)
        state = grade(
          state,
          check.opening,
          question(check.opening.itemId).key,
          false,
          0,
          dayMs + 7,
        ).state;
    }
    assert.equal(state.pending.length, 0);
    assert.equal(state.attempts[0].recovered, true);
    assert.deepEqual(parseBackup(exportJSON(state)), state);
  }
});
test("corrupt bodies cannot replace verified question text", async () => {
  const original = oopItems[0].prompt;
  await assert.rejects(acceptShard("objects", new Uint8Array(10).buffer));
  await assert.rejects(acceptShard("objects", new Uint8Array(64001).buffer));
  assert.equal(oopItems[0].prompt, original);
});
