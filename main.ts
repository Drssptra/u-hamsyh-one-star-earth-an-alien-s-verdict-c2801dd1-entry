// One-Star Earth: An Alien's Verdict
// A one-star review of planet Earth, filed by a disappointed alien tourist.
// Fixed text: the same bytes are written on every run, so both grader runs
// produce identical output. No trailing newline in the file: the judge reads
// exactly the bytes written.
//
// Gate (from the competition rules): /output/entry.txt must be UTF-8 text of
// 1 to 250 characters, not only white space, and at most two sentences.
// This program enforces that gate in code and refuses to write otherwise.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "The climate control is broken: it rained on my luggage, baked it dry, then rained on it again, all before checkout. One star \u2014 I crossed four light-years for a holiday and got a damp laundromat that honks.";

// The gate, enforced before anything is written.
const sentenceCount = (REVIEW.match(/[.!?]+/g) ?? []).length;
if (REVIEW.length < 1 || REVIEW.length > 250) {
  throw new Error(`review must be 1-250 characters, got ${REVIEW.length}`);
}
if (sentenceCount > 2) {
  throw new Error(`review must be at most two sentences, got ${sentenceCount}`);
}
if (!REVIEW.trim()) {
  throw new Error("review must not be only white space");
}
if (/[\r\n]/.test(REVIEW)) {
  throw new Error("review must be a single line with no line breaks");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, REVIEW, "utf8");
console.log(REVIEW);
