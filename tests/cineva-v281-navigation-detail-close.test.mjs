import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const app = read('js/cinema-app-v284-archive-hub.js');
const html = read('index.html');
const sw = read('sw.js');
const update = JSON.parse(read('update.json'));

test('changing to a different main tab closes the active movie detail before switching', () => {
  assert.match(app, /if \(tab !== targetTab\) closeMovieDetailForNavigation\(\);/);
  assert.match(app, /function closeMovieDetailForNavigation\(\)/);
  assert.ok(app.indexOf('if (tab !== targetTab) closeMovieDetailForNavigation();') < app.indexOf('tab = targetTab;'));
});

test('closing detail invalidates staged rendering and clears only the detail surface', () => {
  assert.match(app, /window\.__cinevaDetailRenderToken = \(Number\(window\.__cinevaDetailRenderToken\) \|\| 0\) \+ 1/);
  assert.match(app, /\$\("modal"\)\?\.classList\.remove\("open"\)/);
  assert.match(app, /detailId = null/);
  assert.match(app, /history\.replaceState\(null, "", location\.pathname \+ location\.search\)/);
  assert.match(app, /cinevaEpisodePage241/);
  assert.match(app, /cineva-episode-page-open/);
});

test('clicking the already active tab does not invoke the detail close routine', () => {
  assert.match(app, /if \(tab !== targetTab\) closeMovieDetailForNavigation\(\)/);
});

test('the current application bundle is loaded and precached in v291', () => {
  assert.match(html, /cinema-app-v284-archive-hub\.js\?v=302-readable-toolbar/);
  assert.ok(sw.includes('cinema-app-v284-archive-hub.js?v=302-readable-toolbar'));
  assert.match(sw, /const VERSION = '302'/);
  assert.equal(update.version, '302');
  assert.equal(update.name, 'سینوا 302');
});
