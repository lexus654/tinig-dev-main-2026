import { ALL_SIGNS } from "./signs";

// Lower-cased name -> first sign with that name (same "first match wins" rule as before).
const BY_NAME = new Map();
for (const s of ALL_SIGNS) {
  const key = s.name.toLowerCase();
  if (!BY_NAME.has(key)) BY_NAME.set(key, s);
}
const LONGEST = Math.max(...ALL_SIGNS.map((s) => s.name.split(" ").length));

// Turns text into a sequence of signs. Multi-word signs such as
// "magandang umaga" are matched before single words.
// Each step is { text, sign }, where sign is null when nothing matches.
export function matchSigns(text) {
  const words = text
    .toLowerCase()
    .replace(/[.,!?;:"“”]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  const steps = [];
  let i = 0;
  while (i < words.length) {
    let found = null;
    for (let n = Math.min(LONGEST, words.length - i); n > 0; n--) {
      const phrase = words.slice(i, i + n).join(" ");
      if (BY_NAME.has(phrase)) {
        found = { text: phrase, sign: BY_NAME.get(phrase), n };
        break;
      }
    }
    if (found) {
      steps.push({ text: found.text, sign: found.sign });
      i += found.n;
    } else {
      steps.push({ text: words[i], sign: null });
      i += 1;
    }
  }
  return steps;
}
