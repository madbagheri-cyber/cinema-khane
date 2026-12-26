import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const app = read('js/cinema-app-v283-archive-engine.js');
const html = read('index.html');
const sw = read('sw.js');
const update = JSON.parse(read('update.json'));

test('active application bundle preserves the bounded four-card gallery', () => {
  assert.match(app, /CINÉVA 272 — bounded four-card recycling pool/);
  assert.match(app, /CINEVA_PILE_POOL_SIZE=4/);
  assert.match(app, /CINEVA_PILE_PRELOAD_SIZE=2/);
  assert.doesNotMatch(html, /cinema-app-v271\.js/);
});

test('detail content is staged and stale work is cancelled', () => {
  assert.match(app, /CINEVA_DETAIL_EPISODES_PER_CHUNK=80/);
  assert.match(app, /window\.__cinevaDetailRenderToken/);
  assert.match(app, /requestIdleCallback/);
  assert.match(app, /cinevaDetailRenderNow/);
});

test('poster loading remains viewport-aware and request-deduplicated', () => {
  assert.ok(app.includes('function paintPoster(el,m,idx,loadImage=true)'));
  assert.ok(app.includes('function loadPosterImage(src)'));
  assert.ok(app.includes('rootMargin:"360px 0px"'));
  assert.ok(app.includes('posterLoadCache'));
  assert.ok(app.includes('paintPoster($("d-poster"), m, data.indexOf(m), false)'));
  assert.ok(app.includes('hiPosterUrl'));
});

test('HTML loads the active application bundle, watchlist assets, and v283 archive engine and v282 download finder', () => {
  assert.match(html, /cinema-app-v283-archive-engine\.js\?v=283-archive-engine/);
  assert.match(html, /cineva-watchlist-page-v279\.css\?v=279-watchlist-page/);
  assert.match(html, /cineva-watchlist-page-v279\.js\?v=279-watchlist-page/);
  assert.doesNotMatch(html, /cinema-app-v271\.js/);
});

test('service worker uses the current release and precaches active assets', () => {
  assert.match(sw, /const VERSION = '283'/);
  assert.match(sw, /cinema-app-v283-archive-engine\.js\?v=283-archive-engine/);
  assert.ok(html.includes('cineva-detail-v272-performance.css?v=272-bounded-pile'));
  assert.ok(sw.includes('cineva-detail-v272-performance.css?v=272-bounded-pile'));
  assert.ok(sw.includes('cineva-watchlist-page-v279.css?v=279-watchlist-page'));
  assert.ok(sw.includes('cineva-watchlist-page-v279.js?v=279-watchlist-page'));
  assert.doesNotMatch(sw, /cinema-app-v271\.js|cineva-detail-v271\.css/);
});

test('release metadata preserves previous features and identifies v283 archive engine and v282 download finder', () => {
  assert.equal(update.version, '283');
  assert.equal(update.name, 'سینوا 283');
  assert.ok(update.notes.includes('قرار است تماشا کنم'));
  assert.ok(update.notes.includes('اطلاعات و سایر قابلیت‌ها حفظ شده‌اند'));
  assert.ok(update.notes.includes('جست‌وجوی عنوان دقیق'));
  assert.ok(html.includes('cineva-download-finder-v282.js?v=282-legal-download-finder'));
  assert.ok(sw.includes('cineva-download-finder-v282.css?v=282-legal-download-finder'));
});
