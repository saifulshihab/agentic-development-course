# 9. Skills from scratch

In lesson 2 you learned that Claude sees descriptions first and bodies on demand.
Now you will build that, and find it is not magic:

1. Read each `SKILL.md`, and put the names and descriptions in the system prompt.
2. Add a `load_skill` tool that returns a body.
3. Let the model decide when to call it.

That is all progressive disclosure is: **a short index, and a tool to fetch the
rest.** The same idea works for documentation, database schemas, or hundreds of
tools. Whenever something is too big for the prompt, ask what its index is.

## Exercise

Complete the three functions in [exercise.ts](exercise.ts) and run
`npm run check 09`.

Respect `disable-model-invocation`. Someone who marks a deploy skill that way is
relying on the model never seeing it.

## Try it

[example.ts](example.ts) gives your lesson 7 agent the `explain-code` skill you
met in lesson 2, unchanged:

```sh
node lessons/09-skills-from-scratch/example.ts   # billed
node lessons/09-skills-from-scratch/example.ts "How many files are in practice?"
```

The first request should load the skill and the second shouldn't. Change the
import to use your own version from `exercise.ts`.

## Think about it

- The index is sent with every request. What does your hundredth skill cost?
- What would you add so that a skill can include reference files, as in lesson 3?
  You already have a safe way to read them from lesson 8.

The API also has [built-in support for skills](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview),
which run in a container that Anthropic hosts.
