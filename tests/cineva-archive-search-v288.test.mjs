import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const hub=read('js/cineva-archive-hub-v291.js');
const flow=read('js/cineva-archive-search-v291.js');
const css=read('css/cineva-archive-search-v289.css');
const html=read('index.html');
const sw=read('sw.js');
const update=JSON.parse(read('update.json'));
test('preview mode does not persist suggestions or create an archive before confirmation',()=>{
 assert.match(hub,/if\(!options\.previewOnly\)\s*\{/);
 assert.match(hub,/if\(!options\.previewOnly\)\{try\{localStorage\.setItem\(archiveDiscoveryCacheKey/);
 assert.match(hub,/window\.CinevaArchiveCommitSelectedProposals=commitSelectedProposals/);
 assert.match(flow,/previewOnly:true,createArchive:false/);
});
test('the proposal review UI requires checkboxes and an explicit confirmation action',()=>{
 assert.match(flow,/data-v289-index/);
 assert.match(flow,/data-v289-confirm/);
 assert.match(flow,/flow\.confirm\(indices\)/);
 assert.match(css,/\.v289-result-card/);
 assert.match(css,/\.v289-confirm/);
});
test('selected existing library items become archive members; external items remain proposals',()=>{
 assert.match(hub,/putInArchive\(existing,name,true\)/);
 assert.match(hub,/archiveExtrasStore\(name,external\)/);
 assert.doesNotMatch(hub,/addToLibrary\s*\(/);
});
test('v289 release assets are loaded and precached without clearing old caches',()=>{
 assert.match(html,/cineva-archive-search-v291\.js\?v=291-archive-search-mount/);
 assert.match(html,/cineva-archive-search-v289\.css\?v=289/);
 assert.match(sw,/const VERSION = '301'/);
 assert.match(sw,/cineva-archive-search-v291\.js/);
 assert.match(sw,/cineva-archive-search-v289\.css/);
 assert.doesNotMatch(sw,/caches\.delete\s*\(/);
 assert.equal(update.version,'301');
 assert.equal(update.name,'سینوا 301');
});
