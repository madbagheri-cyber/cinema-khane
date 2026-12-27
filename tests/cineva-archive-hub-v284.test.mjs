import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const app=read('js/cinema-app-v284-archive-hub.js');
const html=read('index.html');
const sw=read('sw.js');
const css=read('css/cineva-archives-hub-v284.css');
const update=JSON.parse(read('update.json'));

test('archive hub is the active page and exposes create, discover, individual delete and delete-all actions',()=>{
 assert.match(html,/cinema-app-v284-archive-hub\.js\?v=295-archive-page-isolation/);
 assert.match(html,/cineva-archives-hub-v284\.css\?v=284-archives-hub/);
 assert.match(sw,/const VERSION = '295'/);
 assert.match(sw,/cineva-archives-hub-v284\.css\?v=284-archives-hub/);
 assert.match(app,/data-cai-delete/);
 assert.match(app,/data-cai="delete-all"/);
 assert.match(app,/data-cai="create"/);
 assert.match(app,/data-cai="discover"/);
 assert.equal(update.version,'295');
});

test('deleting a folder removes only archive links and does not mutate movie/series records or personal metadata',()=>{
 const start=app.indexOf('function deleteArchiveCompletely(name){');
 const end=app.indexOf('\nfunction createArchiveFloatingToolbar(',start);
 assert.ok(start>=0&&end>start);
 const fn=app.slice(start,end);
 assert.match(fn,/if\(cleanArchiveName\(m\.collection\|\|""\)===n\)m\.collection="";/);
 for(const field of ['collectionId','collectionMembers','_collectionParts','status','watchDate','watchedAt','myRate','rate','notes','progress','watchedEpisodes']){
  assert.doesNotMatch(fn,new RegExp('m\\.'+field+'\\s*='));
 }
 assert.match(fn,/meta\.deletedArchives\[n\]/);
 assert.match(fn,/memberIds:beforeIds/);
});

test('explicit rediscovery and manual creation can rebuild a deleted archive',()=>{
 assert.match(app,/reason==="manual-create"\|\|reason==="explicit-discovery"/);
 assert.match(app,/archiveCanRevive\(name,"manual-create"\)/);
 assert.match(app,/buildLocalArchives\("explicit-discovery"\)/);
 assert.match(app,/window\.__cinevaArchiveDiscoveryRunning\?"explicit-discovery":"member-add"/);
});

test('franchise discovery is generic and no title-specific expansion routines remain',()=>{
 assert.doesNotMatch(app,/expandMiddleEarthUniverse|expandBigFranchisesOnline/);
 assert.match(app,/archiveDiscoverCached\(m,/);
 assert.match(app,/registerVerifiedTmdbCollectionMatches\(m,parts\)/);
});

test('archive cards are poster-led, responsive, keyboard-visible and motion-safe',()=>{
 assert.match(app,/cai-art-grid/);
 assert.match(app,/cai-progress/);
 assert.match(css,/@media\(max-width:560px\)/);
 assert.match(css,/@media\(prefers-reduced-motion:reduce\)/);
 assert.match(css,/focus-visible/);
});
