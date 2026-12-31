import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const html=read('index.html'),core=read('js/cinema-app-v284-archive-hub.js'),sw=read('sw.js'),update=JSON.parse(read('update.json')),archiveApp=core;
test('Settings exposes the updater controls required by the existing update controller',()=>{
 for(const id of ['app-update-check','app-update-status','app-version-label','header-update-btn','header-update-label'])assert.match(html,new RegExp('id="'+id+'"'));
 assert.match(core,/const APP_VERSION = 302;/);
 assert.match(core,/function bindAppUpdateUI\(\)/);
 assert.match(html,/cineva-update-control-v290\.css\?v=296/);
});
test('v302 service worker and release metadata agree',()=>{
 assert.match(sw,/const VERSION = '302'/);
 assert.equal(update.version,'302');assert.equal(update.name,'سینوا 302');
 assert.match(sw,/cineva-update-control-v290\.css\?v=296/);
});
test('active archive engine is the app bundle and retains suggestion-only discovery',()=>{
 assert.match(html,/cinema-app-v284-archive-hub\.js\?v=302-readable-toolbar/);
 assert.match(sw,/cinema-app-v284-archive-hub\.js\?v=302-readable-toolbar/);
 assert.match(archiveApp,/async function discoverForOpenedTitle\(id\)/);
 assert.match(archiveApp,/archiveExtrasStore\(archiveName,parts\)/);
 assert.doesNotMatch(archiveApp,/addToLibrary\s*\(/);
});
test('runtime asset lookups are scoped to the current cache and prior caches are preserved',()=>{
 assert.match(sw,/const currentCache = await caches\.open\(CACHE\)/);
 assert.doesNotMatch(sw,/caches\.match\(req,\s*\{\s*ignoreSearch:\s*true\s*\}\)/);
 assert.doesNotMatch(sw,/caches\.delete\s*\(/);
});