import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";

import { osItems, osConcepts, levels } from "../lib/subjectBank.ts";
import { osSkills, osShards } from "../lib/content/osIndex.ts";
import { osNotes } from "../lib/content/osNotes.ts";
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

const all = cards("OS");
const groups = [...new Set(all.map((c) => c.group))];
test("preserve all Phase 11 descriptors and content, including the active legacy revision", () => {
  assert.equal(
    createHash("sha256")
      .update(JSON.stringify(items.slice(0, 567)))
      .digest("hex"),
    "51096d689515b8ef7e10b5b77b82d180608181a20ddf83300c6f49b99f41b95f",
  );
  validateContent(items);
  assert.deepEqual(
    [items.length, publicItems.length, osItems.length, osNotes.length],
    [1285, 1090, 178, 40],
  );
  assert.equal(new Set(osItems.map((q) => q.explanation)).size, 178);
  assert.equal(new Set(osItems.map((q) => q.prompt)).size, 178);
  for (const q of osItems) {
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
  execution:
    "Open a private file|3|Privilege mode changed twice|offset 60 with 40|Microkernel|confined to the driver|6|identical cache policy|loader prepares and starts|image path and boot volume|initial RAM filesystem|known-good slot|Ready|Waiting to ready|4 ms|condition wait that atomically|Process control block|Program counter|12 KiB|stable process handle|resumable register|6 microseconds|90%|cache misses after migration|Each thread’s stack|9|2|separate constrained process|user-space runtime|cannot run on that runtime|3|separate queued callbacks|One-to-one|Many-to-many with an eight|3|One kernel thread per application|PID stays|Ready|7",
  scheduling:
    "First start minus arrival|4 ms|1 ms and 7 ms|6 points|long first burst delays|11 ms|6 ms|10 ms|B|3 ms|9 ms|8 ms|A continues|5 ms|C, A, B|Finishing A first by 1 ms|B, C, A|5|7 ms|4 ms|C|12 ms|M prevents L|9|never migrate|10 ms|2 ms|Reserve the final millisecond|5 jobs per second|5 ms|B with deadline 13 ms",
  sync: "later store overwrites|7|6 or 12|Protect the test and decrement|Mutual exclusion|Progress|Bounded waiting|both balances during one|P|U must wait|owner waits for itself|Sleep on a blocking mutex|3|D only|Both producers have completed|Five callers|filled-slot permit|3|They deadlock|store under the shared mutex|circular wait around|3|boundary diner|FIFO host|0|Recheck under the lock|second reader still holds",
  deadlocks:
    "Hold and wait|device still satisfies|hold a scanner while requesting|each can hold one device|P holds R|P→Q and Q→R|P and Q|consistent current snapshot|fixed strict resource order|B, C, A|6 minutes|exclusive access from the outset|5|B, A, C|Defer because|A, B, C|Detection and recovery|B|No current deadlock|increasing selection penalty|Unsafe with no present deadlock|2|7",
  memory:
    "Internal fragmentation|Page 3, offset 5|1832|4 MiB|Segmentation|Bounds fault|despite 15 KiB free|1490|Distinct mappings|recover the translation|115 ns|Invalidate stale|A page fault|Reject the write|10 ms|0.0001|A|4|C, D, E|9 then 10|Q|2|two distinct others|12 versus 4|C|Y|4|Audit the simulators|Thrashing|3 frames|15|Suspend selected jobs|4095 bytes|2|Local replacement",
  files:
    "46|45|85 cylinders|oldest overdue request|C-SCAN wrapping to 0|138 cylinders|163 cylinders|C-LOOK|74|block 17 blocks|2 KiB|list of contiguous extents|Linked allocation|256 KiB|8 and 2|1|Different parents|/lab/docs/notes|same file with one remaining link|visited filesystem|16|3|Lookup fails because /old",
};
for (const topic of osSkills)
  test("answer reasoning anchors · " + topic, () => {
    const { concepts, reviews } = osShards[topic];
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
              check.length <= 6 || /^\d/.test(check)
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
  assert.equal(osConcepts.length, 40);
  for (const [i, l] of levels.entries()) {
    const full = form(formId(i, "", "OS"))!.items;
    assert.deepEqual(
      groups.flatMap((group) => form(formId(i, group, "OS"))!.items),
      full,
    );
    assert.deepEqual(
      groups.map((group) => form(formId(i, group, "OS"))!.items.length),
      [3, 6, 7, 6, 5, 8, 5],
    );
    for (let k = 0; k < 4; k++)
      assert.equal(full.filter((q) => q.key === k).length, 10);
    full.forEach((q, j) => {
      ids.add(q.id);
      assert.equal(
        q.topic,
        osSkills[Math.max(0, groups.indexOf(all[j].group) - 1)],
      );
      assert.equal(q.difficulty, l);
      assert.equal(subjectFor(q.id), "OS");
      assert.equal(conceptFor(q.id), j);
      assert.equal(form(drillId(j, "OS"))!.items[i], q);
      assert.ok(osNotes[j].every((x) => x.trim()));
      assert.equal(q.role, "practice");
    });
  }
  assert.equal(ids.size, 160);
});
test("pin scoped plans through recovery, reject foreign subjects, reserve injection and clock tampering", () => {
  const ids = [
    ...levels.flatMap((_, i) => ["", ...groups].map((g) => formId(i, g, "OS"))),
    ...all.map((_, i) => drillId(i, "OS")),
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
        validateMock({ ...mock, form: id.replace("os", "oop") }, state),
      );
      const changed = structuredClone(mock);
      changed.plan[0].id = "memory.local-r";
      assert.throws(() => validateMock(changed, state));
    }
});
test("exhausted OS transfers stay pending and cannot be cleared by public practice", () => {
  for (const topic of osSkills) {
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
  let s = startMock(initial, formSetup(formId(3, "", "OS"), true), "pro", 1);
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
  assert.equal(r.target, "scheduling");
  assert.deepEqual(formAnalysis(r.rows).errors, [["Ready queue order", 1]]);
  assert.equal(
    nextOnConcept(s.mock.plan[13].id, s.state.seen)?.id,
    "scheduling.rr-b",
  );
  assert.equal(xp(s.state.attempts), 390);
  assert.deepEqual(transition(s, { type: "submit" }, 6), s);
  assert.ok(
    revisionPlan(s.state, 6, s.mock).steps.some(
      (x) => x.topic === "scheduling",
    ),
  );
  const restored = parseBackup(exportJSON(s.state));
  assert.deepEqual(restored, s.state);
  const merged = mergeProgress(initial, restored);
  assert.equal(merged.attempts.length, 40);
  assert.deepEqual(undoMerge(merged, initial).attempts, []);
  const empty = startMock(
    initial,
    formSetup(formId(0, "", "OS"), true),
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
