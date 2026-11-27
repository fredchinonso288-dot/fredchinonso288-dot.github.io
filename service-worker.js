const CACHE_NAME = "apostle-academy-v5";

const FILES = [
  "./",
  "./index.html",
  "./academy.html",
  "./styles.css",
  "./app.js",
  "./manifest.webmanifest",
  "./icon.svg",
  "./privacy.html",
  "./terms.html",
  "./auth/login.html",
  "./auth/reset-password.html",
  "./auth/auth.js",
  "./auth/guard.js",
  "./admin/index.html",
  "./admin/admin.js",
  "./supabase-client.js",
  "./supabase-config.js",
  "./academy/index.html",
  "./academy/style.css",
  "./academy/app.js",
  "./academy/bootstrap.js",
  "./academy/learning-library.js"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(FILES))
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key.startsWith("apostle-academy-") && key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const requestURL = new URL(event.request.url);
  if (requestURL.origin !== self.location.origin) return;

  event.respondWith((async () => {
    try {
      const response = await fetch(event.request);
      if (response && response.ok) {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(event.request, response.clone());
      }
      return response;
    } catch (error) {
      const cached = await caches.match(event.request);
      if (cached) return cached;
      if (event.request.mode === "navigate") {
        return (await caches.match("./academy.html")) || Response.error();
      }
      return Response.error();
    }
  })());
});
