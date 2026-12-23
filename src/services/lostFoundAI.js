/**
 * Weighted AI Matching Engine for CampusConnect AI Lost & Found.
 * Compares lost-item reports against found-item reports using:
 * - Category match (30%)
 * - Colour similarity (20%)
 * - Text/description similarity (30%)
 * - Location proximity (10%)
 * - Date proximity (10%)
 * Never auto-confirms a match; only recommends possible matches with reasons.
 */
function tokenize(text = "") {
  return new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 2)
  );
}

export function computeMatchScore(lost, found) {
  let score = 0;
  const reasons = [];

  if (lost.category === found.category) {
    score += 30;
    reasons.push(`Same category (${lost.category})`);
  }

  if (lost.colour && found.colour && lost.colour.toLowerCase() === found.colour.toLowerCase()) {
    score += 20;
    reasons.push(`Matching colour (${lost.colour})`);
  }

  const lostTokens = tokenize(`${lost.name} ${lost.description}`);
  const foundTokens = tokenize(`${found.name} ${found.description}`);
  const overlap = [...lostTokens].filter((t) => foundTokens.has(t));
  if (lostTokens.size > 0 && foundTokens.size > 0) {
    const jaccard = overlap.length / Math.max(1, new Set([...lostTokens, ...foundTokens]).size);
    const textPts = Math.round(jaccard * 30);
    if (textPts > 0) {
      score += textPts;
      reasons.push(`Shared keywords: ${overlap.slice(0, 3).join(", ")}`);
    }
  }

  if (
    lost.location &&
    found.location &&
    (lost.location.toLowerCase().includes(found.location.toLowerCase()) ||
      found.location.toLowerCase().includes(lost.location.toLowerCase()))
  ) {
    score += 10;
    reasons.push(`Nearby location (${found.location})`);
  }

  if (lost.date && found.date) {
    const diffDays = Math.abs(new Date(lost.date) - new Date(found.date)) / (1000 * 60 * 60 * 24);
    if (diffDays <= 3) {
      score += 10;
      reasons.push("Reported within 3 days");
    }
  }

  return { score: Math.min(100, score), reasons };
}

export function findPotentialMatches(lostItems, foundItems) {
  const matches = [];
  for (const lost of lostItems) {
    if (lost.status === "Resolved") continue;
    for (const found of foundItems) {
      if (found.status === "Resolved") continue;
      const { score, reasons } = computeMatchScore(lost, found);
      if (score >= 45) {
        matches.push({
          id: `${lost.id}-${found.id}`,
          lost,
          found,
          confidence: score,
          reasons,
        });
      }
    }
  }
  return matches.sort((a, b) => b.confidence - a.confidence);
}
