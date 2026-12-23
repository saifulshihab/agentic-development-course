import assert from "node:assert/strict";
import { test } from "node:test";
import { fakeSend, say } from "../../src/fake.ts";
import { runEval } from "./example.ts";

const { score } = (await import(`./${process.env.TARGET ?? "exercise"}.ts`)) as typeof import("./solution.ts");

const outcome = (expected: string, actual: string) => ({ request: "", expected, actual });

test("separates missed skills from false fires", () => {
  const result = score([
    outcome("explain", "explain"),
    outcome("explain", "none"),
    outcome("explain", "review"),
    outcome("none", "review"),
    outcome("none", "none"),
  ]);
  assert.equal(result.accuracy, 2 / 5);
  assert.deepEqual(result.skills, {
    explain: { missed: 2, falseFires: 0 },
    review: { missed: 0, falseFires: 2 },
  });
});

test("a skill with no mistakes is still listed", () => {
  assert.deepEqual(score([outcome("explain", "explain")]).skills, { explain: { missed: 0, falseFires: 0 } });
});

test("the example records what the model chose", async () => {
  const skills = [{ name: "brew", description: "Make coffee", body: "" }];
  const { send } = fakeSend(say('{"skill":"brew"}'));
  const outcomes = await runEval(skills, [{ request: "I'm tired", expected: "none" }], send);
  assert.deepEqual(outcomes, [{ request: "I'm tired", expected: "none", actual: "brew" }]);
});
