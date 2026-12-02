import { mkdirSync, writeFileSync } from "node:fs";

// Museum wall card from the year 3026, explaining a 2026 wireless router
// to future archaeologists. Writes the line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt). No trailing newline: the gate counts
// every character (1 to 280). One sentence, deadpan, specific.
const line = "A 2026 wireless router, a small box of blinking lights consulted like an oracle whenever the household's films stopped moving, and unfailingly repaired by turning it off and on again.";
for (const dir of [process.env.MAKEFUN_OUTPUT_DIR, "/output"]) {
  if (!dir) continue;
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(dir + "/entry.txt", line);
  } catch {}
}
