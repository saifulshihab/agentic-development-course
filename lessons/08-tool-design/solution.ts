import { existsSync, readFileSync, readdirSync, realpathSync } from "node:fs";
import { isAbsolute, relative, resolve, sep } from "node:path";

export function readFileTool(root: string, path: string, maxChars = 10_000): string {
  const base = realpathSync(root);
  const target = resolve(base, path);
  assertInside(base, target, path);
  if (!existsSync(target)) {
    throw new Error(`No file "${path}". Available: ${readdirSync(base).join(", ")}`);
  }
  // Check again with symlinks resolved: a link inside root can point anywhere.
  const real = realpathSync(target);
  assertInside(base, real, path);

  const text = readFileSync(real, "utf8");
  if (text.length <= maxChars) return text;
  return `${text.slice(0, maxChars)}\n[truncated: showing ${maxChars} of ${text.length} characters]`;
}

function assertInside(base: string, target: string, path: string): void {
  const rel = relative(base, target);
  if (rel === ".." || rel.startsWith(`..${sep}`) || isAbsolute(rel)) {
    throw new Error(`"${path}" is outside the folder this tool can read`);
  }
}
