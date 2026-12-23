// Three reviewers in parallel, then one call to merge their findings.
// Run it: node lessons/10-multi-agent/example.ts   (makes four API requests)
import { readFileSync } from "node:fs";
import { type Send, send, textOf } from "../../src/claude.ts";

const LENSES = {
  boundaries: "Check boundary values only: empty input, first and last elements, exact thresholds.",
  units: "Check units and arithmetic only: percentages against amounts, order of operations.",
  callers: "Check only how the functions call each other: is each argument what the callee documents?",
};

export async function review(code: string, send: Send): Promise<string> {
  const reports = await Promise.all(
    Object.entries(LENSES).map(async ([name, lens]) => {
      const response = await send({
        // Each reviewer starts fresh, so its prompt must carry all it needs.
        system: `You review code for bugs. ${lens} For each bug, give an input, the wrong result and the right one.`,
        messages: [{ role: "user", content: code }],
      });
      return `<report reviewer="${name}">\n${textOf(response)}\n</report>`;
    }),
  );

  const merged = await send({
    system:
      "Merge these code review reports. Combine duplicates, check each claim against the code, " +
      "drop any that are wrong, and list what remains with the most serious first.",
    messages: [{ role: "user", content: `<code>\n${code}\n</code>\n\n${reports.join("\n\n")}` }],
  });
  return textOf(merged);
}

if (process.argv[1] === import.meta.filename) {
  console.log(await review(readFileSync("practice/cart.ts", "utf8"), send));
}
