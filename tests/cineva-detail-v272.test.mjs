import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../js/cinema-app-v272.js', import.meta.url), 'utf8');
const start = source.indexOf('function openDetail(id){');
const end = source.indexOf('$("d-close").onclick', start);
assert.ok(start >= 0 && end > start, 'detail entry point boundaries exist');
const openDetail = source.slice(start, end);

test('detail modal becomes visible before non-critical rendering is scheduled', () => {
  const visibleAt = openDetail.indexOf('classList.add("open")');
  const scheduledAt = openDetail.indexOf('cinevaDetailScheduleDeferred');
  assert.ok(visibleAt >= 0, 'modal is opened');
  assert.ok(scheduledAt > visibleAt, 'deferred detail work is scheduled only after modal visibility');
});

test('gallery, people-photo lookup and episode-grid generation are outside the synchronous entry path', () => {
  assert.doesNotMatch(openDetail, /cinevaPilePrime\s*\(/);
  assert.doesNotMatch(openDetail, /ensurePersonPhotos\s*\(/);
  assert.doesNotMatch(openDetail, /episodeTrackerHTML\s*\(/);
  assert.match(source, /function cinevaDetailRenderDeferred\s*\(/);
});

test('deferred detail work is cancelled or ignored when the user opens another title', () => {
  assert.match(source, /cinevaDetailRenderDeferred\s*\(m,\s*st,\s*token\)/);
  assert.match(source, /Number\(detailId\)\s*!==\s*Number\(m\.id\)/);
});

test('deferred renderer retains the full existing detail sections in staged tasks', () => {
  const deferred = source.slice(source.indexOf('function cinevaDetailRenderDeferred'), source.indexOf('function cinevaDetailScheduleDeferred'));
  for (const feature of ['personChipsHTML(m)', 'resumeHTML(m)', 'mediaActionOptionsHTML(m)', 'cinevaPilePrime($("d-shots"))', 'cinevaEnsureEpisodeMapInChunks(m,token,', 'episodeTrackerHTML(m)']) {
    assert.ok(deferred.includes(feature), `existing detail feature remains: ${feature}`);
  }
  assert.match(deferred, /requestIdleCallback/);
});

test('poster base and high-resolution loading share one image pipeline with fallback', () => {
  assert.match(openDetail, /paintPoster\(\$\("d-poster"\), m, data\.indexOf\(m\), false\)/);
  const start = source.indexOf('function detailCover(m){');
  const end = source.indexOf('\n}', start) + 2;
  const cover = source.slice(start, end);
  assert.match(cover, /const preferred=hi && hi!==base/);
  assert.match(cover, /im\.src=preferred/);
  assert.match(cover, /im\.onerror=\(\)=>\{if\(preferred!==base\)/);
});
test('large series episode maps are initialized in bounded idle chunks', () => {
  assert.match(source, /CINEVA_DETAIL_EPISODES_PER_CHUNK=80/);
  assert.match(source, /if\(seasonIndex<counts\.length\)\{schedule\(step\);return;\}/);
  const deferred = source.slice(source.indexOf('function cinevaDetailRenderDeferred'), source.indexOf('function cinevaDetailScheduleDeferred'));
  assert.doesNotMatch(deferred, /ensureEpisodeMap\(m\)/);
});
