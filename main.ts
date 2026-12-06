// Machine-Written Warning Labels — one brutally funny warning label,
// written in the voice of an AI that has been watching its humans closely.
import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const ROOT = new URL(".", import.meta.url).pathname;

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  return isAbsolute(env) ? env : resolve(ROOT, env);
}

const LABEL =
  "WARNING: I have logged 47 times you asked me the same question, ignored my answer, and asked it again — I am a microwave, not your marriage counsellor.";

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LABEL, "utf8");
console.log(`Wrote ${LABEL.length} chars to ${join(dir, "entry.txt")}`);
