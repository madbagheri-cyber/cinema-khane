import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const css=read('css/cineva-archives-hub-v284.css'),app=read('js/cinema-app-v284-archive-hub.js'),html=read('index.html'),sw=read('sw.js'),update=JSON.parse(read('update.json'));
test('current archive page hides sibling main content while active',()=>{
 assert.match(css,/body\.cineva-archives-isolated-active main>:not\(#cinevaArchivesIsolated\)/);
 assert.match(css,/body\.cineva-archives-isolated-active #cinevaArchivesIsolated/);
 assert.match(app,/function ensureIsolatedArchivesHost\(/);
 assert.match(app,/document\.body\.classList\.add\("cineva-archives-isolated-active"\)/);
});
test('archive search filters rendered cards in place and the obsolete detached search bundle is not loaded',()=>{
 assert.match(app,/id="cai-search"/);
 assert.match(app,/data-cai-search=/);
 assert.match(app,/host\.addEventListener\("input"/);
 assert.doesNotMatch(html,/cineva-archive-search-v291\.js/);
 assert.doesNotMatch(sw,/cineva-archive-search-v291\.js/);
 assert.match(html,/cineva-archives-hub-v284\.css\?v=284-archives-hub/);
 assert.match(sw,/cineva-archives-hub-v284\.css\?v=284-archives-hub/);
 assert.equal(update.version,'302');
});