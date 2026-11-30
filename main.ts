// One-Line Language Roast — entry for make.fun bounty
// u-kiencx-one-line-language-roast-2f3f1500
//
// Writes a single roast line (<=160 chars) to /output/entry.txt.
// The roast targets Kotlin: the JVM language that fixed Java's syntax
// but kept all of its baggage, dressed up as self-improvement.
import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "Kotlin is Java after therapy: same trauma, better coping mechanisms, still lying on the JVM's couch.";

// The gate requires 1-160 characters, one line, not only whitespace.
if (ROAST.length < 1 || ROAST.length > 160 || ROAST.includes("\n")) {
  throw new Error(`roast invalid: ${ROAST.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST + "\n", "utf8");
console.log(`wrote ${ROAST.length} chars to /output/entry.txt`);
