import { readFileSync, readdirSync } from "node:fs";
import type { BetaTool } from "@anthropic-ai/sdk/resources/beta/messages";

/** A tool is a description for the model plus a function for you. */
export interface Tool {
  definition: BetaTool;
  run: (input: any) => string | Promise<string>;
}

export const listFiles: Tool = {
  definition: {
    name: "list_files",
    description: "List the files in the practice folder.",
    input_schema: { type: "object", properties: {} },
  },
  run: () => readdirSync("practice").join("\n"),
};

// This trusts whatever path the model sends. Lesson 08 fixes that.
export const readFile: Tool = {
  definition: {
    name: "read_file",
    description: "Read a file in the practice folder.",
    input_schema: {
      type: "object",
      properties: { name: { type: "string", description: "File name from list_files" } },
      required: ["name"],
    },
  },
  run: ({ name }) => readFileSync(`practice/${name}`, "utf8"),
};
