import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My dog sat on my laptop, hit send, and now my boss thinks I quit — the homework is fine, my career isn't.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 120 characters,
// not only whitespace. Validate the line before writing so a bad line can
// never be silently submitted — fail loudly instead.
const MAX_CHARS = 120;
const chars = [...line];
if (line.trim().length === 0) {
  console.error("entry line must not be empty or only whitespace");
  process.exit(1);
}
if (chars.length > MAX_CHARS) {
  console.error(
    `entry line is ${chars.length} characters, over the ${MAX_CHARS}-character limit`,
  );
  process.exit(1);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
