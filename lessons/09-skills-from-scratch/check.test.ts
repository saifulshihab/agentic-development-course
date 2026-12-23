import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, test } from "node:test";

const { loadSkills, skillIndex, skillTool } = (await import(
  `./${process.env.TARGET ?? "exercise"}.ts`
)) as typeof import("./solution.ts");

const dir = mkdtempSync(join(tmpdir(), "skills-"));
after(() => rmSync(dir, { recursive: true }));
const add = (name: string, text: string) => {
  mkdirSync(join(dir, name));
  writeFileSync(join(dir, name, "SKILL.md"), text);
};
add("brew", "---\ndescription: Make coffee. Use when someone is tired.\n---\nGrind the beans.\n");
add("tidy", "---\ndescription: Tidy the desk.\n---\nStack the papers.\n");
add("deploy", "---\ndescription: Ship it.\ndisable-model-invocation: true\n---\nPush the button.\n");
mkdirSync(join(dir, "empty"));

test("loads skills the model may use", () => {
  const skills = loadSkills(dir);
  assert.deepEqual(skills.map((skill) => skill.name).sort(), ["brew", "tidy"]);
});

test("the index has descriptions but not bodies", () => {
  const index = skillIndex(loadSkills(dir));
  assert.match(index, /brew.*Make coffee/);
  assert.doesNotMatch(index, /Grind the beans/);
});

test("load_skill returns the body on demand", async () => {
  const tool = skillTool(loadSkills(dir));
  assert.equal(tool.definition.name, "load_skill");
  assert.match(await tool.run({ name: "brew" }), /Grind the beans/);
});

test("an unknown skill lists the valid names", async () => {
  const tool = skillTool(loadSkills(dir));
  await assert.rejects(async () => tool.run({ name: "brw" }), /brew/);
});
