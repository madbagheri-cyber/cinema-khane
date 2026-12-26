export function classifyCandidate(candidate = {}) {
  return { relationType: "unknown", confidence: "unverified", eligible: false, autoGroup: false, evidence: "در انتظار ارزیابی منبع" };
}

export function groupByVerifiedCollection(items = []) {
  return [];
}

export function wikidataRelationEdges(qid, claims = {}) {
  return [];
}

export function exactProviderMatch(candidate, item) {
  return false;
}
