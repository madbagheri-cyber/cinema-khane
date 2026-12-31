const VERSION = '303';
const CACHE = `cinema-shell-v${VERSION}-v1.0.1`; 
const SHELL = ['./css/cineva-detail-v272-performance.css?v=272-bounded-pile', './index.html', './update.html', './js/cinema-app-v275-shared-headers.js?v=275-shared-headers', './js/cinema-app-v284-archive-hub.js?v=303-shot-manager-media-links', './css/cineva-archives-hub-v284.css?v=284-archives-hub', './css/cineva-update-control-v290.css?v=296', './js/cineva-archive-relations-v283.js?v=283-archive-relations', './js/cineva-download-finder-v282.js?v=282-legal-download-finder', './css/cineva-download-finder-v282.css?v=282-legal-download-finder', './css/cineva-shared-header-v275.css?v=275-shared-header', './css/cineva-library-utility-cards-v276.css?v=276-library-utility-cards', './css/cineva-watched-page-v277.css?v=277-watched-page', './css/cineva-watching-page-v278.css?v=278-watching-page', './css/cineva-watchlist-page-v279.css?v=279-watchlist-page', './css/cineva-global-header-priority-v280.css?v=280-global-header-priority', './js/cineva-watchlist-page-v279.js?v=279-watchlist-page', './js/cineva-priority-drag-v280.js?v=280-priority-drag', './css/cineva-detail-v242.css?v=242-detail-layout-book-modal', './css/cineva-detail-v243.css?v=243-cinema-detail-book-seasons-cast', './css/cineva-detail-v244.css?v=244-cinema-series-glass-neon-episodes', './css/cineva-detail-v245.css?v=246-episode-grid-fix', './css/cineva-detail-v247.css?v=247-compact-episode-actions', './css/cineva-detail-v248.css?v=248-smooth-episode-actions', './css/cineva-detail-v249.css?v=249-split-actions-watched-fade', './css/cineva-detail-v250.css?v=250-bare-lower-actions', './css/cineva-detail-v251.css?v=251-solid-red-lower-icons', './css/cineva-detail-v253.css?v=253-detail-dock-redesign', './css/cineva-detail-v254.css?v=254-interaction-motion', './css/cineva-detail-v255.css?v=255-delete-button', './css/cineva-action-dock-v298.css?v=298', './css/cineva-action-dock-v299.css?v=299-design-system', './css/cineva-action-dock-v300.css?v=300-horizontal-toolbar', './css/cineva-action-dock-v301.css?v=301-readable-toolbar', './css/cineva-action-dock-v302.css?v=302-seven-slot-fit', './css/cineva-shots-links-v303.css?v=303-shot-manager-media-links', './js/cineva-action-dock-v300.js?v=300-scroll-idle', './css/cineva-menu-motion-v38.css?v=38', './css/cineva-menu-motion-v39.css?v=39', './css/cineva-refresh-inline-v48.css?v=48', './js/menu-selection-motion-v38.js?v=38', './css/cineva-inline-tool-pages.css?v=180-v36',  './css/cinema-panel-v18.css?v=180-v36', './css/cinema-panel-v19.css?v=180-v36', './css/cinema-panel-v20.css?v=180-v36', './menu-controls.js?v=58', './js/cineva-neon-handle-v54.js?v=59', './css/cineva-neon-handle-v54.css?v=54', './css/cineva-floating-dock-v55.css?v=55', './css/cineva-selected-icon-animations-v67.css?v=67', './css/cineva-home-v209.css?v=209-home', './css/cineva-schedule-v210.css?v=210-schedule', './css/cineva-schedule-v218.css?v=218-schedule-motion', './css/cineva-schedule-v219.css?v=219-venom-agenda', './css/cineva-schedule-v220.css?v=220-venom-board', './css/cineva-week-nav-v221.css?v=233-transparent-moving-cutout', './css/cineva-schedule-v231.css?v=232-agenda-count-season-dates-movie-refresh', './css/cineva-schedule-v234.css?v=234-agenda-stagger-motion', './css/cineva-panels-v235.css?v=236-fast-panel-motion', './css/cineva-home-v237.css?v=237-touch-carousel-fast-panels', './css/cineva-home-v238.css?v=238-two-card-cta-swipe', './js/sinova-week-nav.js?v=240-recessed-heavy-ball', './css/cineva-flip-cards-v214.css?v=214-card-density', './css/cineva-interactions-v215.css?v=215-smooth-controls', './css/cineva-interactions-v216.css?v=216-fast-filters', './css/cineva-interactions-v217.css?v=217-opaque-instant-kind',  './css/cinema-menu.css?v=180-v36', './css/cinema-base-inline.css?v=180-v36', './css/cinema-components.css?v=205', './js/cinema-app-v273-scroll-performance.js?v=273-scroll', './js/refresh-picker.js?v=48', './js/archive-interactions.js?v=180-v36', './js/outside-click-close.js?v=180-v36', './js/universal-modal-lock.js?v=180-v36', './js/bulk-add-icon-sync.js?v=180-v36', './js/fullscreen-tool-pages.js?v=297-exclusive-tool-pages', './js/settings-interaction-repair.js?v=180-v36', './js/cineva-modal-control-v60.js?v=60',  './js/settings-accordion-guard.js?v=180-v36', './manifest.webmanifest?v=265', './icon.svg', './cineva-splash.svg', './assets/cineva-logo.webp', './assets/cineva-banner.webp', './assets/cineva-intro.mp4', './update.json'];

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
    // Preserve prior shell caches; this release must not purge PWA cache data.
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
  if (url.pathname.endsWith('/manifest.webmanifest')) {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(req, { cache: 'no-store' });
        if (fresh && fresh.ok) {
          const cache = await caches.open(CACHE);
          await cache.put(req, fresh.clone());
          return fresh;
        }
        throw new Error('Manifest HTTP ' + (fresh && fresh.status));
      } catch (error) {
        const currentCache = await caches.open(CACHE);
         const cached = await currentCache.match(req);
        if (cached) return cached;
        throw error;
      }
    })());
    return;
  }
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
        const currentCache = await caches.open(CACHE);
         const cached = await currentCache.match(mainUrl) || await currentCache.match(req);
        if (cached) return cached;
        throw error;
      }
    })());
    return;
  }
  event.respondWith((async () => {
    const currentCache = await caches.open(CACHE);
    const cached = await currentCache.match(req);
    if (cached) return cached;
    return fetch(req);
  })());
});
