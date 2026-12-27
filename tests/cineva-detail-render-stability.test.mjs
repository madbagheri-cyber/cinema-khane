import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const app = readFileSync(new URL('../js/cinema-app-v272-detail-only.js', import.meta.url), 'utf8');

function sourceBetween(startMarker, endMarker) {
  const start = app.indexOf(startMarker);
  assert.notEqual(start, -1, `missing source marker: ${startMarker}`);
  const end = app.indexOf(endMarker, start + startMarker.length);
  assert.notEqual(end, -1, `missing end marker: ${endMarker}`);
  return app.slice(start, end);
}

function element(id) {
  const classes = new Set();
  return {
    id,
    innerHTML: 'previous content',
    textContent: '',
    title: '',
    parentNode: { insertBefore() {} },
    style: {
      display: '',
      setProperty() {},
      removeProperty() {}
    },
    classList: {
      add(...names) { names.forEach(name => classes.add(name)); },
      remove(...names) { names.forEach(name => classes.delete(name)); },
      contains(name) { return classes.has(name); },
      toggle(name, force) {
        const enabled = force === undefined ? !classes.has(name) : Boolean(force);
        if (enabled) classes.add(name); else classes.delete(name);
        return enabled;
      }
    },
    replaceChildrenCalls: 0,
    replaceChildren() { this.replaceChildrenCalls++; this.innerHTML = ''; },
    querySelector() { return { remove() {}, style: {} }; },
    setAttribute() {},
    closest() { return null; }
  };
}

test('openDetail commits fresh sections before returning and never clears visible sections first', () => {
  const ids = ['modal','d-poster','d-title','d-kicker','d-meta','d-rate-box','d-desc','d-tags','d-related','d-people','d-resume','d-shots','d-eps','d-note','d-media-actions','d-next','d-edit','d-del','d-fav','d-refresh','d-cine'];
  const els = Object.fromEntries(ids.map(id => [id, element(id)]));
  const dock = {
    querySelector(selector) {
      return { style: {} };
    }
  };
  els['d-edit'].closest = () => dock;
  els.modal.querySelector = () => ({ style: { setProperty() {} } });
  const calls = [];
  const movie = { id: 1, title: 'Test Movie', status: 'watching', fav: false, year: 2024 };
  const context = {
    window: {},
    document: {},
    location: { hash: '' },
    data: [movie],
    STATUS: { watching: { cls: 'watching', icon: '▶', label: 'در حال تماشا' } },
    $: id => els[id],
    setArchiveChrome() {},
    paintPoster() {},
    detailCover() {},
    ttl: () => 'Test Movie',
    esc: value => String(value ?? ''),
    yearWithJalali: () => '2024',
    isSeries: () => false,
    cinevaDetailRenderNow(m, st, token) {
      calls.push({ id: m.id, token });
      els['d-tags'].innerHTML = 'fresh tags';
      els['d-people'].innerHTML = 'fresh people';
      els['d-media-actions'].innerHTML = 'fresh actions';
    },
    cinevaDetailScheduleDeferred() {
      throw new Error('detail rendering was deferred instead of committed synchronously');
    }
  };
  const openStart = app.indexOf('function openDetail(id){');
  const openEnd = app.indexOf('\n}\n$("d-close")', openStart);
  assert.notEqual(openEnd, -1, 'openDetail end marker exists');
  const openDetail = app.slice(openStart, openEnd + 2);
  vm.runInNewContext(openDetail + '\nopenDetail(1);', context);

  assert.equal(els['d-tags'].innerHTML, 'fresh tags');
  assert.equal(els['d-people'].innerHTML, 'fresh people');
  assert.equal(els['d-media-actions'].innerHTML, 'fresh actions');
  assert.equal(calls.length, 1);
  for (const id of ['d-tags','d-related','d-people','d-resume','d-shots','d-eps','d-note','d-media-actions']) {
    assert.equal(els[id].replaceChildrenCalls, 0, `${id} was cleared before replacement`);
  }
});



test('hashchange does not reopen a detail page that is already open for the same title', () => {
  const fn = sourceBetween('function fromHash(){', '/* ================= شروع ================= */');
  const modal = element('modal');
  modal.classList.add('open');
  const calls = [];
  const context = {
    location: { hash: '#movie/42' },
    detailId: 42,
    $: () => modal,
    openDetail: id => calls.push(id)
  };
  vm.runInNewContext(fn + '\nfromHash();', context);
  assert.deepEqual(calls, [], 'the hashchange caused by openDetail itself must not render the same title twice');

  context.detailId = 41;
  vm.runInNewContext(fn + '\nfromHash();', context);
  assert.deepEqual(calls, [42], 'a genuinely different hash must still open its requested title');
});

const gallery = sourceBetween('/* CINÉVA 272 — bounded four-card recycling pool. */', 'function closeEpisodeActionCard(card){');

test('shot gallery keeps the complete shot list but caps live card and image nodes at four', () => {
  assert.match(gallery, /CINEVA_PILE_POOL_SIZE=4/);
  assert.match(gallery, /Math\.min\(CINEVA_PILE_POOL_SIZE,state\.items\.length\)/);
  assert.doesNotMatch(gallery, /state\.items\.forEach/);
  assert.doesNotMatch(gallery, /state\.items\.shift\(/);
});

test('gallery advances by recycling existing card nodes without rebuilding the pile', () => {
  assert.match(gallery, /state\.cards\.shift\(\);\s*state\.cards\.push\(card\)/);
  assert.match(gallery, /card\.replaceChildren\(img\)/);
  assert.match(gallery, /is-recycling/);
  assert.equal((gallery.match(/layer\.replaceChildren\(/g) || []).length, 1);
});

test('gallery preloads at most two future images and retains first-cycle images for reset', () => {
  assert.match(gallery, /CINEVA_PILE_PRELOAD_SIZE=2/);
  assert.match(gallery, /cinevaPileClearPreloads\(state,wanted\)/);
  assert.match(gallery, /cycleStartImages:new Map\(\)/);
  assert.match(gallery, /state\.cycleStartImages\.get\(slot\)/);
});

test('gallery batches pointer movement and cleans up interrupted drags', () => {
  assert.match(gallery, /drag\.raf=window\.requestAnimationFrame/);
  assert.match(gallery, /window\.cancelAnimationFrame\(drag\.raf\)/);
  assert.match(gallery, /pointercancel/);
  assert.match(gallery, /cinevaPileActiveDrag=null/);
});

test('small episode maps complete in the opening turn; large maps still yield in bounded chunks', () => {
  const fn = sourceBetween('function cinevaEnsureEpisodeMapInChunks(m,token,onDone){', 'function cinevaDetailRenderNow');
  function run(episodes) {
    const scheduled = [];
    const modal = element('modal');
    modal.classList.add('open');
    const movie = { id: 7, status: 'watching', season: 1, episode: 1, watchedEpisodes: {} };
    const context = {
      completed: false,
      movie,
      CINEVA_DETAIL_EPISODES_PER_CHUNK: 80,
      window: { __cinevaDetailRenderToken: 9, requestIdleCallback: callback => scheduled.push(callback) },
      detailId: 7,
      $: () => modal,
      isSeries: () => true,
      seasonCounts: () => [{ season: 1, episodes }],
      epKey: (season, episode) => `${season}-${episode}`,
      invalidateWatchedEpisodeCount() {}
    };
    vm.runInNewContext(fn + '\ncinevaEnsureEpisodeMapInChunks(movie, 9, () => { completed = true; });', context);
    return { movie, scheduled, get completed() { return context.completed; } };
  }

  const small = run(5);
  assert.equal(small.completed, true, 'a normal short season should render without waiting for idle time');
  assert.equal(Object.keys(small.movie.watchedEpisodes).length, 5);
  assert.equal(small.scheduled.length, 0);

  const large = run(160);
  assert.equal(large.completed, false, 'a large season must yield instead of monopolizing the main thread');
  assert.equal(Object.keys(large.movie.watchedEpisodes).length, 0, 'partial maps must not be committed before completion');
  assert.equal(large.scheduled.length, 1, 'the first bounded chunk must yield to idle time');
  while (large.scheduled.length) large.scheduled.shift()();
  assert.equal(large.completed, true);
  assert.equal(Object.keys(large.movie.watchedEpisodes).length, 160);
});



test('poster images wait for viewport proximity and share in-flight requests', async () => {
  const fn = sourceBetween('/* ================= عکس ================= */', '/* ================= پیشرفت ================= */');
  const images = [];
  class FakeImage {
    constructor() { this.dataset = {}; this.onload = null; this.onerror = null; this.src = ''; images.push(this); }
  }
  class FakeObserver {
    constructor(callback, options) { this.callback = callback; this.options = options; this.targets = new Set(); }
    observe(target) { this.targets.add(target); }
    unobserve(target) { this.targets.delete(target); }
    disconnect() { this.targets.clear(); }
  }
  const makePoster = () => ({
    dataset: {}, innerHTML: '', style: { backgroundImage: '' },
    removedFallback: false,
    querySelector() { return { remove: () => { this.removedFallback = true; } }; }
  });
  const first = makePoster(), second = makePoster();
  const context = {
    GRAD: ['gradient'], Image: FakeImage, IntersectionObserver: FakeObserver, window: {},
    esc: value => String(value ?? ''), imgSrc: value => value,
    first, second, images, imagesBeforeIntersection: -1
  };
  vm.runInNewContext(fn + `
    paintPoster(first, {title:'A',poster:'https://img.example/poster.jpg'}, 0);
    paintPoster(second, {title:'B',poster:'https://img.example/poster.jpg'}, 1);
    imagesBeforeIntersection = images.length;
    posterObserver.callback([
      {isIntersecting:true,target:first},
      {isIntersecting:true,target:second}
    ]);
  `, context);
  assert.equal(context.imagesBeforeIntersection, 0, 'offscreen posters must not start network requests');
  assert.equal(images.length, 1, 'same poster URL should create only one image request');
  images[0].onload();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(first.dataset.posterState, 'loaded');
  assert.equal(second.dataset.posterState, 'loaded');
  assert.equal(first.removedFallback, true);
  assert.equal(second.removedFallback, true);
});

test('settings panel does not force layout work on every page scroll', () => {
  assert.equal(app.includes('window.addEventListener("scroll",()=>{if(v111SettingsPanel'), false);
  assert.ok(app.includes('window.addEventListener("resize"'));
});

test('application version matches the published update manifest', () => {
  const updateInfo = JSON.parse(readFileSync(new URL('../update.json', import.meta.url), 'utf8'));
  const currentApp = readFileSync(new URL('../js/cinema-app-v284-archive-hub.js', import.meta.url), 'utf8');
  assert.ok(currentApp.includes(`const APP_VERSION = ${Number(updateInfo.version)};`));
});

test('detail stylesheet uses a new cache-safe path in HTML and the PWA shell', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  const asset = './css/cineva-detail-v272-performance.css?v=272-bounded-pile';
  assert.ok(html.includes(asset), 'HTML references the new detail stylesheet');
  assert.ok(sw.includes(asset), 'service worker pre-caches the exact new stylesheet path');
});
