// Abre siempre la versión de internet; sin conexión, la última que se vio
const CAJA = 'jv-app';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.search) return;
  e.respondWith((async () => {
    const caja = await caches.open(CAJA);
    try { const r = await fetch(e.request); if (r.ok) caja.put(e.request, r.clone()); return r; }
    catch (x) { const r = await caja.match(e.request) || (e.request.mode === 'navigate' && await caja.match('./')); if (r) return r; throw x; }
  })());
});
