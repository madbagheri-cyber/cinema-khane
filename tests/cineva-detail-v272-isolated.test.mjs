import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const app = read('js/cinema-app-v272-detail-only.js');
const html = read('index.html');
const sw = read('sw.js');
const update = JSON.parse(read('update.json'));

test('v272 detail renderer includes the bounded four-card gallery without loading a second app bundle', () => {
  assert.match(app, /CINÉVA 272 — bounded four-card recycling pool/);
  assert.match(app, /CINEVA_PILE_POOL_SIZE=4/);
  assert.match(app, /CINEVA_PILE_PRELOAD_SIZE=2/);
  assert.doesNotMatch(html, /cinema-app-v271\\.js/);
});

test('detail content is staged and stale work is cancelled', () => {
  assert.match(app, /CINEVA_DETAIL_EPISODES_PER_CHUNK=80/);
  assert.match(app, /window\.__cinevaDetailRenderToken/);
  assert.match(app, /requestIdleCallback/);
  assert.match(app, /cinevaDetailRenderNow/);
});

test('poster loading is viewport-aware, request-deduplicated and preserves detail poster behavior', () => {
  assert.ok(app.includes('function paintPoster(el,m,idx,loadImage=true)'));
  assert.ok(app.includes('function loadPosterImage(src)'));
  assert.ok(app.includes('rootMargin:"360px 0px"'));
  assert.ok(app.includes('posterLoadCache'));
  assert.ok(app.includes('paintPoster($("d-poster"), m, data.indexOf(m), false)'));
  assert.ok(app.includes('hiPosterUrl'));
});

test('HTML loads the isolated v272 script only', () => {
  assert.match(html, /cinema-app-v272-detail-only\.js\?v=272-detail-only/);
  assert.doesNotMatch(html, /cinema-app-v271\.js/);
});

test('service worker cache version and shell point to isolated v272 performance assets', () => {
  assert.match(sw, /const VERSION = '272'/);
  assert.match(sw, /cinema-app-v272-detail-only\.js\?v=272-detail-only/);
  assert.ok(html.includes('cineva-detail-v272-performance.css?v=272-bounded-pile'));
  assert.ok(sw.includes('cineva-detail-v272-performance.css?v=272-bounded-pile'));
  assert.doesNotMatch(sw, /cinema-app-v271\.js|cineva-detail-v271\.css/);
});

test('release metadata declares v272 detail-only scope', () => {
  assert.equal(update.version, '272');
  assert.equal(update.name, 'سینوا 272');
  assert.ok(update.notes.includes('صفحه فیلم و سریال'));
  assert.ok(update.notes.includes('گالری شات‌ها'));
});
