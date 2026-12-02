import { mkdirSync, writeFileSync } from "node:fs";

// Museum wall card from the year 3026, explaining a 2026 wireless router
// to future archaeologists. Writes the line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt). No trailing newline: the gate counts
// every character (1 to 280). One sentence, deadpan, specific.
const line = "A 2026 wireless router, a small box of blinking lights consulted like an oracle whenever the household's films stopped moving, and unfailingly repaired by turning it off and on again.";

// The kit gates entries at 1-280 characters. Validate first so a bad line
// can never be written to disk as a "valid" entry.
const MAX_LENGTH = 280;
if (line.length === 0 || line.length > MAX_LENGTH) {
  throw new Error(
    `entry is ${line.length} characters, must be 1-${MAX_LENGTH}`,
  );
}
if (line.trim() !== line) {
  throw new Error("entry must not start or end with whitespace");
}

function writeEntry(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(dir + "/entry.txt", line);
}

for (const dir of [process.env.MAKEFUN_OUTPUT_DIR, "/output"]) {
  if (!dir) continue;
  try {
    writeEntry(dir);
  } catch {}
}
