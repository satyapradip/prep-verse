// Published by the static export only. Private state never enters Cache Storage.
self.addEventListener("install", (event) =>
  event.waitUntil(self.skipWaiting()),
);
self.addEventListener("activate", (event) =>
  event.waitUntil(self.clients.claim()),
);
const pages = ["/", "/challenge/placement-01/", "/sql/count-after-left-join/"];
async function offline(path) {
  try {
    const pointer = await caches.match("/starter.json", {
      cacheName: "prepverse-index",
    });
    if (!pointer) return;
    const { cache, files } = await pointer.json();
    if (
      !cache.startsWith("prepverse-pack-") ||
      !files.some((file) => file.url === path)
    )
      return;
    return await caches.match(path, { cacheName: cache });
  } catch {
    return;
  }
}
self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (
    request.method !== "GET" ||
    url.origin !== self.location.origin ||
    request.cache === "no-store" ||
    request.headers.has("authorization") ||
    request.headers.has("rsc")
  )
    return;
  if (request.mode === "navigate" && pages.includes(url.pathname)) {
    event.respondWith(
      (async () => {
        try {
          const live = await fetch(request);
          if (live.status < 500) return live;
          return (await offline(url.pathname)) || live;
        } catch {
          return (
            (await offline(url.pathname)) ||
            new Response(
              "Offline copy unavailable. Reconnect and download the starter pack again.",
              { status: 503, headers: { "Content-Type": "text/plain" } },
            )
          );
        }
      })(),
    );
  } else if (
    url.pathname.startsWith("/_next/static/") ||
    /^\/oop\/[a-z]+-v[1-9]\d*\.txt$/.test(url.pathname) ||
    url.pathname === "/icon.svg"
  ) {
    event.respondWith(
      (async () =>
        (await offline(url.pathname + url.search)) || fetch(request))(),
    );
  }
});
