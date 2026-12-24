const CACHE = "invelope-shell-v1";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png"];
self.addEventListener("install", event => { event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL))); });
self.addEventListener("activate", event => { event.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== self.location.origin) return;
  if (event.request.mode === "navigate" && (url.pathname === new URL("./", self.location.href).pathname || url.pathname === new URL("./index.html", self.location.href).pathname)) {
    event.respondWith(fetch(event.request).catch(() => caches.match("./index.html"))); return;
  }
  if (SHELL.slice(2).some(path => new URL(path, self.location.href).href === url.href)) {
    event.respondWith(fetch(event.request).catch(() => caches.match(event.request)));
  }
});
