import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { pages, publicURLs } from "../lib/publicPages.ts";
const read = (path) => readFileSync(join("out", path), "utf8");
const sitemap = read("sitemap.xml");
assert.equal((sitemap.match(/<loc>/g) || []).length, publicURLs.size);
for (const [id, page] of Object.entries(pages)) {
  const html = read(page.path + "index.html").split("</head>")[0];
  assert.ok(html.includes("<title>" + page.title + "</title>"));
  assert.ok(
    html.includes('name="description" content="' + page.description + '"'),
  );
  assert.ok(html.includes('property="og:title" content="' + page.title + '"'));
  const url = publicURLs.get(id);
  if (url) {
    assert.ok(html.includes('name="robots" content="index, follow"'));
    assert.ok(html.includes('rel="canonical" href="' + url + '"'));
    assert.ok(sitemap.includes("<loc>" + url + "</loc>"));
  } else assert.ok(!html.includes('rel="canonical"'));
}
const routes = readdirSync("out", { recursive: true }).filter((x) =>
  x.endsWith(".html"),
);
for (const path of routes) {
  const urlPath = "/" + path.replaceAll("\\", "/").replace(/index.html$/, "");
  if ([...publicURLs.values()].some((url) => new URL(url).pathname === urlPath))
    continue;
  assert.ok(read(path).includes('name="robots" content="noindex'), path);
}
assert.ok(read(pages.guide.path + "index.html").includes("<table>"));
const pack = JSON.parse(read("starter.json"));
assert.equal(
  pack.size,
  pack.files.reduce((sum, f) => sum + f.size, 0),
);
assert.equal(pack.catalog, 11);
assert.ok(pack.size <= 1300000 && pack.files.length <= 40);
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
assert.equal(pack.version, hash(JSON.stringify(pack.files)).slice(0, 12));
const urls = new Set(pack.files.map((f) => f.url));
import {
  indexedSkills,
  packedPath,
  shards,
  shardPath,
  unpack,
} from "../lib/subjectBank.ts";
for (const t of indexedSkills) {
  const path = packedPath(t);
  assert.ok(urls.has(path));
  const data = await unpack(
    t,
    Uint8Array.from(readFileSync("out" + path)).buffer,
  );
  assert.equal(hash(Buffer.from(data)), shards[t].hash);
  assert.deepEqual(Buffer.from(data), readFileSync("public" + shardPath(t)));
}
for (const page of ["/", pages.guide.path, pages.challenge.path]) {
  const tags =
    read(page + "index.html").match(/<(?:script|link)\b[^>]+>/gi) ?? [];
  for (const tag of tags) {
    const url = tag.match(/(?:href|src)="(\/_next\/static\/[^"]+)"/)?.[1];
    if (url && !/\bnomodule\b/i.test(tag)) assert.ok(urls.has(url), url);
  }
}
assert.equal(urls.size, pack.files.length);
for (const path of ["/", pages.guide.path, pages.challenge.path])
  assert.ok(urls.has(path));
for (const f of pack.files) {
  const path = f.url.split("?")[0];
  assert.ok(
    ["/", pages.guide.path, pages.challenge.path, "/icon.svg"].includes(path) ||
      path.startsWith("/_next/static/") ||
      indexedSkills.some((t) => packedPath(t) === path),
  );
  const bytes = readFileSync(
    join("out", path, path.endsWith("/") ? "index.html" : ""),
  );
  assert.equal(f.size, bytes.length);
  assert.equal(f.hash, hash(bytes));
}
assert.equal(
  read("prepverse-worker.js"),
  readFileSync("scripts/worker.js", "utf8"),
);
console.log(
  routes.length +
    " static HTML files checked, " +
    publicURLs.size +
    " approved URLs",
);
