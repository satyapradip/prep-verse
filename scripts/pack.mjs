import { readFileSync, writeFileSync, copyFileSync } from "node:fs";
import { createHash } from "node:crypto";
const digest = (data) => createHash("sha256").update(data).digest("hex");
const routes = ["/", "/sql/count-after-left-join/", "/challenge/placement-01/"];
import { gzipSync } from "node:zlib";
import { indexedSkills, packedPath, shardPath } from "../lib/subjectBank.ts";
let raw = 0,
  compressed = 0;
for (const t of indexedSkills) {
  const data = readFileSync("out" + shardPath(t));
  const packed = gzipSync(data, { level: 9 });
  writeFileSync("out" + packedPath(t), packed);
  raw += data.length;
  compressed += packed.length;
}
const paths = new Set([...routes, ...indexedSkills.map(packedPath)]);
const files = [];
for (const url of paths) {
  const name = url.split("?")[0];
  const data = readFileSync(
    "out" + name + (name.endsWith("/") ? "index.html" : ""),
  );
  files.push({ url, size: data.length, hash: digest(data) });
  if (routes.includes(url)) {
    for (const [, asset] of data
      .toString()
      // This offline client requires module-capable browsers. Leave the
      // online legacy fallback in the HTML but skip scripts they never load.
      .replace(/<script\b(?=[^>]*\snomodule\b)[^>]*>/gi, "")
      .matchAll(/(?:href|src)="(\/_next\/static\/[^"]+|\/icon\.svg[^"]*)"/g))
      paths.add(asset);
  }
  if (name.endsWith(".css")) {
    for (const [, font] of data
      .toString()
      .matchAll(/url\(["']?(\.\.\/media\/[^"')]+\.woff2)/g))
      paths.add(new URL(font, "http://localhost" + name).pathname);
  }
}
const version = digest(JSON.stringify(files)).slice(0, 12);
const size = files.reduce((n, f) => n + f.size, 0);
console.log(
  "Subject bytes",
  raw,
  "compressed",
  compressed,
  "raw starter",
  size + raw - compressed,
);
console.log("Measured starter", size, files.length);
if (size > 1300000 || files.length > 40)
  throw Error("Review the starter download budget before expanding.");
writeFileSync(
  "out/starter.json",
  JSON.stringify({ catalog: 11, version, size, files }),
);
copyFileSync("scripts/worker.js", "out/prepverse-worker.js");
console.log("Offline starter", version, files.length, "files", size, "bytes");
