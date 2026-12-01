// Cleans the free-text genre column from the registration sheet for display. Pure function, no network.
const NOT_GENRES = new Set(["male", "female", "multiple styles"]);
const MAP = new Map([["edm", "EDM"], ["hip hop", "Hip-Hop"], ["hip-hop", "Hip-Hop"], ["hiphop", "Hip-Hop"], ["היפ הופ", "Hip-Hop"], ["r&b", "R&B"]]);
const titleCase = (s) => s.replace(/(^|[\s-])([a-z])/g, (_, a, b) => a + b.toUpperCase());

export function normalizeGenres(raw = "") {
  const parts = String(raw)
    .split(/[,;·|•\n]+/u)
    .map((s) => s.replace(/\s+/g, " ").replace(/^[\s•\-–]+|[\s•\-–]+$/g, "").trim())
    .filter((s) => /\p{L}/u.test(s));
  const out = [];
  const seen = new Set();
  for (const part of parts) {
    const key = part.toLowerCase();
    if (NOT_GENRES.has(key)) continue;
    const value = MAP.get(key) ?? (/^[\x00-\x7f]+$/.test(part) && part.length <= 40 ? titleCase(key) : part);
    const id = value.toLowerCase();
    if (seen.has(id)) continue;
    seen.add(id);
    out.push(value);
    if (out.length === 4) break;
  }
  return out.join(", ");
}

if (process.argv[1] && process.argv[1].endsWith("normalize-genres.mjs") && process.argv[2]) {
  const { readFileSync, writeFileSync } = await import("node:fs");
  const list = JSON.parse(readFileSync(process.argv[2], "utf8"));
  let changed = 0;
  for (const artist of list) {
    const next = normalizeGenres(artist.genres);
    if (next !== artist.genres) { artist.genres = next; changed += 1; }
  }
  writeFileSync(process.argv[2], JSON.stringify(list, null, 2) + "\n");
  console.log(`normalized genres on ${changed} of ${list.length} artists`);
}
