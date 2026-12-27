import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const hub=read('js/cineva-archive-hub-v286.js');
const flow=read('js/cineva-archive-search-v288.js');
const css=read('css/cineva-archive-search-v288.css');
const html=read('index.html');
const sw=read('sw.js');
const update=JSON.parse(read('update.json'));
test('search results create a real archive only after valid results exist',()=>{
 assert.match(hub,/options\.createArchive/);
 assert.match(hub,/ensureArchiveName\(name\)/);
 assert.match(hub,/archiveRecord\(name\)\.history\.push/);
});
test('search UI calls the actual exported discovery API and does not access private closure variables',()=>{
 assert.match(flow,/window\.CinevaArchiveDiscoverByName\(name,\{manual:true,silent:true,createArchive:true\}\)/);
 assert.doesNotMatch(flow,/\b(?:meta|ensureArchiveName|saveMeta|persist|cleanArchiveName)\b/);
 assert.match(flow,/Array\.isArray\(results\)/);
 assert.match(flow,/if\(!results\.length\)/);
});
test('existing manual archive manager and suggestion-only storage remain intact',()=>{
 assert.match(hub,/function createManual\(/);
 assert.match(hub,/archiveExtrasStore\(name,results\)/);
 assert.match(hub,/هیچ عنوانی خودکار به کتابخانه اضافه نشد/);
 assert.doesNotMatch(hub,/addToLibrary\s*\(/);
});
test('v288 assets are active and service worker does not clear old caches',()=>{
 assert.match(html,/cineva-archive-search-v288\.js\?v=288/);
 assert.match(html,/cineva-archive-search-v288\.css\?v=288/);
 assert.match(sw,/const VERSION = '288'/);
 assert.match(sw,/cineva-archive-search-v288\.js/);
 assert.match(sw,/cineva-archive-search-v288\.css/);
 assert.doesNotMatch(sw,/caches\.delete\s*\(/);
 assert.equal(update.version,'288');
});
