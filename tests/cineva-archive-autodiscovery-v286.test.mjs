import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const hub=readFileSync(new URL("../js/cineva-archive-hub-v286.js",import.meta.url),"utf8");
const css=readFileSync(new URL("../css/cineva-archive-hub-v286.css",import.meta.url),"utf8");
const html=readFileSync(new URL("../index.html",import.meta.url),"utf8");
const sw=readFileSync(new URL("../sw.js",import.meta.url),"utf8");
const update=JSON.parse(readFileSync(new URL("../update.json",import.meta.url),"utf8"));
test("archive entry starts silent automatic discovery",()=>{
 assert.match(hub,/function autoDiscoverArchive\s*\(/);
 assert.match(hub,/CinevaArchiveDiscoverByName\(name,\s*\{\s*silent:\s*true\s*\}\)/);
 assert.match(hub,/archiveDiscoverCached\(m,[^;]*?,\s*false\)/s);
});
test("automatic archive discovery is cached and does not create memberships",()=>{
 assert.match(hub,/archiveAutoDiscoveryCache/);
 assert.match(hub,/86400000/);
 const start=hub.indexOf("async function autoDiscoverArchive");
 const end=hub.indexOf("\nfunction ",start+10);
 const body=hub.slice(start,end<0?undefined:end);
 assert.doesNotMatch(body,/putInArchive\s*\(|collectionMemberAdd\s*\(|buildLocalArchives\s*\(/);
});
test("ambiguous name matches are not silently selected",()=>{
 assert.match(hub,/if\(silent\)[\s\S]{0,260}return null/);
});
test("dashboard schedule is hidden only while an archive page is active",()=>{
 assert.match(css,/body\.cineva-archives-isolated-active\s+#dash/);
 assert.match(css,/body:has\(#modal\.archive-view\.open\)\s+#dash/);
});
test("v286 assets are active and precached without deleting old caches",()=>{
 assert.match(html,/cineva-archive-hub-v286\.js\?v=286-archive-hub/);
 assert.match(html,/cineva-archive-hub-v286\.css\?v=286-archive-hub/);
 assert.match(sw,/cineva-archive-hub-v286\.js\?v=286-archive-hub/);
 assert.match(sw,/cineva-archive-hub-v286\.css\?v=286-archive-hub/);
 assert.equal(sw.includes("caches.delete("),false);
 assert.equal(update.version,"286");
});
