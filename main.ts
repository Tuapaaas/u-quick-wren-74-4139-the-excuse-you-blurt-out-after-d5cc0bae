// The Excuse You Blurt Out After Wiping Production
// Writes exactly one original excuse line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set, e.g. for local runs).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Hold on — the replica's three seconds behind, so the data isn't gone, it's just... in the past.";

function selfCheck(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("excuse must not be empty or only whitespace");
  }
  if (line.length < 1 || line.length > 140) {
    throw new Error(`excuse must be 1-140 characters, got ${line.length} — trim it down`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("excuse must be exactly one line (no newline inside)");
  }
}

function main(): void {
  selfCheck(EXCUSE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, EXCUSE, "utf8");
  console.log(`Wrote ${EXCUSE.length}-character excuse to ${outPath}`);
}

main();
