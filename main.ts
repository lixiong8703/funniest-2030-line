// Entry program for "The Funniest 2030 Prediction in One Line" on make.fun.
// Zero dependencies, zero network, fully deterministic: it writes the one-line
// prediction to entry.txt in the output directory ($MAKEFUN_OUTPUT_DIR, or
// /output when that is unset, matching the grader sandbox).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ENTRY_LINE, GATE_MAX_CHARS, GATE_MIN_CHARS } from "./entry.ts";

// Gate self-check, mirroring the sealed scorer: UTF-8 text of 1 to 160
// characters, not only white space, and a single line.
function checkGate(line: string): void {
  const chars = [...line].length;
  if (chars < GATE_MIN_CHARS || chars > GATE_MAX_CHARS) {
    throw new Error(`gate: line is ${chars} characters, allowed ${GATE_MIN_CHARS}-${GATE_MAX_CHARS}`);
  }
  if (line.trim().length === 0) {
    throw new Error("gate: line is only white space");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("gate: line must be a single line");
  }
}

function main(): void {
  checkGate(ENTRY_LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY_LINE, "utf8");
  console.log(`entry.txt written (${[...ENTRY_LINE].length} chars): ${ENTRY_LINE}`);
}

main();
