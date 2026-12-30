import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { dbItems } from "../lib/subjectBank.ts";

// Only immutable author examples from the checked-in, hash-pinned bank.
// No eval, file database, extension loading, network, or student input.
type Row = (number | string | null)[];
const L = "CREATE TABLE L(k);",
  R = "CREATE TABLE R(k);",
  S = "CREATE TABLE S(n);",
  log = "CREATE TABLE Log(n);",
  sales = "CREATE TABLE Sales(team,n);";
const examples: Record<string, [string, Row[], string?]> = {
  "files-p": [
    "CREATE TABLE Stock(id PRIMARY KEY,n INTEGER);INSERT INTO Stock VALUES(7,1)",
    [[0]],
  ],
  "primary-a": [
    "CREATE TABLE T(id INTEGER PRIMARY KEY,v TEXT); INSERT INTO T VALUES(7,'a')",
    [[8]],
  ],
  "ddl-i": [
    "CREATE TABLE T(id,v);INSERT INTO T VALUES(1,4),(2,NULL),(3,8)",
    [[1, 5]],
  ],
  "ddl-a": [
    sales +
      "INSERT INTO Sales VALUES('A',2),('A',5),('B',6),('B',6),('C',NULL)",
    [["B", 12]],
  ],
  "ddl-p": [
    sales + "INSERT INTO Sales VALUES('A',2),('A',8),('B',20)",
    [[12.5]],
  ],
  "dcl-i": [log, [[1], [3]]],
  "dcl-a": [log, [[0]]],
  "inner-b": [
    L + R + "INSERT INTO L VALUES(1),(2),(3); INSERT INTO R VALUES(2),(4)",
    [[2]],
  ],
  "inner-i": [
    L +
      R +
      "INSERT INTO L VALUES(1),(1),(2); INSERT INTO R VALUES(1),(1),(1),(3)",
    [[6]],
  ],
  "inner-a": [
    L +
      R +
      "INSERT INTO L VALUES(NULL),(NULL),(2); INSERT INTO R VALUES(NULL),(2),(3)",
    [[3]],
  ],
  "outer-b": [L + R + "INSERT INTO L VALUES(8)", [[8, null]]],
  "outer-i": [
    L +
      "CREATE TABLE R(k,ok);INSERT INTO L VALUES(1),(2); INSERT INTO R VALUES(1,0),(2,1)",
    [
      [1, null],
      [2, 1],
    ],
  ],
  "outer-a": [
    L +
      "CREATE TABLE R(k,note);INSERT INTO L VALUES(1),(2),(3); INSERT INTO R VALUES(1,NULL),(2,'x')",
    [[1], [3]],
  ],
  "outer-p": [
    L +
      "CREATE TABLE R(k,n);INSERT INTO L VALUES(1),(2); INSERT INTO R VALUES(1,0),(1,4)",
    [
      [1, 2, 4],
      [2, 0, 0],
    ],
  ],
  "self-b": [
    "CREATE TABLE Sizes(s);CREATE TABLE Colours(c); INSERT INTO Sizes VALUES(1),(2),(3);INSERT INTO Colours VALUES(1),(2),(3),(4)",
    [[12]],
  ],
  "self-i": [
    "CREATE TABLE Staff(id,boss);INSERT INTO Staff VALUES(1,NULL),(2,1),(3,1),(4,2)",
    [[4]],
  ],
  "self-a": [
    "CREATE TABLE S(id);INSERT INTO S VALUES(1),(2),(3),(4),(5)",
    [[10]],
  ],
  "self-p": [
    "CREATE TABLE E(t);INSERT INTO E VALUES(1),(3),(6)",
    [
      [1, 3],
      [1, 6],
      [3, 6],
    ],
  ],
  "sub-b": [S + "INSERT INTO S VALUES(2),(4),(9)", [[9]]],
  "sub-i": [
    L + R + "INSERT INTO L VALUES(1),(2),(3); INSERT INTO R VALUES(2),(2),(3)",
    [[2], [3]],
  ],
  "sub-a": [
    L + R + "INSERT INTO L VALUES(1),(2),(3); INSERT INTO R VALUES(2),(NULL)",
    [],
  ],
  "sub-p": [
    "CREATE TABLE S(team,n);INSERT INTO S VALUES('A',5),('A',5),('A',2),('B',3)",
    [[5], [5], [3]],
  ],
  "view-i": [S + "INSERT INTO S VALUES(3),(7)", [[0]]],
  "view-a": [
    S + "INSERT INTO S VALUES(3)",
    [[3]],
    "cannot modify V because it is a view",
  ],
  "trigger-i": [S + log, [[4], [10]]],
  "trigger-a": [S + log + "INSERT INTO S VALUES(4),(7)", [[3]]],
  "trigger-p": [S + log, [[0]]],
  "empty-r": [S, [[0, null, null]]],
  "ties-r": [
    "CREATE TABLE Scores(id PRIMARY KEY,score);INSERT INTO Scores VALUES(2,9),(1,9),(3,7)",
    [[1]],
  ],
  "distinct-r": [S + "INSERT INTO S VALUES(NULL),(4),(4),(8)", [[4, 3, 2]]],
};
const sql = dbItems.filter((q) => q.code);
test("every executable DBMS example has one disposable SQLite fixture", () => {
  assert.deepEqual(
    sql.map((q) => q.id.split(".")[1]).sort(),
    Object.keys(examples).sort(),
  );
  for (const q of sql) assert.match(q.prompt, /SQLite/);
});
for (const q of sql)
  test("SQLite · " + q.id, () => {
    const db = new DatabaseSync(":memory:");
    try {
      const [seed, expected, error] = examples[q.id.split(".")[1]];
      db.exec(seed);
      let query = q.code.trim().replace(/;$/, "");
      if (error) {
        assert.throws(() => db.exec(q.code), { message: error });
        query = "SELECT n FROM S";
      } else {
        // Split only at the final statement boundary, preserving trigger bodies.
        const start = query.lastIndexOf(";") + 1;
        if (start) db.exec(query.slice(0, start));
        query = query.slice(start);
      }
      const statement = db.prepare(query);
      statement.setReturnArrays(true);
      const rows = statement.all();
      if (q.id === "models.files-p") {
        assert.deepEqual(statement.all(), []);
        assert.equal(db.prepare("SELECT n FROM Stock").get()?.n, 0);
      }
      // Compare serialized rows as a multiset. Duplicate column names and SQL nulls survive.
      const canonical = (xs: unknown[]) => {
        const encoded = xs.map((x) => JSON.stringify(x));
        return /ORDER BY/i.test(query) ? encoded : encoded.sort();
      };
      assert.deepEqual(canonical(rows), canonical(expected));
    } finally {
      db.close();
    }
  });
test("SQLite counterexamples for compulsory values, composite references, row identity and fan-out", () => {
  const db = new DatabaseSync(":memory:", {
    enableForeignKeyConstraints: true,
  });
  try {
    db.exec(
      "CREATE TABLE P(a,b,PRIMARY KEY(a,b)); INSERT INTO P VALUES(1,7),(2,8);CREATE TABLE C(a,b,FOREIGN KEY(a,b) REFERENCES P ON DELETE CASCADE);INSERT INTO C VALUES(1,NULL),(1,7),(1,7),(2,8)",
    );
    for (const pair of ["1,8", "2,7", "3,0"])
      assert.throws(
        () => db.exec("INSERT INTO C VALUES(" + pair + ")"),
        /FOREIGN KEY/,
      );
    db.exec("DELETE FROM P WHERE a=1");
    assert.equal(
      db.prepare("SELECT COUNT(*) AS n FROM C WHERE b IS NOT NULL").get()?.n,
      1,
    );
    assert.throws(() => db.exec("INSERT INTO P VALUES(2,8)"), /UNIQUE/);
    db.exec(
      "CREATE TABLE F(n CHECK(n>=0)); INSERT INTO F VALUES(NULL); CREATE TABLE G(n NOT NULL CHECK(n>=0))",
    );
    for (const n of ["NULL", "-1"])
      assert.throws(() => db.exec("INSERT INTO G VALUES(" + n + ")"));
    const joined = db
      .prepare(
        "WITH Line(id,v) AS (VALUES(1,5),(1,5)), Pay(id) AS (VALUES(1),(1),(1)) SELECT sum(v) AS total,sum(distinct v) AS bad FROM Line JOIN Pay USING(id)",
      )
      .get()!;
    assert.deepEqual([joined.total, joined.bad], [30, 5]);
  } finally {
    db.close();
  }
});
