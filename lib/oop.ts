import {
  shards,
  oopSkills,
  positions,
  transferPositions,
  type OopSkill,
} from "./content/oopIndex.ts";
import type { Authored } from "./content/author.ts";

export const levels = ["Beginner", "Intermediate", "Advanced", "Pro"] as const;
export const codes = "biap";
type Body = Pick<
  Authored,
  "prompt" | "code" | "hint" | "explanation" | "choices" | "reasons"
> & { objective: string; secondHint: string };
export type OopId = `${OopSkill}.${string}`;
export const concepts = oopSkills.flatMap((topic) =>
  shards[topic].concepts.map((slug) => ({ slug, topic })),
);
const loaded = new Map<OopSkill, Map<string, Body>>();
function requireBody(topic: OopSkill, id: string) {
  const found = loaded.get(topic)?.get(id);
  if (!found) throw Error("Question text unavailable. Reconnect and retry.");
  return found;
}
// The grading index stays available without fetching any learner-facing text.
// The published rotation is part of revision 1, including the order of distractors.
function indexed(
  topic: OopSkill,
  slug: string,
  letter: string,
  level?: number,
) {
  const id: OopId = `${topic}.${slug}`;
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
export const oopItems = [
  ...levels.flatMap((_, level) =>
    concepts.map(({ slug, topic }, i) =>
      indexed(topic, slug + "-" + codes[level], positions[level][i], level),
    ),
  ),
  ...oopSkills.flatMap((topic, i) =>
    shards[topic].reviews.map((slug, j) =>
      indexed(topic, slug, transferPositions[3 * i + j]),
    ),
  ),
];
const bySkill = new Map(
  oopSkills.map((t) => [t, new Map<string, (typeof oopItems)[number]>()]),
);
for (const q of oopItems) bySkill.get(q.topic)!.set(q.id, q);
export const shardPath = (t: OopSkill) => "/oop/" + t + "-v1.txt";
function check(ok: unknown): asserts ok {
  if (!ok)
    throw Error(
      "Incompatible question file. Reconnect and update your offline pack.",
    );
}
export async function acceptShard(t: OopSkill, bytes: ArrayBuffer) {
  check(bytes.byteLength <= 64000);
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  check(
    Array.from(new Uint8Array(hash), (b) =>
      b.toString(16).padStart(2, "0"),
    ).join("") === shards[t].hash,
  );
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
const inFlight = new Map<OopSkill, Promise<void>>();
// An old worker may still control a restored tab. Read only the committed
// pack, never a partially staged cache. acceptShard verifies the body again.
async function installedShard(t: OopSkill) {
  if (!("caches" in globalThis)) return;
  const pointer = await caches.match("/starter.json", {
    cacheName: "prepverse-index",
  });
  if (!pointer) return;
  const meta = await pointer.json();
  if (
    typeof meta.cache !== "string" ||
    !meta.cache.startsWith("prepverse-pack-") ||
    !Array.isArray(meta.files)
  )
    return;
  const path = shardPath(t);
  if (
    meta.files.some(
      (f: { url?: string; hash?: string }) =>
        f?.url === path && f.hash === shards[t].hash,
    )
  )
    return caches.match(path, { cacheName: meta.cache });
}
async function fetchSkill(t: OopSkill) {
  try {
    const res =
      (await installedShard(t).catch(() => undefined)) ??
      (await fetch(shardPath(t), {
        credentials: "omit",
        redirect: "error",
        mode: "same-origin",
        referrerPolicy: "no-referrer",
        signal: AbortSignal.timeout(15000),
      }));
    check(res.ok && Number(res.headers.get("Content-Length")) <= 64000);
    await acceptShard(t, await res.arrayBuffer());
  } catch {
    throw Error(
      "Could not verify OOP questions. Reconnect or update Offline & backup, then retry. Saved progress is unchanged.",
    );
  } finally {
    inFlight.delete(t);
  }
}
export function missing(ids: readonly string[]) {
  const needed = new Set<OopSkill>();
  for (const id of ids) {
    const t = id.split(".")[0] as OopSkill;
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
