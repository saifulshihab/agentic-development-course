// PreToolUse hook: stops Claude's file tools from touching .env files.
// Exit 0 = no opinion, carry on. Exit 2 = block, and stderr tells Claude why.
import { readFileSync } from "node:fs";
import { basename } from "node:path";

try {
  const event = JSON.parse(readFileSync(0, "utf8"));
  const file = basename(event.tool_input?.file_path ?? "");
  if (/^\.env(\..+)?$/.test(file) && file !== ".env.example") {
    console.error(`${file} may contain secrets. Ask the user for the setting's name instead.`);
    process.exit(2);
  }
} catch (error) {
  // A guard that can't read its input should block, not wave things through.
  console.error(`protect-secrets could not read the hook input: ${error}`);
  process.exit(2);
}
