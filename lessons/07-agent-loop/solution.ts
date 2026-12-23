import { type MessageParam, type Request, type Send, type ToolResult, type ToolUse, textOf } from "../../src/claude.ts";
import type { Tool } from "./tools.ts";

export async function runAgent(
  task: string,
  tools: Tool[],
  send: Send,
  maxSteps = 10,
  options: Pick<Request, "system"> = {},
): Promise<string> {
  const messages: MessageParam[] = [{ role: "user", content: task }];

  for (let step = 0; step < maxSteps; step++) {
    const response = await send({ ...options, messages, tools: tools.map((tool) => tool.definition) });
    if (response.stop_reason !== "tool_use") return textOf(response);
    messages.push({ role: "assistant", content: response.content });

    // One reply can hold several calls. Run them together, and answer them all
    // in a single message.
    const calls = response.content.filter((block) => block.type === "tool_use");
    const results = await Promise.all(calls.map((call) => runTool(call, tools)));
    messages.push({ role: "user", content: results });
  }
  throw new Error(`Stopped: reached the limit of ${maxSteps} steps`);
}

async function runTool(call: ToolUse, tools: Tool[]): Promise<ToolResult> {
  const result = { type: "tool_result" as const, tool_use_id: call.id };
  try {
    const tool = tools.find((tool) => tool.definition.name === call.name);
    if (!tool) throw new Error(`Unknown tool: ${call.name}`);
    return { ...result, content: await tool.run(call.input) };
  } catch (error) {
    return { ...result, content: (error as Error).message, is_error: true };
  }
}
