// Add a `next_lesson` tool to the progress server.
//
// It takes no input and returns the name of the first lesson that isn't done.
// When every lesson is done, it says so in a sentence containing "all".
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { createServer as createBaseServer } from "./example.ts";
import { readProgress } from "./progress.ts";

export function createServer(file?: string): McpServer {
  const server = createBaseServer(file);
  // TODO: register next_lesson here. readProgress(file) has what you need.
  return server;
}

if (process.argv[1] === import.meta.filename) {
  await createServer().connect(new StdioServerTransport());
}
