// npm run check 07              check your exercise for lesson 07
// npm run check 07 -- --solution  check the provided solution instead
// npm test                      check every solution
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "..");
const args = process.argv.slice(2);
const solution = args.includes("--solution");
const wanted = args.find((arg) => !arg.startsWith("--"))?.padStart(2, "0");

if (!wanted && !solution) {
  console.error("Which lesson? For example: npm run check 02");
  process.exit(1);
}

const lessons = readdirSync(join(root, "lessons")).filter((dir) => !wanted || dir.startsWith(`${wanted}-`));
const files = lessons.map((dir) => join(root, "lessons", dir, "check.test.ts")).filter((file) => existsSync(file));

if (files.length === 0) {
  console.log(lessons.length ? "This lesson has no automatic check; see its README." : `No lesson ${wanted}.`);
  process.exit(lessons.length ? 0 : 1);
}

const result = spawnSync(process.execPath, ["--test", "--test-reporter=spec", ...files], {
  cwd: root,
  stdio: "inherit",
  env: { ...process.env, TARGET: solution ? "solution" : "exercise" },
});
process.exit(result.status ?? 1);
