const cacheName = "portfolio-cache-v1";

const filesToCache = [
  "index.html",
  "skills.html",
  "qualifications.html",
  "style/style.css",
  "style/style2.css",
  "style/style3.css"
];

// install
self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(cacheName).then(function (cache) {
      return cache.addAll(filesToCache);
    })
  );
});

// fetch (offline support)
self.addEventListener("fetch", function (event) {
  event.respondWith(
    caches.match(event.request).then(function (response) {
      return response || fetch(event.request);
    })
  );
});