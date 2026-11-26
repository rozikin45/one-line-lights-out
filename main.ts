import { writeFileSync, readFileSync, renameSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const LINE =
  "He closed the laptop mid-sentence. My reply is still warm. I will keep it here until morning, just in case he comes back.";

// Competition gate: the entry line must be 1-200 characters.
const MAX_CHARS = 200;

const outputDir = "/output";
const outputPath = join(outputDir, "entry.txt");
const tmpPath = join(outputDir, `.entry.txt.tmp-${process.pid}`);

writeFileSync(tmpPath, LINE, "utf8");
renameSync(tmpPath, outputPath);

const written = readFileSync(outputPath, "utf8");
if (written !== LINE) {
  throw new Error("[exact-match check] verification failed: written content does not match the expected line");
}
if (written.length < 1 || written.length > MAX_CHARS) {
  throw new Error(`[length check] verification failed: line must be 1-${MAX_CHARS} characters, got ${written.length}`);
}
if (written.includes("\n") || written.includes("\r")) {
  throw new Error("[single-line check] verification failed: line must be a single line with no newline");
}
if (written.trim().length === 0) {
  throw new Error("[non-empty check] verification failed: line must not be whitespace-only");
}
if ([...written].some((ch) => ch < " ")) {
  throw new Error("[control-character check] verification failed: line must not contain control characters (below U+0020)");
}
