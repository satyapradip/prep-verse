import { test } from "node:test";
import assert from "node:assert/strict";
import { netItems } from "../lib/subjectBank.ts";
import {
  tracks,
  planFor,
  initial,
  dayMs,
  openItem,
  grade,
  forecastDays,
  type Track,
} from "../lib/practice.ts";
import { topics } from "../lib/catalogue.ts";

function key(id: string, expected: number | string) {
  const q = netItems.find((q) => q.id === id);
  assert.ok(q, id);
  assert.equal(q.choices[q.key], String(expected), id);
}
const pairs = (n: number) =>
  Array.from({ length: n }, (_, i) => i).reduce((a, b) => a + b, 0);
test("serialisation, propagation, shared capacity and store-and-forward timeline", () => {
  key("base.shape-i", pairs(6));
  key("base.scope-p", Math.min(1000, 100) / 4 + " Mbit/s");
  const tx = (bytes: number, mbps: number) => (8 * bytes) / (1000 * mbps);
  key("base.wire-b", tx(1500, 12) + " ms");
  key("base.wire-i", (600 / 200000) * 1000 + " ms");
  key("base.wire-a", 2 * (tx(1000, 8) + 2) + " ms");
  function departures(n: number, a: number, b: number) {
    let end = 0;
    return Array.from(
      { length: n },
      (_, i) => (end = Math.max(end, (i + 1) * a) + b),
    );
  }
  assert.deepEqual(departures(3, 2, 5), [7, 12, 17]);
  assert.deepEqual(departures(3, 5, 2), [7, 12, 17]);
  key("base.wire-p", departures(3, 2, 5).at(-1) + " ms");
  key("base.payload-r", ((10e6 * 0.8) / 8).toLocaleString("en-US"));
  key("protection.symmetric-i", pairs(5));
});
test("framing, CRC remainder and error syndromes", () => {
  const escape = (s: string) => s.replace(/[EF]/g, "E$&");
  key("links.frame-i", escape("AFEB").length + " bytes");
  assert.equal(escape("EEFF"), "EEEE EFEF".replace(" ", ""));
  const stuff = (bits: string) => bits.replace(/11111/g, "111110");
  key("links.frame-a", stuff("1111110"));
  assert.equal(stuff("1111111111"), "111110111110");
  const degree = (x: number) => 31 - Math.clz32(x);
  function remainder(x: number, g: number) {
    while (degree(x) >= degree(g)) x ^= g << (degree(x) - degree(g));
    return x;
  }
  key("links.crc-i", degree(0b10011));
  const data = 0b1101 << 3,
    rem = remainder(data, 0b1011);
  key("links.crc-a", rem.toString(2).padStart(3, "0"));
  assert.equal(remainder(data | rem, 0b1011), 0);
  for (let g = 17; g < 32; g += 2) {
    for (let burst = 1; burst < 16; burst++)
      for (let shift = 0; shift < 6; shift++)
        assert.notEqual(remainder(burst << shift, g), 0);
    assert.equal(remainder(g, g), 0);
  }
  const syndrome = (flips: number[]) => flips.reduce((s, x) => s ^ x, 0);
  key("links.hamming-i", syndrome([1, 4]));
  for (let p = 1; p <= 7; p++) assert.equal(syndrome([p]), p);
  // Two flips can mimic a different single error without overall parity.
  assert.equal(syndrome([2, 3]), syndrome([1]));
  key(
    "links.hamming-a",
    [1, 2, 3, 4, 5].find((r) => 2 ** r >= 11 + r + 1)!,
  );
});
test("link utilisation, duplicate handling, frame windows and learning", () => {
  key("links.stop-i", (100 * 2) / (2 + 8) + "%");
  key("links.window-i", 4 - [6, 7, 8].length);
  key("links.window-p", Math.floor(2 ** 3 / 2) + " frames");
  key("links.access-p", 2 * 20 * 10 + " bits");
  key("links.switch-i", [1, 2, 3, 4, 5].filter((p) => p !== 1).length);
  const seen = new Set([4, 5]);
  let next = 4;
  while (seen.has(next)) next++;
  key("links.next-r", next);
  key("links.budget-r", Math.ceil(8 / 1));
});
const size = (bits: number) => 2 ** (32 - bits);
const network = (last: number, bits: number) =>
  Math.floor(last / size(bits)) * size(bits);
test("address block edges, exception, alignment and longest prefix", () => {
  key("routes.ip-b", 8 * 16 + " versus " + 4 * 8);
  key("routes.ip-i", 8 - "2001:db8:1::7".split(":").filter(Boolean).length);
  key("routes.cidr-b", size(27));
  key("routes.cidr-i", "192.0.2." + network(139, 26) + "/26");
  key("routes.cidr-p", size(31));
  const lookup = (n: number) =>
    [
      [224, 27],
      [192, 26],
      [0, 24],
    ].findIndex(([start, bits]) => network(n, bits) === start);
  key(
    "routes.cidr-a",
    ["192.0.2.224/27", "192.0.2.192/26", "192.0.2.0/24"][lookup(210)],
  );
  assert.deepEqual([191, 192, 223, 224, 255].map(lookup), [2, 1, 1, 0, 0]);
  key(
    "links.arp-p",
    "192.0.2." + (network(62, 26) === network(65, 26) ? 65 : 1),
  );
  key("routes.hosts-r", "/" + (32 - Math.ceil(Math.log2(50 + 2))));
  key("routes.aggregate-r", "192.0.2.0/" + (32 - Math.log2(2 * size(25))));
  key("routes.bgp-p", network(40, 25) === 0 ? "Y" : "X");
});
test("distance vectors, failed links and equal paths", () => {
  key("routes.rip-i", "A at cost " + Math.min(3 + 4, 1 + 8));
  key("routes.rip-a", Math.min(16, 15 + 1));
  function shortest(edges: [string, number][]) {
    const results: { path: string; cost: number }[] = [];
    function walk(path: string, cost: number) {
      const last = path.at(-1)!;
      if (last === "D") {
        results.push({ path, cost });
        return;
      }
      for (const [edge, w] of edges) {
        if (!edge.includes(last)) continue;
        const peer = edge.replace(last, "");
        if (!path.includes(peer)) walk(path + peer, cost + w);
      }
    }
    walk("A", 0);
    return results.sort((a, b) => a.cost - b.cost)[0];
  }
  key(
    "routes.ospf-i",
    shortest([
      ["AD", 9],
      ["AB", 2],
      ["BD", 4],
    ]).cost,
  );
  const graph: [string, number][] = [
    ["AB", 1],
    ["AC", 4],
    ["BC", 1],
    ["BD", 7],
    ["CD", 2],
  ];
  assert.equal(shortest(graph).cost, 4);
  key(
    "routes.ospf-a",
    shortest(graph.filter(([e]) => e !== "BC"))
      .path.split("")
      .join("–"),
  );
  const paths = [2 + 4, 3 + 3, 1 + 6];
  key(
    "routes.ospf-p",
    [..."ABC"].filter((_, i) => paths[i] === Math.min(...paths)).join(" and "),
  );
});
test("TCP gap, overlap, retransmission and wrap, control flags and credit", () => {
  function ack(first: number, ...segments: [number, number][]) {
    const received = new Set<number>();
    for (const [start, count] of segments)
      for (let i = 0; i < count; i++) received.add((start + i) >>> 0);
    while (received.has(first)) first = (first + 1) >>> 0;
    return first;
  }
  key("transport.sequence-b", "1–" + (ack(1, [1, 50], [101, 50]) - 1));
  key("transport.sequence-i", ack(700, [700, 25]));
  key("transport.sequence-a", ack(100, [120, 30], [100, 30]));
  key("transport.sequence-p", ack(4294967290, [4294967290, 12]));
  assert.equal(ack(15, [15, 2], [15, 2]), 17);
  key("transport.handshake-i", ack(900, [900, 1]));
  key(
    "transport.handshake-a",
    "(" + ack(40, [40, 1]) + ", " + ack(80, [80, 1]) + ")",
  );
  key("transport.receive-i", 6000 - 2200 + " bytes");
  key(
    "transport.receive-p",
    "Forward " + (2200 + 3300 - 1000 - 4000) + " bytes",
  );
  const credit = (rwnd: number, cwnd: number, flight: number) =>
    Math.max(0, Math.min(rwnd, cwnd) - flight);
  assert.equal(credit(0, 10, 1), 0);
  key("transport.congestion-i", credit(20, 12, 9) + " KiB");
  key("transport.congestion-a", (64000 * 8) / 0.08 / 1e6 + " Mbit/s");
  key("transport.congestion-p", Math.max(6 / 2, 2) + " MSS");
  key("transport.growth-i", 3 * 2 ** 3 + " MSS");
  key("transport.growth-a", (10 + 2) / 2);
  key("transport.growth-p", 8 + 8 / 2 + " MSS");
  key("transport.socket-a", 3 * 2);
  key(
    "transport.records-r",
    Math.floor(19 / 6) + " complete, " + (19 % 6) + " left",
  );
  key("transport.flight-r", (2e6 * 0.05) / 8 + " bytes");
});
test("datagrams, snapshots and nested headers", () => {
  key("transport.udp-i", 108 - 8 + " bytes");
  key("transport.udp-a", 1500 - 20 - 8 + " bytes");
  let highest = 81,
    accepted = 0;
  for (const n of [83, 82, 83])
    if (n > highest) {
      highest = n;
      accepted++;
    }
  key("transport.udp-p", accepted);
  key("protection.tunnel-a", 1500 - 64 + " bytes");
  key("protection.wrap-i", 100 + 20 + 20 + 14 + 4 + " bytes");
});
test("application timing and protocol parsing", () => {
  key("services.http-i", 2 * 45 + " ms");
  key("services.dns-i", 300 - 125 + " seconds");
  key("services.dns-p", [10, 30, 20, 4].reduce((a, b) => a + b) + " ms");
  key("services.dhcp-p", 8 + 8 / 2 + ":00");
  key(
    "services.ftp-p",
    "Control peer address, port " + "!!!49320!".split("!")[3],
  );
  key("services.serial-r", 3 * (25 + 5) + " ms");
});
test("all tracks, all offsets and all three due slots before 20 full base days", () => {
  let state = initial;
  for (const topic of ["routes", "services", "links"] as const) {
    const s = openItem(state, { mode: "practice", topic }, topic, 2);
    state = grade(s.state, s.opening, 0, true, 0, 3).state;
  }
  assert.equal(forecastDays, 21);
  for (const track of Object.keys(tracks) as Track[])
    for (let day = 1; day <= topics.length; day++) {
      const now = day * dayMs + 5,
        learner = { ...state, track };
      assert.deepEqual(
        new Set(planFor(learner, 0, now)),
        new Set(["routes", "services", "links"]),
      );
      const future: string[] = Array.from(
        { length: forecastDays - 1 },
        (_, i) => planFor(learner, i + 1, now),
      ).flat();
      assert.equal(future.length, 60);
      assert.deepEqual(
        new Set(future.slice(0, topics.length)),
        new Set(topics),
      );
      assert.deepEqual(future.slice(topics.length), future.slice(0, 2));
    }
});
