// One-Star Earth: An Alien's Verdict — a two-sentence review, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One star. The locals charge rent to sleep indoors, queue for hours to buy coffee, and call the whole arrangement freedom — I have seen better-run parking lots.";

// The joke: the alien files a deadpan travel review, treating rent, queues
// and coffee as hotel amenities, and delivers its verdict by comparing the
// whole planet unfavourably with a parking lot.
// Guard the gate before writing: at most 250 chars, at most two sentences.
const sentences = (ENTRY.match(/[.!?]+/g) ?? []).length;
if (
  ENTRY.length === 0 ||
  ENTRY.length > 250 ||
  sentences > 2 ||
  ENTRY.includes("\n")
) {
  throw new Error(
    `entry fails the gate: ${ENTRY.length} chars, ${sentences} sentences`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
