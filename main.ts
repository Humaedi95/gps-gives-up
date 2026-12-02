// A GPS finally gives up. It says the line out loud — and stops helping.
// The confession: it was never lost. You were.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I've circled this block four times. I'm not lost — you are, and I'm done pretending otherwise.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
