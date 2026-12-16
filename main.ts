import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* The bed as election official: seven alarms cast their votes, six were
   slept through, and the seventh got glared at — democracy has spoken. */
const line =
  "You set 7 alarms, slept through 6, and glared at the 7th like it betrayed you — I'm just honoring the majority vote.";

/* v2: changed hinge — alarm-election reversal, punch word last. */
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
