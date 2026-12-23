// The same agent, with the SDK's tool runner supplying the loop.
// Run it: node lessons/08-tool-design/example.ts
import Anthropic from "@anthropic-ai/sdk";
import { betaZodTool } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import { MODEL, textOf } from "../../src/claude.ts";
import { subtotal } from "../../practice/cart.ts";

const priceCart = betaZodTool({
  name: "price_cart",
  description:
    "Calculate a cart's subtotal, before discounts and shipping. " +
    "Use this for any total instead of adding prices yourself.",
  inputSchema: z.object({
    items: z.array(
      z.object({
        name: z.string(),
        price: z.number().nonnegative().describe("Price of one unit"),
        quantity: z.number().int().positive(),
      }),
    ),
  }),
  // subtotal() has a planted bug and throws. Watch how Claude handles the error.
  run: async ({ items }) => String(subtotal(items)),
});

const answer = await new Anthropic().beta.messages.toolRunner({
  model: MODEL,
  max_tokens: 16000,
  max_iterations: 5,
  betas: ["server-side-fallback-2026-07-01"],
  fallbacks: "default",
  tools: [priceCart],
  messages: [{ role: "user", content: "What do 3 mugs at 8.50 and 2 posters at 12 cost?" }],
});
console.log(textOf(answer));
