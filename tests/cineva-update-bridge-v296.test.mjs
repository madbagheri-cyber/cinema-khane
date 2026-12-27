import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';

const html = readFileSync(new URL('../update.html', import.meta.url), 'utf8');
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
assert.ok(scriptMatch, 'update bridge must contain its standalone controller');
const script = scriptMatch[1];
new Script(script, { filename: 'update.html:inline-script' });

assert.match(html, /id="check"/, 'manual version check must always be available');
assert.match(html, /id="apply"[^>]*hidden/, 'activation must require explicit user action');
assert.match(script, /navigator\.serviceWorker\.register\('\.\/sw\.js',\{updateViaCache:'none'\}\)/);
assert.match(script, /registration\.update\(\)/, 'bridge must request a service-worker update');
assert.match(script, /type:'GET_VERSION'/, 'bridge must verify worker version');
assert.match(script, /type:'SKIP_WAITING'/, 'bridge must activate only after the apply button is pressed');
assert.doesNotMatch(script, /caches\.delete|localStorage\.clear|indexedDB\.deleteDatabase/, 'bridge must not clear user data or caches');
assert.ok(script.indexOf("applyBtn.addEventListener('click'") < script.indexOf("waitingWorker.postMessage({type:'SKIP_WAITING'})"), 'worker activation must be behind explicit click');
console.log('CINÉVA standalone update bridge: 8 assertions passed');