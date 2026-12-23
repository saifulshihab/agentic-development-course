// An MCP server that tracks your progress. .mcp.json starts it for Claude Code.
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { readProgress, saveDone } from "./progress.ts";

const text = (value: string) => ({ content: [{ type: "text" as const, text: value }] });

export function createServer(file?: string): McpServer {
  const server = new McpServer({ name: "progress", version: "1.0.0" });

  server.registerTool(
    "list_lessons",
    { description: "List every lesson in this course and whether the learner has completed it." },
    async () => {
      const { lessons, done } = readProgress(file);
      return text(lessons.map((lesson) => `${done.includes(lesson) ? "[x]" : "[ ]"} ${lesson}`).join("\n"));
    },
  );

  server.registerTool(
    "complete_lesson",
    {
      description: "Mark a lesson as completed. Use only when the learner says they have finished it.",
      inputSchema: { lesson: z.string().describe("Full lesson name, for example 06-mcp") },
    },
    async ({ lesson }) => {
      const { lessons, done } = readProgress(file);
      if (!lessons.includes(lesson)) {
        // The error names the valid values, so Claude can correct itself.
        return { ...text(`No lesson "${lesson}". Lessons: ${lessons.join(", ")}`), isError: true };
      }
      saveDone([...new Set([...done, lesson])], file);
      return text(`Marked ${lesson} as completed.`);
    },
  );

  return server;
}

if (process.argv[1] === import.meta.filename) {
  // stdout carries the protocol. Log with console.error, never console.log.
  await createServer().connect(new StdioServerTransport());
}
