import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";

import { javaItems, javaConcepts, levels } from "../lib/subjectBank.ts";
import { javaSkills, javaShards } from "../lib/content/javaIndex.ts";
import { javaNotes } from "../lib/content/javaNotes.ts";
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

const all = cards("Java");
const groups = [...new Set(all.map((c) => c.group))];
test("preserve all Phase 13 descriptors and content, including the active legacy revision", () => {
  assert.equal(
    createHash("sha256")
      .update(JSON.stringify(items.slice(0, 923)))
      .digest("hex"),
    "cc98f14c56f61f469605e531fce529e440b6b2a835864598d1f24fed3623d6ff",
  );
  validateContent(items);
  assert.deepEqual(
    [items.length, publicItems.length, javaItems.length, javaNotes.length],
    [1285, 1090, 181, 40],
  );
  assert.equal(new Set(javaItems.map((q) => q.explanation)).size, 181);
  assert.equal(new Set(javaItems.map((q) => q.prompt)).size, 181);
  for (const q of javaItems) {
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
// Numeric and short keys require an exact match.
const expected = {
  jcore:
    "javac|JVM and required libraries|--release 17|NoClassDefFoundError|Two false values|may be unassigned|b += 1;|true|-2|0|(long)n * n|[10, 8]|continue|5|6|broader pattern|2|4|4|true false|StringBuilder|sie|zero char|Lock the buffer|2|5x45|3",
  jtypes:
    "6|2|9|0|LIMIT is final|I.size()|return A.super.rank|non-sealed|super(3)|Declare Mid abstract|Implement cost|public void load() {}|p.Reader|java.sql.Date date;|peer.x|exports lib.internal to client|Integer.parseInt|17|false|4294967295|Boxing int|NullPointerException|pick(long)|NullPointerException|Number n=|ArrayStoreException|o.new Page",
  failure:
    "InterruptedException|throws IOException|No compatible|throws IOException|ArrayIndexOutOfBoundsException|NumberFormatException|Infinity|The AssertionError|finally|2|Close y then x|X with suppressed B then A|throw new IllegalArgumentException|call yields 7|NullPointerException|Y without|Exception|super(m,t)|Catch Expired before|generic class cannot|Compilation fails|Only a closes|0",
  containers:
    'ArrayList|[1, 1]|n(n-1)/2|[2, 4, 6, 8]|addFirst(t)|B|enhanced for|removeFirst()|TreeSet<Integer>|2|2|priority then ID|2|containsKey|unspecified|Absent|ceilingKey|2, 3, 4|2|IllegalArgumentException|put("x",null)|m.merge(|tolerates concurrent|debit before|peek()|1|offer(item)|unique increasing|name Comparator|a precedes b|reverse the sign|points.reversed().then|[1, 4]|c=1, v=2|out.add(4);',
  workers:
    "NEW|TIMED_WAITING|BLOCKED|false|public void run|true|IllegalThreadStateException|Main reads 9|receiver object|each locks|owner enters|while(empty()) m.wait|volatile|1 or 2|Only 42|0 or 42|submit(callable)|process accepted|ExecutionException|queued child|finally after|Skip protected|1|Untimed tryLock|three signals|CancellationException|IllegalMonitorStateException",
  pipeline:
    "17|effectively final|duplicates an enclosing|return compute|Predicate<String>|only read|text defines|25|2|[1]|list.stream|reduce(0,Integer::sum)|false|orElseGet|no|flatMap|Integer::parseInt|true|s.substring(i)|NullPointerException at binding|Returns false|3|lacks a target",
  retention:
    "stack frame|4|returned reference|eliminate unobservable|strong path|Both can become|no specific reclamation|reachabilityFence|Reachable objects|Compaction|Old-to-young|live target|Unregister|byte budget|copied primitive|through its value|StackOverflowError|null|remove() in the task",
};
for (const topic of javaSkills)
  test("answer reasoning anchors · " + topic, () => {
    const { concepts, reviews } = javaShards[topic];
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
        q.choices
          .map((x, k) =>
            (
              check.length <= 6 ||
              check === "Exception" ||
              check === "throws IOException" ||
              /^\d/.test(check)
                ? x === check
                : x.includes(check)
            )
              ? k
              : -1,
          )
          .filter((k) => k >= 0),
        [q.key],
        q.id + " " + check,
      );
      assert.equal(q.role, i < slugs.length - 3 ? "practice" : "followup");
    });
  });
test("four distinct 40-question forms, 28 chapter forms, 40 topic ladders and 40 note links", () => {
  const ids = new Set<string>();
  assert.equal(javaConcepts.length, 40);
  for (const [i, l] of levels.entries()) {
    const full = form(formId(i, "", "Java"))!.items;
    assert.deepEqual(
      groups.flatMap((group) => form(formId(i, group, "Java"))!.items),
      full,
    );
    assert.deepEqual(
      groups.map((group) => form(formId(i, group, "Java"))!.items.length),
      [6, 6, 5, 8, 6, 5, 4],
    );
    for (let k = 0; k < 4; k++)
      assert.equal(full.filter((q) => q.key === k).length, 10);
    full.forEach((q, j) => {
      ids.add(q.id);
      assert.equal(q.topic, javaSkills[groups.indexOf(all[j].group)]);
      assert.equal(q.difficulty, l);
      assert.equal(subjectFor(q.id), "Java");
      assert.equal(conceptFor(q.id), j);
      assert.equal(form(drillId(j, "Java"))!.items[i], q);
      assert.ok(javaNotes[j].every((x) => x.trim()));
      assert.equal(q.role, "practice");
    });
  }
  assert.equal(ids.size, 160);
});
test("pin scoped plans through recovery, reject foreign subjects, reserve injection and clock tampering", () => {
  const ids = [
    ...levels.flatMap((_, i) =>
      ["", ...groups].map((g) => formId(i, g, "Java")),
    ),
    ...all.map((_, i) => drillId(i, "Java")),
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
        validateMock({ ...mock, form: id.replace("java", "oop") }, state),
      );
      const changed = structuredClone(mock);
      changed.plan[0].id = "jcore.shift-r";
      assert.throws(() => validateMock(changed, state));
    }
});
test("exhausted Java transfers stay pending and cannot be cleared by public practice", () => {
  for (const topic of javaSkills) {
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
  let s = startMock(initial, formSetup(formId(3, "", "Java"), true), "pro", 1);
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
  assert.equal(r.target, "failure");
  assert.deepEqual(formAnalysis(r.rows).errors, [["Runtime failure", 1]]);
  assert.equal(
    nextOnConcept(s.mock.plan[13].id, s.state.seen)?.id,
    "failure.unchecked-b",
  );
  assert.equal(xp(s.state.attempts), 390);
  assert.deepEqual(transition(s, { type: "submit" }, 6), s);
  assert.ok(
    revisionPlan(s.state, 6, s.mock).steps.some((x) => x.topic === "failure"),
  );
  const restored = parseBackup(exportJSON(s.state));
  assert.deepEqual(restored, s.state);
  const merged = mergeProgress(initial, restored);
  assert.equal(merged.attempts.length, 40);
  assert.deepEqual(undoMerge(merged, initial).attempts, []);
  const empty = startMock(
    initial,
    formSetup(formId(0, "", "Java"), true),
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
