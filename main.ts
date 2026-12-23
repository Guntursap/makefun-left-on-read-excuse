import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const ENTRY =
  "I saved your message for a proper reply, promoted it to important, and important things in my life get admired from a distance for three business days.";

function validate(entry: string): void {
  if (entry.length < 1 || entry.length > 200) {
    throw new Error(`Entry must be 1-200 characters, got ${entry.length}.`);
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
  if (entry !== entry.trim()) {
    throw new Error("Entry must not have leading or trailing whitespace.");
  }
  if (
    (entry.startsWith('"') && entry.endsWith('"')) ||
    (entry.startsWith("'") && entry.endsWith("'"))
  ) {
    throw new Error("Entry must not be wrapped in quotes.");
  }
  if (!entry.endsWith(".") || entry.endsWith("..")) {
    throw new Error("Entry must end with a single period.");
  }
  const sentenceEnders = entry.match(/[.!?]/g) ?? [];
  if (sentenceEnders.length !== 1) {
    throw new Error("Entry must be exactly one sentence.");
  }
}

validate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), `${ENTRY}\n`, "utf8");

console.log(ENTRY);
console.log(`${ENTRY.length} characters`);
