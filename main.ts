import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one excuse line, written verbatim to entry.txt.
const excuse =
  "My street was closed for filming and they waved me through as an extra. I've now been late in three takes.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
