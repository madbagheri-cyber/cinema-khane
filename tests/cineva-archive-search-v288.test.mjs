import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const app=read('js/cinema-app-v284-archive-hub.js'),css=read('css/cineva-archives-hub-v284.css'),html=read('index.html'),sw=read('sw.js'),update=JSON.parse(read('update.json'));
test('archive search is a local filter and does not create an archive or persist external results',()=>{
 assert.match(app,/id="cai-search"/);
 assert.match(app,/host\.addEventListener\("input"/);
 assert.match(app,/const hit=!q\|\|String\(card\.dataset\.caiSearch/);
 assert.match(app,/data-cai-card/);
 assert.match(css,/#cinevaArchivesIsolated/);
});
test('external discovery is explicitly requested and suggestions remain separate from library records',()=>{
 assert.match(app,/data-cai="discover"/);
 assert.match(app,/async function discoverForOpenedTitle\(id\)/);
 assert.match(app,/archiveExtrasStore\(archiveName,parts\)/);
 assert.doesNotMatch(app,/addToLibrary\s*\(/);
});
test('current archive release assets are active and precached without clearing prior caches',()=>{
 assert.match(html,/cineva-archives-hub-v284\.css\?v=284-archives-hub/);
 assert.match(html,/cinema-app-v284-archive-hub\.js\?v=301-readable-toolbar/);
 assert.match(sw,/const VERSION = '301'/);
 assert.match(sw,/cineva-archives-hub-v284\.css\?v=284-archives-hub/);
 assert.doesNotMatch(sw,/caches\.delete\s*\(/);
 assert.equal(update.version,'301');
 assert.equal(update.name,'سینوا 301');
});