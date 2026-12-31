import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {classifyCandidate} from "../js/cineva-archive-relations-v285.js";
const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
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
test("active app uses the v283 relation classifier and current archive bundle",()=>{
 const app=read("js/cinema-app-v284-archive-hub.js"),html=read("index.html"),sw=read("sw.js");
 assert.match(app,/window\.CinevaArchiveRelationsV283/);
 assert.match(app,/function archiveClassifyCandidate/);
 assert.match(html,/cineva-archive-relations-v283\.js\?v=283-archive-relations/);
 assert.match(html,/cinema-app-v284-archive-hub\.js\?v=301-readable-toolbar/);
 assert.match(sw,/cineva-archive-relations-v283\.js\?v=283-archive-relations/);
 assert.match(sw,/const VERSION = '301'/);
});