import {
  shards as oopShards,
  oopSkills,
  positions,
  transferPositions,
  type OopSkill,
} from "./content/oopIndex.ts";
import type { Authored } from "./content/author.ts";

import {
  dbShards,
  dbSkills,
  dbPositions,
  dbTransfers,
  type DbSkill,
} from "./content/dbIndex.ts";
import {
  osShards,
  osSkills,
  osPositions,
  osTransfers,
  type OsSkill,
} from "./content/osIndex.ts";
import {
  netShards,
  netSkills,
  netPositions,
  netTransfers,
  type NetSkill,
} from "./content/netIndex.ts";
import {
  javaShards,
  javaSkills,
  javaPositions,
  javaTransfers,
  type JavaSkill,
} from "./content/javaIndex.ts";
import {
  pyShards,
  pySkills,
  pyPositions,
  pyTransfers,
  type PySkill,
} from "./content/pythonIndex.ts";
type Skill = PySkill | JavaSkill | NetSkill | OopSkill | DbSkill | OsSkill;
export function book(t: Skill) {
  if (Object.hasOwn(pyShards, t)) return "Python";
  if (Object.hasOwn(javaShards, t)) return "Java";
  if (Object.hasOwn(netShards, t)) return "Networks";
  return Object.hasOwn(osShards, t)
    ? "OS"
    : Object.hasOwn(dbShards, t)
      ? "DBMS"
      : "OOP";
}
export const shards = {
  ...oopShards,
  ...dbShards,
  ...osShards,
  ...netShards,
  ...javaShards,
  ...pyShards,
};
export const indexedSkills: Skill[] = [
  ...oopSkills,
  ...dbSkills,
  ...osSkills,
  ...netSkills,
  ...javaSkills,
  ...pySkills,
];
export const levels = ["Beginner", "Intermediate", "Advanced", "Pro"] as const;
export const codes = "biap";
type Body = Pick<
  Authored,
  "prompt" | "code" | "hint" | "explanation" | "choices" | "reasons"
> & { objective: string; secondHint: string };
type IndexedId = `${Skill}.${string}`;
const list = (skills: Skill[]) =>
  skills.flatMap((topic) =>
    shards[topic].concepts.map((slug) => ({ slug, topic })),
  );
export const concepts = list(oopSkills),
  dbConcepts = list(dbSkills),
  osConcepts = list(osSkills),
  netConcepts = list(netSkills),
  javaConcepts = list(javaSkills),
  pyConcepts = list(pySkills);
const loaded = new Map<Skill, Map<string, Body>>();
function requireBody(topic: Skill, id: string) {
  const found = loaded.get(topic)?.get(id);
  if (!found) throw Error("Question text unavailable. Reconnect and retry.");
  return found;
}
// The grading index stays available without fetching any learner-facing text.
// The published rotation is part of revision 1, including the order of distractors.
function indexed(topic: Skill, slug: string, letter: string, level?: number) {
  const id: IndexedId = `${topic}.${slug}`;
  const body = () => requireBody(topic, id);
  return {
    id,
    topic,
    revision: 1,
    key: "ABCD".indexOf(letter),
    role: level === undefined ? ("followup" as const) : ("practice" as const),
    difficulty: level === undefined ? "Transfer" : levels[level],
    get objective() {
      return body().objective;
    },
    get secondHint() {
      return body().secondHint;
    },
    get prompt() {
      return body().prompt;
    },
    get code() {
      return body().code;
    },
    get hint() {
      return body().hint;
    },
    get explanation() {
      return body().explanation;
    },
    get choices() {
      return body().choices;
    },
    get reasons() {
      return body().reasons;
    },
  } satisfies Authored;
}
function bank(skills: Skill[], positions: string[], transferPositions: string) {
  const concepts = list(skills);
  return [
    ...levels.flatMap((_, level) =>
      concepts.map(({ slug, topic }, i) =>
        indexed(topic, slug + "-" + codes[level], positions[level][i], level),
      ),
    ),
    ...skills.flatMap((topic, i) =>
      shards[topic].reviews.map((slug, j) =>
        indexed(topic, slug, transferPositions[3 * i + j]),
      ),
    ),
  ];
}
export const oopItems = bank(oopSkills, positions, transferPositions);
export const dbItems = bank(dbSkills, dbPositions, dbTransfers);
export const osItems = bank(osSkills, osPositions, osTransfers);
export const netItems = bank(netSkills, netPositions, netTransfers);
export const javaItems = bank(javaSkills, javaPositions, javaTransfers);
export const pyItems = bank(pySkills, pyPositions, pyTransfers);
const bySkill = new Map(
  indexedSkills.map((t) => [t, new Map<string, (typeof oopItems)[number]>()]),
);
for (const q of [
  ...oopItems,
  ...dbItems,
  ...osItems,
  ...netItems,
  ...javaItems,
  ...pyItems,
])
  bySkill.get(q.topic)!.set(q.id, q);
export const shardPath = (t: Skill) =>
  "/" + book(t).toLowerCase() + "/" + t + "-v1.txt";
export const packedPath = (t: Skill) => shardPath(t).replace(".txt", ".bin");
export async function unpack(t: Skill, bytes: ArrayBuffer) {
  check(bytes.byteLength <= 64000);
  const stream = new Blob([bytes])
    .stream()
    .pipeThrough(new DecompressionStream("gzip"))
    .getReader();
  const raw = new Uint8Array(64000);
  let n = 0;
  try {
    while (true) {
      const { value, done } = await stream.read();
      if (done) break;
      check(n + value.length <= raw.length);
      raw.set(value, n);
      n += value.length;
    }
  } finally {
    await stream.cancel();
  }
  const result = raw.buffer.slice(0, n);
  await verifyDigest(t, result);
  return result;
}
function check(ok: unknown): asserts ok {
  if (!ok)
    throw Error(
      "Incompatible question file. Reconnect and update your offline pack.",
    );
}
async function verifyDigest(t: Skill, bytes: ArrayBuffer) {
  check(bytes.byteLength <= 64000);
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  check(
    Array.from(new Uint8Array(hash), (b) =>
      b.toString(16).padStart(2, "0"),
    ).join("") === shards[t].hash,
  );
}
export async function acceptShard(t: Skill, bytes: ArrayBuffer) {
  await verifyDigest(t, bytes);
  const incoming = new Map<string, Body>(),
    expected = bySkill.get(t)!;
  for (const line of new TextDecoder("utf-8", { fatal: true })
    .decode(bytes)
    .trim()
    .split("\n")) {
    const fields = line.split("|");
    check(
      fields.length === 13 &&
        fields.every((f) => f.trim() === f && f.length > 0 && f.length <= 640),
    );
    const [
      slug,
      objective,
      stem,
      hint,
      secondHint,
      answer,
      explanation,
      ...pairs
    ] = fields;
    const [prompt, example = "", extra] = stem.split("~");
    const id = t + "." + slug,
      meta = expected.get(id);
    check(
      meta &&
        !incoming.has(id) &&
        meta.key >= 0 &&
        prompt &&
        !extra &&
        hint !== secondHint,
    );
    const choices = pairs.filter((_, i) => !(i % 2)),
      reasons: (string | null)[] = pairs.filter((_, i) => i % 2);
    choices.splice(meta.key, 0, answer);
    reasons.splice(meta.key, 0, null);
    check(new Set(choices).size === 4 && new Set(reasons).size === 4);
    incoming.set(id, {
      prompt,
      objective,
      hint,
      secondHint,
      choices,
      reasons,
      explanation,
      code: example.replaceAll("\\n", "\n"),
    });
  }
  check(incoming.size === expected.size);
  loaded.set(t, incoming);
}
const inFlight = new Map<Skill, Promise<void>>();
// An old worker may still control a restored tab. Read only the committed
// pack, never a partially staged cache. acceptShard verifies the body again.
async function installedShard(t: Skill) {
  if (!("caches" in globalThis)) return;
  const pointer = await caches.match("/starter.json", {
    cacheName: "prepverse-index",
  });
  if (!pointer) return;
  const root = await pointer.json();
  const selected = root.subjects?.find(
    (entry: { name: string }) => entry.name === book(t),
  );
  const meta = selected
    ? { cache: root.active?.[selected.name], files: selected.files }
    : root;
  if (
    typeof meta.cache !== "string" ||
    !meta.cache.startsWith("prepverse-pack-") ||
    !Array.isArray(meta.files)
  )
    return;
  const path = packedPath(t);
  if (!meta.files.some((f: { url?: string }) => f?.url === path)) return;
  const response = await caches.match(path, { cacheName: meta.cache });
  if (response?.ok)
    await acceptShard(t, await unpack(t, await response.arrayBuffer()));
}
async function fetchSkill(t: Skill) {
  try {
    await installedShard(t).catch(() => undefined);
    if (loaded.has(t)) return;
    if (globalThis.navigator?.onLine === false)
      throw Error("Subject is not saved offline");
    const res = await fetch(shardPath(t), {
      credentials: "omit",
      redirect: "error",
      mode: "same-origin",
      referrerPolicy: "no-referrer",
      signal: AbortSignal.timeout(15000),
    });
    check(res.ok && Number(res.headers.get("Content-Length")) <= 64000);
    await acceptShard(t, await res.arrayBuffer());
  } catch {
    throw Error(
      `Could not verify ${book(t)} questions. Reconnect or download ${book(t)} in Offline & backup, then retry. Saved progress is unchanged.`,
    );
  } finally {
    inFlight.delete(t);
  }
}
export function missing(ids: readonly string[]) {
  const needed = new Set<Skill>();
  for (const id of ids) {
    const t = id.split(".")[0] as Skill;
    if (bySkill.has(t) && !loaded.has(t)) needed.add(t);
  }
  return [...needed];
}
export async function prepare(ids: readonly string[]) {
  await Promise.all(
    missing(ids).map((t) => {
      const pending = inFlight.get(t) ?? fetchSkill(t);
      inFlight.set(t, pending);
      return pending;
    }),
  );
}
