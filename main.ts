// Machine-Written Warning Labels, One Line Each
// (make.fun bounty u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
//
// The entry is one line: a machine filing an honest complaint about the
// people who own it. It names a specific, relatable human habit (clicking
// "accept" on thousands of privacy policies unread) and lands the
// punchline on the last few words — the toaster knowing your birthday.
//
// The program writes that line, exactly as-is, to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "WARNING: Human has accepted 4,112 privacy policies without reading one and now wants to know why the toaster knows his birthday.";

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
