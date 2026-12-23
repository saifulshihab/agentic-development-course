import { readFileSync } from "node:fs";

try {
  const event = JSON.parse(readFileSync(0, "utf8"));
  const command: string = event.tool_input.command;

  // Look at each command in a chain such as `npm test && git push -f`.
  const forced = command.split(/&&|\|\||[;|\n]/).some((part) => {
    const words = part.trim().split(/\s+/);
    return words[0] === "git" && words.includes("push") && (words.includes("--force") || words.includes("-f"));
  });

  if (forced) {
    console.error("Force pushes can destroy other people's commits. Use --force-with-lease instead.");
    process.exit(2);
  }
} catch (error) {
  console.error(`Could not read the hook input: ${error}`);
  process.exit(2);
}
