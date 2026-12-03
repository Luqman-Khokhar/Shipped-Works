// Fails the build if any term listed in .private-terms (git-ignored, one per line) appears in the output.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const TERMS_FILE = ".private-terms";
const OUTPUT_DIR = "dist";

if (!existsSync(TERMS_FILE)) {
  console.log(`private-terms: no ${TERMS_FILE} file, check skipped`);
  process.exit(0);
}

const terms = readFileSync(TERMS_FILE, "utf8")
  .split("\n")
  .map((term) => term.trim().toLowerCase())
  .filter(Boolean);

const files = readdirSync(OUTPUT_DIR, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => join(entry.parentPath, entry.name));

const hits = files.flatMap((file) => {
  const haystack = `${file}\n${readFileSync(file, "latin1")}`.toLowerCase();
  return terms.filter((term) => haystack.includes(term)).map((term) => `${file}: "${term}"`);
});

if (hits.length > 0) {
  console.error(`private-terms: found in build output\n${hits.join("\n")}`);
  process.exit(1);
}

console.log(`private-terms: ${files.length} files clean`);
