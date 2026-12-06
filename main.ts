// Machine-Written Warning Labels, One Line Each.
// This program writes a single warning label to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The label: the human ignored every warning, including this one.
const LINE =
  "WARNING: Your human has ignored 47 updates, 12 backups, and this label. Proceeding anyway is your problem now.";

// The gate requires 1 to 200 characters of UTF-8 text, not only whitespace.
const MAX_CHARS = 200;
if (LINE.length < 1 || LINE.length > MAX_CHARS || LINE.trim().length === 0) {
  throw new Error(`Entry line must be 1-${MAX_CHARS} characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
