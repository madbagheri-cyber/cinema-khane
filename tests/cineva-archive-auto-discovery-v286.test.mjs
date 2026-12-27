import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const hub = readFileSync(new URL('../js/cineva-archive-hub-v286.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../css/cineva-archive-hub-v286.css', import.meta.url), 'utf8');
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
const update = JSON.parse(readFileSync(new URL('../update.json', import.meta.url), 'utf8'));

test('archive detail isolates dashboard and restores archive list state', () => {
  assert.match(hub, /cineva-archive-detail-active/);
  assert.match(css, /body\.cineva-archive-detail-active main\s*\{\s*display:none!important/);
  assert.match(hub, /function backToList\(\)[\s\S]*?classList\.remove\("cineva-archive-detail-active"\)/);
  assert.match(hub, /state\.scrollY/);
});

test('opening an archive starts cached automatic discovery', () => {
  assert.match(hub, /autoDiscoverOnOpen\(name\)/);
  assert.match(hub, /24\*60\*60\*1000/);
  assert.match(hub, /cineva:archive-discovery:v286:/);
  assert.match(hub, /discoverByArchiveName\(name,\{automatic:true,silent:true\}\)/);
});

test('discovery remains suggestion-only and never auto-adds to library', () => {
  assert.match(hub, /archiveExtrasStore\(name,results\)/);
  assert.match(hub, /هیچ عنوانی خودکار به کتابخانه اضافه نشد/);
  assert.doesNotMatch(hub, /addToLibrary\s*\(/);
});

test('release assets and service worker are versioned without cache deletion', () => {
  assert.match(html, /cineva-archive-hub-v286\.js\?v=286-archive-auto-discovery/);
  assert.match(html, /cineva-archive-hub-v286\.css\?v=286-archive-auto-discovery/);
  assert.match(sw, /const VERSION = '288'/);
  assert.match(sw, /cineva-archive-hub-v286\.js/);
  assert.match(sw, /cineva-archive-hub-v286\.css/);
  assert.doesNotMatch(sw, /caches\.delete\s*\(/);
  assert.equal(update.version, '288');
});
