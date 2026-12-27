import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const html=read('index.html');
const sw=read('sw.js');
const search=read('js/cineva-archive-search-v291.js');
const hub=read('js/cineva-archive-hub-v291.js');

test('v291 search form exposes an idempotent explicit mount and attaches under the archive heading',()=>{
  assert.match(search,/CinevaArchiveSearchV291=Object\.freeze\(\{createFlow:createFlow,mount:addSearch\}\)/);
  assert.match(search,/host\.querySelector\("\.cai-heading"\)/);
  assert.match(search,/head\.appendChild\(form\)/);
  assert.match(search,/new MutationObserver\(addSearch\)/);
  assert.match(search,/data-v289-search-form/);
});

test('opening the archive list explicitly mounts the search form after rendering',()=>{
  assert.match(hub,/render\(\);try\{window\.CinevaArchiveSearchV291\?\.mount\?\.\(\)/);
  assert.match(hub,/window\.CinevaArchiveSearchV291\?\.mount\?\.\(\)/);
});

test('the public document and current shell load the same v291 archive and search assets',()=>{
  for(const source of [html,sw]){
    assert.match(source,/cineva-archive-hub-v291\.js\?v=291-archive-hub/);
    assert.match(source,/cineva-archive-search-v291\.js\?v=291-archive-search-mount/);
  }
  assert.match(html,/cineva-archive-search-v289\.css\?v=289/);
});

test('search remains preview-only until the explicit selection confirmation',()=>{
  assert.match(search,/previewOnly:true/);
  assert.match(search,/createArchive:false/);
  assert.match(search,/data-v289-confirm/);
  assert.match(search,/flow\.confirm\(indices\)/);
});
