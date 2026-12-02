const VERSION = '118';
const CACHE = `cinema-shell-v${VERSION}`;
const SHELL = ['./', './index.html', './menu-controls.js?v=107', './css/cinema-menu.css', './manifest.webmanifest', './icon.svg', './update.json'];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(SHELL);
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('cinema-shell-') && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  if (new URL(req.url).pathname.endsWith('/update.json')) {
    event.respondWith(fetch(req, { cache: 'no-store' })); return;
  }
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(req, { cache: 'no-store' });
        const cache = await caches.open(CACHE);
        cache.put('./index.html', fresh.clone());
        return fresh;
      } catch {
        return (await caches.match(req)) || (await caches.match('./index.html'));
      }
    })()); return;
  }
  event.respondWith((async () => {
    try {
      const fresh = await fetch(req);
      return fresh;
    } catch {
      return caches.match(req);
    }
  })());
});
