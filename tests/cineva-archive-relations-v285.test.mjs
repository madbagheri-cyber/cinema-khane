import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {classifyCandidate} from "../js/cineva-archive-relations-v285.js";
test("TMDB collection requires numeric title and collection identities",()=>{
 assert.equal(classifyCandidate({source:"tmdb-collection",tmdbId:"123",collectionId:"456"}).confidence,"verified");
 assert.equal(classifyCandidate({source:"tmdb-collection",tmdbId:"123"}).eligible,false);
});
test("director credits are verified evidence but never auto-added",()=>{
 const r=classifyCandidate({source:"tmdb-person-director",tmdbId:"1",personId:"2",relationType:"director-filmography"});
 assert.equal(r.confidence,"verified");assert.equal(r.eligible,false);
});
test("company production is not treated as story membership",()=>{
 const r=classifyCandidate({source:"tmdb-company",tmdbId:"1",companyId:"2",relationType:"official-production"});
 assert.equal(r.relationType,"official-production");assert.equal(r.eligible,false);
});
test("Wikidata franchise membership remains a proposal, not automatic membership",()=>{
 const r=classifyCandidate({source:"wikidata-franchise",qid:"Q123",relationType:"franchise-membership"});
 assert.equal(r.confidence,"probable");assert.equal(r.eligible,false);
});
test("similarity sources are never promoted to verified relations",()=>{
 const r=classifyCandidate({source:"tmdb-recommendations",relationType:"sequel"});
 assert.equal(r.confidence,"similarity");assert.equal(r.eligible,false);
});

test("v285 activation preserves existing PWA shell caches",()=>{
 const sw=readFileSync(new URL("../sw.js",import.meta.url),"utf8");
 assert.match(sw,/const VERSION = '288'/);
 assert.equal(sw.includes("caches.delete("),false);
});

test("v285 archive manager and discovery assets are active and precached",()=>{
 const html=readFileSync(new URL("../index.html",import.meta.url),"utf8");
 const sw=readFileSync(new URL("../sw.js",import.meta.url),"utf8");
 const update=JSON.parse(readFileSync(new URL("../update.json",import.meta.url),"utf8"));
 const hub=readFileSync(new URL("../js/cineva-archive-hub-v286.js",import.meta.url),"utf8");
 assert.ok(html.includes("cineva-archive-hub-v286.js?v=286-archive-auto-discovery"));
 assert.ok(html.includes("cineva-archive-relations-v285.js?v=285-archive-relations"));
 assert.ok(html.includes("cineva-archive-hub-v286.css?v=286-archive-auto-discovery"));
 assert.ok(sw.includes("cineva-archive-hub-v286.js?v=286-archive-auto-discovery"));
 assert.equal(update.version,"288");
 assert.match(hub,/مدیریت آرشیو/);
 assert.match(hub,/data-v285-pick/);
 assert.match(hub,/delete-selected/);
 assert.match(hub,/tmdb-person-director/);
 assert.match(hub,/tmdb-company/);
 assert.match(hub,/wikidata-franchise/);
});

test("TMDB keyword evidence stays tentative and never auto-groups",()=>{
 const r=classifyCandidate({source:"tmdb-keyword",tmdbId:"123",keywordId:"456",relationType:"franchise-membership"});
 assert.equal(r.confidence,"tentative");
 assert.equal(r.eligible,false);
});
