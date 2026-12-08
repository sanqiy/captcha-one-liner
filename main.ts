// Funniest CAPTCHA One-Liner — make.fun entry.
// The program prints one line a CAPTCHA challenge says to the human
// proving they are not a robot, and writes that same line to the
// artifact file the grader reads (/output/entry.txt by default).
//
// The line is checked against the competition's own gate before it is
// written: UTF-8 text of 1 to 200 characters, exactly one line, and
// more than whitespace. The program is deterministic: every run
// writes the same bytes.

const fs = require("node:fs");
const path = require("node:path");

// The joke, in the machine's own voice: polite on the surface,
// suspicious underneath, and faintly smug about the little power
// a checkbox holds over the human on the other side.
const LINE =
  "Please select every square with a traffic light. " +
  "We already know you're human \u2014 we just enjoy watching you prove it.";

const MAX_CHARS = 200;

function fail(message) {
  console.error("main.ts: " + message);
  process.exit(1);
}

// Count characters the way a reader sees them (code points, so an
// em dash or any other non-ASCII mark counts once, not per byte).
const chars = [...LINE];
if (chars.length < 1 || chars.length > MAX_CHARS) {
  fail("line must be 1 to 200 characters, got " + chars.length);
}
if (LINE.trim().length === 0) {
  fail("line must not be only whitespace");
}
if (LINE.indexOf("\n") !== -1 || LINE.indexOf("\r") !== -1) {
  fail("line must be a single line");
}
if (LINE !== LINE.trim()) {
  fail("line must not start or end with whitespace");
}

const outPath = process.env.MAKEFUN_OUTPUT || "/output/entry.txt";

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, LINE, "utf8");
console.log(LINE);
