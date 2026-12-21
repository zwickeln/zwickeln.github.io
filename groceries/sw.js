// Minimal offline cache so the app opens instantly after an NFC tap.
const CACHE = 'groceries-v11';
// Keep the ?v= numbers in step with index.html.
const FILES = ['./', 'index.html', 'style.css?v=12', 'icons.js?v=12', 'app.js?v=12', 'manifest.json', 'icon.svg', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
// Network first, fall back to cache (so updates show up, but it still works offline).
// Our own files skip the browser's HTTP cache ('no-cache' = always ask the server
// whether there's a newer copy), otherwise a 10-minute-old version could load.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const own = new URL(e.request.url).origin === self.location.origin;
  e.respondWith(
    fetch(e.request, own ? { cache: 'no-cache' } : undefined)
      .then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return res; })
      .catch(() => caches.match(e.request))
  );
});
