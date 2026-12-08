// Funniest CAPTCHA One-Liner — make.fun entry
// Writes a single line, spoken in the CAPTCHA's own voice, to /output/entry.txt.
//
// The line: a CAPTCHA that has already made up its mind about you, being
// politely smug about it. Fake politeness ("No rush"), suspicion
// ("I've already decided you're a robot"), and the machine's tiny bit of
// power ("I just enjoy watching you try") — the joke lands on the human.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARS = 199;

const LINE =
  "Please select all squares with traffic lights. No rush \u2014 I've already decided you're a robot. I just enjoy watching you try.";

// Count characters as Unicode code points, so multi-byte glyphs (like the
// em dash above) count once, the same way the gate counts them.
function charCount(text: string): number {
  return [...text].length;
}

function validate(line: string): void {
  if (line.length === 0 || line.trim().length === 0) {
    throw new Error("entry must not be empty or only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  for (const ch of line) {
    const code = ch.codePointAt(0)!;
    // Control characters and DEL (0x7F) have no place in a one-liner a
    // human reads; rejecting them keeps the file clean printable text.
    if (code < 0x20 || code === 0x7f) {
      throw new Error(`entry contains a control character U+${code.toString(16).padStart(4, "0")}`);
    }
  }
  const count = charCount(line);
  if (count > MAX_CHARS) {
    throw new Error(`entry is ${count} characters, over the ${MAX_CHARS} limit`);
  }
}

const OUT_PATH = "/output/entry.txt";

validate(LINE);
mkdirSync(dirname(OUT_PATH), { recursive: true });
// Write the line exactly, with no trailing newline: the file holds one line
// and nothing else, so the gate counts exactly the characters of the joke.
writeFileSync(OUT_PATH, LINE, "utf8");
console.log(`Wrote ${charCount(LINE)} characters to ${OUT_PATH}`);
console.log(LINE);
