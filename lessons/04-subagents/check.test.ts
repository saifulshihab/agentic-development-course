import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { parseFrontmatter } from "../../src/frontmatter.ts";

const file =
  process.env.TARGET === "solution"
    ? "lessons/04-subagents/solution/doc-checker.md"
    : ".claude/agents/doc-checker.md";

test(`${file} defines a read-only subagent`, () => {
  const { data, body } = parseFrontmatter(readFileSync(file, "utf8"));
  assert.equal(data.name, "doc-checker");
  assert.ok(data.description, "description is required: it is how Claude decides to delegate");
  assert.ok(data.tools, "without a tools list, the subagent inherits every tool");
  assert.ok(body.trim(), "the body is the subagent's system prompt");

  const tools = Array.isArray(data.tools) ? data.tools : String(data.tools).split(",");
  const extra = tools.map((tool) => String(tool).trim()).filter((tool) => !["Read", "Grep", "Glob"].includes(tool));
  assert.deepEqual(extra, [], "a checker needs only Read, Grep and Glob");
});
