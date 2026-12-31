import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const app=read('js/cinema-app-v284-archive-hub.js'),css=read('css/cineva-archives-hub-v284.css'),html=read('index.html'),sw=read('sw.js'),update=JSON.parse(read('update.json'));
test('active archive page is isolated and offers explicit discovery actions',()=>{
 assert.match(app,/function ensureIsolatedArchivesHost\(/);
 assert.match(app,/data-cai="discover"/);
 assert.match(app,/data-cai="refresh"/);
 assert.match(app,/id="cai-search"/);
 assert.match(css,/body\.cineva-archives-isolated-active main>:not\(#cinevaArchivesIsolated\)/);
});
test('external discovery results are retained as suggestions and are not silently inserted into the library',()=>{
 assert.match(app,/function archiveExtrasStore\(name, parts\)/);
 assert.match(app,/function discoverForOpenedTitle\(id\)/);
 assert.match(app,/archiveExtrasStore\(archiveName,parts\)/);
 assert.match(app,/if \(data\.some\(m => isSameLibraryTitle/);
 assert.doesNotMatch(app,/addToLibrary\s*\(/);
});
test('current app and archive stylesheet are loaded and cached without deleting prior caches',()=>{
 assert.match(html,/cinema-app-v284-archive-hub\.js\?v=302-readable-toolbar/);
 assert.match(html,/cineva-archives-hub-v284\.css\?v=284-archives-hub/);
 assert.match(sw,/const VERSION = '302'/);
 assert.match(sw,/cineva-archives-hub-v284\.css\?v=284-archives-hub/);
 assert.doesNotMatch(sw,/caches\.delete\s*\(/);
 assert.equal(update.version,'302');
});