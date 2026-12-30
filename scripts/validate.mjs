import { readFileSync } from "node:fs";
import { indexedSkills } from "../lib/subjectBank.ts";
import { acceptShard, shardPath } from "../lib/subjectBank.ts";
import { validateContent, items } from "../lib/catalogue.ts";
for (const t of indexedSkills) {
  const bytes = Uint8Array.from(readFileSync("public" + shardPath(t)));
  await acceptShard(t, bytes.buffer);
}
validateContent(items);
