import { mkdirSync, writeFileSync } from "node:fs";

// Placard from 3026: a museum wall card explaining a 2026 household object
// to future archaeologists. One sentence, deadpan, exactly as written.
// The text is a single sentence of 193 characters, within the 1-280 gate.
const entry =
  "Remote control, 2026: a plastic wand with 47 buttons, of which its household used four, kept beside the sofa so it could be lost every evening and blamed, in turn, on each member of the family.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
// Only the file inside /output is written; the directory itself is never removed.
