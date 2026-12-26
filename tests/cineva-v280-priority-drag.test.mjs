import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const app=read('js/cinema-app-v281-close-detail-on-navigation.js');
const drag=read('js/cineva-priority-drag-v280.js');
const css=read('css/cineva-global-header-priority-v280.css');
const html=read('index.html');
const sw=read('sw.js');
const update=JSON.parse(read('update.json'));
test('primary page headings no longer include emoji icons',()=>{
 assert.match(app,/watching:\{ t:"در حال تماشا",/);assert.match(app,/watchlist:\{ t:"قرار است تماشا کنم",/);
 assert.match(app,/fav:\{ t:"محبوب‌ها",/);assert.match(app,/issues:\{ t:"عنوان‌های ناقص",/);
 assert.match(css,/main \.page-head h1::before/);assert.match(css,/main \.page-head h1::after/);
});
test('favorites hides only its dashboard statistics container',()=>{
 assert.match(app,/cineva-fav-view/);assert.match(css,/main\.cineva-fav-view #dash\s*\{\s*display:\s*none/);
});
test('manual priority is persisted and shared by all watchlist display densities',()=>{
 assert.match(app,/watchlistManualOrder/);assert.match(app,/activeSortKey/);assert.match(app,/setOrder\(ids\)/);
 assert.match(app,/list\.sort\(order\[activeSortKey\(\)\] \|\| order\.added\)/);assert.match(app,/sort === "queue"/);
 assert.match(app,/\['queue','صف اولویت \(نمایش فهرستی\)'\]/);
 assert.match(app,/m\.prio = rank\.get\(Number\(m\.id\)\)/);
});
test('drag controller handles card and title-list layouts with touch and mouse pointers',()=>{
 assert.match(drag,/pointerdown/);assert.match(drag,/pointermove/);assert.match(drag,/pointerup/);assert.match(drag,/pointercancel/);
 assert.match(drag,/\.card\[data-id\], \.cineva-title-list-item\[data-title-open\]/);assert.match(drag,/setPointerCapture/);
 assert.match(css,/touch-action:\s*none/);assert.match(css,/cineva-priority-dragging/);
});
test('previous priority queue view remains available',()=>{
 assert.match(app,/function queueHTML\(list\)/);assert.match(app,/const qend = \(\) =>/);
 assert.match(app,/class="qh"/);
 assert.match(app,/queue:\(a,b\)=>\(a\.prio\s*\?\?\s*1e9\)-\(b\.prio\s*\?\?\s*1e9\)/);
});
test('v280 assets remain loaded and precached in the v282 release',()=>{
 assert.match(html,/cinema-app-v281-close-detail-on-navigation\.js\?v=281-close-detail-on-navigation/);
 assert.match(html,/cineva-global-header-priority-v280\.css\?v=280-global-header-priority/);
 assert.match(html,/cineva-priority-drag-v280\.js\?v=280-priority-drag/);
 assert.match(sw,/const VERSION = '282'/);
 assert.ok(sw.includes('cinema-app-v281-close-detail-on-navigation.js?v=281-close-detail-on-navigation'));
 assert.ok(sw.includes('cineva-global-header-priority-v280.css?v=280-global-header-priority'));
 assert.ok(sw.includes('cineva-priority-drag-v280.js?v=280-priority-drag'));
 assert.equal(update.version,'282');assert.equal(update.name,'سینوا 282');
 assert.ok(sw.includes('cineva-download-finder-v282.js?v=282-legal-download-finder'));
 assert.ok(sw.includes('cineva-download-finder-v282.css?v=282-legal-download-finder'));
});
