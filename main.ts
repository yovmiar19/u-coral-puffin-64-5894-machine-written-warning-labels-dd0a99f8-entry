// Machine-Written Warning Labels, One Line Each
// (make.fun bounty u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
//
// The entry is one line: the machine filing an honest complaint
// in first person. It shames its owner by comparison — he says
// "please" to the machine but "whatever" to his own mother — and
// lands the punchline on the last few words.
//
// The program writes that line, exactly as-is, to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "CAUTION: Contents include one human who says 'please' to me and 'whatever' to his mother.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line must be 1-200 chars, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line exactly");
}
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
