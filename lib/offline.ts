import { dependencies } from "./dependencies.ts";
import { draftGuard, transaction } from "./database.ts";
import { book, indexedSkills, packedPath, unpack } from "./subjectBank.ts";
type Asset = { url: string; size: number; hash: string };
type Payload = { version: string; size: number; files: Asset[] };
export type SubjectPack = Payload & { name: ReturnType<typeof book> };
type Selection = Partial<Record<SubjectPack["name"], string>>;
export type Pack = {
  subjects?: SubjectPack[];
  version: string;
  size: number;
  files: Asset[];
  catalog?: number;
};
export type Installed = Pack & { cache: string; active?: Selection };
const pointer = "/starter.json",
  prefix = "prepverse-pack-",
  index = "prepverse-index";
const pages = ["/", "/sql/count-after-left-join/", "/challenge/placement-01/"];
const worker = "/prepverse-worker.js";
const options: RequestInit = {
  cache: "no-store",
  credentials: "omit",
  mode: "same-origin",
  redirect: "error",
  referrerPolicy: "no-referrer",
};
function check(ok: unknown): asserts ok {
  if (!ok) throw Error("Incomplete or incompatible pack. Connect and retry.");
}
function validate(pack: Pack) {
  check(
    /^[a-f0-9]{12}$/.test(pack.version) &&
      Array.isArray(pack.files) &&
      (pack.catalog === undefined ||
        pack.catalog === 3 ||
        pack.catalog === 4 ||
        pack.catalog === 5 ||
        pack.catalog === 6 ||
        pack.catalog === 7 ||
        pack.catalog === 8 ||
        pack.catalog === 9 ||
        pack.catalog === 10 ||
        pack.catalog === 11 ||
        pack.catalog === 12 ||
        pack.catalog === 13 ||
        pack.catalog === 14 ||
        pack.catalog === 15) &&
      pack.files.length <= 40 &&
      pack.size <= 1300000,
  );
  const urls = new Set<string>();
  let size = 0;
  for (const f of pack.files) {
    check(
      typeof f.url === "string" &&
        new URL(f.url, "https://local.invalid").href ===
          "https://local.invalid" + f.url,
    );
    check(
      pages.includes(f.url) ||
        indexedSkills.some((t) => packedPath(t) === f.url) ||
        /^\/oop\/[a-z]+-v[1-9]\d*\.txt$/.test(f.url) ||
        /^\/_next\/static\/(chunks|media)\/[\w.-]+\.(js|css|woff2)$/.test(
          f.url,
        ) ||
        /^\/icon\.svg(\?[\w.-]+)?$/.test(f.url),
    );
    check(
      !urls.has(f.url) &&
        Number.isSafeInteger(f.size) &&
        f.size > 0 &&
        /^[a-f0-9]{64}$/.test(f.hash),
    );
    urls.add(f.url);
    size += f.size;
  }
  check(
    size === pack.size &&
      pages.every((p) => urls.has(p)) &&
      pack.files.some((f) => f.url.endsWith(".js")) &&
      pack.files.some((f) => f.url.endsWith(".css")),
  );
  return pack;
}
export function supported() {
  return (
    process.env.NODE_ENV === "production" &&
    isSecureContext &&
    "serviceWorker" in navigator &&
    "caches" in window &&
    "DecompressionStream" in window &&
    !!navigator.locks
  );
}
async function verify(response: Response | undefined, f: Asset) {
  check(response?.ok);
  const reader = response.body?.getReader();
  check(reader);
  const bytes = new Uint8Array(f.size);
  let offset = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      check(offset + value.length <= f.size);
      bytes.set(value, offset);
      offset += value.length;
    }
  } finally {
    void reader.cancel().catch(() => {});
  }
  check(offset === f.size);

  const hash = await crypto.subtle.digest("SHA-256", bytes);
  check(
    [...new Uint8Array(hash)]
      .map((n) => n.toString(16).padStart(2, "0"))
      .join("") === f.hash,
  );
  const t = indexedSkills.find((t) => packedPath(t) === f.url);
  if (t) await unpack(t, bytes.buffer);
  return bytes;
}

function fields(obj: object, keys: string) {
  check(Object.keys(obj).sort().join(",") === keys);
}
async function verifyList(p: Payload) {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(JSON.stringify(p.files)),
  );
  check(
    p.version ===
      [...new Uint8Array(digest)]
        .slice(0, 6)
        .map((x) => x.toString(16).padStart(2, "0"))
        .join(""),
  );
  check(p.files.reduce((n, f) => n + f.size, 0) === p.size);
  for (const f of p.files) {
    fields(f, "hash,size,url");
    check(
      typeof f.hash === "string" &&
        /^[a-f0-9]{64}$/.test(f.hash) &&
        Number.isSafeInteger(f.size) &&
        f.size > 0,
    );
  }
}
// Earlier installed manifests have an exact, smaller membership. Only accept
// the current catalogue for a new shell download.
export async function validateManifest(pack: Pack, installedCopy = false) {
  fields(pack, "catalog,files,size,subjects,version");
  validate(pack);
  check(
    (pack.catalog === 15 ||
      (installedCopy && (pack.catalog === 13 || pack.catalog === 14))) &&
      pack.files.every(
        (f) => !f.url.endsWith(".bin") && !f.url.endsWith(".txt"),
      ),
  );
  await verifyList(pack);
  const names =
    pack.catalog === 13
      ? ["OOP", "DBMS", "OS", "Networks"]
      : pack.catalog === 14
        ? ["OOP", "DBMS", "OS", "Networks", "Java"]
        : [...new Set(indexedSkills.map(book))];
  check(Array.isArray(pack.subjects) && pack.subjects.length === names.length);
  for (const [i, s] of pack.subjects.entries()) {
    fields(s, "files,name,size,version");
    const paths = indexedSkills
      .filter((t) => book(t) === names[i])
      .map(packedPath);
    check(
      s.name === names[i] &&
        Array.isArray(s.files) &&
        s.files.length === paths.length &&
        s.files.every((f, j) => f.url === paths[j] && f.size <= 64000),
    );
    await verifyList(s);
  }
}
export async function available(): Promise<Pack> {
  const response = await fetch(pointer, {
    ...options,
    signal: AbortSignal.timeout(15000),
  });
  check(response.ok);
  const pack = await response.json();
  await validateManifest(pack);
  return pack;
}
async function current(): Promise<Installed | null> {
  const meta = await caches.match(pointer, { cacheName: index });
  if (!meta) return null;
  const installed: Installed = await meta.json();
  const { cache, active, ...pack } = installed;
  check(typeof cache === "string" && cache.startsWith(prefix));
  if (pack.catalog === 13 || pack.catalog === 14 || pack.catalog === 15) {
    await validateManifest(pack, true);
    check(
      active &&
        Object.keys(active).every((n) =>
          pack.subjects?.some(
            (s) =>
              s.name === n &&
              active[s.name]?.startsWith(prefix + s.version + "-"),
          ),
        ),
    );
  } else {
    check(!("subjects" in pack) && active === undefined);
    validate(pack);
  }
  return installed;
}
async function verifyCache(cache: string, p: Payload, shell = false) {
  check(await caches.has(cache));
  const data = await caches.open(cache);
  const required = new Set(pages);
  for (const f of p.files) {
    const bytes = await verify(await data.match(f.url), f);
    if (shell && (pages.includes(f.url) || f.url.endsWith(".css")))
      for (const dep of dependencies(f.url, new TextDecoder().decode(bytes)))
        required.add(dep);
  }
  if (shell)
    check(
      required.size === p.files.length &&
        p.files.every((f) => required.has(f.url)),
    );
}
export async function installed() {
  return navigator.locks.request(index, { mode: "shared" }, async () => {
    const p = await current();
    if (!p) return null;
    await verifyCache(p.cache, p, !!p.subjects);
    for (const s of p.subjects ?? []) {
      const key = p.active?.[s.name];
      if (key) await verifyCache(key, s);
    }
    const reg = await navigator.serviceWorker.getRegistration("/");
    check(reg?.active?.scriptURL === location.origin + worker);
    return p;
  });
}
async function cleanup(p?: Installed) {
  const live = new Set([p?.cache, ...Object.values(p?.active ?? {})]);
  for (const key of await caches.keys())
    if (key.startsWith(prefix) && !live.has(key)) await caches.delete(key);
}
async function stage(payload: Payload, staged: string[], progress: () => void) {
  const key = prefix + payload.version + "-" + crypto.randomUUID();
  staged.push(key);
  const data = await caches.open(key);
  for (const f of payload.files) {
    const res = await fetch(f.url, {
      ...options,
      signal: AbortSignal.timeout(15000),
    });
    const bytes = await verify(res, f);
    // Preserve original MIME and security headers, discard transport encodings.
    const headers = new Headers(res.headers);
    for (const name of ["content-encoding", "content-length", "vary"])
      headers.delete(name);
    await data.put(f.url, new Response(bytes, { headers }));
    progress();
  }
  await verifyCache(key, payload, "catalog" in payload);
  return key;
}
// One index entry is the commit point for the shell and all its selected subjects.
async function publish(next: Installed) {
  await (
    await caches.open(index)
  ).put(pointer, new Response(JSON.stringify(next)));
  await cleanup(next).catch(() => {});
  return next;
}
async function atomic(work: (staged: string[]) => Promise<Installed>) {
  check(supported());
  return navigator.locks.request(index, async () => {
    const staged: string[] = [];
    try {
      return await work(staged);
    } catch (error) {
      await Promise.allSettled(staged.map((id) => caches.delete(id)));
      throw error;
    }
  });
}
async function guard<T>(work: () => Promise<T>) {
  return navigator.locks.request(draftGuard, async () => {
    const p = await transaction();
    if (p.session || (p.mock && !p.mock.submitted))
      throw Error("Finish your open set before removing files.");
    return work();
  });
}
export function retained(pack: Pack, prior: Pack | null) {
  return (pack.subjects ?? []).filter(
    (s) =>
      prior &&
      (("active" in prior && (prior as Installed).active?.[s.name]) ||
        prior.files.some((f) =>
          f.url.startsWith("/" + s.name.toLowerCase() + "/"),
        )),
  );
}
export function download(pack: Pack, progress: (n: number) => void) {
  return atomic(async (staged) => {
    await validateManifest(pack);
    const prior = await current().catch(async (error) => {
      // A malformed pointer cannot be used for recovery. Rebuild all subjects
      // if the user explicitly requests repair, retaining any usable files until commit.
      if (error instanceof DOMException) throw error;
      return {
        files: pack.subjects!.flatMap((s) => s.files),
        version: "",
        size: 0,
      };
    });
    // A previous process may have died while staging. Never drop a live cache.
    if (prior && "cache" in prior && typeof prior.cache === "string")
      await cleanup(prior as Installed).catch(() => {});
    const reg = await navigator.serviceWorker.getRegistration("/");
    if (reg?.active && reg.active.scriptURL !== location.origin + worker)
      throw Error("An unrelated service worker controls this site.");
    let n = 0;
    const tick = () => progress(++n);
    const next: Installed = {
      ...pack,
      cache: await stage(pack, staged, tick),
      active: {},
    };
    for (const s of retained(pack, prior))
      next.active![s.name] = await stage(s, staged, tick);
    await navigator.serviceWorker.register(worker, {
      scope: "/",
      updateViaCache: "none",
    });
    await Promise.race([
      navigator.serviceWorker.ready,
      new Promise((_, reject) =>
        setTimeout(() => reject(Error("Worker activation timed out.")), 15000),
      ),
    ]);
    check(
      (await navigator.serviceWorker.getRegistration("/"))?.active
        ?.scriptURL ===
        location.origin + worker,
    );
    return publish(next);
  });
}
export function changeSubject(
  saved: Installed,
  name: SubjectPack["name"],
  deleting: boolean,
  progress: (n: number) => void,
) {
  return atomic(async (staged) => {
    const live = await current();
    check(
      live &&
        live.cache === saved.cache &&
        live.active &&
        live.active[name] === saved.active?.[name],
    );
    const s = live.subjects?.find((x) => x.name === name);
    check(s);
    await cleanup(live).catch(() => {});
    const active = { ...live.active };
    if (deleting) {
      delete active[name];
      return guard(() => publish({ ...live, active }));
    }
    let n = 0;
    active[name] = await stage(s, staged, () => progress(++n));
    return publish({ ...live, active });
  });
}
export async function remove(expected?: Installed | null) {
  await navigator.locks.request(index, async () =>
    guard(async () => {
      if (expected) {
        const live = await current();
        check(
          live?.cache === expected.cache &&
            JSON.stringify(live.active) === JSON.stringify(expected.active),
        );
      }
      await caches.delete(index);
      await cleanup();
      const reg = await navigator.serviceWorker.getRegistration("/");
      if (reg?.active?.scriptURL === location.origin + worker)
        await reg.unregister();
    }),
  );
}
