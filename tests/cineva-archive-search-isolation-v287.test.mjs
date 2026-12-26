import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const js=read('js/cineva-archive-search-isolation-v287.js');
const css=read('css/cineva-archive-search-isolation-v287.css');
const html=read('index.html');
const sw=read('sw.js');
const update=JSON.parse(read('update.json'));
test('archive navigation forcibly opens the isolated archive route',()=>{
 assert.match(js,/#collectionsBtn/);
 assert.match(js,/stopImmediatePropagation/);
 assert.match(js,/cineva-archives-isolated-active/);
 assert.match(css,/main>:not\(#cinevaArchivesIsolated\)/);
 assert.match(css,/body\.cineva-archives-isolated-active> :not\(main\)/);
});
test('archive page exposes an explicit search-and-create form',()=>{
 assert.match(js,/جست‌وجو و ساخت آرشیو/);
 assert.match(js,/CinevaArchiveDiscoverByName/);
 assert.match(js,/ensureArchiveName\(name\)/);
 assert.match(js,/result\.length/);
});
test('discovered titles remain suggestions and are not auto-added to personal library',()=>{
 assert.match(js,/پیشنهادها برای بررسی تو ذخیره شدند/);
 assert.doesNotMatch(js,/addToLibrary\s*\(/);
});
test('v287 assets are linked and service worker preserves previous caches',()=>{
 assert.match(html,/cineva-archive-search-isolation-v287\.js\?v=287/);
 assert.match(html,/cineva-archive-search-isolation-v287\.css\?v=287/);
 assert.match(sw,/const VERSION = '287'/);
 assert.match(sw,/cineva-archive-search-isolation-v287\.js/);
 assert.match(sw,/cineva-archive-search-isolation-v287\.css/);
 assert.doesNotMatch(sw,/caches\.delete\s*\(/);
 assert.equal(update.version,'287');
});
