import { dependencies } from "../lib/dependencies.ts";
import { readFileSync, writeFileSync, copyFileSync } from "node:fs";
import { createHash } from "node:crypto";
const digest = (data) => createHash("sha256").update(data).digest("hex");
const routes = ["/", "/sql/count-after-left-join/", "/challenge/placement-01/"];
import { gzipSync } from "node:zlib";
import {
  book,
  indexedSkills,
  packedPath,
  shardPath,
} from "../lib/subjectBank.ts";
let raw = 0,
  compressed = 0;
for (const t of indexedSkills) {
  const data = readFileSync("out" + shardPath(t));
  const packed = gzipSync(data, { level: 9 });
  writeFileSync("out" + packedPath(t), packed);
  raw += data.length;
  compressed += packed.length;
}
const subjects = [...new Set(indexedSkills.map(book))].map((name) => {
  const files = indexedSkills
    .filter((t) => book(t) === name)
    .map((t) => {
      const url = packedPath(t),
        data = readFileSync("out" + url);
      return { url, size: data.length, hash: digest(data) };
    });
  return {
    name,
    version: digest(JSON.stringify(files)).slice(0, 12),
    size: files.reduce((n, f) => n + f.size, 0),
    files,
  };
});
const paths = new Set(routes);
const files = [];
for (const url of paths) {
  const name = url.split("?")[0];
  const data = readFileSync(
    "out" + name + (name.endsWith("/") ? "index.html" : ""),
  );
  files.push({ url, size: data.length, hash: digest(data) });
  if (name.endsWith("/") || name.endsWith(".css"))
    for (const path of dependencies(name, data.toString())) paths.add(path);
}
const version = digest(JSON.stringify(files)).slice(0, 12);
const size = files.reduce((n, f) => n + f.size, 0);
console.log(
  "Subject bytes",
  raw,
  "compressed",
  compressed,
  "raw starter",
  size + raw,
);
console.log("Measured starter", size, files.length);
if (size > 1300000 || files.length > 40)
  throw Error("Review the starter download budget before expanding.");
writeFileSync(
  "out/starter.json",
  JSON.stringify({ catalog: 15, version, size, files, subjects }),
);
copyFileSync("scripts/worker.js", "out/prepverse-worker.js");
console.log("Offline starter", version, files.length, "files", size, "bytes");
