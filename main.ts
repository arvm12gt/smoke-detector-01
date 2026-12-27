// Smoke Detector Restaurant Review
// A one-line review from the ceiling, where the overtime never ends.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const REVIEW =
  "Marcus, my only regular for 214 overtime nights, served blackened salmon again: zero stars. I screamed 11 minutes; he stood on a chair fanning me with the menu like I cooked it.";

function check(text: string): void {
  if (text.length < 1 || text.length > 180) {
    throw new Error(`review must be 1-180 chars, got ${text.length}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("review must be a single line");
  }
  if (!/^[\x20-\x7e]+$/.test(text)) {
    throw new Error("review must be plain ASCII");
  }
  // The review only lands if its load-bearing parts survive any edit:
  // the named regular, an explicit star rating, and both numbers
  // (overtime nights / screaming minutes) that drive the joke.
  const required: ReadonlyArray<readonly [RegExp, string]> = [
    [/\bMarcus\b/, "named regular (Marcus)"],
    [/\b(zero|one|two|three|four|five) stars?\b/i, "star rating"],
    [/\b214\b/, "overtime-night count (214)"],
    [/\b11 minutes\b/, "screaming duration (11 minutes)"],
  ];
  for (const [pattern, label] of required) {
    if (!pattern.test(text)) {
      throw new Error(`review is missing its ${label}`);
    }
  }
}

check(REVIEW);

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, REVIEW + "\n", "utf8");

console.log(REVIEW);
console.log(`${REVIEW.length} chars -> ${outPath}`);
