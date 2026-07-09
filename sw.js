const C = 'rto2025v5';

self.addEventListener('install', e => {
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k))))
      .then(() => clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.open(C).then(cache =>
      cache.match(e.request).then(r => {
        const n = fetch(e.request).then(res => {
          cache.put(e.request, res.clone());
          return res;
        }).catch(() => r);
        return r || n;
      })
    )
  );
});
