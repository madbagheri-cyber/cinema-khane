import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const app=read('js/cinema-app-v284-archive-hub.js');
test('archive discovery is initiated by an explicit action, not silently on page open',()=>{
 assert.match(app,/data-cai="discover"/);
 assert.match(app,/data-archive-discover-item/);
 assert.match(app,/async function discoverForOpenedTitle\(id\)/);
});
test('external candidates are stored as archive suggestions, not added to the personal library',()=>{
 const start=app.indexOf('function archiveExtrasStore(name, parts){');
 const end=app.indexOf('\nfunction ',start+10);
 assert.ok(start>=0&&end>start);
 const fn=app.slice(start,end);
 assert.match(fn,/manualCollectionExternal/);
 assert.match(fn,/data\.some\(m => isSameLibraryTitle/);
 assert.doesNotMatch(fn,/addToLibrary\s*\(/);
});
test('the active archive search field and filter are mounted in the current app bundle',()=>{
 assert.match(app,/id="cai-search"/);
 assert.match(app,/host\.addEventListener\("input"/);
 assert.match(app,/data-cai-search=/);
});