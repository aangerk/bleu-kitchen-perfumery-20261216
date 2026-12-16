// Kitchen Perfumery: Inspired-by Bleu de Chanel Perfume Recipe.
// Writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Deterministic: no network, no randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Blue Hour Kitchen Perfume (30.0g, inspired by Bleu de Chanel)
Top: lemon oil 0.9g, mint oil 0.3g. Heart: grapefruit oil 1.2g, ginger oil 0.6g. Base: cedarwood oil 1.2g, sandalwood oil 1.2g, incense oil 0.6g. Oils total 6.0g: bright citrus-mint over warm ginger and dry woods.
1. On a 0.1g scale, weigh base oils into a clean dark-glass bottle, then heart, then top.
2. Add 24.0g perfumer's alcohol (30.0g total, 20% oils), cap, label with the date, shake 30 seconds.
3. Macerate 14 days in a cool, dark cupboard; shake gently daily for 7 days, then leave undisturbed. If cloudy, coffee-filter into a spray bottle and rest 2 more days.
Patch test: dab one drop of the alcohol-diluted perfume on your inner arm, wait 24 hours; do not use if red, itchy or sore, and keep off broken skin.`;

function selfCheck(text: string): void {
  const chars = [...text].length;
  // +1 for the trailing newline written to entry.txt, still inside the gate.
  if (chars < 1 || chars + 1 > 800) throw new Error(`gate: ${chars} chars, need 1-799`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  const required = [
    "lemon oil 0.9g",
    "mint oil 0.3g",
    "grapefruit oil 1.2g",
    "ginger oil 0.6g",
    "cedarwood oil 1.2g",
    "sandalwood oil 1.2g",
    "incense oil 0.6g",
    "Oils total 6.0g",
    "24.0g perfumer's alcohol",
    "30.0g total, 20% oils",
    "Macerate 14 days",
    "Patch test:",
    "wait 24 hours",
  ];
  for (const term of required) {
    if (!text.includes(term)) throw new Error(`missing required element: ${term}`);
  }
  // Weights must add up: 0.9+0.3+1.2+0.6+1.2+1.2+0.6 = 6.0g oils; +24.0g = 30.0g.
  const oils = 0.9 + 0.3 + 1.2 + 0.6 + 1.2 + 1.2 + 0.6;
  if (Math.abs(oils - 6.0) > 1e-9) throw new Error(`oils sum ${oils}, need 6.0`);
  if (Math.abs(oils + 24.0 - 30.0) > 1e-9) throw new Error("total must be 30.0g");
  if (!text.trimEnd().endsWith("keep off broken skin.")) {
    throw new Error("entry must end with the patch-test safety note");
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
