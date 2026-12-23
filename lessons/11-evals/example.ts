// Measures whether skill descriptions make the right skill fire.
// Run it: node lessons/11-evals/example.ts   (makes one API request per case)
import { type Send, send, textOf } from "../../src/claude.ts";
import { type Skill, loadSkills } from "../09-skills-from-scratch/solution.ts";
import { type Case, cases } from "./cases.ts";
import { type Outcome, score } from "./solution.ts";

export async function runEval(skills: Skill[], cases: Case[], send: Send): Promise<Outcome[]> {
  const names = [...skills.map((skill) => skill.name), "none"];
  const system =
    "You route requests in a coding assistant. Choose the skill whose description fits the request, " +
    "or none if no description fits.\n\n" +
    skills.map((skill) => `${skill.name}: ${skill.description}`).join("\n");

  return Promise.all(
    cases.map(async ({ request, expected }) => {
      const response = await send({
        system,
        messages: [{ role: "user", content: `<request>${request}</request>` }],
        output_config: {
          // Structured output: the reply is JSON that matches this schema.
          format: {
            type: "json_schema",
            schema: {
              type: "object",
              properties: { skill: { type: "string", enum: names } },
              required: ["skill"],
              additionalProperties: false,
            },
          },
        },
      });
      return { request, expected, actual: JSON.parse(textOf(response)).skill as string };
    }),
  );
}

if (process.argv[1] === import.meta.filename) {
  const skills = [
    ...loadSkills("lessons/02-first-skill/solution"),
    ...loadSkills("lessons/03-better-skills/solution"),
  ];
  const outcomes = await runEval(skills, cases, send);
  for (const { request, expected, actual } of outcomes) {
    if (expected !== actual) console.log(`MISS  "${request}"  expected ${expected}, got ${actual}`);
  }
  const { accuracy, skills: perSkill } = score(outcomes);
  console.log(`Accuracy: ${(accuracy * 100).toFixed(0)}% of ${outcomes.length} cases`);
  console.table(perSkill);
}
