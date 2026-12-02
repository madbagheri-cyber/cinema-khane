const VERSION = '128';
const CACHE = `cinema-shell-v${VERSION}`;
const SHELL = ['./index.html', './menu-controls.js?v=107', './css/cinema-menu.css', './manifest.webmanifest', './icon.svg', './update.json'];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // فایل اصلی ضروری است؛ اگر دریافت آن شکست بخورد نصب ناقص اعلام می‌شود.
    const mainUrl = new URL('./index.html', self.registration.scope).href;
    const mainResponse = await fetch(new Request(mainUrl, { cache: 'reload' }));
    if (!mainResponse.ok) throw new Error('index.html HTTP ' + mainResponse.status);
    await cache.put(mainUrl, mainResponse);
    // فایل‌های جانبی جداگانه دریافت می‌شوند تا خرابی یک منبع، کل نصب را متوقف نکند.
    await Promise.all(SHELL.filter(path => path !== './index.html').map(async path => {
      const url = new URL(path, self.registration.scope).href;
      try {
        const response = await fetch(new Request(url, { cache: 'reload' }));
        if (response.ok) await cache.put(url, response);
        else console.warn('CinemaKhane optional cache skipped:', url, response.status);
      } catch (error) {
        console.warn('CinemaKhane optional cache skipped:', url, error);
      }
    }));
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
