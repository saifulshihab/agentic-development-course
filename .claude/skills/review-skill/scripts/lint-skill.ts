// Structural checks for a skill directory.
// Usage: node lint-skill.ts <skill directory>
import { existsSync, readFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { parseFrontmatter } from "../../../../src/frontmatter.ts";

export function lintSkill(dir: string): string[] {
  const path = join(dir, "SKILL.md");
  if (!existsSync(path)) return [`${path} does not exist`];

  let parsed;
  try {
    parsed = parseFrontmatter(readFileSync(path, "utf8"));
  } catch (error) {
    return [`frontmatter: ${(error as Error).message}`];
  }

  const { data, body } = parsed;
  const problems: string[] = [];
  const description = String(data.description ?? "");
  const listing = description + String(data.when_to_use ?? "");

  if (data.name !== undefined && data.name !== basename(resolve(dir))) {
    problems.push(`name "${data.name}" differs from the directory name`);
  }
  if (!description) problems.push("description is missing, so Claude can't tell when to use this");
  if (listing.length > 1536) problems.push("description + when_to_use exceeds 1,536 characters and will be cut");
  if (!body.trim()) problems.push("the body is empty");
  if (body.split("\n").length > 500) problems.push("body is over 500 lines; move detail to linked files");

  for (const [, target] of body.matchAll(/\]\(([^)#]+)[^)]*\)/g)) {
    if (!/^[a-z]+:/i.test(target) && !existsSync(join(dir, target))) {
      problems.push(`linked file not found: ${target}`);
    }
  }
  return problems;
}

if (process.argv[1] === import.meta.filename) {
  const dir = process.argv[2];
  if (!dir) {
    console.error("Usage: node lint-skill.ts <skill directory>");
    process.exit(1);
  }
  const problems = lintSkill(dir);
  console.log(problems.length ? problems.map((p) => `- ${p}`).join("\n") : "No structural problems.");
  process.exitCode = problems.length ? 1 : 0;
}
