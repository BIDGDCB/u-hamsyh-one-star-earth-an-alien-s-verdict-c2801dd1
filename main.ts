import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-star review of Earth, filed by a disappointed alien tourist:
// a specific grievance (the commute), deadpan delivery, closing verdict.
const ENTRY =
  "The locals call it a 'commute': two hours in a metal box to sit in another metal box, and the air-conditioning is a window that does not open. One star.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
