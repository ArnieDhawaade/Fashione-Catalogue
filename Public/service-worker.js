const CACHE_NAME = 'FashioneCatalogue-v4';

const FILES_TO_SAVE = [
  '/',
  '/index.html',
  '/item.html',
  '/wishlist.html',
  '/add.html',
  '/offline.html',
  '/css/style.css',
  '/js/pwa.js',
  '/js/store.js',
  '/js/cards.js',
  '/js/app.js',
  '/js/item.js',
  '/js/wishlist.js',
  '/js/add.js',
  '/manifest.json',
  '/images/logo.svg',
  '/icons/icon-192.png',
  '/icons/icon-512.png'
];

const DATA_TO_SAVE = [
  '/api/items?sort=name',
  '/api/categories',
  '/api/brands',
  '/api/colours',
  '/api/tags'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      cache.addAll(FILES_TO_SAVE).then(() =>
        Promise.all(DATA_TO_SAVE.map((url) => cache.add(url).catch(() => null)))
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(
        names.filter((name) => name !== CACHE_NAME).map((name) => caches.delete(name))
      )
    )
  );
  self.clients.claim();
});

function offlineJson() {
  return new Response(JSON.stringify({ error: 'You are offline' }), {
    status: 503,
    headers: { 'Content-Type': 'application/json' }
  });
}

self.addEventListener('fetch', (event) => {
  const request = event.request;

  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== location.origin) return;

  if (url.pathname.startsWith('/api/')) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() =>
          caches.match(request).then((saved) => {
            if (saved) return saved;
            if (url.pathname === '/api/items') return caches.match('/api/items?sort=name');
            return null;
          }).then((saved) => saved || offlineJson())
        )
    );
    return;
  }

  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((saved) => {
      if (saved) return saved;
      return fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match('/offline.html'));
    })
  );
});
