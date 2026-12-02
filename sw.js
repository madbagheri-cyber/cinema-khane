const VERSION = '126';
const CACHE = `cinema-shell-v${VERSION}`;
const SHELL = ['./', './index.html', './menu-controls.js?v=107', './css/cinema-menu.css', './manifest.webmanifest', './icon.svg', './update.json'];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // دریافت کامل پوسته در کش نسخه جدید؛ فعال‌سازی تا تأیید کاربر متوقف می‌ماند.
    await cache.addAll(SHELL.map(url => new Request(url, { cache: 'reload' })));
    // عمداً skipWaiting اجرا نمی‌شود.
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
  const url = new URL(req.url);
  if (url.pathname.endsWith('/update.json')) {
    event.respondWith(fetch(req, { cache: 'no-store' }));
    return;
  }
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      const cached = await caches.match(req, { ignoreSearch: true }) || await caches.match('./index.html');
      if (cached) return cached;
      return fetch(req);
    })());
    return;
  }
  event.respondWith((async () => {
    const cached = await caches.match(req, { ignoreSearch: true });
    if (cached) return cached;
    return fetch(req);
  })());
});
