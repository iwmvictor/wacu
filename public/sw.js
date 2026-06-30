const CACHE_NAME = "wacu-v1";
const STATIC_ASSETS = ["/", "/shop", "/cart", "/account", "/manifest.json"];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((c) => c.addAll(STATIC_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  // Skip API routes and admin
  if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/admin")) return;
  // Cache-first for static assets
  if (url.pathname.match(/\.(png|jpg|jpeg|webp|avif|svg|ico|woff2|woff|css|js)$/)) {
    e.respondWith(
      caches.match(e.request).then((cached) => {
        if (cached) return cached;
        return fetch(e.request).then((res) => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(e.request, clone));
          return res;
        });
      })
    );
    return;
  }
  // Network-first for pages
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
