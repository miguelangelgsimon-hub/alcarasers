// Permite jugar contra la máquina sin conexión: red primero, copia guardada si no hay red.
const CACHE = 'alcarasers', FICHEROS = ['./', 'index.html', 'peerjs.min.js', 'manifest.webmanifest', 'icono-180.png', 'icono-192.png', 'icono-512.png'];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHEROS))); });
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin || new URL(e.request.url).pathname.startsWith('/.netlify/')) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, k))); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || Response.error())));
});
