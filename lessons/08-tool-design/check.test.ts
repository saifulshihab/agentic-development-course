import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, test } from "node:test";

const { readFileTool } = (await import(`./${process.env.TARGET ?? "exercise"}.ts`)) as typeof import("./solution.ts");

const dir = mkdtempSync(join(tmpdir(), "tool-"));
const root = join(dir, "public");
mkdirSync(root);
mkdirSync(join(dir, "public-not"));
writeFileSync(join(dir, "secret.txt"), "secret");
writeFileSync(join(dir, "public-not", "secret.txt"), "secret");
writeFileSync(join(root, "notes.txt"), "hello");
writeFileSync(join(root, "long.txt"), "x".repeat(500));
symlinkSync(join(dir, "secret.txt"), join(root, "link.txt"));
after(() => rmSync(dir, { recursive: true }));

test("reads a file inside the root", () => {
  assert.equal(readFileTool(root, "notes.txt"), "hello");
});

for (const path of ["../secret.txt", "../public-not/secret.txt", join(dir, "secret.txt"), "link.txt"]) {
  test(`refuses ${path.replace(dir, "<absolute>")}`, () => {
    assert.throws(() => readFileTool(root, path), /outside/);
  });
}

test("a missing file lists what is available", () => {
  assert.throws(() => readFileTool(root, "note.txt"), /notes\.txt/);
});

test("long output is truncated and says so", () => {
  const output = readFileTool(root, "long.txt", 100);
  assert.ok(output.startsWith("x".repeat(100)) && !output.includes("x".repeat(101)));
  assert.match(output, /truncated/);
  assert.match(output, /500/);
});
