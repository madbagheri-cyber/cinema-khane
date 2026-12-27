import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const html = read('index.html');
const app = read('js/cinema-app-v284-archive-hub.js');
const sw = read('sw.js');
const css = read('css/cineva-update-control-v290.css');
const update = JSON.parse(read('update.json'));
const toolPages = read('js/fullscreen-tool-pages.js');

test('dock contains a dedicated app-update action, separate from content refresh', () => {
  assert.match(html, /id="cineva-app-update-btn"/);
  assert.match(html, /id="header-content-refresh-btn"/);
  assert.match(app, /dock\.onclick=async\(\)=>/);
  assert.match(app, /await checkAppUpdate\(true\)/);
  assert.match(app, /await startUpdateDownload\(\)/);
});

test('release notes are recorded before activation and displayed after reload', () => {
  assert.match(app, /localStorage\.setItem\("cineva:pending-release-version",String\(version\)\)/);
  assert.match(app, /function showAppliedReleaseNotes\(\)/);
  assert.match(app, /info\.changes/);
  assert.match(html, /id="cinevaReleaseNotes"/);
  assert.match(update.changes.join(' '), /صفحه آمار|نمایش صفحه آمار/);
});

test('stats uses a dedicated page host and cannot overwrite the people page body', () => {
  assert.match(html, /id="statsModal"/);
  assert.match(html, /id="stats-body"/);
  const stats = app.slice(app.indexOf('function showStats(){'), app.indexOf('\nasync function showNote', app.indexOf('function showStats(){')));
  assert.match(stats, /\$\("stats-body"\)\.innerHTML/);
  assert.match(stats, /\$\("statsModal"\)\.classList\.add\("open"\)/);
  assert.doesNotMatch(stats, /pp-body|peopleModal/);
  assert.match(toolPages, /const ids=\['pickModal','peopleModal','statsModal','modal'\]/);
  assert.match(toolPages, /nav\.id==='statsBtn'\?'statsModal'/);
});

test('release versions, cache paths, and assets are aligned at v297', () => {
  assert.match(app, /const APP_VERSION = 297;/);
  assert.match(sw, /const VERSION = '297';/);
  assert.equal(update.version, '297');
  assert.match(html, /cinema-app-v284-archive-hub\.js\?v=296-dock-update-tool-isolation/);
  assert.match(sw, /cinema-app-v284-archive-hub\.js\?v=296-dock-update-tool-isolation/);
  assert.match(sw, /cineva-update-control-v290\.css\?v=296/);
  assert.match(sw, /'\.\/update\.html'/);
  assert.match(css, /cineva-release-notes__dialog/);
});

test('inline controller parses and deterministically activates only the selected page', () => {
  new Script(toolPages, { filename: 'fullscreen-tool-pages.js' });
  assert.match(toolPages, /const next=ids\.find\(isEligible\)\|\|''/);
  assert.match(toolPages, /if\(activeId&&activeId!==next\)restore\(\)/);
});
