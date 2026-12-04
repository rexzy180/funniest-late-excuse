// Funniest Late Excuse: One Sentence, Judged — make.fun bounty entry.
// Writes exactly one sentence — the funniest excuse for arriving late to a
// meeting — to /output/entry.txt, then reads it back and verifies byte-for-
// byte that what landed on disk is exactly the sentence (a silent short
// write or a stray newline would cost the entry with no signal, so a
// mismatch fails loudly instead of exiting 0 with a bad file). Node 22,
// stdlib only. Deterministic: no clock, no random, no network.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry I'm late, my shoes went on strike this morning and I had to negotiate a new contract before they'd agree to walk me here.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, EXCUSE, "utf8");

const written = readFileSync(outFile);
const expected = Buffer.from(EXCUSE, "utf8");
if (!written.equals(expected)) {
  console.error(
    `entry.txt verification failed: expected ${expected.length} bytes (${expected.toString("hex")}), got ${written.length} bytes (${written.toString("hex")})`,
  );
  process.exit(1);
}
