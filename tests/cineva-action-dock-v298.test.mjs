import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const html = read('index.html');
const css = read('css/cineva-action-dock-v300.css');
const refinement = read('css/cineva-action-dock-v302.css');
const behavior = read('js/cineva-action-dock-v300.js');
const legacyCss = read('css/cineva-action-dock-v298.css');
const app = read('js/cinema-app-v284-archive-hub.js');
const sw = read('sw.js');
const update = JSON.parse(read('update.json'));

test('v303 release assets, app version, update manifest, and service-worker shell are aligned', () => {
  assert.match(html, /cineva-action-dock-v300\.css\?v=300-horizontal-toolbar/);
  assert.match(html, /cineva-action-dock-v302\.css\?v=302-seven-slot-fit/);
  assert.match(html, /cineva-shots-links-v303\.css\?v=303-shot-manager-media-links/);
  assert.match(html, /cineva-action-dock-v300\.js\?v=300-scroll-idle/);
  assert.match(html, /cinema-app-v284-archive-hub\.js\?v=303-shot-manager-media-links/);
  assert.match(sw, /const VERSION = '303';/);
  assert.match(sw, /cineva-action-dock-v300\.css\?v=300-horizontal-toolbar/);
  assert.match(sw, /cineva-action-dock-v302\.css\?v=302-seven-slot-fit/);
  assert.match(sw, /cineva-shots-links-v303\.css\?v=303-shot-manager-media-links/);
  assert.match(sw, /cineva-action-dock-v300\.js\?v=300-scroll-idle/);
  assert.equal(update.version, '303');
  assert.match(app, /const APP_VERSION = 303;/);
});

test('the approved horizontal toolbar adapts to six movie or seven series actions without horizontal scrolling', () => {
  assert.match(css, /position:fixed!important/);
  assert.match(css, /grid-template-columns:repeat\(auto-fit,minmax\(44px,1fr\)\)/);
  assert.match(css, /\.dock-main,[\s\S]*\.dock-tools\{\s*display:contents!important/);
  assert.doesNotMatch(css, /overflow-x\s*:\s*auto/);
  assert.match(css, /\.dock-main \.dock-btn svg\{width:23px/);
});

test('v302 improves mobile label size, touch geometry, hierarchy, and depth', () => {
  assert.match(refinement, /grid-template-columns:repeat\(auto-fit,minmax\(44px,1fr\)\)/);
  assert.match(refinement, /width:min\(100vw,880px\)!important/);
  assert.match(refinement, /font-size:11\.5px!important/);
  assert.match(refinement, /min-height:60px!important/);
  assert.match(refinement, /box-shadow:0 -10px 28px/);
  assert.match(refinement, /border-inline-start:1px solid/);
  assert.match(refinement, /:focus-visible/);
  assert.match(refinement, /prefers-reduced-motion:\s*reduce/);
});

test('existing action identifiers, delete confirmation, and safe text media links are preserved', () => {
  for (const id of ['d-edit','d-refresh','d-del','d-next','d-cine','d-fav','d-close','d-media-actions']) {
    assert.match(html, new RegExp('id="' + id + '"'));
  }
  assert.match(app, /showCinevaDeleteConfirm\(m\)/);
  assert.match(app, /function refreshOneTitle\(/);
  assert.match(legacyCss, /\.dock-delete/);
  assert.match(html, /id="e-online-url"/);
  assert.match(html, /id="e-download-url"/);
  assert.match(app, /normalizeCinevaMediaUrl/);
  const start = app.indexOf('function mediaActionOptionsHTML(m)');
  const end = app.indexOf('\n}', start) + 2;
  const renderer = app.slice(start, end);
  assert.match(renderer, /class="cineva-media-link play"/);
  assert.match(renderer, /class="cineva-media-link download"/);
  assert.match(renderer, /target="_blank" rel="noopener noreferrer"/);
  assert.doesNotMatch(renderer, /data-cineva-action|<svg/);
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
