# 7. The agent loop

Part 2 opens the box. An agent is about twenty lines of code, and once you have
written them, products like Claude Code stop being mysterious.

Read [example.ts](example.ts) first. Four things to notice:

1. **The API has no memory.** Every request sends the whole conversation, so each
   step costs more than the last. That is why context matters.
2. **The model never runs anything.** It returns a request to use a tool, and
   your code decides what to do about it. Every safety measure lives there.
3. **`stop_reason` drives the loop.** `tool_use` means run the tools and go
   again. `end_turn` means finished. Others, such as `max_tokens` and `refusal`,
   mean the reply is incomplete, so don't treat it as an answer.
4. **Every request for a tool needs a result** with the same id, and all the
   results for one reply go back in one message.

## Try it

This calls the API and is billed. From the repo root:

```sh
node lessons/07-agent-loop/example.ts
node lessons/07-agent-loop/example.ts "Which file in practice is the longest?"
```

The steps are printed as they happen. Then ask it to read a file that isn't
there, and watch it crash. The exercise fixes that.

## Exercise

Make the loop in [exercise.ts](exercise.ts) robust: report failing and unknown
tools to the model, and stop after a set number of steps. Check it with
`npm run check 07`, which uses a scripted fake model and costs nothing.

## Think about it

- When a tool fails, why tell the model instead of throwing?
- What could a step limit miss? Think about cost and time.
- Which tools would you want a person to approve, and where in the loop would
  that check go?

Reference: [Tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)
