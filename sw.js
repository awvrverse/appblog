---
layout: null
---
(function () {
  'use strict';

  var CACHE_NAME = 'nkm-pwa-v1';
  var OFFLINE_URL = {{ '/offline/' | relative_url | jsonify }};
  var PRECACHE_URLS = [
    {{ '/' | relative_url | jsonify }},
    {{ '/about/' | relative_url | jsonify }},
    {{ '/announcements/' | relative_url | jsonify }},
    {{ '/blog/' | relative_url | jsonify }},
    {{ '/structure/' | relative_url | jsonify }},
    {{ '/reports/' | relative_url | jsonify }},
    {{ '/finances/' | relative_url | jsonify }},
    {{ '/offline/' | relative_url | jsonify }},
    {{ '/manifest.webmanifest' | relative_url | jsonify }},
    {{ '/assets/css/style.css' | relative_url | jsonify }},
    {{ '/assets/js/modals.js' | relative_url | jsonify }},
    {{ '/assets/js/main.js' | relative_url | jsonify }},
    {{ '/assets/js/charts.js' | relative_url | jsonify }},
    {{ '/assets/images/logo.svg' | relative_url | jsonify }},
    {{ '/assets/images/hero-illustration.svg' | relative_url | jsonify }},
    {{ '/assets/images/icon-192.png' | relative_url | jsonify }},
    {{ '/assets/images/icon-512.png' | relative_url | jsonify }}
  ];

  self.addEventListener('install', function (event) {
    event.waitUntil(
      caches.open(CACHE_NAME).then(function (cache) {
        return Promise.all(
          PRECACHE_URLS.map(function (url) {
            return cache.add(url).catch(function () {
              return null;
            });
          })
        );
      }).then(function () {
        return self.skipWaiting();
      })
    );
  });

  self.addEventListener('activate', function (event) {
    event.waitUntil(
      caches.keys().then(function (keys) {
        return Promise.all(
          keys.filter(function (key) {
            return key !== CACHE_NAME;
          }).map(function (key) {
            return caches.delete(key);
          })
        );
      }).then(function () {
        return self.clients.claim();
      })
    );
  });

  self.addEventListener('fetch', function (event) {
    var request = event.request;
    if (request.method !== 'GET') return;

    var url = new URL(request.url);
    if (url.origin !== self.location.origin) return;

    // Navigation requests: network-first with cache & offline fallback
    if (request.mode === 'navigate') {
      event.respondWith(
        fetch(request)
          .then(function (response) {
            if (response && response.ok) {
              var copy = response.clone();
              caches.open(CACHE_NAME).then(function (cache) {
                cache.put(request, copy);
              });
            }
            return response;
          })
          .catch(function () {
            return caches.match(request).then(function (cached) {
              return cached || caches.match(OFFLINE_URL);
            });
          })
      );
      return;
    }

    // Static assets: stale-while-revalidate
    event.respondWith(
      caches.match(request).then(function (cached) {
        var networkFetch = fetch(request)
          .then(function (response) {
            if (response && response.ok) {
              var copy = response.clone();
              caches.open(CACHE_NAME).then(function (cache) {
                cache.put(request, copy);
              });
            }
            return response;
          })
          .catch(function () {
            return cached;
          });
        return cached || networkFetch;
      })
    );
  });
})();
