// Your agent from lesson 07, using a skill written for Claude Code.
// Run it: node lessons/09-skills-from-scratch/example.ts
import { send } from "../../src/claude.ts";
import { runAgent } from "../07-agent-loop/solution.ts";
import { listFiles, readFile } from "../07-agent-loop/tools.ts";
import { loadSkills, skillIndex, skillTool } from "./solution.ts";

const skills = loadSkills("lessons/02-first-skill/solution");
const task = process.argv[2] ?? "Walk me through cart.ts in the practice folder";

const tools = [listFiles, readFile, skillTool(skills)].map((tool) => ({
  ...tool,
  run: (input: unknown) => {
    console.error(`-> ${tool.definition.name}(${JSON.stringify(input)})`);
    return tool.run(input);
  },
}));

console.log(await runAgent(task, tools, send, 10, { system: skillIndex(skills) }));
