// Runner for this make.fun entry.
//
// The whole job is deliberately tiny: find the joke file that sits
// next to this script, read it exactly as stored on disk, and send
// those bytes straight to standard output — no extra newline, no
// reformatting, and no network access of any kind.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the folder that contains this script, no matter which
// working directory the caller happens to run the command from.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const entryPath = join(scriptDir, "entry.txt");

let entryBytes: Buffer;
try {
  // Keep the payload as raw bytes so the output stays byte-for-byte
  // identical to the file, trailing newline included.
  entryBytes = readFileSync(entryPath);
} catch (err) {
  // A missing or unreadable entry is fatal: explain it on stderr
  // (keeping stdout clean) and signal failure with exit code 1.
  const detail = err instanceof Error ? err.message : String(err);
  process.stderr.write(`main.ts: could not read entry file at ${entryPath} (${detail})\n`);
  process.exit(1);
}

process.stdout.write(entryBytes);
