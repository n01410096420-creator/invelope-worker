const CACHE = "invelope-shell-v17";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./admin.webmanifest", "./worker.webmanifest", "./super-admin.html", "./worker-app.html", "./icon-192.png", "./icon-512.png", "./watermark-logo.png"];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith("invelope-shell-") && key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  const rootPath = new URL("./", self.location.href).pathname;
  const indexPath = new URL("./index.html", self.location.href).pathname;
  const isAppPage = request.mode === "navigate" && (url.pathname === rootPath || url.pathname === indexPath);

  if (isAppPage) {
    event.respondWith((async () => {
      const cached = await caches.match("./index.html");
      const update = fetch(request, {cache:"no-cache"}).then(fresh => {
        if (fresh && fresh.ok) {
          const copy = fresh.clone();
          event.waitUntil(caches.open(CACHE).then(cache => cache.put("./index.html", copy)));
        }
        return fresh;
      });
      // Serve the installed app shell immediately; refresh it in the background.
      if (cached) {
        event.waitUntil(update.catch(() => {}));
        return cached;
      }
      return update;
    })());
    return;
  }

  if (SHELL.slice(2).some(path => new URL(path, self.location.href).href === url.href)) {
    event.respondWith(caches.match(request).then(cached => cached || fetch(request).then(response => {
      if (response && response.ok) caches.open(CACHE).then(cache => cache.put(request, response.clone()));
      return response;
    })));
  }
});
