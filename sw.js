const CACHE = "netacad-study-v3";
const FILES = [
  "./", "index.html", "styles.css", "md.css", "app.js", "data.js", "manifest.webmanifest", "icon.svg",
  "content/nb-05-07.js", "content/nb-08-10.js", "content/nb-11-13.js",
  "content/nb-14-17.js", "content/course4-extra-quizzes.js",
  "content/md/nb05.md", "content/md/nb06.md", "content/md/nb08.md", "content/md/nb09.md",
  "content/md/nb12.md", "content/md/nb14.md", "content/md/nb15.md", "content/md/nb16.md", "content/md/nb17.md"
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
