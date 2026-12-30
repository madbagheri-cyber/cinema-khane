import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const html = read('index.html');
const css = read('css/cineva-action-dock-v298.css');
const sw = read('sw.js');
const app = read('js/cinema-app-v284-archive-hub.js');
const update = JSON.parse(read('update.json'));

test('the v298 action dock stylesheet is loaded and precached with the release', () => {
  assert.match(html, /cineva-action-dock-v298\.css\?v=298/);
  assert.match(sw, /cineva-action-dock-v298\.css\?v=298/);
  assert.match(sw, /const VERSION = '298';/);
  assert.equal(update.version, '298');
  assert.match(app, /const APP_VERSION = 298;/);
});

test('primary edit and media playback actions receive a clear, responsive hierarchy', () => {
  assert.match(html, /id="d-edit"/);
  assert.match(app, /data-cineva-action="online"/);
  assert.match(css, /#modal \.detail-dock \.dock-main/);
  assert.match(css, /#modal \.cineva-movie-actions/);
  assert.match(css, /grid-template-columns/);
  assert.match(css, /@media\s*\(max-width:\s*600px\)/);
});

test('secondary controls and shot management remain available and aligned', () => {
  for (const id of ['d-fav','d-cine','d-close','d-refresh','d-next','d-del']) {
    assert.match(html, new RegExp('id="' + id + '"'));
  }
  assert.match(app, /data-shot-mgr=/);
  assert.match(css, /\.detail-dock \.dock-tools/);
  assert.match(css, /\.cineva-stack-tools/);
  assert.match(css, /\.cineva-shot-manage/);
});

test('touch feedback uses lightweight motion and honors reduced-motion preferences', () => {
  assert.match(css, /:active/);
  assert.match(css, /transform:\s*scale/);
  assert.match(css, /cubic-bezier/);
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
  assert.match(css, /:focus-visible/);
});

test('destructive action stays visually distinct and existing delete confirmation remains intact', () => {
  assert.match(css, /\.dock-delete/);
  assert.match(css, /--danger|#ff[0-9a-f]{4,6}|rgba\(.*239,\s*65,\s*79/i);
  assert.match(app, /cineva-delete-confirm/);
  assert.match(app, /function removeLibraryTitle/);
});
