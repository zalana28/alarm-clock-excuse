import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CAP = 200;

// The alarm clock speaks for itself.
const excuse =
  "Sorry, you set me for 6 a.m., but your 1 a.m. 'one more episode' was the more honest instruction, so I sided with past you.";

function check(text: string): number {
  const count = [...text].length;
  if (count === 0 || text.trim() !== text) {
    throw new Error("excuse must be non-empty with no stray outer whitespace");
  }
  if (text.split("\n").length !== 1) {
    throw new Error("excuse must fit on one line");
  }
  if (count > CAP) {
    throw new Error(`excuse runs ${count} chars, past the ${CAP} limit`);
  }
  return count;
}

const count = check(excuse);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const destination = join(outDir, "entry.txt");
writeFileSync(destination, excuse, "utf8");
console.log(`entry.txt written: ${count}/${CAP} chars`);
