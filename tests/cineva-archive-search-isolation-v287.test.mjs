import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const css=read('css/cineva-archive-search-isolation-v287.css');
const html=read('index.html');
const sw=read('sw.js');
const update=JSON.parse(read('update.json'));
test('v287 archive isolation styling remains active without loading its broken search controller',()=>{
 assert.match(html,/cineva-archive-search-isolation-v287\.css\?v=287/);
 assert.doesNotMatch(html,/cineva-archive-search-isolation-v287\.js\?v=287/);
 assert.match(css,/cineva-archives-isolated-active/);
});
test('v288 controller replaces the v287 controller and service worker keeps prior caches',()=>{
 assert.match(html,/cineva-archive-search-v288\.js\?v=288/);
 assert.match(sw,/const VERSION = '288'/);
 assert.match(sw,/cineva-archive-search-v288\.js/);
 assert.doesNotMatch(sw,/caches\.delete\s*\(/);
 assert.equal(update.version,'288');
});
