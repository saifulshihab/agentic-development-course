import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";

const hook = `lessons/05-hooks/${process.env.TARGET ?? "exercise"}.ts`;

function run(file: string, input: string) {
  return spawnSync(process.execPath, [file], { input, encoding: "utf8" });
}
const bash = (command: string) => JSON.stringify({ tool_name: "Bash", tool_input: { command } });

for (const command of ["git push --force", "git push -f", "git push origin main --force", "npm test && git push -f"]) {
  test(`blocks: ${command}`, () => {
    const result = run(hook, bash(command));
    assert.equal(result.status, 2, "exit code 2 is what blocks a tool call");
    assert.ok(result.stderr.trim(), "stderr is the reason Claude sees");
  });
}

for (const command of ["git push", "git push --force-with-lease", "npm test", "rm -f notes.txt"]) {
  test(`allows: ${command}`, () => {
    assert.equal(run(hook, bash(command)).status, 0);
  });
}

test("fails closed on unreadable input", () => {
  assert.equal(run(hook, "not json").status, 2, "an uncaught error exits 1, which does not block");
});

test("the example hook guards .env but not .env.example", () => {
  const example = ".claude/hooks/protect-secrets.ts";
  const read = (file_path: string) => run(example, JSON.stringify({ tool_input: { file_path } })).status;
  assert.equal(read("/repo/.env"), 2);
  assert.equal(read("/repo/.env.local"), 2);
  assert.equal(read("/repo/.env.example"), 0);
  assert.equal(read("/repo/README.md"), 0);
});
