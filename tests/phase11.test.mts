import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { gzipSync } from "node:zlib";
import { readFileSync } from "node:fs";
import {
  dbItems,
  dbConcepts,
  levels,
  unpack,
  shardPath,
  acceptShard,
} from "../lib/subjectBank.ts";
import { dbSkills, dbShards } from "../lib/content/dbIndex.ts";
import { dbNotes } from "../lib/content/dbNotes.ts";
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
import { initial, xp } from "../lib/practice.ts";
import {
  exportJSON,
  mergeProgress,
  parseBackup,
  undoMerge,
} from "../lib/backup.ts";
import { revisionPlan } from "../lib/diagnostic.ts";
import { readProfile, blank } from "../lib/database.ts";

const all = cards("DBMS");
const groups = [...new Set(all.map((c) => c.group))];
test("preserve all Phase 10 descriptors and content, including the active legacy revision", () => {
  assert.equal(
    createHash("sha256")
      .update(JSON.stringify(items.slice(0, 389)))
      .digest("hex"),
    "0e2a8de1c2d9bd15995a345861e368193e42313308132bcc08ac7bef01d95c7b",
  );
  validateContent(items);
  assert.deepEqual(
    [items.length, publicItems.length, dbItems.length, dbNotes.length],
    [1285, 1090, 178, 40],
  );
  assert.equal(new Set(dbItems.map((q) => q.explanation)).size, 178);
  assert.equal(new Set(dbItems.map((q) => q.prompt)).size, 178);
  for (const q of dbItems) {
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
  models:
    "database primary key|dated file|7 stored, 5 intended|One confirmation and zero stock|External level|Internal schema|One|stable logical customer ID|Physical data independence|External interface|Drop unbadged|versioned view|performance relationship|non-null building foreign key|8|Primary key (hall, seatNo)|NOT NULL plus CHECK|relation instance|neither subtype",
  relational:
    "A superkey|4|AC|(X,2,Q1,7) and (X,2,Q1,8)|Every single deletion|AC and BC|neither proper singleton|Owner, repository name, issue number|UNIQUE and NOT NULL|(2,5)|8|Immutable product ID|5|1|(1,NULL)|Composite foreign key|2|{a,c}|{A}|Equijoin explicitly|a pass record exists|Lina only|3|Registered(x) AND|Z|no loan naming m|11",
  queries:
    "Add a column|Only 1 becomes 5|(B,12) only|12.5, the equal-team mean|GRANT SELECT|1 and 3|0|inherited role still grants|2|6|3|Group each child|(8,NULL)|(1,NULL),(2,1)|1 and 3|(1,2,4),(2,0,0)|12|4 only|10|(1,6)|9 only|2,3|None|5,5,3|named query definition|0|fails and S still contains 3|Weighted mean of 19|CALL close_day()|scalar function|transaction control attempt fails|unique request ID|AFTER INSERT on Parcel|4 and 10|3 only|audit insert rolls back|(0,NULL,NULL)|1|(4,3,2)",
  normal:
    "(A,20),(A,30)|badge→office|Replace AB→C with A→C|2|One student and course pair|Playlist and position|6|Patient plus a contact relation|Second normal form|Line(order,item,quantity)|B partially determines D|2NF|Department determines phone|Department keyed by department ID|B is prime because AB|AB and BC|determinant that is not a superkey|RoomWing and RoomSlot|One tutor per student and course|A→C still holds|Instructor multidetermines language|11|BCNF holds and 4NF fails|invents two unavailable|extra maintenance|80|80 fewer operations|source watermark|XZ→YZ|cannot be recorded independently|PQR",
  transactions:
    "Durability|Dirty read|5|Both can commit|Active|Partially committed|Failed then aborted|Replay the missing update|Read X and write X|T1 before both|A cycle, so no conflict|View serializable but not conflict|Shared lock|Acquire a new lock|T2 waits until commit|Range locks conflicting|T2|Abort T|Reject and abort T|Ignore this obsolete write|Deadlock|2 and 3|T2 waits and T9 aborts|B|reader committed before|relevant log through|Each waits for the other",
  storage:
    "same depth|6|63|Two splits and unchanged height|Leaf level|Middle child|4|120 heap page reads|Find ticket ID 912|24|3|Identical keys still|Heap file|8|5|10|Embed line items|purchase-time address|8|Separate message documents|GET|acct:tenantId:accountId|22 seconds|email-to-ID mapping|Columnar storage|Sensor ID then timestamp|102 MB|Prefix time with a well-distributed|On the FOLLOWS edge|D|3 paths and 2 endpoints|Breadth-first search|90|5 ms|Branch then date",
};
for (const topic of dbSkills)
  test("answer reasoning anchors · " + topic, () => {
    const { concepts, reviews } = dbShards[topic];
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
            (check.length <= 6 ? x === check : x.includes(check)) ? k : -1,
          )
          .filter((k) => k >= 0),
        [q.key],
        q.id + " " + check,
      );
      assert.equal(q.role, i < slugs.length - 3 ? "practice" : "followup");
    });
  });
test("four distinct 40-question forms, 24 chapters, 40 topic ladders and 40 note links", () => {
  const ids = new Set<string>();
  assert.equal(dbConcepts.length, 40);
  for (const [i, l] of levels.entries()) {
    const full = form(formId(i, "", "DBMS"))!.items;
    assert.deepEqual(
      groups.flatMap((group) => form(formId(i, group, "DBMS"))!.items),
      full,
    );
    assert.deepEqual(
      groups.map((group) => form(formId(i, group, "DBMS"))!.items.length),
      [4, 6, 9, 7, 6, 8],
    );
    for (let k = 0; k < 4; k++)
      assert.equal(full.filter((q) => q.key === k).length, 10);
    full.forEach((q, j) => {
      ids.add(q.id);
      assert.equal(q.topic, dbSkills[groups.indexOf(all[j].group)]);
      assert.equal(q.difficulty, l);
      assert.equal(subjectFor(q.id), "DBMS");
      assert.equal(conceptFor(q.id), j);
      assert.equal(form(drillId(j, "DBMS"))!.items[i], q);
      assert.ok(dbNotes[j].every((x) => x.trim()));
      assert.equal(q.role, "practice");
    });
  }
  assert.equal(ids.size, 160);
});
test("pin scoped plans through recovery, reject foreign subjects, reserve injection and clock tampering", () => {
  const ids = [
    ...levels.flatMap((_, i) =>
      ["", ...groups].map((g) => formId(i, g, "DBMS")),
    ),
    ...all.map((_, i) => drillId(i, "DBMS")),
  ];
  assert.equal(new Set(ids).size, 68);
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
        validateMock({ ...mock, form: id.replace("dbms", "oop") }, state),
      );
      const changed = structuredClone(mock);
      changed.plan[0].id = "queries.empty-r";
      assert.throws(() => validateMock(changed, state));
    }
});
test("graded evidence, unseen alternate, revision plan, backup restore and exact-once grade", () => {
  let s = startMock(initial, formSetup(formId(3, "", "DBMS"), true), "pro", 1);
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
  assert.equal(r.target, "queries");
  assert.deepEqual(formAnalysis(r.rows).errors, [["Null extension", 1]]);
  assert.equal(
    nextOnConcept(s.mock.plan[13].id, s.state.seen)?.id,
    "queries.outer-b",
  );
  assert.equal(xp(s.state.attempts), 390);
  assert.deepEqual(transition(s, { type: "submit" }, 6), s);
  assert.ok(
    revisionPlan(s.state, 6, s.mock).steps.some((x) => x.topic === "queries"),
  );
  const restored = parseBackup(exportJSON(s.state));
  assert.deepEqual(restored, s.state);
  const merged = mergeProgress(initial, restored);
  assert.equal(merged.attempts.length, 40);
  assert.deepEqual(undoMerge(merged, initial).attempts, []);
  const empty = startMock(
    initial,
    formSetup(formId(0, "", "DBMS"), true),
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
test("derive keys, including an alternate composite identifier and a hidden projected rule", () => {
  function keys(attrs: string, fds: string[][]) {
    const closure = (x: string) => {
      const known = new Set(x);
      for (let i = 0; i < attrs.length; i++)
        for (const [a, b] of fds)
          if ([...a].every((c) => known.has(c)))
            for (const c of b) known.add(c);
      return known;
    };
    const minimal: string[] = [];
    for (let bits = 0; bits < 2 ** attrs.length; bits++) {
      const x = [...attrs].filter((_, i) => bits & (1 << i)).join("");
      if (
        [...attrs].every((c) => closure(x).has(c)) &&
        !minimal.some((k) => [...k].every((c) => x.includes(c)))
      )
        minimal.push(x);
    }
    return minimal;
  }
  assert.deepEqual(
    keys("ABCDE", [
      ["A", "B"],
      ["BC", "D"],
      ["D", "E"],
    ]),
    ["AC"],
  );
  assert.deepEqual(
    keys("ABC", [
      ["A", "B"],
      ["B", "A"],
    ]),
    ["AC", "BC"],
  );
  assert.deepEqual(
    keys("ABC", [
      ["AB", "C"],
      ["C", "B"],
    ]),
    ["AB", "AC"],
  );
  assert.deepEqual(
    keys("ACD", [
      ["A", "B"],
      ["B", "C"],
    ]),
    ["AD"],
  );
  assert.deepEqual(
    keys("ABC", [
      ["A", "BC"],
      ["BC", "A"],
    ]),
    ["A", "BC"],
  );
  assert.deepEqual(keys("PQR", []), ["PQR"]);
});
test("derive precedence edges, deadlock victims and obsolete timestamp decisions", () => {
  function edges(history: string) {
    const h = history.split(" "),
      out = new Set<string>();
    h.forEach(([op, id, x], i) => {
      for (const [other, j, y] of h.slice(i + 1))
        if (x === y && id !== j && (op === "w" || other === "w"))
          out.add(id + j);
    });
    return [...out].sort();
  }
  assert.deepEqual(edges("r1X w2X r1Y w3Y"), ["12", "13"]);
  assert.deepEqual(edges("r1X r2Y w1Y w2X"), ["12", "21"]);
  assert.deepEqual(edges("w1X w2X w1X"), ["12", "21"]);
  const waits = ["AB", "BA", "BC", "CB"];
  assert.deepEqual(
    [..."ABC"].filter(
      (id) =>
        !waits.some(([a, b]) => a !== id && b !== id && waits.includes(b + a)),
    ),
    ["B"],
  );
  const write = (t: number, r: number, w: number) =>
    t < r ? "abort" : t < w ? "obsolete" : "write";
  assert.equal(write(16, 21, 8), "abort");
  assert.equal(write(12, 4, 18), "obsolete");
});
test("packed bytes must match a pinned subject even after successful decompression", async () => {
  const bytes = (x: Uint8Array) => Uint8Array.from(x).buffer;
  const data = readFileSync("public" + shardPath("queries"));
  const q = question("queries.sub-p"),
    original = q.prompt;
  assert.deepEqual(
    Buffer.from(await unpack("queries", bytes(gzipSync(data)))),
    data,
  );
  for (const bad of [
    Buffer.from("truncated"),
    gzipSync(data.subarray(2)),
    gzipSync(Buffer.alloc(64001)),
  ])
    await assert.rejects(unpack("queries", bytes(bad)));
  await assert.rejects(acceptShard("models", bytes(data)));
  assert.equal(q.prompt, original);
});
