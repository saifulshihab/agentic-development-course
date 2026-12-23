// Plain functions behind the MCP server. Nothing here knows about MCP.
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "../..");

export interface Progress {
  lessons: string[];
  done: string[];
}

export function readProgress(file = join(root, "progress.json")): Progress {
  return {
    lessons: readdirSync(join(root, "lessons")).sort(),
    done: existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : [],
  };
}

export function saveDone(done: string[], file = join(root, "progress.json")): void {
  writeFileSync(file, JSON.stringify([...done].sort(), null, 2) + "\n");
}
