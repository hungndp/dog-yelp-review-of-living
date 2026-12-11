// SPDX-License-Identifier: MIT
// One-line Yelp review of living with its owner, from the dog's point of view:
// the rating, the complaint, and the thing it keeps coming back for.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "★★★★☆ Would renew for the hand management sleeps with on my ribs, but Dave next door's 5:30 fence sausage costs a star: he confiscates half, then eats it standing at the fridge.";

const charCount = [...review].length;
if (charCount < 1 || charCount > 199 || review.trim().length === 0) {
  throw new Error(`gate check failed: ${charCount} characters`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, review, "utf8");

const readBack = readFileSync(outputPath, "utf8");
if (readBack !== review) {
  throw new Error("read-back verification failed");
}
console.log(`wrote ${charCount} characters to ${outputPath}`);
