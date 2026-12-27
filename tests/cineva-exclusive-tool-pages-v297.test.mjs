import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const controller = read('js/fullscreen-tool-pages.js');
const app = read('js/cinema-app-v284-archive-hub.js');

function bodyOf(source, startMarker, endMarker) {
  const start = source.indexOf(startMarker);
  const end = source.indexOf(endMarker, start);
  assert.ok(start >= 0 && end > start, `Could not locate ${startMarker}`);
  return source.slice(start, end);
}

test('tool pages force-hide CSS grid siblings instead of relying on the hidden attribute', () => {
  const hide = bodyOf(controller, 'function hideHomeContent(){', '\n  function restoreHomeContent(){');
  assert.match(hide, /getPropertyValue\(['"]display['"]\)/);
  assert.match(hide, /getPropertyPriority\(['"]display['"]\)/);
  assert.match(hide, /setProperty\(['"]display['"],\s*['"]none['"],\s*['"]important['"]\)/);
});

test('leaving a tool page restores the exact prior inline display value and priority', () => {
  const restore = bodyOf(controller, 'function restoreHomeContent(){', '\n  function restore(){');
  assert.match(restore, /removeProperty\(['"]display['"]\)/);
  assert.match(restore, /setProperty\(['"]display['"]/);
  assert.match(restore, /displayPriority/);
});

test('switching from any open tool page closes it before the selected destination opens', () => {
  const nav = bodyOf(controller, "document.addEventListener('click',event=>{", "\n  document.addEventListener('keydown'");
  assert.match(nav, /closest\(['"]#drawer \.nav-item['"]\)/);
  assert.match(nav, /if\(destination!==activeId\)restore\(\)/);
  assert.match(nav, /statsBtn['"]\?'statsModal/);
  assert.match(nav, /peopleBtn['"]\?'peopleModal/);
  assert.match(nav, /pickBtn['"]\?'pickModal/);
});

test('statistics, people, and recommendation pages keep their own content containers', () => {
  assert.match(app, /\$\(["']stats-body["']\)\.innerHTML\s*=/);
  assert.match(app, /\$\(["']statsModal["']\)\.classList\.add\(["']open["']\)/);
  assert.match(app, /\$\(["']pp-body["']\)\.innerHTML\s*=/);
  assert.match(app, /\$\(["']peopleModal["']\)\.classList\.add\(["']open["']\)/);
  assert.match(app, /\$\(["']pickModal["']\)\.classList\.add\(["']open["']\)/);
});
