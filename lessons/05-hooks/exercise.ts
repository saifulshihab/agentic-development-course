// PreToolUse hook for Bash: block force pushes.
//
// Block:  git push --force, git push -f, git push origin main --force
// Allow:  git push, git push --force-with-lease, npm test
//
// Use .claude/hooks/protect-secrets.ts as a model.
import { readFileSync } from "node:fs";

const event = JSON.parse(readFileSync(0, "utf8"));
const command: string = event.tool_input.command;

// TODO: if `command` is a force push, explain why on stderr and exit with 2.
