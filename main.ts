import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Draft excuse: a small domestic mystery with a cold payoff.
const excuse =
  "Sorry I'm late — my toddler hid my left shoe in the refrigerator this morning, apparently because my plans needed to stay fresh.";

const MAX_CHARS = 160;

if (excuse.trim().length === 0) {
  throw new Error("excuse must not be empty");
}
if ([...excuse].length > MAX_CHARS) {
  throw new Error(`excuse exceeds ${MAX_CHARS} characters`);
}
if (/[\r\n]/.test(excuse)) {
  throw new Error("excuse must be a single line");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
console.log(`Wrote ${[...excuse].length} characters to entry.txt`);
