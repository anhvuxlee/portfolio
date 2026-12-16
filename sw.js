/* ==========================================================================
   Service Worker for Fintech Portfolio PWA
   Strategy: Cache-first for the app shell, fall back to network.
   ========================================================================== */

const CACHE_NAME = 'fintech-portfolio-v1';

// App shell — all the files the site needs to run offline
const APP_SHELL = [
    './',
    './index.html',
    './qualifications.html',
    './skills.html',
    './css1.html',
    './css2.html',
    './css/style.css',
    './css/theme-light.css',
    './css/theme-dark.css',
    './manifest.json',
    './img/hero-small.svg',
    './img/hero-medium.svg',
    './img/hero-large.svg',
    './img/about-background.svg',
    './img/about-interests.svg',
    './img/about-goals.svg',
    './img/demo-light.svg',
    './img/demo-dark.svg',
    './img/dashboard-hero.svg',
    './img/dashboard-chart.svg',
    './icons/icon-192.png',
    './icons/icon-512.png'
];

// ---- Install: pre-cache the app shell ----
self.addEventListener('install', function (event) {
    event.waitUntil(
        caches.open(CACHE_NAME).then(function (cache) {
            console.log('[SW] Pre-caching app shell');
            return cache.addAll(APP_SHELL);
        }).then(function () {
            return self.skipWaiting();
        })
    );
});

// ---- Activate: clean up any old caches ----
self.addEventListener('activate', function (event) {
    event.waitUntil(
        caches.keys().then(function (keys) {
            return Promise.all(
                keys.filter(function (key) { return key !== CACHE_NAME; })
                    .map(function (key) { return caches.delete(key); })
            );
        }).then(function () { return self.clients.claim(); })
    );
});

// ---- Fetch: cache-first, fall back to network, fall back to cached index ----
self.addEventListener('fetch', function (event) {
    // Only handle GET requests
    if (event.request.method !== 'GET') return;

    event.respondWith(
        caches.match(event.request).then(function (cached) {
            if (cached) return cached;

            return fetch(event.request).then(function (response) {
                // Optionally cache successful, same-origin responses
                if (response && response.ok && response.type === 'basic') {
                    const copy = response.clone();
                    caches.open(CACHE_NAME).then(function (cache) {
                        cache.put(event.request, copy);
                    });
                }
                return response;
            }).catch(function () {
                // If network fails and request is a document, serve cached home
                if (event.request.destination === 'document') {
                    return caches.match('./index.html');
                }
            });
        })
    );
});
