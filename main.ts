/* Cold side claimed, drool accepted: the pillow's midnight text. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "It's midnight, your head found my cold side again, and I've decided to take the drool as a love language.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
