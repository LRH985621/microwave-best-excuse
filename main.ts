import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry: the microwave's excuse for spinning food without heating it.
// One sentence, first person, in the appliance's own voice.
const ENTRY =
  "My magnetron walked out mid-shift after the Great Popcorn Fire of 2019, so now I just spin your burrito in circles and hope the friction thaws the middle by dinnertime.";

// The competition's gate: a single line of 1-280 characters, exactly one
// sentence. Fail loudly rather than writing an entry the judge would reject.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim() !== ENTRY || ENTRY.includes("\n")) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}
const SENTENCES = ENTRY.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
if (SENTENCES !== 1) {
  throw new Error(`entry must be exactly one sentence, got ${SENTENCES}`);
}

// The platform runs the program as an unprivileged user and may mount the
// output directory elsewhere, so honour MAKEFUN_OUTPUT_DIR when it is set
// instead of assuming /output is writable.
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  mkdirSync(OUT_DIR, { recursive: true });
  const outPath = `${OUT_DIR}/entry.txt`;
  writeFileSync(outPath, ENTRY, "utf8");
  // Read it back and compare byte for byte: what the judge reads must be
  // exactly what we wrote, with no trailing newline added by the platform.
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("entry.txt does not match the entry exactly");
  }
}

main();
