import test from "node:test";
import assert from "node:assert/strict";
import { osItems } from "../lib/subjectBank.ts";
const verified = new Set<string>();
function keyed(id: string, answer: string | number) {
  const q = osItems.find((x) => x.id === id)!;
  assert.equal(q.choices[q.key], String(answer), id);
  verified.add(q.id);
}
test("process records, contexts, carriers and shared offsets", () => {
  const key = (id: string, n: string | number) => keyed("execution." + id, n);
  key("call-i", Math.ceil(12 / 4));
  key("call-p", `Retry from offset 60 with ${100 - 60} bytes left`);
  key("kernel-a", 2 * (1 + 2));
  const timeline = Array.from({ length: 12 }, (_, t) =>
    t < 2 || (t >= 7 && t < 9)
      ? "ready"
      : t >= 5 && t < 7
        ? "blocked"
        : "running",
  );
  key("state-a", timeline.filter((x) => x === "ready").length + " ms");
  key("pcb-a", (3 * 2048 + 3 * 4 * 512) / 1024 + " KiB");
  const order = [..."ABACC"];
  key(
    "switch-i",
    order.filter((x, i) => i && x !== order[i - 1]).length * 2 +
      " microseconds",
  );
  key("switch-a", (9 / (9 + 1)) * 100 + "%");
  const shared = { g: 4 },
    peer = shared;
  shared.g = 9;
  key("sharing-i", peer.g);
  const parent = { x: 2 },
    child = { ...parent };
  child.x = 8;
  key("sharing-a", parent.x);
  key("runtime-a", Math.min(12, 5 - 2, 4));
  key("mapping-a", Math.min(6, 4 - 1));
  const file = { offset: 0 },
    duplicate = file;
  file.offset += 4;
  duplicate.offset += 3;
  key("inherit-r", file.offset);
});

// Integer tick oracle. Jobs in argument order break equal arrivals. During
// a slice, arrivals join FIFO immediately, including the final boundary.
type Input = [arrival: number, burst: number, estimate?: number];
function cpu(
  policy: "fcfs" | "sjf" | "srtf" | "rr",
  input: Input[],
  quantum = Infinity,
) {
  const jobs = input.map(([arrival, burst, estimate], i) => ({
    name: "ABCD"[i],
    arrival,
    burst,
    left: burst,
    estimate: estimate ?? burst,
    first: -1,
    finish: -1,
  }));
  const ready: typeof jobs = [],
    trace: string[] = [],
    turns: string[] = [],
    ends: string[] = [];
  let time = 0;
  function arrivals() {
    ready.push(...jobs.filter((j) => j.arrival === time));
  }
  arrivals();
  while (ends.length < jobs.length) {
    assert.ok(time < 100);
    if (!ready.length) {
      trace.push("-");
      time++;
      arrivals();
      continue;
    }
    if (policy === "sjf") ready.sort((a, b) => a.estimate - b.estimate);
    if (policy === "srtf") ready.sort((a, b) => a.left - b.left);
    const j = ready.shift()!;
    turns.push(j.name);
    if (j.first < 0) j.first = time;
    for (let slice = 0; slice < quantum && j.left; slice++) {
      trace.push(j.name);
      time++;
      j.left--;
      arrivals();
      if (policy === "srtf" && ready.some((k) => k.left < j.left)) break;
    }
    if (j.left) ready.push(j);
    else {
      j.finish = time;
      ends.push(j.name);
    }
  }
  return { jobs, trace: trace.join(""), turns, ends: ends.join(", ") };
}
test("timeline oracle covers idle gaps, estimates, ties, re-entry, queue boundaries and charged switches", () => {
  const key = (id: string, n: string | number) => keyed("scheduling." + id, n);
  const ms = (id: string, n: number) => key(id, n + " ms");
  ms("metrics-i", 20 - 3 - 8 - 5);

  const observed = "AABBBAAAA";
  const means = [
    ["A", "B"].map((x) => observed.indexOf(x)),
    ["A", "B"].map((x) => observed.lastIndexOf(x) + 1),
  ].map(([a, b]) => (a + b) / 2);
  key("metrics-a", means.join(" ms and ") + " ms");
  key("metrics-p", (100 * 3) / 50 + " points");
  const idle = cpu("fcfs", [
    [2, 3],
    [9, 2],
  ]);
  assert.equal(idle.trace, "--AAA----BB");
  ms("fcfs-i", idle.jobs[1].finish);
  const fcfs = cpu("fcfs", [
    [0, 4],
    [1, 3],
    [1, 2],
  ]);
  ms("fcfs-a", fcfs.jobs[2].first - 1);
  ms(
    "fcfs-p",
    cpu("fcfs", [
      [0, 2],
      [1, 6],
      [3, 2],
      [5, 1],
    ]).jobs[3].first,
  );
  key(
    "sjf-b",
    cpu("sjf", [
      [4, 5],
      [4, 3],
      [5, 1],
    ]).turns[0],
  );
  ms(
    "sjf-i",
    cpu("sjf", [
      [0, 6],
      [0, 2],
      [0, 5],
    ]).jobs.reduce((s, j) => s + j.first - j.arrival, 0) / 3,
  );
  ms(
    "sjf-a",
    cpu("sjf", [
      [0, 9, 2],
      [0, 1, 4],
    ]).jobs[1].first,
  );
  ms(
    "sjf-p",
    [4, 11].reduce((p, b) => (b + 3 * p) / 4, 8),
  );
  key(
    "srtf-b",
    cpu("srtf", [
      [0, 9],
      [7, 3],
    ]).trace[7] + " continues",
  );
  ms(
    "srtf-i",
    cpu("srtf", [
      [0, 8],
      [2, 3],
    ]).jobs[1].finish,
  );
  const tied = cpu("srtf", [
    [0, 6],
    [2, 4],
    [3, 1],
  ]);
  assert.equal(tied.trace, "AAACAAABBBB");
  key("srtf-a", tied.ends);
  const delays = (segments: number[]) => {
    let t = 0;
    return segments.reduce((sum, b) => sum + (t += b), 0);
  };
  const first = delays([4, 2 + 1]),
    preempt = delays([2 + 1, 2 + 4]);
  key("srtf-p", `Finishing A first by ${preempt - first} ms`);
  key(
    "rr-b",
    cpu(
      "rr",
      [
        [0, 2],
        [0, 1],
        [0, 1],
      ],
      1,
    )
      .turns.slice(1)
      .join(", "),
  );
  key(
    "rr-i",
    cpu(
      "rr",
      [
        [0, 8],
        [0, 4],
      ],
      3,
    ).turns.length,
  );
  const boundary = cpu(
    "rr",
    [
      [0, 5],
      [2, 2],
      [3, 1],
    ],
    2,
  );
  assert.equal(boundary.trace, "AABBAACA");
  ms("rr-a", boundary.jobs[2].finish);
  ms(
    "rr-p",
    Math.max(
      ...Array.from({ length: 20 }, (_, i) => i + 1).filter(
        (q) => 4 * (q + 1) <= 20,
      ),
    ),
  );
  const prio = [4, 9, 2];
  key("priority-b", "ABC"[prio.indexOf(Math.min(...prio))]);
  let t = 0;
  while (8 - Math.floor(t / 3) >= 5) t++;
  ms("priority-i", t);
  key("priority-p", Math.max(1, Math.max(2, 9)));
  ms("queues-i", 5 * (10 - 8));
  ms("queues-a", 8 - 2 - 4);
  key("throughput-r", 15 / 3 + " jobs per second");
  ms("dispatch-r", 10 + 2 - 7);
  key("deadline-r", "B with deadline " + Math.min(2 + 12, 8 + 5) + " ms");
});
test("interleave memory events, bound permits and exhaust independent seating choices", () => {
  const key = (id: string, n: string | number) => keyed("sync." + id, n);
  function run(order: string, initial: number, ops: ((x: number) => number)[]) {
    let x = initial;
    const snapshot: number[] = [];
    for (const a of order) {
      const i = Number(a);
      if (snapshot[i] === undefined) snapshot[i] = x;
      else x = ops[i](snapshot[i]);
    }
    return x;
  }
  key("race-i", run("0110", 10, [(x) => x - 3, (x) => x + 4]));
  const paths = ["0011", "0101", "0110", "1001", "1010", "1100"];
  const results = paths.map((p) => run(p, 3, [(x) => x * 2, (x) => x * 2]));
  key("race-a", [...new Set(results)].sort((a, b) => a - b).join(" or "));
  assert.ok(paths.some((p) => run(p, 1, [(x) => x + 1, (x) => x + 1]) === 2));
  let depth = 0;
  for (const delta of [1, 1, -1]) depth += delta;
  assert.equal(depth, 1);
  const permits = (n: number) => {
    let available = n;
    return {
      wait() {
        if (!available) return false;
        available--;
        return true;
      },
      signal() {
        available++;
      },
      count() {
        return available;
      },
    };
  };
  const three = permits(3);
  key(
    "permit-b",
    Array.from({ length: 6 }, () => three.wait()).filter(Boolean).length,
  );
  const two = permits(2);
  const queue = [..."ABCD"].filter(() => !two.wait());
  two.signal();
  if (two.wait()) queue.shift();
  key("permit-i", queue.join("") + " only");
  for (const path of paths) {
    const gate = permits(0);
    let passed = 0,
      signals = 0;
    for (const event of path) {
      if (event === "0") {
        gate.signal();
        signals++;
      } else if (gate.wait()) passed++;
      assert.ok(gate.count() >= 0 && passed <= signals);
      if (passed === 2) assert.equal(signals, 2);
    }
  }
  const leak = permits(4);
  leak.signal();
  assert.equal(leak.count(), 5);
  const empty = permits(6);
  for (let i = 0; i < 3; i++) assert.ok(empty.wait());
  key("buffer-i", empty.count());
  const seats = Array.from({ length: 64 }, (_, mask) =>
    Array.from({ length: 6 }, (_, i) => !!(mask & (1 << i))),
  );
  key(
    "dining-i",
    Math.max(
      ...seats
        .filter((v) => v.every((e, i) => !(e && v[(i + 1) % 6])))
        .map((v) => v.filter(Boolean).length),
    ),
  );
  for (let missing = 0; missing < 5; missing++) {
    const held = [0, 1, 2, 3, 4].filter((i) => i !== missing);
    assert.ok(held.some((i) => !held.includes((i + 1) % 5)));
  }
  key("barrier-r", Math.floor(3 / 4) * 4);
});
function sequences(
  free: number[],
  held: number[][],
  needs: number[][],
  left = held.map((_, i) => i),
): string[] {
  if (!left.length) return [""];
  return left.flatMap((i) =>
    needs[i].every((v, j) => v <= free[j])
      ? sequences(
          free.map((v, j) => v + held[i][j]),
          held,
          needs,
          left.filter((x) => x !== i),
        ).map((rest) => "ABC"[i] + rest)
      : [],
  );
}
test("enumerate safe orders and distinguish maximum claims from current requests", () => {
  const key = (id: string, n: string | number) => keyed("deadlocks." + id, n);
  key("bank-b", 9 - 4);
  const orders = sequences([1], [[2], [1], [2]], [[2], [1], [4]]);
  assert.deepEqual(orders, ["BAC"]);
  key("bank-i", [...orders[0]].join(", "));
  assert.deepEqual(sequences([2], [[2], [1]], [[2], [3]]), ["AB"]);
  assert.deepEqual(sequences([1], [[2], [2]], [[2], [2]]), []);
  const vectors = sequences(
    [1, 0],
    [
      [1, 1],
      [0, 1],
      [1, 0],
    ],
    [
      [1, 0],
      [0, 1],
      [2, 2],
    ],
  );
  assert.deepEqual(vectors, ["ABC"]);
  key("bank-p", [...vectors[0]].join(", "));
  assert.deepEqual(sequences([0], [[1], [1]], [[0], [1]]), ["AB"]);
  assert.deepEqual(sequences([0], [[1], [1]], [[1], [1]]), []);
  assert.deepEqual(
    sequences(
      [1, 0],
      [
        [2, 0],
        [0, 1],
      ],
      [
        [0, 1],
        [2, 0],
      ],
    ),
    [],
  );
  const ranks = [4, 1, 3];
  key(
    "prevent-i",
    [0, 1, 2]
      .sort((a, b) => ranks[a] - ranks[b])
      .map((i) => "ABC"[i])
      .join(", "),
  );
  key("prevent-a", 9 - 3 + " minutes");
  const cost = [8, 3, 6];
  key("detect-i", "ABC"[cost.indexOf(Math.min(...cost))]);
  const victims = Array.from({ length: 16 }, (_, mask) =>
    [0, 1, 2, 3].filter((i) => mask & (1 << i)),
  );
  key(
    "victims-r",
    Math.min(
      ...victims
        .filter((ids) => ids.some((i) => i < 2) && ids.some((i) => i >= 2))
        .map((v) => v.length),
    ),
  );
  let worst = 0;
  for (let a = 0; a < 3; a++)
    for (let b = 0; b < 3; b++)
      for (let c = 0; c < 3; c++) worst = Math.max(worst, a + b + c);
  key("budget-r", worst + 1);
});
function trace(
  stream: string,
  capacity: number,
  policy: "fifo" | "lru" | "optimal",
) {
  const pages: string[] = [],
    hits: number[] = [],
    victims: string[] = [];
  for (const [i, x] of [...stream].entries()) {
    const j = pages.indexOf(x);
    if (j >= 0) {
      hits.push(i + 1);
      if (policy === "lru") pages.push(...pages.splice(j, 1));
      continue;
    }
    if (pages.length === capacity) {
      const next = pages.map((y) => {
        const pos = stream.indexOf(y, i + 1);
        return pos < 0 ? Infinity : pos;
      });
      const victim = policy === "optimal" ? next.indexOf(Math.max(...next)) : 0;
      victims.push(...pages.splice(victim, 1));
    }
    pages.push(x);
  }
  return { hits, pages, victims, faults: stream.length - hits.length };
}
test("address translation, segmentation, TLB and fault penalty dimensions", () => {
  const key = (id: string, n: string | number) => keyed("memory." + id, n);
  key(
    "paging-i",
    "Page " + Math.floor(3077 / 1024) + ", offset " + (3077 % 1024),
  );
  key("paging-a", 7 * 256 + (552 % 256));
  key("paging-p", ((2 ** 32 / 4096) * 4) / (1024 * 1024) + " MiB");
  const segment = (base: number, n: number, i: number) =>
    i >= n ? "Bounds fault" : base + i;
  key("segments-i", segment(5000, 200, 200));
  assert.equal(segment(5000, 200, 199), 5199);
  assert.ok(Math.max(6, 5, 4) < 9);
  key("segments-a", "Allocation fails despite " + (6 + 5 + 4) + " KiB free");
  key("segments-p", segment(1400, 300, 90));
  key("virtual-a", (9 * 105 + 205) / 10 + " ns");
  key("demand-a", 4 + 6 + " ms");
  key("demand-p", (200 - 100) / 1e6);
  key("pressure-i", 6 + 8 + 5 - 16 + " frames");
  key(
    "pressure-a",
    new Set([
      ...Array.from({ length: 10 }, (_, i) => i),
      ...Array.from({ length: 9 }, (_, i) => i + 6),
    ]).size,
  );
  key("boundary-r", Math.ceil(8193 / 4096) * 4096 - 8193 + " bytes");
  const maps = [{ frame: 0 }, { frame: 0 }];
  maps[0].frame = 1;
  key("copy-r", new Set(maps.map((m) => m.frame)).size);
});
test("empty-frame replacement traces and future-use optimum checked by exhaustive eviction search", () => {
  const key = (id: string, n: string | number) => keyed("memory." + id, n);
  key("fifo-b", trace("ABCAD", 3, "fifo").victims[0]);
  key("fifo-i", trace("12131", 2, "fifo").faults);
  key("fifo-a", trace("ABCBDCE", 3, "fifo").pages.join(", "));
  const seq = "ABCDABEABCDE";
  const three = trace(seq, 3, "fifo"),
    four = trace(seq, 4, "fifo");
  assert.deepEqual(three.hits, [8, 9, 12]);
  assert.deepEqual(four.hits, [5, 6]);
  key("fifo-p", three.faults + " then " + four.faults);
  const last = [7, 2, 9];
  key("lru-b", "PQR"[last.indexOf(Math.min(...last))]);
  key("lru-i", trace("ABACAB", 2, "lru").hits.length);
  assert.deepEqual(trace("XABABX", 3, "lru").hits, [4, 5, 6]);
  const loop = "ABCD".repeat(3);
  key(
    "lru-p",
    trace(loop, 3, "lru").faults + " versus " + trace(loop, 4, "lru").faults,
  );
  key("optimal-b", trace("ABCDBAB", 3, "optimal").victims[0]);
  const distances = [4, 9, 2];
  key("optimal-i", "XYZ"[distances.indexOf(Math.max(...distances))]);
  function minimum(s: string, n: number, frames = ""): number {
    if (!s) return 0;
    const x = s[0],
      rest = s.slice(1);
    if (frames.includes(x)) return minimum(rest, n, frames);
    if (frames.length < n) return 1 + minimum(rest, n, frames + x);
    return (
      1 +
      Math.min(
        ...[...frames].map((v) => minimum(rest, n, frames.replace(v, x))),
      )
    );
  }
  key("optimal-a", minimum("ABCABC", 2));
  for (const s of ["ABCABC", seq, "ABACAB", loop])
    for (const n of [2, 3, 4]) {
      const best = minimum(s, n);
      assert.equal(trace(s, n, "optimal").faults, best);
      assert.ok(
        trace(s, n, "lru").faults >= best && trace(s, n, "fifo").faults >= best,
      );
    }
});
const travel = (path: number[]) =>
  path.slice(1).reduce((total, x, i) => total + Math.abs(x - path[i]), 0);
function nearest(start: number, queue: number[]) {
  const path = [start];
  while (queue.length) {
    const head = path.at(-1)!;
    queue.sort((a, b) => Math.abs(head - a) - Math.abs(head - b) || a - b);
    path.push(queue.shift()!);
  }
  return path;
}
function sweep(start: number, requests: number[], circular: boolean) {
  const sorted = requests.toSorted((a, b) => a - b),
    down = sorted.filter((x) => x < start);
  const path = [start, ...sorted.filter((x) => x >= start)];
  if (down.length) path.push(99, ...(circular ? [0, ...down] : down.reverse()));
  return path;
}
test("head movement, endpoint and wrap conventions, block counts and name resolution", () => {
  const key = (id: string, n: string | number) => keyed("files." + id, n);
  key("seek-b", nearest(40, [9, 46, 58])[1]);
  key("seek-i", travel([30, 45, 20, 25]));
  const tie = nearest(50, [40, 60, 75, 20]);
  assert.deepEqual(tie, [50, 40, 20, 60, 75]);
  key("seek-a", travel(tie) + " cylinders");
  assert.deepEqual(sweep(70, [20, 40], true), [70, 99, 0, 20, 40]);
  key("scan-b", "Upward C-SCAN wrapping to " + sweep(70, [20, 40], true)[2]);
  key("scan-i", travel(sweep(40, [55, 20], false)) + " cylinders");
  key("scan-a", travel(sweep(60, [80, 10, 25], true)) + " cylinders");
  key("batch-r", travel([12, 12, 20, 12]));
  key("contiguous-b", 70 + 4);
  key("contiguous-i", "No, block " + (16 + 1) + " blocks extension");
  key("contiguous-a", Math.ceil(10 / 4) * 4 - 10 + " KiB");
  key("indexed-i", 1024 / 4 + " KiB");
  const chain = [7, 9, 4, 1, 12, 8, 6, 3],
    index = new Map(chain.map((x, i) => [i, x]));
  assert.equal(index.get(7), chain[7]);
  key("indexed-a", chain.length + " and " + (1 + 1));
  key("indexed-p", Math.ceil((9 - 3) / 8));
  key("payload-r", Math.ceil(1017 / (512 - 4)));
  key(
    "directory-i",
    new URL("../docs/./notes", "https://example.invalid/lab/src/").pathname,
  );
});
test("every key containing a number has a calculation fixture", () => {
  const missing = osItems
    .filter((q) => /\d/.test(q.choices[q.key]) && !verified.has(q.id))
    .map((q) => q.id);
  assert.deepEqual(missing, []);
});
