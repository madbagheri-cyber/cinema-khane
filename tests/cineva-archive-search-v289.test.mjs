import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const source=readFileSync(new URL('../js/cineva-archive-search-v291.js',import.meta.url),'utf8');
function load(){
  const window={};
  const document={readyState:'complete',addEventListener(){},getElementById(){return null;},querySelectorAll(){return [];}};
  class MutationObserver{observe(){} disconnect(){}}
  vm.runInNewContext(source,{window,document,MutationObserver,console,Set,Map,Array,Object,String,Number,Promise});
  return window.CinevaArchiveSearchV291;
}

test('manual search previews candidates without creating or saving an archive',async()=>{
  const api=load();
  assert.equal(typeof api?.createFlow,'function','search flow factory must be exposed');
  const calls=[];
  const flow=api.createFlow({
    discover:async(name,options)=>{calls.push({name,options});return [{tmdbId:11,title:'Film A'},{tmdbId:12,title:'Film B'}];},
    commit:async()=>{throw new Error('commit must wait for explicit confirmation');}
  });
  const result=await flow.search('فیلم‌های نولان');
  assert.equal(result.ok,true);
  assert.equal(calls.length,1);
  assert.equal(calls[0].options.previewOnly,true);
  assert.equal(calls[0].options.createArchive,false);
  assert.equal(flow.getState().results.length,2);
});

test('confirmation commits only explicitly selected proposals',async()=>{
  const api=load();
  const candidates=[{tmdbId:11,title:'Film A'},{tmdbId:12,title:'Film B'},{tmdbId:13,title:'Film C'}];
  const commits=[];
  const flow=api.createFlow({
    discover:async()=>candidates,
    commit:async(name,selected)=>{commits.push({name,selected:Array.from(selected)});return {addedMembers:1,addedProposals:1};}
  });
  await flow.search('آرشیو آزمایشی');
  const result=await flow.confirm([0,2]);
  assert.equal(commits.length,1);
  assert.equal(commits[0].name,'آرشیو آزمایشی');
  assert.deepEqual(commits[0].selected.map(x=>x.tmdbId),[11,13]);
  assert.equal(result.ok,true);
});

test('empty confirmation never creates an archive',async()=>{
  const api=load();
  let commitCount=0;
  const flow=api.createFlow({
    discover:async()=>[{tmdbId:1,title:'Film'}],
    commit:async()=>{commitCount++;return {addedMembers:0,addedProposals:1};}
  });
  await flow.search('آرشیو آزمایشی');
  const result=await flow.confirm([]);
  assert.equal(result.ok,false);
  assert.equal(commitCount,0);
});

test('archive commit reports only retained suggestions and does not write them to the personal library',()=>{
  const engine=readFileSync(new URL('../js/cineva-archive-hub-v291.js',import.meta.url),'utf8');
  assert.match(engine,/function commitSelectedProposals\(name,selected\)/);
  assert.match(engine,/putInArchive\(existing,name,true\)/);
  assert.match(engine,/archiveExtrasStore\(name,external\)/);
  assert.match(engine,/addedProposals=external\.filter/);
  assert.doesNotMatch(engine,/addToLibrary\s*\(/);
});
