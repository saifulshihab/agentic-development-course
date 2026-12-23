import assert from "node:assert/strict";
import { test } from "node:test";
import { lintSkill } from "../../.claude/skills/review-skill/scripts/lint-skill.ts";

const dir =
  process.env.TARGET === "solution"
    ? "lessons/02-first-skill/solution/explain-code"
    : ".claude/skills/explain-code";

test(`${dir} is a well-formed skill`, () => {
  assert.deepEqual(lintSkill(dir), []);
});
