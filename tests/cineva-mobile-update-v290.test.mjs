import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const html=read('index.html');
const core=read('js/cinema-app-v284-archive-hub.js');
const sw=read('sw.js');
const update=JSON.parse(read('update.json'));
const archiveEngine=read('js/cineva-archive-hub-v291.js');

test('Settings exposes the updater controls required by the existing update controller',()=>{
  for(const id of ['app-update-check','app-update-status','app-version-label','header-update-btn','header-update-label']){
    assert.match(html,new RegExp('id="'+id+'"'),id+' must exist in the page');
  }
  assert.match(core,/const APP_VERSION = 291;/);
  assert.match(core,/function bindAppUpdateUI\(\)/);
  assert.match(html,/cineva-update-control-v290\.css\?v=290/);
});

test('v291 service worker and release metadata agree',()=>{
  assert.match(sw,/const VERSION = '291'/);
  assert.equal(update.version,'291');
  assert.equal(update.name,'سینوا 291');
  assert.match(sw,/cineva-update-control-v290\.css/);
});

test('new archive engine is loaded from a unique versioned path and retains the v289 commit API',()=>{
  assert.match(html,/cineva-archive-hub-v291\.js\?v=291-archive-hub/);
  assert.match(sw,/cineva-archive-hub-v291\.js\?v=291-archive-hub/);
  assert.match(archiveEngine,/window\.CinevaArchiveCommitSelectedProposals=commitSelectedProposals/);
  assert.match(html,/cineva-archive-search-v291\.js\?v=291-archive-search-mount/);
});

test('runtime asset lookups are scoped to the current cache and prior caches are preserved',()=>{
  assert.match(sw,/const currentCache = await caches\.open\(CACHE\)/);
  assert.doesNotMatch(sw,/caches\.match\(req,\s*\{\s*ignoreSearch:\s*true\s*\}\)/);
  assert.doesNotMatch(sw,/caches\.delete\s*\(/);
});
