import assert from "node:assert/strict";
import { test } from "node:test";
import { fakeSend, say } from "../../src/fake.ts";
import { review } from "./example.ts";

const { refine } = (await import(`./${process.env.TARGET ?? "exercise"}.ts`)) as typeof import("./solution.ts");

test("stops at the first passing draft", async () => {
  const result = await refine(async () => "good", async () => ({ pass: true, feedback: "" }));
  assert.deepEqual(result, { draft: "good", passed: true, rounds: 1 });
});

test("passes the draft and feedback back to the writer", async () => {
  const seen: unknown[] = [];
  const result = await refine(
    async (previous) => {
      seen.push(previous);
      return previous ? "v2" : "v1";
    },
    async (draft) => ({ pass: draft === "v2", feedback: "too short" }),
  );
  assert.deepEqual(seen, [undefined, { draft: "v1", feedback: "too short" }]);
  assert.deepEqual(result, { draft: "v2", passed: true, rounds: 2 });
});

test("gives up after maxRounds and admits it did not pass", async () => {
  let writes = 0;
  const result = await refine(async () => `v${++writes}`, async () => ({ pass: false, feedback: "no" }), 3);
  assert.deepEqual(result, { draft: "v3", passed: false, rounds: 3 });
  assert.equal(writes, 3);
});

test("the example sends every report to the merge step", async () => {
  const { send, requests } = fakeSend(say("one"), say("two"), say("three"), say("merged"));
  assert.equal(await review("code", send), "merged");
  assert.match(String(requests[3].messages[0].content), /one[\s\S]*two[\s\S]*three/);
});
