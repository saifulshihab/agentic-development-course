import assert from "node:assert/strict";
import { test } from "node:test";
import { callTools, fakeSend, say } from "../../src/fake.ts";
import type { ToolResult } from "../../src/claude.ts";
import type { Tool } from "./tools.ts";

const { runAgent } = (await import(`./${process.env.TARGET ?? "exercise"}.ts`)) as typeof import("./solution.ts");

const tool = (name: string, run: Tool["run"]): Tool => ({
  definition: { name, description: name, input_schema: { type: "object" } },
  run,
});
const double = tool("double", ({ n }) => String(n * 2));
const broken = tool("broken", () => {
  throw new Error("disk is full");
});

test("runs tools and returns the final answer", async () => {
  const { send, requests } = fakeSend(
    callTools({ id: "a", name: "double", input: { n: 2 } }, { id: "b", name: "double", input: { n: 5 } }),
    say("4 and 10"),
  );
  assert.equal(await runAgent("go", [double], send), "4 and 10");

  const results = requests[1].messages.at(-1)!.content as ToolResult[];
  assert.deepEqual(results.map((r) => [r.tool_use_id, r.content]), [["a", "4"], ["b", "10"]]);
});

for (const [title, name, message] of [
  ["reports a failing tool to Claude", "broken", /disk is full/],
  ["reports an unknown tool to Claude", "missing", /missing/],
] as const) {
  test(title, async () => {
    const { send, requests } = fakeSend(callTools({ id: "a", name, input: {} }), say("recovered"));
    assert.equal(await runAgent("go", [broken], send), "recovered");

    const [result] = requests[1].messages.at(-1)!.content as ToolResult[];
    assert.equal(result.is_error, true);
    assert.match(String(result.content), message);
  });
}

test("stops at the step limit", async () => {
  const again = () => callTools({ id: "a", name: "double", input: { n: 1 } });
  const { send, requests } = fakeSend(again(), again(), again(), again(), again());
  await assert.rejects(runAgent("go", [double], send, 3), /limit/i);
  assert.equal(requests.length, 3);
});
