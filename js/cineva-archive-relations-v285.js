import * as base from "./cineva-archive-relations-v283.js";
const SIMILARITY=/similar|recommendation|recommended|\brec\b|cinemeta|imdb-suggest/i;
const RELATIONS=new Set(["prequel","sequel","spin-off","parent-original","remake-reboot","crossover","adaptation","side-story","animation-live-action","alternate-version","direct-story","shared-universe","franchise-membership","director-filmography","official-production"]);
export function classifyCandidate(candidate={}){
 const source=String(candidate.source||candidate.provider||"").toLowerCase();
 const relation=String(candidate.relationType||"").toLowerCase();
 const tmdb=String(candidate.tmdbId||candidate.id||"");
 const collection=String(candidate.collectionId||"");
 if(SIMILARITY.test(source))return {relationType:"similarity-only",confidence:"similarity",eligible:false,autoGroup:false,evidence:"شباهت یا توصیه به‌تنهایی رابطه رسمی را اثبات نمی‌کند."};
 if(source==="tmdb-collection"&&/^\d+$/.test(tmdb)&&/^\d+$/.test(collection))return {relationType:"direct-story",confidence:"verified",eligible:true,autoGroup:true,evidence:candidate.evidence||"شناسه مجموعه رسمی TMDB."};
 if(source==="tmdb-person-director"&&/^\d+$/.test(String(candidate.personId||""))&&relation==="director-filmography")return {relationType:relation,confidence:"verified",eligible:false,autoGroup:false,evidence:candidate.evidence||"اعتبار کارگردانی در فهرست عوامل TMDB؛ پیشنهاد دستی برای بررسی."};
 if(source==="tmdb-company"&&/^\d+$/.test(String(candidate.companyId||""))&&relation==="official-production")return {relationType:relation,confidence:"probable",eligible:false,autoGroup:false,evidence:candidate.evidence||"اعتبار تولید در شرکت ثبت‌شده TMDB؛ وابستگی داستانی از آن نتیجه نمی‌شود."};
 if(source==="tmdb-keyword"&&/^\d+$/.test(String(candidate.keywordId||""))&&relation==="franchise-membership")return {relationType:relation,confidence:"tentative",eligible:false,autoGroup:false,evidence:candidate.evidence||"برچسب موضوعی TMDB فقط یک سرنخ است و به‌تنهایی عضویت داستانی را اثبات نمی‌کند."};
 if(source==="wikidata-franchise"&&/^Q\d+$/.test(String(candidate.qid||"")))return {relationType:"franchise-membership",confidence:"probable",eligible:false,autoGroup:false,evidence:"عضویت Wikidata P179 یک سرنخ معتبر است، اما برای افزودن خودکار کافی نیست."};
 if(source==="wikidata-direct"&&["prequel","sequel"].includes(relation))return {relationType:relation,confidence:"probable",eligible:false,autoGroup:false,evidence:"رابطه جهت‌دار Wikidata P155/P156؛ تا تطبیق شناسه و نوع رسانه، پیشنهاد باقی می‌ماند."};
 if(source.includes("official")&&RELATIONS.has(relation))return {relationType:relation,confidence:"probable",eligible:false,autoGroup:false,evidence:"منبع رسمی ثبت شده؛ هنوز برای عضویت خودکار کافی نیست."};
 if(RELATIONS.has(relation))return {relationType:relation,confidence:"unverified",eligible:false,autoGroup:false,evidence:"نوع رابطه بدون شناسه و شاهد منبع مستقل تأیید نشده است."};
 return {relationType:"unknown",confidence:"unverified",eligible:false,autoGroup:false,evidence:"شاهد کافی برای رابطه وجود ندارد."};
}
export function archiveIdentityKey(item={}){return base.archiveIdentityKey(item);}
export function exactProviderMatch(candidate={},item={}){return base.exactProviderMatch(candidate,item);}
export function wikidataRelationEdges(qid,claims={}){return base.wikidataRelationEdges(qid,claims);}
export function groupByVerifiedCollection(items=[]){return base.groupByVerifiedCollection(items);}
export function sortArchiveRows(rows=[],relations=[],mode="release"){return base.sortArchiveRows(rows,relations,mode);}
if(typeof window!=="undefined"){
 const prior=window.CinevaArchiveRelationsV283||{};
 window.CinevaArchiveRelationsV283={...prior,classifyCandidate,archiveIdentityKey,exactProviderMatch,wikidataRelationEdges,groupByVerifiedCollection,sortArchiveRows,version:285};
 window.CinevaArchiveRelationsV285=window.CinevaArchiveRelationsV283;
}
