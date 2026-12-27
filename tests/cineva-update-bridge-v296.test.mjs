import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';

const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
const app = readFileSync(new URL('../js/cinema-app-v284-archive-hub.js', import.meta.url), 'utf8');
const metadata = JSON.parse(readFileSync(new URL('../update.json', import.meta.url), 'utf8'));

const html = readFileSync(new URL('../update.html', import.meta.url), 'utf8');
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
assert.ok(scriptMatch, 'update bridge must contain its standalone controller');
const script = scriptMatch[1];
new Script(script, { filename: 'update.html:inline-script' });

assert.equal(metadata.version, '296', 'update metadata must publish v296');
assert.match(app, /const APP_VERSION = 296;/, 'app version must match release');
assert.match(sw, /const VERSION = '296';/, 'service worker version must match release');
assert.match(sw, /'\.\/update\.html'/, 'update bridge must be precached in the new shell');
assert.match(html, /id="check"/, 'manual version check must always be available');
assert.match(html, /id="apply"[^>]*hidden/, 'activation must require explicit user action');
assert.match(script, /navigator\.serviceWorker\.register\('\.\/sw\.js',\{updateViaCache:'none'\}\)/);
assert.match(script, /registration\.update\(\)/, 'bridge must request a service-worker update');
assert.match(script, /type:'GET_VERSION'/, 'bridge must verify worker version');
assert.match(script, /type:'SKIP_WAITING'/, 'bridge must activate only after the apply button is pressed');
assert.doesNotMatch(script, /caches\.delete|localStorage\.clear|indexedDB\.deleteDatabase/, 'bridge must not clear user data or caches');
assert.ok(script.indexOf("applyBtn.addEventListener('click'") < script.indexOf("waitingWorker.postMessage({type:'SKIP_WAITING'})"), 'worker activation must be behind explicit click');
console.log('CINÉVA update bridge v296: 12 assertions passed');