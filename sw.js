const CACHE_NAME = "lore-clock-v20";
const ASSETS = [
  "./",
  "./index.html",
  "./auth-sync.js",
  "./themes.css",
  "./manifest.json",
  "./icon.svg",
  "./shows/yellowjackets.js",
  "./shows/from.js",
  "./shows/avengers-doomsday.js",
  "./shows/mcu.js",
  "./shows/silo.js",
  "./shows/severance.js",
  "./shows/the-last-of-us.js",
  "./shows/foundation.js",
  "./shows/for-all-mankind.js",
  "./shows/evil.js",
  "./shows/the-good-place.js",
  "./shows/reggie-dinkins.js",
  "./shows/halloween.js",
  "./shows/halloween-1978.js",
  "./shows/halloween-3-1982.js",
  "./shows/people.js",
  "./shows/registry.js",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);

  // Never cache auth, admin studio, user state, or SSE streams
  if (
    url.pathname.startsWith("/api/auth") ||
    url.pathname.startsWith("/api/admin") ||
    url.pathname.startsWith("/api/me") ||
    url.pathname.startsWith("/admin/") ||
    event.request.headers.get("accept") === "text/event-stream"
  ) {
    return;
  }

  // Stale-while-revalidate for /api/catalog and /api/shows/*
  if (url.pathname.startsWith("/api/catalog") || url.pathname.startsWith("/api/shows/")) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(event.request).then((cached) => {
          const networkFetch = fetch(event.request)
            .then((res) => {
              if (res && res.status === 200) cache.put(event.request, res.clone());
              return res;
            })
            .catch(() => cached);
          return cached || networkFetch;
        })
      )
    );
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
