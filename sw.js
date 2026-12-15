const CACHE_PREFIX = `lore-clock-static:${self.registration.scope}:`;
const CACHE_NAME = `${CACHE_PREFIX}v89`;
const SCOPE_URL = new URL(self.registration.scope);
const ENGINE_BASE = "https://cdn.jsdelivr.net/gh/treisland/clock-engine@ada180dcb5703d1d36841a465a133cc167df3def/";
const ENGINE_ASSETS = new Set([`${ENGINE_BASE}engine.js`, `${ENGINE_BASE}engine.css`]);
const ASSETS = [
  "./index.html",
  "./themes.css",
  "./show-intro.js",
  "./lore-config.js",
  "./auth-sync.js",
  "./archive-loader.js",
  "./library-sync.js",
  "./archive-index.js",
  "./manifest.json",
  "./icon.svg",
  "./images/tre-island.webp",
  "./shows/people.js",
  "./shows/registry.js",
];

const shellAssets = new Set(ASSETS.map((asset) => new URL(asset, SCOPE_URL).href));
const shellUrl = new URL("./index.html", SCOPE_URL).href;
const archivePath = /^shows\/[a-z0-9]+(?:-[a-z0-9]+)*\.js$/;
const archiveVersion = /^\?v=[a-f0-9]{16}$/;

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(ASSETS);
    // The immutable engine is needed offline, but a CDN failure should not block installation.
    await Promise.allSettled([...ENGINE_ASSETS].map((url) => cache.add(
      new Request(url, { mode: "cors", credentials: "omit" })
    )));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const cacheNames = await caches.keys();
    await Promise.all(cacheNames
      .filter((name) => name !== CACHE_NAME && (name.startsWith(CACHE_PREFIX) || name === "lore-clock-v47"))
      .map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

function isCacheable(response, type) {
  if (!response.ok || response.redirected ||
      /\b(?:private|no-store)\b/i.test(response.headers.get("Cache-Control") ?? "")) {
    return false;
  }
  if (type === "archive") {
    return /javascript|ecmascript/i.test(response.headers.get("Content-Type") ?? "");
  }
  return true;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || request.headers.has("Authorization")) return;

  const url = new URL(request.url);
  const isEngine = ENGINE_ASSETS.has(url.href);
  const isLocal = url.origin === SCOPE_URL.origin && url.pathname.startsWith(SCOPE_URL.pathname);
  if (!isEngine && !isLocal) return;

  const path = url.pathname.slice(SCOPE_URL.pathname.length);
  const isNavigation = request.mode === "navigate" && (path === "" || path === "index.html");
  const isArchive = request.destination === "script" && archivePath.test(path) &&
    !shellAssets.has(url.origin + url.pathname) && (!url.search || archiveVersion.test(url.search));
  const isImage = request.destination === "image" && path.startsWith("images/") && !url.search;
  if (!isNavigation && !isArchive && !isEngine && !isImage && !shellAssets.has(url.href)) return;

  const networkRequest = isEngine
    ? new Request(url, { mode: "cors", credentials: "omit" })
    : request;
  const cache = caches.open(CACHE_NAME);
  const cacheKey = isNavigation ? shellUrl : networkRequest;
  const cached = cache.then((storage) => storage.match(cacheKey)).catch(() => undefined);
  const network = fetch(networkRequest, isArchive ? { cache: "no-cache" } : undefined)
    .then((response) => {
      // The generic offline shell is installed separately from potentially customized navigations.
      if (!isNavigation && isCacheable(response, isArchive ? "archive" : "asset")) {
        const copy = response.clone();
        event.waitUntil(cache.then((storage) => storage.put(cacheKey, copy)).catch(() => {}));
      }
      return response;
    });

  if (isArchive) {
    // Cache the archive after its first visit while checking for updates on later visits.
    event.waitUntil(network.catch(() => {}));
    event.respondWith(cached.then((response) => response || network));
  } else {
    event.respondWith(network.catch(() => cached.then((response) => response || Response.error())));
  }
});
