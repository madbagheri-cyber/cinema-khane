const VERSION = '157';
const CACHE = `cinema-shell-v${VERSION}-test05`;
const SHELL = ['./index.html', './menu-controls.js?v=157-test05', './css/cinema-menu.css?v=157-test05', './css/cinema-base-inline.css?v=158-test05', './css/cinema-components.css?v=158-test05', './js/cinema-app.js?v=158-test05', './js/refresh-picker.js?v=158-test05', './js/archive-interactions.js?v=158-test05', './js/outside-click-close.js?v=158-test05', './js/universal-modal-lock.js?v=158-test05', './js/bulk-add-icon-sync.js?v=158-test05', './js/fullscreen-tool-pages.js?v=158-test05', './js/settings-interaction-repair.js?v=158-test05', './js/settings-accordion-guard.js?v=158-test05', './manifest.webmanifest', './icon.svg', './update.json'];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const mainUrl = new URL('./index.html', self.registration.scope).href;
    const versionedMainUrl = mainUrl + '?cineva-release=' + VERSION;
    const mainResponse = await fetch(new Request(versionedMainUrl, { cache: 'no-store' }));
    if (!mainResponse.ok) throw new Error('index.html HTTP ' + mainResponse.status);
    await cache.put(mainUrl, mainResponse);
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
  if (event.data && event.data.type === 'GET_VERSION') {
    event.ports && event.ports[0] && event.ports[0].postMessage({ version: Number(VERSION) });
    return;
  }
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
      const mainUrl = new URL('./index.html', self.registration.scope).href;
      try {
        const fresh = await fetch(req, { cache: 'no-store' });
        if (fresh && fresh.ok) {
          const cache = await caches.open(CACHE);
          await cache.put(mainUrl, fresh.clone());
          return fresh;
        }
        throw new Error('Navigation HTTP ' + (fresh && fresh.status));
      } catch (error) {
        const cached = await caches.match(mainUrl) || await caches.match(req, { ignoreSearch: true });
        if (cached) return cached;
        throw error;
      }
    })());
    return;
  }
  event.respondWith((async () => {
    const cached = await caches.match(req, { ignoreSearch: true });
    if (cached) return cached;
    return fetch(req);
  })());
});
