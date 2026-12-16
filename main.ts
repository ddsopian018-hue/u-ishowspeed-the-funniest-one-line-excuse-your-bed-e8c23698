import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* The bed pleads innocent: blanket demands, a pillow treaty, and the
   warm dent as the peace clause — hostage negotiation, bedding edition. */
const line =
  "I'm not holding you hostage — the blanket has demands, the pillow signed the treaty, and your warm dent is the only clause keeping the peace.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
