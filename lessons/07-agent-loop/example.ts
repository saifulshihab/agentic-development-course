// The smallest useful agent: a model, some tools and a loop.
// Run it: node lessons/07-agent-loop/example.ts
import { type MessageParam, type Send, type ToolResult, send, textOf } from "../../src/claude.ts";
import { type Tool, listFiles, readFile } from "./tools.ts";

export async function runAgent(task: string, tools: Tool[], send: Send): Promise<string> {
  const messages: MessageParam[] = [{ role: "user", content: task }];

  while (true) {
    // The API remembers nothing, so every request carries the whole history.
    const response = await send({ messages, tools: tools.map((tool) => tool.definition) });
    if (response.stop_reason !== "tool_use") return textOf(response);

    // Keep the entire reply, not just its text: the next request needs it.
    messages.push({ role: "assistant", content: response.content });

    const results: ToolResult[] = [];
    for (const block of response.content) {
      if (block.type !== "tool_use") continue;
      console.error(`-> ${block.name}(${JSON.stringify(block.input)})`);
      const tool = tools.find((tool) => tool.definition.name === block.name)!;
      results.push({ type: "tool_result", tool_use_id: block.id, content: await tool.run(block.input) });
    }
    messages.push({ role: "user", content: results });
  }
}

if (process.argv[1] === import.meta.filename) {
  const task = process.argv[2] ?? "What does the code in the practice folder do, and does it look correct?";
  console.log(await runAgent(task, [listFiles, readFile], send));
}
