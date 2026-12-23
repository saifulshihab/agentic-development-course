export interface Case {
  request: string;
  /** The skill that should fire, or "none". */
  expected: string;
}

// Near misses matter most: without them, a skill that always fires looks perfect.
export const cases: Case[] = [
  { request: "How does the checkout function work?", expected: "explain-code" },
  { request: "Walk me through src/fake.ts", expected: "explain-code" },
  { request: "I'm new here, what is lint-skill.ts for?", expected: "explain-code" },
  { request: "Is the pricing code in practice/ right?", expected: "practice-review" },
  { request: "Audit practice/cart.ts", expected: "practice-review" },
  { request: "Check the cart's shipping threshold against our rules", expected: "practice-review" },
  { request: "Rename subtotal to cartTotal", expected: "none" },
  { request: "Review the SKILL.md I just wrote", expected: "none" },
  { request: "What's a good name for a coffee shop?", expected: "none" },
  { request: "Explain what an MCP server is", expected: "none" },
];
