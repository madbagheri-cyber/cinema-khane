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
