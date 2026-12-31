import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const html=read('index.html'),sw=read('sw.js'),app=read('js/cinema-app-v284-archive-hub.js'),css=read('css/cineva-archives-hub-v284.css');
test('archive page builds one isolated host with an accessible search control',()=>{
 assert.match(app,/function ensureIsolatedArchivesHost\(/);
 assert.match(app,/host\.id="cinevaArchivesIsolated"/);
 assert.match(app,/id="cai-search"/);
 assert.match(app,/aria-label="جستجو در آرشیوها"/);
 assert.match(app,/data-cai-card/);
});
test('archive search input filters cards and displays the empty state when no results match',()=>{
 assert.match(app,/host\.addEventListener\("input"/);
 assert.match(app,/card\.hidden=!hit/);
 assert.match(app,/cai-no-results/);
});
test('archive isolation stylesheet is active and cached by the current shell',()=>{
 assert.match(html,/cineva-archives-hub-v284\.css\?v=284-archives-hub/);
 assert.match(css,/body\.cineva-archives-isolated-active main>:not\(#cinevaArchivesIsolated\)/);
 assert.match(sw,/cineva-archives-hub-v284\.css\?v=284-archives-hub/);
 assert.match(html,/cinema-app-v284-archive-hub\.js\?v=301-readable-toolbar/);
 assert.match(sw,/cinema-app-v284-archive-hub\.js\?v=301-readable-toolbar/);
 assert.doesNotMatch(html,/cineva-archive-search-v291\.js/);
});
