import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My dog sat on my laptop, hit send, and now my boss thinks I quit — the homework is fine, my career isn't.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
