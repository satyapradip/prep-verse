import { readFileSync } from "node:fs";
import { oopSkills } from "../lib/content/oopIndex.ts";
import { acceptShard, shardPath } from "../lib/oop.ts";
import { validateContent, items } from "../lib/catalogue.ts";
for (const t of oopSkills) {
  const bytes = Uint8Array.from(readFileSync("public" + shardPath(t)));
  await acceptShard(t, bytes.buffer);
}
validateContent(items);
