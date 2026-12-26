import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { classifyCandidate, groupByVerifiedCollection, wikidataRelationEdges, exactProviderMatch, sortArchiveRows } from '../js/cineva-archive-relations-v283.js';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('recommendation and similarity results remain suggestions, never verified membership', () => {
  for (const source of ['tmdb-recommendations', 'tmdb-similar']) {
    const result = classifyCandidate({ source, tmdbId: 42, title: 'Candidate' });
    assert.equal(result.eligible, false, source);
    assert.equal(result.autoGroup, false, source);
  }
  const tvmaze = classifyCandidate({ source: 'tvmaze-related', title: 'Candidate' });
  assert.equal(tvmaze.confidence, 'tentative');
  assert.equal(tvmaze.eligible, false);
});

test('Wikidata P179 is labeled franchise membership, not automatically a shared universe', () => {
  const result = classifyCandidate({ source: 'wikidata-franchise', qid: 'Q500', title: 'Middle-earth work' });
  assert.equal(result.relationType, 'franchise-membership');
  assert.equal(result.confidence, 'probable');
  assert.equal(result.autoGroup, false);
});

test('only explicit TMDB collection evidence is eligible for verified local grouping', () => {
  const valid = classifyCandidate({ source: 'tmdb-collection', tmdbId: 42, collectionId: 7 });
  const incomplete = classifyCandidate({ source: 'tmdb-collection', tmdbId: 42 });
  assert.equal(valid.confidence, 'verified');
  assert.equal(valid.eligible, true);
  assert.equal(valid.autoGroup, true);
  assert.equal(incomplete.autoGroup, false);
});

test('local grouping requires at least two library titles with the same provider collection ID', () => {
  const items = [
    { id: 1, title: 'The Fellowship of the Ring', collectionId: 119 },
    { id: 2, title: 'The Two Towers', collectionId: 119 },
    { id: 3, title: 'The Hobbit', collectionId: 123 },
    { id: 4, title: 'Unrelated film', titleFa: 'هابیت', collectionId: '' }
  ];
  const groups = groupByVerifiedCollection(items);
  assert.equal(groups.length, 1);
  assert.equal(groups[0].collectionId, '119');
  assert.deepEqual(groups[0].items.map(x => x.id), [1, 2]);
});

test('verified Wikidata franchise IDs group exact library members without title guessing', () => {
  const groups = groupByVerifiedCollection([
    { id: 11, title: 'The Fellowship of the Ring', wikidataFranchiseQid: 'Q500', wikidataFranchiseName: 'Middle-earth' },
    { id: 12, title: 'The Two Towers', wikidataFranchiseQid: 'Q500', wikidataFranchiseName: 'Middle-earth' },
    { id: 13, title: 'The Hobbit', wikidataFranchiseQid: 'Q501', wikidataFranchiseName: 'The Hobbit' }
  ]);
  assert.equal(groups.length, 1);
  assert.equal(groups[0].groupType, 'wikidata-franchise');
  assert.equal(groups[0].name, 'Middle-earth');
  assert.deepEqual(groups[0].items.map(x => x.id), [11, 12]);
});

test('Wikidata P155 and P156 directions distinguish prequel from sequel', () => {
  const edges = wikidataRelationEdges('Q100', {
    P155: [{ mainsnak: { datavalue: { value: { id: 'Q90' } } } }],
    P156: [{ mainsnak: { datavalue: { value: { id: 'Q110' } } } }]
  });
  assert.deepEqual(edges, [
    { qid: 'Q90', relationType: 'prequel' },
    { qid: 'Q110', relationType: 'sequel' }
  ]);
});

test('story chronology follows directional Wikidata edges while release order follows release dates', () => {
  const rows = [
    { title: 'The Hobbit', year: '2012', releaseDate: '2012-12-14', m: { wikidataQid: 'Q200' } },
    { title: 'The Fellowship of the Ring', year: '2001', releaseDate: '2001-12-19', m: { wikidataQid: 'Q100' } },
    { title: 'The Return of the King', year: '2003', releaseDate: '2003-12-17', m: { wikidataQid: 'Q300' } }
  ];
  const relations = [
    { from: 'Q100', to: 'Q200', type: 'prequel', source: 'wikidata-direct', confidence: 'verified' },
    { from: 'Q100', to: 'Q300', type: 'sequel', source: 'wikidata-direct', confidence: 'verified' }
  ];
  const release = sortArchiveRows(rows, relations, 'release');
  assert.deepEqual(release.rows.map(x => x.m.wikidataQid), ['Q100', 'Q300', 'Q200']);
  const story = sortArchiveRows(rows, relations, 'story');
  assert.equal(story.storyAvailable, true);
  assert.deepEqual(story.rows.map(x => x.m.wikidataQid), ['Q200', 'Q100', 'Q300']);
});

test('story chronology falls back to release order when no verified sequence exists', () => {
  const rows = [{ title: 'Later', releaseDate: '2002-01-01' }, { title: 'Earlier', releaseDate: '2001-01-01' }];
  const result = sortArchiveRows(rows, [], 'story');
  assert.equal(result.storyAvailable, false);
  assert.deepEqual(result.rows.map(x => x.title), ['Earlier', 'Later']);
  assert.match(result.notice, /ترتیب انتشار/);
});

test('provider identity matching never falls back to title-only fuzzy matching', () => {
  assert.equal(exactProviderMatch({ tmdbId: 12 }, { tmdbId: 12 }), true);
  assert.equal(exactProviderMatch({ tmdbId: 12 }, { tmdbId: 13, title: 'Same title' }), false);
  assert.equal(exactProviderMatch({ title: 'Batman' }, { title: 'Batman' }), false);
  assert.equal(exactProviderMatch({ tmdbId: 12 }, { id: 12, title: 'Local row ID collision' }), false);
});

test('application wiring disables legacy auto-add and keeps archive discovery on the current app bundle', () => {
  const app = read('js/cinema-app-v283-archive-engine.js');
  const html = read('index.html');
  const sw = read('sw.js');
  const update = JSON.parse(read('update.json'));
  assert.match(app, /async function addCollectionParts[\s\S]*?archiveExtrasStore/);
  assert.match(app, /async function discoverForOpenedTitle/);
  assert.match(app, /data-archive-discover-item/);
  assert.match(app, /confidenceLabels/);
  assert.match(app, /data-archive-order/);
  assert.match(app, /function archiveSortCatalog/);
  assert.doesNotMatch(app, /async function archiveSortCatalog/);
  assert.match(app, /registerVerifiedWikidataRelations/);
  assert.match(app, /ARCHIVE_RELATION_TYPES[\s\S]*?franchise-membership/);
  assert.match(app, /registerVerifiedTmdbCollectionMatches/);
  assert.match(app, /sourceLabel/);
  assert.match(app, /function wikidataMediaKind/);
  assert.match(app, /mediaType/);
  assert.match(html, /id="op-coll" checked disabled/);
  const grouping = app.slice(app.indexOf('function buildLocalArchives'), app.indexOf('function autoLinkCollections'));
  assert.doesNotMatch(grouping, /\\.(?:status|watchedAt|watchDate|rate)\\s*=/);
  assert.match(app, /عضویت‌های قبلی عمداً حذف یا بازنویسی نمی‌شوند/);
  assert.match(app, /async function archiveDiscoverCached\(item,progress,force=false\)/);
  assert.doesNotMatch(app, /data\.splice\(at,0,\.\.\.fresh\)/);
  assert.match(html, /cinema-app-v283-archive-engine\.js\?v=283-archive-engine/);
  assert.match(html, /cineva-archive-relations-v283\.js\?v=283-archive-relations/);
  assert.match(sw, /const VERSION = '283'/);
  assert.match(sw, /cineva-archive-relations-v283\.js\?v=283-archive-relations/);
  assert.equal(update.version, '283');
});
