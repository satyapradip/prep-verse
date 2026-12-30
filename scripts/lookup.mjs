// Local timing probe. Synthetic keys exercise the same id@revision Map shape,
// not the browser, network or a published question bank.
import assert from "node:assert/strict";
import { items, question } from "../lib/catalogue.ts";
function measure(label, entries, lookup) {
  const samples = [];
  for (let run = 0; run < 5; run++) {
    const start = performance.now();
    let sum = 0;
    for (let j = 0; j < 100000; j++) {
      const q = entries[j % entries.length];
      sum += lookup(q.id, q.revision).key;
    }
    samples.push(Number((performance.now() - start).toFixed(2)));
    assert.ok(sum > 0);
  }
  console.log(label, entries.length, samples);
}
measure("Catalogue", items, question);
const rows = Array.from({ length: 5000 }, (_, i) => ({
  id: "fixture-" + i,
  revision: 1,
  key: i % 4,
}));
const history = new Map(rows.map(q => [q.id + "@1", q]));
assert.equal(history.size, 5000);
measure("Synthetic map only", rows, (id, revision) => history.get(id + "@" + revision));
