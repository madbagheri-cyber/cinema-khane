const SIMILARITY_SOURCE = /similar|recommendation|recommended|\brec\b|related|cinemeta|imdb-suggest/i;
const RELATION_TYPES = new Set(["prequel","sequel","spin-off","parent-original","remake-reboot","crossover","adaptation","side-story","animation-live-action","alternate-version","direct-story","shared-universe"]);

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
    return { relationType: "shared-universe", confidence: "probable", eligible: true, autoGroup: false, evidence: "ادعای فرنچایز در Wikidata؛ هویت و محدوده نیازمند تطبیق تکمیلی است." };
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
  return [...groups.values()].filter(group => group.items.length >= 2 && group.name);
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
    archiveIdentityKey
  };
}
