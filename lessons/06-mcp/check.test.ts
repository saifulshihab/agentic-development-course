import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, before, test } from "node:test";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { readProgress, saveDone } from "./progress.ts";

const { createServer } = (await import(`./${process.env.TARGET ?? "exercise"}.ts`)) as typeof import("./solution.ts");

const dir = mkdtempSync(join(tmpdir(), "progress-"));
const file = join(dir, "progress.json");
const client = new Client({ name: "check", version: "1.0.0" });
const server = createServer(file);

before(async () => {
  const [a, b] = InMemoryTransport.createLinkedPair();
  await Promise.all([server.connect(a), client.connect(b)]);
});
after(async () => {
  await client.close();
  rmSync(dir, { recursive: true });
});

async function call(name: string, args = {}) {
  const result = await client.callTool({ name, arguments: args });
  return { isError: result.isError, text: (result.content as { text: string }[])[0].text };
}

test("complete_lesson rejects unknown lessons and names the valid ones", async () => {
  const result = await call("complete_lesson", { lesson: "99-nope" });
  assert.equal(result.isError, true);
  assert.match(result.text, /06-mcp/);
});

test("next_lesson is listed with a description", async () => {
  const { tools } = await client.listTools();
  assert.ok(tools.find((tool) => tool.name === "next_lesson")?.description);
});

test("next_lesson follows progress", async () => {
  assert.match((await call("next_lesson")).text, /01-foundations/);
  await call("complete_lesson", { lesson: "01-foundations" });
  assert.match((await call("next_lesson")).text, /02-first-skill/);
});

test("next_lesson says when everything is done", async () => {
  saveDone(readProgress(file).lessons, file);
  assert.match((await call("next_lesson")).text, /\ball\b/i);
});
