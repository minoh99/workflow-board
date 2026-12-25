// 늘 최신을 먼저 받고(네트워크 우선), 인터넷이 없으면 마지막으로 받은 것을 보여 줘요.
const V = "20261225232727";
const C = "malpan-" + V;
const FILES = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request, { cache: "no-store" })
      .then(r => { const copy = r.clone(); if (!e.request.url.includes("probe=")) caches.open(C).then(c => c.put(e.request, copy)); return r; })
      .catch(() => e.request.url.includes("probe=") ? Response.error() : caches.match(e.request).then(r => r || caches.match("index.html")))
  );
});
