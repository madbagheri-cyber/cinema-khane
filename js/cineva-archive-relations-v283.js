const SIMILARITY_SOURCE = /similar|recommendation|recommended|\brec\b|cinemeta|imdb-suggest/i;
const RELATION_TYPES = new Set(["prequel","sequel","spin-off","parent-original","remake-reboot","crossover","adaptation","side-story","animation-live-action","alternate-version","direct-story","shared-universe","franchise-membership"]);

export function classifyCandidate(candidate = {}) {
  const source = String(candidate.source || candidate.provider || "").toLowerCase();
  const relationType = String(candidate.relationType || "").toLowerCase();
  const hasTmdbId = /^\d+$/.test(String(candidate.tmdbId || candidate.id || ""));
  const hasCollectionId = /^\d+$/.test(String(candidate.collectionId || ""));
  if (SIMILARITY_SOURCE.test(source)) {
    return { relationType: "similarity-only", confidence: "similarity", eligible: false, autoGroup: false, evidence: "پیشنهاد یا شباهت؛ رابطه داستانی اثبات نشده است." };
  }
  if (source === "tmdb-collection" && hasTmdbId && hasCollectionId) {
    return { relationType: "direct-story", confidence: "verified", eligible: true, autoGroup: true, evidence: "شناسه عضویت مشترک در مجموعه رسمی TMDB." };
  }
  if (source === "wikidata-franchise" && /^Q\d+$/.test(String(candidate.qid || ""))) {
    return { relationType: "franchise-membership", confidence: "probable", eligible: true, autoGroup: false, evidence: "عضویت در مجموعه/سری Wikidata (P179)؛ نیازمند تطبیق هویت اثر است." };
  }
  if (source === "wikidata-direct" && RELATION_TYPES.has(relationType)) {
    return { relationType, confidence: "probable", eligible: true, autoGroup: false, evidence: "رابطه جهت‌دار در ویژگی‌های دنباله/پیش‌درآمد Wikidata." };
  }
  if (source.includes("official") && RELATION_TYPES.has(relationType)) {
    return { relationType, confidence: "probable", eligible: true, autoGroup: false, evidence: "رابطه اعلام‌شده در منبع رسمی؛ نیازمند تأیید هویت اثر." };
  }
  if (/spinoff-hint|tvmaze-related|tmdb-franchise-search|tmdb-middleearth-search|tmdb-prefix-collection/.test(source)) {
    return { relationType: RELATION_TYPES.has(relationType) ? relationType : "unknown", confidence: "tentative", eligible: false, autoGroup: false, evidence: "نام یا جستجوی موضوعی فقط یک سرنخ است و رابطه قطعی نیست." };
  }
  if (RELATION_TYPES.has(relationType)) {
    return { relationType, confidence: "unverified", eligible: false, autoGroup: false, evidence: "نوع رابطه مشخص است اما منبع قابل اتکا ثبت نشده است." };
  }
  return { relationType: "unknown", confidence: "unverified", eligible: false, autoGroup: false, evidence: "شاهد کافی برای رابطه وجود ندارد." };
}

export function groupByVerifiedCollection(items = []) {
  const groups = new Map();
  const add = (key, row, type, name, collectionId = "", franchiseQid = "") => {
    if (!groups.has(key)) groups.set(key, { collectionId, wikidataFranchiseQid: franchiseQid, groupType: type, name: String(name || "").trim(), items: [] });
    const group = groups.get(key);
    if (!group.name && name) group.name = String(name).trim();
    if (!group.items.some(item => String(item.id) === String(row.id))) group.items.push(row);
  };
  for (const item of items) {
    const collectionId = String(item?.collectionId || "").trim();
    if (/^\d+$/.test(collectionId)) add("tmdb:" + collectionId, item, "tmdb-collection", item.collection || item.tmdbCollectionName || "", collectionId, "");
    const franchiseQid = String(item?.wikidataFranchiseQid || "").trim();
    if (/^Q\d+$/.test(franchiseQid)) add("wikidata:" + franchiseQid, item, "wikidata-franchise", item.wikidataFranchiseName || "", "", franchiseQid);
  }
  return [...groups.values()].filter(group => group.items.length >= 2);
}

export function wikidataRelationEdges(qid, claims = {}) {
  if (!/^Q\d+$/.test(String(qid || ""))) return [];
  const firstId = property => claims[property]?.[0]?.mainsnak?.datavalue?.value?.id || "";
  const edges = [];
  const previous = firstId("P155");
  const next = firstId("P156");
  if (/^Q\d+$/.test(previous)) edges.push({ qid: previous, relationType: "prequel" });
  if (/^Q\d+$/.test(next)) edges.push({ qid: next, relationType: "sequel" });
  return edges;
}

export function sortArchiveRows(rows = [], relations = [], mode = "release") {
  const releaseValue = row => String(row.releaseDate || row.date || row.m?.tmdbReleaseDate || ((row.year || row.m?.year) ? String(row.year || row.m?.year) + "-01-01" : "9999-12-31"));
  const releaseSort = (a,b) => releaseValue(a).localeCompare(releaseValue(b)) || String(a.title || "").localeCompare(String(b.title || ""), "fa");
  const release = [...rows].sort(releaseSort);
  if (mode !== "story" && mode !== "suggested") return { rows: release, storyAvailable: false, notice: "مرتب‌سازی بر اساس تاریخ انتشار ثبت‌شده." };
  const byQid = new Map();
  rows.forEach(row => { const qid = String(row.m?.wikidataQid || row.qid || ""); if (/^Q\d+$/.test(qid)) byQid.set(qid,row); });
  const outgoing = new Map(), indegree = new Map();
  byQid.forEach((row,qid) => { outgoing.set(qid,new Set()); indegree.set(qid,0); });
  let edgeCount = 0;
  relations.filter(edge => edge.source === "wikidata-direct" && edge.confidence === "verified" && ["prequel","sequel"].includes(edge.type)).forEach(edge => {
    let from = String(edge.from || ""), to = String(edge.to || "");
    if (edge.type === "prequel") { const swap = from; from = to; to = swap; }
    if (!byQid.has(from) || !byQid.has(to) || from === to) return;
    const set = outgoing.get(from);
    if (!set || set.has(to)) return;
    set.add(to); indegree.set(to,(indegree.get(to)||0)+1); edgeCount++;
  });
  if (!edgeCount) return { rows: release, storyAvailable: false, notice: mode === "story" ? "ترتیب داستانی معتبر در منابع فعلی پیدا نشد؛ ترتیب انتشار نمایش داده می‌شود." : "ترتیب پیشنهادی فعلاً بر پایه تاریخ انتشار است؛ رابطه داستانی کافی ثبت نشده." };
  const ready = [...indegree.entries()].filter(([,n])=>n===0).map(([qid])=>qid), ordered = [];
  while (ready.length) {
    ready.sort((a,b)=>releaseSort(byQid.get(a),byQid.get(b)));
    const qid=ready.shift(), row=byQid.get(qid);
    if(row)ordered.push(row);
    for(const next of outgoing.get(qid)||[]){indegree.set(next,indegree.get(next)-1);if(indegree.get(next)===0)ready.push(next);}
  }
  if (ordered.length !== byQid.size) return { rows: release, storyAvailable: false, notice: "روابط داستانی منابع با هم تعارض دارند؛ ترتیب انتشار به‌عنوان جایگزین نمایش داده می‌شود." };
  const orderedSet = new Set(ordered);
  return { rows: [...ordered,...release.filter(row=>!orderedSet.has(row))], storyAvailable: true, notice: mode === "story" ? "ترتیب داستانی بر اساس روابط جهت‌دار Wikidata؛ آثار بدون رابطه در انتهای فهرست آمده‌اند." : "ترتیب پیشنهادی از روابط داستانی معتبر و تاریخ انتشار برای آثار بدون رابطه استفاده می‌کند." };
}

export function exactProviderMatch(candidate = {}, item = {}) {
  const candidateTmdb = String(candidate.tmdbId || (String(candidate.source || "").startsWith("tmdb-") ? candidate.id : "") || "");
  const itemTmdb = String(item.tmdbId || "");
  if (/^\d+$/.test(candidateTmdb) && candidateTmdb === itemTmdb) return true;
  const candidateQid = String(candidate.qid || candidate.wikidataQid || "");
  const itemQid = String(item.qid || item.wikidataQid || "");
  return /^Q\d+$/.test(candidateQid) && candidateQid === itemQid;
}

export function archiveIdentityKey(item = {}) {
  const tmdb = String(item.tmdbId || "");
  const qid = String(item.wikidataQid || item.qid || "");
  if (/^\d+$/.test(tmdb)) return "tmdb:" + tmdb;
  if (/^Q\d+$/.test(qid)) return "wikidata:" + qid;
  return "";
}

if (typeof window !== "undefined") {
  window.CinevaArchiveRelationsV283 = {
    classifyCandidate,
    groupByVerifiedCollection,
    wikidataRelationEdges,
    exactProviderMatch,
    archiveIdentityKey,
    sortArchiveRows
  };
}
