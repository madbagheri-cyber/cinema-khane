import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const html = read('index.html');
const css = read('css/cineva-action-dock-v299.css');
const legacyCss = read('css/cineva-action-dock-v298.css');
const sw = read('sw.js');
const app = read('js/cinema-app-v284-archive-hub.js');
const update = JSON.parse(read('update.json'));

test('v299 assets are versioned, loaded, and included in the service-worker shell', () => {
  assert.match(html, /cineva-action-dock-v299\.css\?v=299-design-system/);
  assert.match(sw, /cineva-action-dock-v299\.css\?v=299-design-system/);
  assert.match(sw, /const VERSION = '299';/);
  assert.equal(update.version, '299');
  assert.match(app, /const APP_VERSION = 299;/);
  assert.match(html, /cinema-app-v284-archive-hub\.js\?v=299-grid-design-system/);
});

test('the 4px spacing scale and responsive column grid are explicit', () => {
  for (const token of ['--dock-space-1:4px','--dock-space-2:8px','--dock-space-3:12px','--dock-space-4:16px','--dock-space-5:24px','--dock-space-6:32px']) assert.ok(css.includes(token));
  assert.match(css, /\.dock-main[\s\S]*grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
  assert.match(css, /@media\(min-width:700px\)/);
  assert.match(css, /grid-template-columns:repeat\(3,minmax\(0,1fr\)\)/);
});

test('typography, contrast, alignment, and layered depth are standardized within the detail surface', () => {
  assert.match(css, /font-size:14px/);
  assert.match(css, /font-size:12px/);
  assert.match(css, /--dock-text:#f0f5fc/);
  assert.match(css, /--dock-muted:#c6d2e2/);
  assert.match(css, /align-items:center/);
  assert.match(css, /box-shadow:inset 0 1px 0/);
  assert.match(css, /border-radius:14px/);
});

test('all existing action identifiers and the delete-confirmation path remain intact', () => {
  for (const id of ['d-edit','d-refresh','d-del','d-next','d-cine','d-fav','d-close','d-media-actions']) assert.match(html, new RegExp('id="' + id + '"'));
  assert.match(app, /showCinevaDeleteConfirm\(m\)/);
  assert.match(app, /function refreshOneTitle\(/);
  assert.match(legacyCss, /\.dock-delete/);
});

test('movie media actions have visible labels without changing delegated action keys', () => {
  assert.match(app, /data-cineva-action="online"[\s\S]*?<span>پخش آنلاین<\/span>/);
  assert.match(app, /data-cineva-action="download"[\s\S]*?<span>دانلود<\/span>/);
});

test('touch targets, keyboard focus, active feedback, and reduced motion are covered', () => {
  assert.match(css, /min-height:44px/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /:active/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
});
