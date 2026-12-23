import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { lintSkill } from "../../.claude/skills/review-skill/scripts/lint-skill.ts";

const dir =
  process.env.TARGET === "solution"
    ? "lessons/03-better-skills/solution/practice-review"
    : ".claude/skills/practice-review";

test(`${dir} is a well-formed skill`, () => {
  assert.deepEqual(lintSkill(dir), []);
});

test("it links to a supporting file", () => {
  const text = readFileSync(join(dir, "SKILL.md"), "utf8");
  assert.match(text, /\]\((?!https?:)[^)]+\)/, "move the pricing rules to their own file and link to it");
});
