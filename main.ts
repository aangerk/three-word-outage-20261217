// The Funniest Three-Word Production Outage Alert — make.fun entry.
// Writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Deterministic: no network, no randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Three-word alert, then the damning decision: the canary did its job on a
// sliver of traffic, was ignored, and the release went to everyone anyway.
const ENTRY = "Canary Died Screaming (promoted to 100% anyway)";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // +1 for the trailing newline written to entry.txt, still inside the gate.
  if (chars < 1 || chars + 1 > 140) throw new Error(`gate: ${chars} chars, need 1-139`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  if (text.includes("\n")) throw new Error("form: entry must be a single line");
  // Form first: exactly three words before the parenthesis, then a brief
  // parenthetical reason and nothing after it.
  const match = /^(\S+) (\S+) (\S+) \(([^()]+)\)$/.exec(text);
  if (!match) throw new Error("form: need '<three words> (<reason>)'");
  const [, first, second, third, reason] = match;
  const alertWords = [first, second, third];
  if (alertWords.length !== 3 || alertWords.some((word) => !/^[A-Za-z]+$/.test(word))) {
    throw new Error("form: exactly three plain alert words must precede the parenthesis");
  }
  // "anyway" is the punch word: the warning was seen and overridden.
  if (!reason.endsWith("anyway")) throw new Error("form: reason must end on 'anyway'");
  if (reason.trim().split(/\s+/).length > 6) throw new Error("form: reason is not brief");
  for (const term of ["Canary", "100%", "anyway"]) {
    if (!text.includes(term)) throw new Error(`missing required element: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
