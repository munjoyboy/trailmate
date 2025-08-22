
self.addEventListener('install', function(e) {
  e.waitUntil(
    caches.open('trailmate-cache').then(function(cache) {
      return cache.addAll([
        './trailmate_webapp.html',
        './manifest.json'
      ]);
    })
  );
});

self.addEventListener('fetch', function(e) {
  e.respondWith(
    caches.match(e.request).then(function(response) {
      return response || fetch(e.request);
    })
  );
});
