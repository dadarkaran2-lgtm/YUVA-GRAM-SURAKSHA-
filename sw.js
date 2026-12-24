const CACHE_NAME = "yuva-gram-suraksha-v7";
const ASSETS = [
  "/YUVA-GRAM-SURAKSHA-/",
  "/YUVA-GRAM-SURAKSHA-/index.html",
  "/YUVA-GRAM-SURAKSHA-/manifest.json",
  "/YUVA-GRAM-SURAKSHA-/file_000000002f408211af6202750948ac87.png",
  "/YUVA-GRAM-SURAKSHA-/file_00000000e7d8820887df4ecd95475e22.png"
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
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
