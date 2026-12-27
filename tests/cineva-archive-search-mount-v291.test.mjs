import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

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

test('mount creates one visible form under .cai-heading and remains idempotent',()=>{
  const children=[];
  const heading={
    querySelector(selector){return selector==='[data-v289-search-form]'?children.find(x=>x.dataset?.v289SearchForm):null;},
    appendChild(node){children.push(node);}
  };
  const host={querySelector(selector){return selector==='.cai-heading'?heading:null;}};
  const status={textContent:''};
  const results={hidden:true,replaceChildren(){}};
  const confirm={hidden:true,disabled:true,textContent:'',addEventListener(){}};
  const form={
    className:'',dataset:{},innerHTML:'',
    querySelector(selector){
      if(selector==='.v289-search-status')return status;
      if(selector==='[data-v289-results]')return results;
      if(selector==='[data-v289-confirm]')return confirm;
      return null;
    },
    addEventListener(){}
  };
  const document={
    readyState:'complete',
    documentElement:{},
    getElementById(id){return id==='cinevaArchivesIsolated'?host:null;},
    createElement(tag){assert.equal(tag,'form');return form;},
    addEventListener(){}
  };
  class MutationObserver{constructor(callback){this.callback=callback;}observe(){}}
  const window={};
  vm.runInNewContext(search,{window,document,MutationObserver,console,Set,Map,Array,Object,String,Number,Promise});
  assert.equal(children.length,1);
  assert.equal(children[0].className,'v289-search-form');
  assert.equal(children[0].dataset.v289SearchForm,'1');
  window.CinevaArchiveSearchV291.mount();
  assert.equal(children.length,1);
});
