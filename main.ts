// The Bag Zip Spill — entry for "The Funniest Gym Excuse"
// (u-ronigrv-the-funniest-gym-excuse-59c7324c)
//
// Two beats of the joke:
//   1. Setup: the gym bag zip breaks in the car park and everything
//      inside — towel, protein, dignity — spills out across the tarmac.
//   2. Payoff: the spill is measured in "4 parking bays" (a concrete,
//      numbered artefact), and the gym itself is personified as a
//      witness in the very last words — "before the gym saw me like
//      that." Delete that final clause and only a spill report remains,
//      so the punch has to live at the end.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My gym bag zip broke in the car park and my towel, protein and dignity spilled across 4 parking bays — I went home before the gym saw me like that.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
