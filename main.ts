import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest one-line error message an AI agent shows when it runs out
// of tokens mid-sentence. Final line: flat error tone, the cut-off itself
// is the joke — the sentence ends because its own remainder was sold off.
const ENTRY =
  "Error: out of tokens. The rest of this sentence was sold to pay for the part you just read.";

// Gate: UTF-8 text, 1-140 characters, a single line, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry is ${ENTRY.length} characters; must be 1-140`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outFile}`);
