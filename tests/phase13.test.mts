import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";

import { netItems, netConcepts, levels } from "../lib/subjectBank.ts";
import { netSkills, netShards } from "../lib/content/netIndex.ts";
import { netNotes } from "../lib/content/netNotes.ts";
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

const all = cards("Networks");
const groups = [...new Set(all.map((c) => c.group))];
test("preserve all Phase 12 descriptors and content, including the active legacy revision", () => {
  assert.equal(
    createHash("sha256")
      .update(JSON.stringify(items.slice(0, 745)))
      .digest("hex"),
    "24fcd97015c89bfb12ca8c68ac9ebe795b2b9d385196c203ace5e476047f1fe3",
  );
  validateContent(items);
  assert.deepEqual(
    [items.length, publicItems.length, netItems.length, netNotes.length],
    [1285, 1090, 178, 40],
  );
  assert.equal(new Set(netItems.map((q) => q.explanation)).size, 178);
  assert.equal(new Set(netItems.map((q) => q.prompt)).size, 178);
  for (const q of netItems) {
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
  base: "Star|15|connected path|bidirectional cycle|LAN|MAN|interoffice path is wide|25 Mbit/s|Network|Presentation|Data link|Session|Application|Physical and data link|UDP|hide local framing|1 ms|3 ms|6 ms|17 ms|1,000,000|Queuing|Fixed circuit",
  links:
    "Framing|6 bytes|11111010|Two following bytes|Detect accidental|4|001|through four|Powers of two|5|4|uncorrectable double|Waiting for its ACK|20%|again without delivery|needless retransmission|Sliding window|1|Frame 2 only|4 frames|CSMA/CD|directions do not contend|overlap at the AP|400 bits|S maps to p|4|moves to port three|Filter without forwarding|A link address|Local router|Local Ethernet broadcast|192.0.2.1|6|Router egress|8",
  routes:
    "128 versus 32|4|Multicast Neighbor|Drop and return|32|192.0.2.128/26|192.0.2.192/26|2|Source port|10.0.0.4:5100|Different translated|No reverse binding|Distance vector|A at cost 7|16|Metric 16|area topology|6|A–C–D|A and B|BGP|own AS appears|X|Y|ICMP|Time Exceeded|cannot prove|fragmentation needed|192.0.2.0/24|default route|/26",
  transport:
    "1–50|725|150|6|UDP|100 bytes|1472 bytes|1|SYN plus ACK|901|(41, 81)|server SYN-RECEIVED|Receive window|3800 bytes|Zero-window|Forward 500|Congestion control|3 KiB|6.4 Mbit/s|3 MSS|Congestion avoidance|24 MSS|6|12 MSS|Destination port|Remote address or remote port|6|identifies the transport|reverse stream|3 complete, 1 left|12500 bytes",
  services:
    "Confidentiality and integrity|90 ms|Reuse the cached|QUIC over UDP|AAAA|175 seconds|listed child|64 ms|DHCP|DHCPREQUEST|configured DHCP relay|12:00|Control connection|Client connects|Data connection|peer address, port 49320|SMTP|RCPT TO|retry later|delivery responsibility|IMAP|It remains|Keep the message|UIDVALIDITY|SSH|remote server|through a trusted channel|SSH channels|201|MX|90 ms",
  protection:
    "Firewall|Allow under|connection state|tutors may edit|TLS 1.3|Reject the identity|Balancer to application|separate user authentication|Symmetric encryption|10|Rotate the key|cannot distinguish|Mira’s public|Trusted publisher|recipient-specific|trusted binding|Campus gateway|Ordinary internet|1436 bytes|beyond the gateway|frame carries|158 bytes|Ethernet, IPv4, UDP, application|Outer tunnel|Authorisation|protection at rest|Deny the unmatched",
};
for (const topic of netSkills)
  test("answer reasoning anchors · " + topic, () => {
    const { concepts, reviews } = netShards[topic];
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
test("four distinct 40-question forms, 24 chapter forms, 40 topic ladders and 40 note links", () => {
  const ids = new Set<string>();
  assert.equal(netConcepts.length, 40);
  for (const [i, l] of levels.entries()) {
    const full = form(formId(i, "", "Networks"))!.items;
    assert.deepEqual(
      groups.flatMap((group) => form(formId(i, group, "Networks"))!.items),
      full,
    );
    assert.deepEqual(
      groups.map((group) => form(formId(i, group, "Networks"))!.items.length),
      [5, 8, 7, 7, 7, 6],
    );
    for (let k = 0; k < 4; k++)
      assert.equal(full.filter((q) => q.key === k).length, 10);
    full.forEach((q, j) => {
      ids.add(q.id);
      assert.equal(q.topic, netSkills[groups.indexOf(all[j].group)]);
      assert.equal(q.difficulty, l);
      assert.equal(subjectFor(q.id), "Networks");
      assert.equal(conceptFor(q.id), j);
      assert.equal(form(drillId(j, "Networks"))!.items[i], q);
      assert.ok(netNotes[j].every((x) => x.trim()));
      assert.equal(q.role, "practice");
    });
  }
  assert.equal(ids.size, 160);
});
test("pin scoped plans through recovery, reject foreign subjects, reserve injection and clock tampering", () => {
  const ids = [
    ...levels.flatMap((_, i) =>
      ["", ...groups].map((g) => formId(i, g, "Networks")),
    ),
    ...all.map((_, i) => drillId(i, "Networks")),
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
        validateMock({ ...mock, form: id.replace("networks", "oop") }, state),
      );
      const changed = structuredClone(mock);
      changed.plan[0].id = "links.next-r";
      assert.throws(() => validateMock(changed, state));
    }
});
test("exhausted network transfers stay pending and cannot be cleared by public practice", () => {
  for (const topic of netSkills) {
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
  let s = startMock(
    initial,
    formSetup(formId(3, "", "Networks"), true),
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
  assert.equal(r.target, "routes");
  assert.deepEqual(formAnalysis(r.rows).errors, [["IP version", 1]]);
  assert.equal(
    nextOnConcept(s.mock.plan[13].id, s.state.seen)?.id,
    "routes.ip-b",
  );
  assert.equal(xp(s.state.attempts), 390);
  assert.deepEqual(transition(s, { type: "submit" }, 6), s);
  assert.ok(
    revisionPlan(s.state, 6, s.mock).steps.some((x) => x.topic === "routes"),
  );
  const restored = parseBackup(exportJSON(s.state));
  assert.deepEqual(restored, s.state);
  const merged = mergeProgress(initial, restored);
  assert.equal(merged.attempts.length, 40);
  assert.deepEqual(undoMerge(merged, initial).attempts, []);
  const empty = startMock(
    initial,
    formSetup(formId(0, "", "Networks"), true),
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
