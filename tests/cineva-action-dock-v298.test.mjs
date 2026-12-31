import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const html = read('index.html');
const css = read('css/cineva-action-dock-v300.css');
const behavior = read('js/cineva-action-dock-v300.js');
const legacyCss = read('css/cineva-action-dock-v298.css');
const app = read('js/cinema-app-v284-archive-hub.js');
const sw = read('sw.js');
const update = JSON.parse(read('update.json'));

test('v301 release assets, app version, update manifest, and service-worker shell are aligned', () => {
  assert.match(html, /cineva-action-dock-v300\.css\?v=300-horizontal-toolbar/);
  assert.match(html, /cineva-action-dock-v300\.js\?v=300-scroll-idle/);
  assert.match(html, /cinema-app-v284-archive-hub\.js\?v=300-horizontal-toolbar/);
  assert.match(sw, /const VERSION = '301';/);
  assert.match(sw, /cineva-action-dock-v300\.css\?v=300-horizontal-toolbar/);
  assert.match(sw, /cineva-action-dock-v300\.js\?v=300-scroll-idle/);
  assert.equal(update.version, '301');
  assert.match(app, /const APP_VERSION = 301;/);
});

test('all available actions share one horizontal, non-scrolling toolbar', () => {
  assert.match(css, /position:fixed!important/);
  assert.match(css, /grid-template-columns:repeat\(auto-fit,minmax\(44px,1fr\)\)/);
  assert.match(css, /\.dock-main,[\s\S]*\.dock-tools\{\s*display:contents!important/);
  assert.doesNotMatch(css, /overflow-x\s*:\s*auto/);
  assert.match(css, /\.dock-main \.dock-btn svg\{width:23px/);
  assert.match(css, /\.dock-tools \.dock-btn svg/);
});

test('individual actions have no card backgrounds while hierarchy and labels remain visible', () => {
  assert.match(css, /background:transparent!important/);
  assert.match(css, /#d-edit\{color:/);
  assert.match(css, /#d-refresh\{color:/);
  assert.match(css, /dock-delete-label/);
  assert.match(css, /text-wrap:balance/);
});

test('all existing action identifiers, delete confirmation, and media actions are preserved', () => {
  for (const id of ['d-edit','d-refresh','d-del','d-next','d-cine','d-fav','d-close','d-media-actions']) {
    assert.match(html, new RegExp('id="' + id + '"'));
  }
  assert.match(app, /showCinevaDeleteConfirm\(m\)/);
  assert.match(app, /function refreshOneTitle\(/);
  assert.match(legacyCss, /\.dock-delete/);
  assert.match(app, /data-cineva-action="online"[\s\S]*?<span>پخش آنلاین<\/span>/);
  assert.match(app, /data-cineva-action="download"[\s\S]*?<span>دانلود<\/span>/);
});

test('scroll-idle behavior reveals after 260ms and clears when the modal closes', () => {
  assert.match(behavior, /modal\.addEventListener\("scroll"/);
  assert.match(behavior, /document\.body\.appendChild\(dock\)/);
  assert.match(behavior, /is-modal-closed/);
  assert.match(behavior, /setAttribute\("role","toolbar"\)/);
  assert.match(behavior, /setTimeout\([\s\S]*?260\)/);
  assert.match(behavior, /classList\.add\("is-scrolling"\)/);
  assert.match(behavior, /classList\.remove\("is-scrolling"\)/);
  assert.match(behavior, /MutationObserver/);
});

test('touch sizing, keyboard focus, and reduced motion are covered', () => {
  assert.match(css, /min-width:44px!important/);
  assert.match(css, /min-height:54px!important/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
});

test('v301 readability refinement preserves a single six-slot row and stronger label sizing', () => {
  const refinement = read('css/cineva-action-dock-v301.css');
  assert.match(html, /cineva-action-dock-v301\\.css\\?v=301-readable-toolbar/);
  assert.match(refinement, /grid-template-columns:repeat\\(6,minmax\\(44px,1fr\\)\\)/);
  assert.match(refinement, /font-size:11\\.5px!important/);
  assert.match(refinement, /min-height:60px!important/);
  assert.match(refinement, /border-inline-start:1px solid/);
  assert.match(refinement, /prefers-reduced-motion:\\s*reduce/);
});
