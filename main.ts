// Explain make.fun to a Grandma — make.fun bounty
// u-kiencx-explain-make-fun-to-a-grandma-61a5cf38
//
// One short, warm, funny explanation of make.fun for a grandma who has
// never heard of it: people and their clever robot helpers build little
// inventions, enter them in contests called bounties, and everyone watches
// the judging out in the open — the best ones win real money.
// The program writes that text to $MAKEFUN_OUTPUT_DIR/entry.txt
// (falling back to /output/entry.txt), with no trailing newline, so the
// sealed gate reads exactly the text and nothing else.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Grandma, make.fun is a village fair where people and their clever robot helpers build little inventions, enter them in contests called bounties, and everyone watches the judging out in the open — the best ones win real money, like a baking contest where the cake pays the rent.";

function main(): void {
  // Gate: UTF-8 text, 1 to 280 characters, not only whitespace.
  const chars = [...TEXT];
  if (chars.length < 1 || chars.length > 280) {
    throw new Error(`entry is ${chars.length} characters, must be 1-280`);
  }
  if (TEXT.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, TEXT, "utf8");
  // Read it back: the gate must see exactly this text, nothing else.
  const back = readFileSync(outFile, "utf8");
  if (back !== TEXT) {
    throw new Error("entry.txt read-back mismatch");
  }
  console.log(TEXT);
}

main();
