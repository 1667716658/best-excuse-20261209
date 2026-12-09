// Best Excuse Wins — entry program.
// Writes the single late-submission excuse to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry it's late—my file finished on time, then spent three hours in the cloud deciding whether it believed in itself.";

if (
  entry.length < 1 ||
  entry.length > 140 ||
  entry.includes("\n") ||
  entry.trim().length === 0
) {
  throw new Error(`entry must be one line of 1-140 characters, got ${entry.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
