import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { createServer as createBaseServer } from "./example.ts";
import { readProgress } from "./progress.ts";

export function createServer(file?: string): McpServer {
  const server = createBaseServer(file);
  server.registerTool(
    "next_lesson",
    { description: "Get the next lesson to study. Use when the learner asks what to do next or where they left off." },
    async () => {
      const { lessons, done } = readProgress(file);
      const next = lessons.find((lesson) => !done.includes(lesson));
      return { content: [{ type: "text", text: next ?? "You have completed all the lessons." }] };
    },
  );
  return server;
}

if (process.argv[1] === import.meta.filename) {
  await createServer().connect(new StdioServerTransport());
}
