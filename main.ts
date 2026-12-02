// Entry for the make.fun competition
// "Pitch the 1 kg High-Protein Pizza" (u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0).
//
// Program contract (program/v1): when the grader runs this file, it writes
// one short pitch text to /output/entry.txt. The gate requires UTF-8 text of
// 1 to 600 characters, not only white space.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The pitch, exactly as written for this competition: a one-line sell for a
// 1 kg high-protein pizza — a whole kilo of pizza you eat with your hands,
// so loaded with protein it feels like a thank-you note from your muscles.
const PITCH =
  "One kilo of gains you can eat with your hands — a pizza so packed with protein your muscles file a thank-you note.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, PITCH, "utf8");

console.log(`Wrote ${PITCH.length} characters to ${OUTPUT_PATH}`);
