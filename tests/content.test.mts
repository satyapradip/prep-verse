import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import {
  challengeIds,
  items,
  question,
  skills,
  topics,
  validateContent,
  type ItemId,
} from "../lib/catalogue.ts";
import { legacyItems, isLegacyTopic } from "../lib/storage.ts";
import old from "../prototype/bank.js";
import { reportQuery } from "../lib/report.ts";
function answer(id: ItemId) {
  const q = question(id);
  return q.choices[q.key];
}
test("catalogue integrity, unique IDs and fixed challenge", () => {
  validateContent(items);
  assert.equal(items.length, 1104);
  assert.deepEqual(challengeIds, ["sql.club", "aptitude.price", "dsa.discard"]);
  for (const topic of topics) {
    if (!isLegacyTopic(topic)) continue;
    const prior = old.find((s) => s.subject === skills[topic].subject);
    assert.ok(prior);
    legacyItems[topic].forEach((id, n) => {
      const item = question(id, 1);
      assert.equal(item.role, "practice");
      assert.equal(item.topic, topic);
      assert.equal(item.prompt, prior.variants[n][0]);
      assert.equal(item.key, prior.variants[n][3]);
    });
  }
  const q = items[0];
  for (const invalid of [
    { ...q, key: 4 },
    { ...q, hint: "" },
    { ...q, revision: 0 },
    { ...q, choices: ["x", "x", "z", "w"] },
    { ...q, id: items[1].id },
  ]) {
    assert.throws(() => validateContent([invalid, ...items.slice(1)]));
  }
  assert.throws(() =>
    validateContent(items.filter((i) => i.id !== "sql.attendance")),
  );
});
test("SQL questions and guide agree with disposable SQLite fixtures", () => {
  const db = new DatabaseSync(":memory:");
  try {
    db.exec(`CREATE TABLE clubs(id PRIMARY KEY); INSERT INTO clubs VALUES(1);
 CREATE TABLE members(id PRIMARY KEY,club_id);
 CREATE TABLE rooms(id PRIMARY KEY);INSERT INTO rooms VALUES(1),(2);
 CREATE TABLE bookings(id PRIMARY KEY,room_id);INSERT INTO bookings VALUES(10,1),(11,1);
 CREATE TABLE machines(id PRIMARY KEY);INSERT INTO machines VALUES(1),(2);
 CREATE TABLE repairs(id PRIMARY KEY,machine_id,status);INSERT INTO repairs VALUES(1,1,'done'),(2,2,'open');
 CREATE TABLE routes(id PRIMARY KEY,name);INSERT INTO routes VALUES(1,'Cedar'),(2,'Pine');
 CREATE TABLE tickets(id PRIMARY KEY,route_id);INSERT INTO tickets VALUES(41,1),(42,1);`);
    const rows = (sql: string) =>
      db
        .prepare(sql)
        .all()
        .map((r) => Object.values(r));
    assert.equal(
      String(rows(question("sql.club").code)[0][1]),
      answer("sql.club"),
    );
    assert.deepEqual(
      rows(
        "SELECT " +
          answer("sql.deliveries") +
          " FROM clubs LEFT JOIN members d ON clubs.id=d.club_id",
      ),
      [[0]],
    );
    assert.equal(
      "(" + rows(question("sql.attendance").code)[0].join(", ") + ")",
      answer("sql.attendance"),
    );
    assert.equal(answer("sql.repairs"), "In ON with the key comparison");
    assert.deepEqual(
      rows(
        question("sql.repairs").code.replace(
          "GROUP BY",
          "AND r.status='done' GROUP BY",
        ) + " ORDER BY m.id",
      ),
      [
        [1, 1],
        [2, 0],
      ],
    );
    for (let n = 0; n <= 3; n++) {
      assert.deepEqual(rows(reportQuery), [
        ["Cedar", 2, 2],
        ["Pine", Math.max(1, n), n],
      ]);
      db.prepare("INSERT INTO tickets VALUES(?,2)").run(51 + n);
    }
  } finally {
    db.close();
  }
});
test("arithmetic and binary search reference calculations", () => {
  assert.equal(
    answer("aptitude.price"),
    Math.round(100 - 100 * 1.2 * 0.8) + "% lower",
  );
  assert.equal(answer("aptitude.discount"), "33⅓%");
  assert.equal((75 * 4) / 3, 100);
  assert.equal(
    answer("aptitude.audience"),
    String(Math.round(216 / 0.9 / 1.2)),
  );
  assert.equal(70 * 0.8 - 55, 1);
  assert.equal(answer("aptitude.bandwidth"), "B, by 1% of the original time");
  assert.equal(answer("dsa.discard"), "low = mid + 1");
  assert.equal(Math.floor((0 + 1) / 2), 0);
  assert.equal(answer("dsa.stall"), "It repeats the same interval");
  const values = [2, 6, 10, 10, 14];
  let low = 0,
    high = values.length;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (values[mid] >= 10) high = mid;
    else low = mid + 1;
  }
  assert.equal(low, 2);
  assert.equal(answer("dsa.threshold"), "high = mid");
  assert.equal(Math.ceil((4 + 5) / 2), 5);
  assert.equal(answer("dsa.cutoff"), "ceil((low + high) / 2)");
});
test("trusted closure reference implementations and OS concept keys", () => {
  let n = 2;
  const read = () => n;
  n = 7;
  assert.equal(answer("js.binding"), String(read()));
  const funcs = [];
  for (var i = 0; i < 3; i++) funcs.push(() => i);
  const list = (ns: number[]) => "[" + ns.join(", ") + "]";
  assert.equal(answer("js.loop"), list(funcs.map((f) => f())));
  function make() {
    let v = 0;
    return () => ++v;
  }
  const a = make(),
    b = make();
  assert.equal(answer("js.factory"), list([a(), b(), a()]));
  const box = { n: 3 };
  const saved = box.n;
  const pair = () => [saved, box.n];
  box.n += 2;
  assert.equal(answer("js.snapshot"), list(pair()));
  assert.equal(answer("os.order"), "Circular wait");
  assert.equal(answer("os.release"), "Hold and wait");
  assert.equal(answer("os.printer"), "No preemption");
  assert.equal(answer("os.cycle"), "R waits for A");
});
