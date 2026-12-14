import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke lands because it treats waking up like an unwanted phone call the sleeper can politely refuse.
const entry =
  "My alarm called at 7:03, I answered in my dream, said 'wrong number,' and hung up on being awake.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
