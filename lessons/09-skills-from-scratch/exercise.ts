// Give your own agent skills.
//
// loadSkills(dir)   Read every <dir>/<name>/SKILL.md. Return each skill's name
//                   (the directory name), description and body. Leave out skills
//                   with `disable-model-invocation: true`, and folders without
//                   a SKILL.md.
// skillIndex(skills) The text for the system prompt: one line per skill with
//                   its name and description, and not its body.
// skillTool(skills) A tool named `load_skill` that takes { name } and returns
//                   that skill's body. An unknown name throws an Error listing
//                   the valid names.
import type { Tool } from "../07-agent-loop/tools.ts";

export interface Skill {
  name: string;
  description: string;
  body: string;
}

export function loadSkills(dir: string): Skill[] {
  // parseFrontmatter in src/frontmatter.ts splits a SKILL.md for you.
  throw new Error("TODO");
}

export function skillIndex(skills: Skill[]): string {
  throw new Error("TODO");
}

export function skillTool(skills: Skill[]): Tool {
  throw new Error("TODO");
}
