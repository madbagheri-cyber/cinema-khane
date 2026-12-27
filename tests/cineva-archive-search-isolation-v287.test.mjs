import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const css=read('css/cineva-archive-search-isolation-v287.css');
const html=read('index.html');
const sw=read('sw.js');
const update=JSON.parse(read('update.json'));
test('archive list isolation remains active and hides dashboard siblings',()=>{
 assert.match(html,/cineva-archive-search-isolation-v287\.css\?v=287/);
 assert.match(css,/body\.cineva-archives-isolated-active main>:not\(#cinevaArchivesIsolated\)/);
 assert.match(css,/body\.cineva-archives-isolated-active> :not\(main\)/);
});
test('v289 controller replaces v288 while previous PWA caches are preserved',()=>{
 assert.match(html,/cineva-archive-search-v291\.js\?v=291-archive-search-mount/);
 assert.doesNotMatch(html,/cineva-archive-search-v288\.js\?v=288/);
 assert.match(sw,/const VERSION = '291'/);
 assert.match(sw,/cineva-archive-search-v291\.js/);
 assert.doesNotMatch(sw,/caches\.delete\s*\(/);
 assert.equal(update.version,'291');
});
