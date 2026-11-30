// main.ts — writes the entry line to the output directory.
//
// The entry is one complaint, in the pet's voice, 105 characters, no
// trailing newline:
// "He photographs my food before I eat it. I am the only influencer
// in this house, and I get paid in kibble."
// Written byte for byte, so both grader runs produce identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line =
  "He photographs my food before I eat it. I am the only influencer in this house, and I get paid in kibble.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
