import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const app = read('js/cinema-app-v272-detail-only.js');
const html = read('index.html');
const sw = read('sw.js');
const update = JSON.parse(read('update.json'));

test('v272 detail renderer is based on the existing v270 gallery, not v271', () => {
  assert.match(app, /CINÉVA 269 — persistent photo nodes and smooth top-layer swipe/);
  assert.doesNotMatch(app, /CINÉVA 271 — bounded four-card recycling pool/);
  assert.doesNotMatch(app, /CINEVA_PILE_POOL_SIZE=4/);
});

test('detail content is staged and stale work is cancelled', () => {
  assert.match(app, /CINEVA_DETAIL_EPISODES_PER_CHUNK=80/);
  assert.match(app, /window\.__cinevaDetailRenderToken/);
  assert.match(app, /requestIdleCallback/);
  assert.match(app, /cinevaDetailScheduleDeferred/);
});

test('poster loading uses one request path and retains fallback handling', () => {
  assert.match(app, /function paintPoster\(el, m, idx, loadImage = true\)/);
  assert.match(app, /paintPoster\(\$\("d-poster"\), m, data\.indexOf\(m\), false\)/);
  assert.match(app, /hiPosterUrl/);
});

test('HTML loads the isolated v272 script only', () => {
  assert.match(html, /cinema-app-v272-detail-only\.js\?v=272-detail-only/);
  assert.doesNotMatch(html, /cinema-app-v271\.js/);
});

test('service worker cache version and shell point to isolated v272 without changing gallery CSS', () => {
  assert.match(sw, /const VERSION = '272'/);
  assert.match(sw, /cinema-app-v272-detail-only\.js\?v=272-detail-only/);
  assert.match(sw, /cineva-detail-v270\.css\?v=270-progressive-photo-loading/);
  assert.doesNotMatch(sw, /cinema-app-v271\.js|cineva-detail-v271\.css/);
});

test('release metadata declares v272 detail-only scope', () => {
  assert.equal(update.version, '272');
  assert.equal(update.name, 'سینوا 272');
  assert.match(update.notes, /صفحه فیلم و سریال/);
  assert.doesNotMatch(update.notes, /گالری|شات/);
});
