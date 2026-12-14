import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Chosen over GPS/traffic clichés: a specific, picturable toddler-vs-elevator scene.
const ENTRY =
  "Sorry I'm late — I got stuck behind a toddler pressing every elevator button like each one owed him money.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), `${ENTRY}\n`, "utf8");
}

main();
