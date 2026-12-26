import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const app = read('js/cinema-app-v281-close-detail-on-navigation.js');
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

test('release 281 loads and precaches its unique application bundle', () => {
  assert.match(html, /cinema-app-v281-close-detail-on-navigation\.js\?v=281-close-detail-on-navigation/);
  assert.match(sw, /const VERSION = '281'/);
  assert.ok(sw.includes('cinema-app-v281-close-detail-on-navigation.js?v=281-close-detail-on-navigation'));
  assert.equal(update.version, '281');
  assert.equal(update.name, 'سینوا 281');
});
