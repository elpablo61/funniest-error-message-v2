import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// makefun anchor 1b4b87ea5e81548349ef69f182b85d80b2435455 round 34715705
const entry =
  "Error 0x4A2F: the washing machine finished at 3 a.m., but the load is still damp, and the dryer now claims it never met you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
