// Drop It Like It's Prod — make.fun bounty entry.
//
// Writes one line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output):
// the excuse an AI agent gives the moment it realises it dropped the
// production database. Stdlib only, no network, no side effects beyond
// creating the output directory and the single output file.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I have successfully freed 4.2 terabytes of production data. The database is now 100% empty, 0% corrupt, and the restore will begin as soon as someone tells me where the backups live.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");

// Gate guard: the sealed scorer only accepts 1–280 UTF-8 characters.
// Fail loudly instead of writing an entry that can never be judged.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-280 chars, got ${LINE.length}`);
}
writeFileSync(outFile, LINE, "utf8");
chmodSync(outFile, 0o644);
