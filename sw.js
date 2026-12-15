/* ClipForge service worker — app shell only.
   Network-first for pages and app assets so updates (cache-bust ?v=)
   always win; cache is only an offline fallback. /api/ never cached. */
var CACHE = "clipforge-shell-v2.9.0";
var SHELL = ["/", "/manifest.webmanifest", "/assets/favicon.svg",
  "/assets/icon-192.png", "/assets/icon-512.png"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return c.addAll(SHELL);
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin ||
      url.pathname.indexOf("/api/") === 0) return;
  e.respondWith(fetch(e.request).then(function (resp) {
    if (resp && resp.ok && (url.pathname === "/" ||
        /\.(?:html|css|js|svg|png|webmanifest)$/.test(url.pathname))) {
      var copy = resp.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
    }
    return resp;
  }).catch(function () {
    return caches.match(e.request).then(function (hit) {
      return hit || caches.match("/");
    });
  }));
});
