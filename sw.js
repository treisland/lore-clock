const CACHE_NAME = "lore-clock-v43";
const ASSETS = [
  "./",
  "./index.html",
  "./themes.css",
  "./show-intro.js",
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
  "./shows/supernatural.js",
  "./images/supernatural/cover.jpg",
  "./shows/eureka.js",
  "./shows/fringe.js",
  "./shows/invincible.js",
  "./shows/house-of-the-dragon.js",
  "./shows/black-monday.js",
  "./shows/the-secret-lives-of-mormon-wives.js",
  "./shows/attack-on-titan.js",
  "./shows/scrooged.js",
  "./shows/memento.js",
  "./shows/clue.js",
  "./shows/attack-the-block.js",
  "./shows/halloween-2018.js",
  "./shows/the-fifth-element.js",
  "./shows/warehouse-13.js",
  "./shows/battlestar-galactica-1978.js",
  "./shows/battlestar-galactica-2004.js",
  "./shows/iron-man.js",
  "./shows/the-avengers-2012.js",
  "./shows/avengers-infinity-war.js",
  "./shows/marvel-legacy.js",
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
