// The one place this project talks to the Claude API.
//
// Lessons take a `Send` function as an argument instead of importing a client.
// Tests pass a scripted fake, so exercises can be checked without credentials.
import Anthropic from "@anthropic-ai/sdk";

/** Change the model for every lesson here. */
export const MODEL = "claude-opus-5-6";

export type Message = Anthropic.Beta.BetaMessage;
export type MessageParam = Anthropic.Beta.BetaMessageParam;
export type ToolUse = Anthropic.Beta.BetaToolUseBlock;
export type ToolResult = Anthropic.Beta.BetaToolResultBlockParam;
export type Request = Omit<Anthropic.Beta.MessageCreateParamsNonStreaming, "model" | "max_tokens">;
export type Send = (request: Request) => Promise<Message>;

let client: Anthropic | undefined;

export const send: Send = (request) => {
  client ??= new Anthropic();
  return client.beta.messages.create({
    model: MODEL,
    max_tokens: 16000,
    // If a safety classifier declines a request, let the API retry it on
    // another model. Claude Haiku doesn't support this; remove both lines there.
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    ...request,
  });
};

/** The text of a finished reply. Throws if the reply was cut short. */
export function textOf(message: Message): string {
  if (message.stop_reason !== "end_turn") {
    throw new Error(`Claude stopped early: ${message.stop_reason}`);
  }
  return message.content
    .filter((block) => block.type === "text")
    .map((block) => block.text)
    .join("");
}
