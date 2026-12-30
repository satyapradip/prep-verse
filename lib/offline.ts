import { indexedSkills, packedPath, unpack } from "./subjectBank.ts";
type Asset = { url: string; size: number; hash: string };
export type Pack = {
  version: string;
  size: number;
  files: Asset[];
  catalog?: number;
};
type Installed = Pack & { cache: string };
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
        pack.catalog === 12) &&
      pack.files.length <= 40 &&
      pack.size <= 1300000,
  );
  const urls = new Set<string>();
  let size = 0;
  for (const f of pack.files) {
    check(
      typeof f.url === "string" &&
        new URL(f.url, location.origin).href === location.origin + f.url,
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
export async function available(): Promise<Pack> {
  const response = await fetch(pointer, {
    ...options,
    signal: AbortSignal.timeout(15000),
  });
  check(response.ok);
  const pack = validate(await response.json());
  requireCurrent(pack);
  return pack;
}
function requireCurrent(pack: Pack) {
  check(
    pack.catalog === 12 &&
      indexedSkills.every((t) =>
        pack.files.some((f) => f.url === packedPath(t)),
      ),
  );
}
async function verify(response: Response | undefined, f: Asset) {
  check(response?.ok);
  const bytes = await response.arrayBuffer();
  check(bytes.byteLength === f.size);
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  check(
    [...new Uint8Array(hash)]
      .map((n) => n.toString(16).padStart(2, "0"))
      .join("") === f.hash,
  );
  const t = indexedSkills.find((t) => packedPath(t) === f.url);
  if (t) await unpack(t, bytes);
}
async function verifyCache({ cache, files }: Installed) {
  check(typeof cache === "string" && cache.startsWith(prefix));
  const data = await caches.open(cache);
  for (const file of files) await verify(await data.match(file.url), file);
}
export async function installed(): Promise<Installed | null> {
  const meta = await caches.match(pointer, { cacheName: index });
  if (!meta) return null;
  const pack: Installed = await meta.json();
  validate(pack);
  if (pack.catalog === 12) requireCurrent(pack);
  await verifyCache(pack);
  const reg = await navigator.serviceWorker.getRegistration("/");
  check(reg?.active?.scriptURL === location.origin + worker);
  return pack;
}
async function cleanup(keep?: string) {
  for (const key of await caches.keys())
    if (key.startsWith(prefix) && key !== keep) await caches.delete(key);
}
export async function download(pack: Pack, progress: (n: number) => void) {
  check(supported());
  requireCurrent(validate(pack));
  return navigator.locks.request(index, async () => {
    const cache = prefix + pack.version + "-" + crypto.randomUUID();
    const stage = await caches.open(cache);
    const next: Installed = { ...pack, cache };
    try {
      const reg = await navigator.serviceWorker.getRegistration("/");
      if (reg?.active && reg.active.scriptURL !== location.origin + worker)
        throw Error(
          "An unrelated worker controls this site. Use a separate origin.",
        );
      let n = 0;
      for (const file of pack.files) {
        const response = await fetch(file.url, {
          ...options,
          signal: AbortSignal.timeout(15000),
        });
        await verify(response.clone(), file);
        await stage.put(file.url, response);
        progress(++n);
      }
      await verifyCache(next);
      await navigator.serviceWorker.register(worker, {
        scope: "/",
        updateViaCache: "none",
      });
      await Promise.race([
        navigator.serviceWorker.ready,
        new Promise((_, reject) =>
          setTimeout(
            () => reject(Error("Worker activation timed out.")),
            15000,
          ),
        ),
      ]);
      check(
        (await navigator.serviceWorker.getRegistration("/"))?.active
          ?.scriptURL ===
          location.origin + worker,
      );
      // The pointer is the commit point. Prior downloads stay live until this write succeeds.
      await (
        await caches.open(index)
      ).put(pointer, new Response(JSON.stringify(next)));
    } catch (e) {
      await caches.delete(cache);
      throw e;
    }
    await cleanup(cache).catch(() => {});
    return next;
  });
}
export async function remove() {
  await navigator.locks.request(index, async () => {
    await caches.delete(index);
    await cleanup();
    const reg = await navigator.serviceWorker.getRegistration("/");
    if (reg?.active?.scriptURL === location.origin + worker)
      await reg.unregister();
  });
}
