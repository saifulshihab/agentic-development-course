# 6. MCP

The **Model Context Protocol** is a standard way to give an agent tools. You
write a server once, and any program that speaks MCP can use it.

This repo includes one. [example.ts](example.ts) tracks your progress through
the course, and [.mcp.json](../../.mcp.json) tells Claude Code how to start it.
Claude Code runs the server, asks for its tools, and shows them to the model as
`mcp__progress__list_lessons` and so on.

## Do you need a server?

| Situation | Use |
|---|---|
| A command-line tool already does it | A skill that explains the tool |
| You need sign-in, shared state, or typed inputs | An MCP server |
| Several programs or people need it | An MCP server |

## What makes a server good

- **Descriptions are prompts.** Say when to use each tool, not only what it does.
- **Tools match tasks, not endpoints.** `next_lesson` beats making the model
  fetch everything and work it out.
- **Errors teach.** "No lesson 6. Lessons: 01-foundations, ..." lets the model
  fix its own mistake. "Invalid input" does not.
- **Results are short.** They all go into the context window.

Two warnings. With this kind of server, standard output carries the protocol, so
a stray `console.log` breaks it; log with `console.error`. And whatever a server
returns is read by the model, so text from strangers, such as issue comments,
can contain instructions aimed at your agent. Connect servers you trust, and
think about what else the agent can do while it reads that text.

## Try it

1. Run `/mcp` and check that `progress` is connected.
2. Say "I've finished lesson 1". Which tool ran, and with what input?
3. Say "I've finished lesson 99" and watch how it recovers.

## Exercise

Add a `next_lesson` tool in [exercise.ts](exercise.ts).

1. Make `npm run check 06` pass.
2. Point `.mcp.json` at `lessons/06-mcp/exercise.ts` and restart Claude Code.
3. Ask "What should I study next?" If it calls `list_lessons` instead, improve
   your description.

Reference: [MCP in Claude Code](https://code.claude.com/docs/en/mcp) ·
[Protocol documentation](https://modelcontextprotocol.io)
