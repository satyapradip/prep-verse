import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";

import { pyItems, pyConcepts, levels } from "../lib/subjectBank.ts";
import { pySkills, pyShards } from "../lib/content/pythonIndex.ts";
import { pyNotes } from "../lib/content/pythonNotes.ts";
import { cards } from "../lib/content/books.ts";
import {
  form,
  formSetup,
  formId,
  drillId,
  subjectFor,
  conceptFor,
  nextOnConcept,
  formAnalysis,
} from "../lib/forms.ts";
import {
  items,
  publicItems,
  question,
  validateContent,
} from "../lib/catalogue.ts";
import {
  transition,
  debrief,
  startMock,
  validateMock,
  type Action,
} from "../lib/mock.ts";
import {
  dayMs,
  grade,
  initial,
  openItem,
  reviewQueue,
  xp,
} from "../lib/practice.ts";
import {
  exportJSON,
  mergeProgress,
  parseBackup,
  undoMerge,
} from "../lib/backup.ts";
import { revisionPlan } from "../lib/diagnostic.ts";
import { readProfile, blank } from "../lib/database.ts";

const all = cards("Python");
const groups = [...new Set(all.map((c) => c.group))];
test("preserve all Phase 14 descriptors and content, including the active legacy revision", () => {
  assert.equal(
    createHash("sha256")
      .update(JSON.stringify(items.slice(0, 1104)))
      .digest("hex"),
    "ebdfc7ac7670199163b10583631515f6bf7b80384d2fe9049b33606c29df8a21",
  );
  validateContent(items);
  assert.deepEqual(
    [items.length, publicItems.length, pyItems.length, pyNotes.length],
    [1285, 1090, 181, 40],
  );
  assert.equal(new Set(pyItems.map((q) => q.explanation)).size, 181);
  assert.equal(new Set(pyItems.map((q) => q.prompt)).size, 181);
  for (const q of pyItems) {
    assert.ok(q.objective && q.hint && q.secondHint && q.hint !== q.secondHint);
    assert.equal(q.reasons.filter(Boolean).length, 3);
    assert.ok(!all.some((c) => q.prompt === c.cue || q.prompt === c.note));
    assert.equal(q.revision, 1);
    if (q.role === "followup")
      assert.ok(
        !publicItems.some((p) => p.id === q.id) &&
          conceptFor(q.id) === undefined,
      );
  }
});

// Content checks in concept order, independent of the option rotation.
// All answers require an exact match.
const expected = {
  syntax:
    "done|IndentationError|0|16|str|7 9|UnboundLocalError|4 8 4|-9|(-3, 1)|True 5|last|[8, 5, 2]|clear|2|3|None|6 10|15|x123|(6, 8)|page(2, size=5)|TypeError|main tag|new|3|[0, 9]",
  sequences:
    "3|[9, 5]|ValueError|n(n-1)/2|(5,)|[4, 5]|True|([1, 2],)|a & b|frozenset({2, 4})|[2]|3|9 0|acb|2 1|Both values reference one list|[1, 9]|cd|['a1', 'b1', 'b2']|9 4|7|[1, 3, 4]|7",
  pyobjects:
    "5|TypeError|7|True 2|C.ping(c, 4)|TypeError|4|7|__len__|False|TypeError|right|base|C|bca|TypeError|Invoice itself|Child|1 1|C!|@staticmethod|abab|TypeError|12|order.total|AttributeError|self._age = n|6|AttributeError|1 0|TypeError",
  iterables:
    "b|end|[(0, 1), (2, 3)]|[2] 5|ready|[2, 4]|2 12|[3, 6]|f = audit(f)|ping|8|wrapped.__wrapped__ is original|The result of __enter__|ABba|ok|A only|12|fig|[2, 2, 2]|[4, 2, 7, 3]|map(str, nums)|[2, '0']|5|ValueError|8 0|closed|[3, 4, 5]",
  pyfiles:
    "skip|SF|KeyError|NameError|class SoldOut(Exception): pass|(4, 'date')|__cause__|Retained as context but hidden in normal display|a|2|ababc|x with FileExistsError handling|None|3|{'2': ['a', 'b']}|ValueError|UnicodeDecodeError|KeyError|?",
  modules:
    "from math import sqrt|load|2 7|shop.rates|python -m venv .venv|PY -m pip list|sys.prefix != sys.base_prefix|Recreate the venv and restore pinned dependencies|sys.argv[1]|sage|3|It can double-count shared objects and miss descendants|1 0|[2, 3, 4]|None [] 1|0 -2|abXY|6|[('a', 2), ('b', 1), ('a', 1)]|990|2|-1 86399|True|8 6|Rename the local module and restart|[5, 7, 9]|TypeError",
  pyruntime:
    'At most one|Independent blocking socket reads|Workers perform native calculations outside the GIL|sys._is_gil_enabled()|worker.start()|11|Use one shared lock around both steps|condition.wait_for(lambda: bool(items))|ProcessPoolExecutor|[4]|Guard startup with if __name__ == "__main__"|216 ms|A coroutine object|await asyncio.to_thread(read_log)|[3, 8]|Put release in finally without returning from it|Note|The call itself typically adds a reference|weakref.WeakValueDictionary|That count need not track real ownership|Cyclic garbage collection|D|Automatic cyclic collection|The bound callback strongly references obj|threading.Event|8|The cache retains self in argument keys',
};
for (const topic of pySkills)
  test("answer reasoning anchors · " + topic, () => {
    const { concepts, reviews } = pyShards[topic];
    const slugs = [
      ...concepts.flatMap((c) => [..."biap"].map((l) => c + "-" + l)),
      ...reviews,
    ];
    const keys = expected[topic].split("|");
    assert.equal(slugs.length, keys.length);
    slugs.forEach((slug, i) => {
      const q = question(`${topic}.${slug}`);
      const check = keys[i];
      assert.deepEqual(
        q.choices.map((x, k) => (x === check ? k : -1)).filter((k) => k >= 0),
        [q.key],
        q.id + " " + check,
      );
      assert.equal(q.role, i < slugs.length - 3 ? "practice" : "followup");
    });
  });
test("four distinct 40-question forms, 28 chapter forms, 40 topic ladders and 40 note links", () => {
  const ids = new Set<string>();
  assert.equal(pyConcepts.length, 40);
  for (const [i, l] of levels.entries()) {
    const full = form(formId(i, "", "Python"))!.items;
    assert.deepEqual(
      groups.flatMap((group) => form(formId(i, group, "Python"))!.items),
      full,
    );
    assert.deepEqual(
      groups.map((group) => form(formId(i, group, "Python"))!.items.length),
      [6, 5, 7, 6, 4, 6, 6],
    );
    for (let k = 0; k < 4; k++)
      assert.equal(full.filter((q) => q.key === k).length, 10);
    full.forEach((q, j) => {
      ids.add(q.id);
      assert.equal(q.topic, pySkills[groups.indexOf(all[j].group)]);
      assert.equal(q.difficulty, l);
      assert.equal(subjectFor(q.id), "Python");
      assert.equal(conceptFor(q.id), j);
      assert.equal(form(drillId(j, "Python"))!.items[i], q);
      assert.ok(pyNotes[j].every((x) => x.trim()));
      assert.equal(q.role, "practice");
    });
  }
  assert.equal(ids.size, 160);
});
test("pin scoped plans through recovery, reject foreign subjects, reserve injection and clock tampering", () => {
  const ids = [
    ...levels.flatMap((_, i) =>
      ["", ...groups].map((g) => formId(i, g, "Python")),
    ),
    ...all.map((_, i) => drillId(i, "Python")),
  ];
  assert.equal(new Set(ids).size, 72);
  for (const id of ids)
    for (const timed of [true, false]) {
      const config = formSetup(id, timed);
      const { mock, state } = startMock(initial, config, "exam", 123);
      assert.equal(mock.deadline, timed ? 123 + config.minutes * 60000 : null);
      assert.deepEqual(
        readProfile(
          JSON.stringify({ ...blank, state, mock, token: "ok", version: 4 }),
        ).mock,
        mock,
      );
      assert.throws(() =>
        startMock(initial, { ...config, subjects: ["OOP"] }, "bad", 123),
      );
      assert.throws(() =>
        validateMock({ ...mock, plan: mock.plan.toReversed() }, state),
      );
      assert.throws(() => validateMock({ ...mock, deadline: 124 }, state));
      assert.throws(() =>
        validateMock({ ...mock, form: id.replace("python", "oop") }, state),
      );
      const changed = structuredClone(mock);
      changed.plan[0].id = "syntax.scope-r";
      assert.throws(() => validateMock(changed, state));
    }
});
test("exhausted Python transfers stay pending and cannot be cleared by public practice", () => {
  for (const topic of pySkills) {
    const { state, opening } = openItem(
      initial,
      { mode: "practice", topic },
      "first",
      1,
    );
    let learner = grade(
      state,
      opening,
      question(opening.itemId).key,
      true,
      0,
      2,
    ).state;
    for (let i = 0; i < 3; i++) {
      const check = openItem(
        learner,
        { mode: "review", topic },
        "check" + i,
        dayMs + 3,
      );
      assert.equal(check.opening.kind, "fresh");
      assert.equal(question(check.opening.itemId).role, "followup");
      if (i === 0) {
        assert.equal(reviewQueue(learner, dayMs + 1)[0].due, false);
        const correct = question(check.opening.itemId).key;
        const helped = grade(
          check.state,
          check.opening,
          correct,
          true,
          0,
          dayMs + 4,
        );
        assert.equal(helped.attempt.recovered, false);
        assert.equal(reviewQueue(helped.state, dayMs + 5)[0].due, false);
        const independent = grade(
          check.state,
          check.opening,
          correct,
          false,
          0,
          dayMs + 4,
        );
        assert.equal(independent.attempt.recovered, true);
        assert.equal(independent.state.pending.length, 0);
      }
      learner = check.state;
    }
    assert.equal(reviewQueue(learner, dayMs + 4)[0].unused.length, 0);
    const next = openItem(
      learner,
      { mode: "review", topic },
      "fallback",
      dayMs + 5,
    );
    const q = question(next.opening.itemId);
    assert.equal(q.role, "practice");
    const result = grade(next.state, next.opening, q.key, false, 0, dayMs + 6);
    assert.equal(result.attempt.recovered, false);
    assert.deepEqual(result.state.pending, learner.pending);
  }
});
test("graded evidence, unseen alternate, revision plan, backup restore and exact-once grade", () => {
  let s = startMock(
    initial,
    formSetup(formId(3, "", "Python"), true),
    "pro",
    1,
  );
  const send = (action: Action) => {
    const n = transition(s, action, 5);
    s = { mock: n.mock!, state: n.state };
  };
  for (let i = 0; i < 40; i++) {
    send({ type: "go", index: i });
    const q = question(s.mock.plan[i].id);
    send({ type: "choose", choice: i === 13 ? (q.key + 1) % 4 : q.key });
  }
  assert.equal(s.state.attempts.length, 0);
  send({ type: "submit" });
  const r = debrief(s.mock);
  assert.equal(r.correct, 39);
  assert.equal(r.target, "pyobjects");
  assert.deepEqual(formAnalysis(r.rows).errors, [["Special methods", 1]]);
  assert.equal(
    nextOnConcept(s.mock.plan[13].id, s.state.seen)?.id,
    "pyobjects.dunder-b",
  );
  assert.equal(xp(s.state.attempts), 390);
  assert.deepEqual(transition(s, { type: "submit" }, 6), s);
  assert.ok(
    revisionPlan(s.state, 6, s.mock).steps.some((x) => x.topic === "pyobjects"),
  );
  const restored = parseBackup(exportJSON(s.state));
  assert.deepEqual(restored, s.state);
  const merged = mergeProgress(initial, restored);
  assert.equal(merged.attempts.length, 40);
  assert.deepEqual(undoMerge(merged, initial).attempts, []);
  const empty = startMock(
    initial,
    formSetup(formId(0, "", "Python"), true),
    "late",
    9,
  );
  const expired = transition(
    empty,
    { type: "choose", choice: 0 },
    empty.mock.deadline!,
  );
  assert.equal(expired.state.pending.length, 0);
  assert.equal(debrief(expired.mock!).timedOut, 40);
});
