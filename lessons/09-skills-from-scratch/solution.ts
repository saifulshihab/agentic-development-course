import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { parseFrontmatter } from "../../src/frontmatter.ts";
import type { Tool } from "../07-agent-loop/tools.ts";

export interface Skill {
  name: string;
  description: string;
  body: string;
}

export function loadSkills(dir: string): Skill[] {
  return readdirSync(dir)
    .sort()
    .filter((name) => existsSync(join(dir, name, "SKILL.md")))
    .map((name) => ({ name, ...parseFrontmatter(readFileSync(join(dir, name, "SKILL.md"), "utf8")) }))
    .filter(({ data }) => data["disable-model-invocation"] !== true)
    .map(({ name, data, body }) => ({ name, description: String(data.description ?? ""), body }));
}

export function skillIndex(skills: Skill[]): string {
  return [
    "When a request matches one of these skills, call load_skill first and follow what it returns.",
    ...skills.map((skill) => `- ${skill.name}: ${skill.description}`),
  ].join("\n");
}

export function skillTool(skills: Skill[]): Tool {
  return {
    definition: {
      name: "load_skill",
      description: "Load the full instructions for one of the skills listed in the system prompt.",
      input_schema: {
        type: "object",
        properties: { name: { type: "string", description: "Skill name exactly as listed" } },
        required: ["name"],
      },
    },
    run: ({ name }) => {
      const skill = skills.find((skill) => skill.name === name);
      if (!skill) throw new Error(`No skill "${name}". Available: ${skills.map((s) => s.name).join(", ")}`);
      return skill.body;
    },
  };
}
