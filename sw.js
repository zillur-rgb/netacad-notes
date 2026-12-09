const CACHE = "netacad-study-v2";
const FILES = [
  "./", "index.html", "styles.css", "app.js", "data.js", "manifest.webmanifest", "icon.svg",
  "content/nb-05-07.js", "content/nb-08-10.js", "content/nb-11-13.js",
  "content/nb-14-17.js", "content/course4-extra-quizzes.js"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) =>
    Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
  ));
  self.clients.claim();
});

// Cache-first for the app shell; falls back to network.
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request)));
});
