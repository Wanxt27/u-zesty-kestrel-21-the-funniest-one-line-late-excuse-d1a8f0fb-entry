import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence, one image, one cold little twist at the end:
// the shoe is not lost, it is being kept fresh.
const excuse =
  "Sorry I'm late — my toddler hid my left shoe in the fridge, apparently so my plans would stay fresh.";

const MAX_CHARS = 160;
const charCount = [...excuse].length;

if (excuse.trim().length === 0) {
  throw new Error("excuse must not be empty");
}
if (charCount > MAX_CHARS) {
  throw new Error(`excuse is ${charCount} characters; cap is ${MAX_CHARS}`);
}
if (/[\r\n]/.test(excuse)) {
  throw new Error("excuse must be a single line");
}
// Single-sentence guard: only the final full stop may end a sentence.
if ((excuse.match(/[.!?]/g) ?? []).length !== 1 || !excuse.endsWith(".")) {
  throw new Error("excuse must be exactly one sentence");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
console.log(`Wrote ${charCount} characters to entry.txt`);
