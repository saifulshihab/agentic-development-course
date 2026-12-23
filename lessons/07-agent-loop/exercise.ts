// The loop from example.ts works until something goes wrong. Make it robust:
//
// 1. If a tool throws, send the error message back as a tool_result with
//    `is_error: true` so Claude can react, instead of crashing.
// 2. If Claude asks for a tool that doesn't exist, do the same.
// 3. Stop after `maxSteps` requests by throwing an Error that mentions the limit.
import { type MessageParam, type Send, type ToolResult, textOf } from "../../src/claude.ts";
import type { Tool } from "./tools.ts";

export async function runAgent(task: string, tools: Tool[], send: Send, maxSteps = 10): Promise<string> {
  const messages: MessageParam[] = [{ role: "user", content: task }];

  while (true) {
    const response = await send({ messages, tools: tools.map((tool) => tool.definition) });
    if (response.stop_reason !== "tool_use") return textOf(response);
    messages.push({ role: "assistant", content: response.content });

    const results: ToolResult[] = [];
    for (const block of response.content) {
      if (block.type !== "tool_use") continue;
      const tool = tools.find((tool) => tool.definition.name === block.name)!;
      results.push({ type: "tool_result", tool_use_id: block.id, content: await tool.run(block.input) });
    }
    messages.push({ role: "user", content: results });
  }
}
