import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../js/cinema-app-v271.js', import.meta.url), 'utf8');
const start = source.indexOf('/* CINÉVA 271 — bounded four-card recycling pool. */');
const end = source.indexOf('function closeEpisodeActionCard(card){', start);
assert.ok(start >= 0 && end > start, 'v271 gallery module boundaries exist');
const gallery = source.slice(start, end);
const indexHtml = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');

test('gallery pool is capped at four cards, independent of shot count', () => {
  assert.match(gallery, /CINEVA_PILE_POOL_SIZE=4/);
  assert.match(gallery, /Math\.min\(CINEVA_PILE_POOL_SIZE,state\.items\.length\)/);
  assert.doesNotMatch(gallery, /state\.items\.forEach/);
});

test('swipes recycle existing card nodes instead of rebuilding the stack', () => {
  assert.match(gallery, /state\.cards\.shift\(\);\s*state\.cards\.push\(card\)/);
  assert.equal((gallery.match(/layer\.replaceChildren\(/g) || []).length, 1);
  assert.match(gallery, /card\.replaceChildren\(img\)/);
  assert.match(gallery, /is-recycling/);
});

test('image preloading and detached image retention are bounded', () => {
  assert.match(gallery, /CINEVA_PILE_PRELOAD_SIZE=2/);
  assert.match(gallery, /cinevaPileClearPreloads\(state,wanted\)/);
  assert.match(gallery, /cycleStartImages:new Map\(\)/);
});

test('pointer movement batches visual updates with requestAnimationFrame', () => {
  assert.match(gallery, /drag\.raf=window\.requestAnimationFrame/);
  assert.match(gallery, /window\.cancelAnimationFrame\(drag\.raf\)/);
  assert.match(gallery, /pointercancel/);
  assert.match(gallery, /cinevaPileActiveDrag=null/);
});

test('cycle reset uses the retained first-cycle images and bounded card loop', () => {
  assert.match(gallery, /state\.cycleStartImages\.get\(slot\)/);
  assert.match(gallery, /cinevaPileResetCycle\(host,state\)/);
  assert.match(gallery, /prefers-reduced-motion/);
});

test('PWA shell and HTML load the active uniquely versioned v271 or v272 assets', () => {
  assert.match(indexHtml, /cinema-app-v27[12]\\.js\\?v=27[12]-(?:bounded-four-card-pool|progressive-detail-render)/);
  assert.match(sw, /const VERSION = '27[12]'/);
  assert.match(sw, /cineva-detail-v271\\.css\\?v=271-bounded-four-card-pool/);
  assert.match(sw, /cinema-app-v27[12]\\.js\\?v=27[12]-(?:bounded-four-card-pool|progressive-detail-render)/);
});
