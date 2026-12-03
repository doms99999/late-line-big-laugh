import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one excuse line, written verbatim to entry.txt.
const excuse =
  "Sorry I'm late — I was exactly on time in the timezone my laptop insists we live in.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
