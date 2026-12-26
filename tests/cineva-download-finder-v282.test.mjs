import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const finder = read('js/cineva-download-finder-v282.js');
const css = read('css/cineva-download-finder-v282.css');
const html = read('index.html');
const sw = read('sw.js');
const update = JSON.parse(read('update.json'));

test('download finder is attached to the existing download action without replacing app logic', () => {
  assert.match(finder, /\[data-cineva-action="download"\]/);
  assert.match(finder, /addEventListener\("click",[\s\S]*?, true\)/);
  assert.match(html, /cineva-download-finder-v282\.js\?v=282-legal-download-finder/);
});

test('only documented legal catalog sources are configured', () => {
  assert.match(finder, /parsimondo\.de/);
  assert.match(finder, /nmedia\.ir/);
  assert.doesNotMatch(finder, /babakfilm\.com|sytaso\.com|mobomovies/);
  assert.match(finder, /هیچ لینک مستقیم یا کیفیتی حدس زده نمی‌شود/);
  assert.match(finder, /بدون سانسور بودن هر عنوان باید در صفحه همان اثر بررسی شود/);
});

test('search links carry the selected title and use provider-scoped search', () => {
  assert.match(finder, /site:' \+ source\.searchDomain/);
  assert.match(finder, /context\.query \|\| context\.title/);
  assert.match(finder, /target = "_blank"/);
  assert.match(finder, /noopener noreferrer/);
});

test('download source UI has responsive and accessible dialog styling', () => {
  assert.match(css, /max-height:min\(86dvh,820px\)/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-reduced-motion/);
});

test('release metadata and service worker use v282 cache-safe asset paths', () => {
  assert.match(html, /cineva-download-finder-v282\.css\?v=282-legal-download-finder/);
  assert.match(sw, /const VERSION = '282'/);
  assert.match(sw, /cineva-download-finder-v282\.js\?v=282-legal-download-finder/);
  assert.match(sw, /cineva-download-finder-v282\.css\?v=282-legal-download-finder/);
  assert.equal(update.version, '282');
  assert.equal(update.name, 'سینوا 282');
});
