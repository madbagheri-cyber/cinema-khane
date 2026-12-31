import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const html = read('index.html');
const app = read('js/cinema-app-v284-archive-hub.js');
const sw = read('sw.js');
const update = JSON.parse(read('update.json'));
const cssPath = new URL('../css/cineva-shots-links-v303.css', import.meta.url);

test('v303 shot/link stylesheet and release metadata are aligned', () => {
  assert.ok(existsSync(cssPath), 'shot/link stylesheet must exist');
  assert.match(html, /cineva-shots-links-v303\.css\?v=303/);
  assert.match(html, /cinema-app-v284-archive-hub\.js\?v=303/);
  assert.match(sw, /const VERSION = '303';/);
  assert.match(sw, /cineva-shots-links-v303\.css\?v=303/);
  assert.equal(update.version, '303');
  assert.match(app, /const APP_VERSION = 303;/);
});

test('shot manager has a compact toolbar, responsive gallery, and clear selection states', () => {
  const htmlShot = html.slice(html.indexOf('id="shotMgrModal"'), html.indexOf('<!-- انتخاب وضعیت پس از افزودن گروهی -->'));
  const css = read('css/cineva-shots-links-v303.css');
  assert.match(htmlShot, /shot-manager-dialog/);
  assert.match(htmlShot, /shot-mgr-toolbar/);
  assert.match(css, /\.shot-mgr-grid/);
  assert.match(css, /grid-template-columns:repeat\(auto-fill,minmax\(/);
  assert.match(css, /\.shot-mgr-item\.on/);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /\.episode-action-play svg,.episode-action-download svg\{display:none!important\}/);
});

test('adding a shot uses a compact text-only URL/file chooser instead of a browser prompt or device emoji', () => {
  assert.match(app, /data-shot-url-save/);
  assert.match(app, /data-shot-cancel/);
  assert.match(app, /پیوند تصویر/);
  assert.match(app, /انتخاب فایل/);
  assert.doesNotMatch(app, /prompt\("آدرس عکس شات/);
  assert.doesNotMatch(app, /data-shot-url[^\n]*🔗|data-shot-file[^\n]*📷/);
});

test('media actions are safe text links backed by editable per-title URLs', () => {
  assert.match(html, /id="e-online-url"/);
  assert.match(html, /id="e-download-url"/);
  assert.match(app, /normalizeCinevaMediaUrl/);
  assert.match(app, /m\.onlineUrl/);
  assert.match(app, /m\.downloadUrl/);
  assert.match(app, /target="_blank" rel="noopener noreferrer"/);
  assert.match(app, /class="cineva-media-link/);
  const start = app.indexOf('function mediaActionOptionsHTML(m)');
  const end = app.indexOf('\n}', start) + 2;
  const mediaRenderer = app.slice(start, end);
  assert.doesNotMatch(mediaRenderer, /data-cineva-action|<svg/);
});
