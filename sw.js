const CACHE = "netacad-study-v8";
const MD = ["nb01", "nb02", "nb03", "nb04", "nb05", "nb06", "nb07", "nb08", "nb09", "nb10", "nb11", "nb12", "nb13", "nb14", "nb15", "nb16", "nb17", "c4m01", "c4m02", "c4m03"];
for (let i = 1; i <= 12; i++) MD.push("c2m" + String(i).padStart(2, "0"));
for (let i = 1; i <= 7; i++) MD.push("c3m" + String(i).padStart(2, "0"));
const FILES = [
  "./", "index.html", "styles.css", "md.css", "app.js", "data.js", "manifest.webmanifest", "icon.svg",
  "content/nb-01-04.js", "content/nb-05-07.js", "content/nb-08-10.js", "content/nb-11-13.js", "content/nb-14-17.js",
  "content/course4-extra-quizzes.js", "content/nb-extra.js", "content/course2.js", "content/course3.js", "content/its.js"
].concat(MD.map((m) => "content/md/" + m + ".md")).concat(["network-sizes","network-of-networks","bits-byte","signals","bandwidth-throughput"].map((n) => "content/img/nb01-" + n + ".svg"));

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

// Network first, so new versions appear right away; the cache is the offline fallback.
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
