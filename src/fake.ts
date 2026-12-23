// A scripted stand-in for the API, used by the exercise checks.
import type { Message, Request, Send } from "./claude.ts";

export function reply(content: unknown[], stop_reason: string): Message {
  return { role: "assistant", content, stop_reason } as unknown as Message;
}

export const say = (text: string) => reply([{ type: "text", text }], "end_turn");

export const callTools = (...calls: { id: string; name: string; input: unknown }[]) =>
  reply(calls.map((call) => ({ type: "tool_use", ...call })), "tool_use");

/** Returns the given replies in order and records every request it received. */
export function fakeSend(...replies: Message[]): { send: Send; requests: Request[] } {
  const requests: Request[] = [];
  const send: Send = async (request) => {
    requests.push(structuredClone(request));
    const next = replies.shift();
    if (!next) throw new Error("The agent made more requests than the test expected");
    return next;
  };
  return { send, requests };
}
