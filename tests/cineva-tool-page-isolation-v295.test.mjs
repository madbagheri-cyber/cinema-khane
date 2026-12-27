import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const app = read('js/cinema-app-v284-archive-hub.js');
const toolPages = read('js/fullscreen-tool-pages.js');

function bodyOf(source, startMarker, endMarker) {
  const start = source.indexOf(startMarker);
  const end = source.indexOf(endMarker, start);
  assert.ok(start >= 0 && end > start, `Could not locate ${startMarker}`);
  return source.slice(start, end);
}

test('opening Archives renders the saved archive cards instead of clearing the archive host', () => {
  const open = bodyOf(app, 'function openArchivesPage(){', '\n$("collectionsBtn").onclick');
  assert.doesNotMatch(open, /host\.replaceChildren\(\)/);
  assert.match(open, /collectArchiveSummariesFast\(\)/);
  assert.match(open, /grid\.innerHTML/);
  assert.match(open, /data-cai-open/);
  assert.match(open, /data-cai-delete/);
});

test('Archives explicitly hides every other main-page sibling while active', () => {
  assert.match(app, /function isolateArchiveMainContent\(host\)/);
  const open = bodyOf(app, 'function openArchivesPage(){', '\n$("collectionsBtn").onclick');
  assert.match(open, /isolateArchiveMainContent\(host\)/);
  assert.match(open, /restoreArchiveMainContent\(host\);host\.remove\(\)/);
  assert.match(app, /setProperty\("display","none","important"\)/);
});

test('leaving Archives restores the exact prior visibility and inline display state', () => {
  assert.match(app, /function restoreArchiveMainContent\(host\)/);
  const close = bodyOf(app, 'function closeIsolatedArchivesPage(){', '\n// Always dismiss isolated archives');
  assert.match(close, /restoreArchiveMainContent/);
  assert.match(app, /getPropertyPriority\("display"\)/);
});

test('stats, people, and recommendation pages retain independent host lifecycles', () => {
  assert.match(toolPages, /const ids=\['pickModal','peopleModal','statsModal','modal'\]/);
  assert.match(toolPages, /body\.classList\.add\('cineva-inline-tool-active'\)/);
  assert.match(toolPages, /restoreHomeContent\(\)/);
  assert.match(app, /\$\("statsBtn"\)\.onclick = \(\) => .*showStats\(\)/);
  assert.match(app, /\$\("stats-body"\)\.innerHTML =/);
  assert.match(app, /\$\("statsModal"\)\.classList\.add\("open"\)/);
  assert.match(toolPages, /nav.id==='statsBtn'\?'statsModal'/);
  assert.match(app, /\$\("peopleBtn"\)\.onclick = \(\) => .*showPeople\(\)/);
  assert.match(app, /\$\("pickBtn"\)\.onclick = \(\) =>/);
});
