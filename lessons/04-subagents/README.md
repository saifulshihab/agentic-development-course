# 4. Subagents

A **subagent** is a second agent with its own context window. It gets a task,
works alone and returns one report. You define one in `.claude/agents/<name>.md`:

```markdown
---
name: bug-finder
description: When to delegate to it.
tools: Read, Grep, Glob
---

Its system prompt.
```

## What it buys you

- **A clean main context.** It can read fifty files and return five lines.
- **An independent view.** It hasn't seen your reasoning, so it won't repeat your
  assumptions.
- **Limits.** A reviewer without `Edit` cannot change your code.
- **Parallel work**, when the parts don't depend on each other.

## What it costs

It starts from nothing. It doesn't see your conversation or the files Claude has
already read, only the message Claude writes when delegating, plus the project's
`CLAUDE.md`. You see its report, not how it got there. Its tokens cost the same
as yours.

| Delegate | Keep in the main conversation |
|---|---|
| Searching widely for one fact | A small edit in a known place |
| Reading long logs or test output | Work you want to steer as it goes |
| A second opinion on finished work | Steps that build on each other |

## Skill or subagent?

A skill adds *instructions* to the current conversation. A subagent moves the
*work* to another one. If the work needs what you have been discussing, use a
skill. If only the result matters, use a subagent. They combine, too: a skill
with `context: fork` runs in a subagent, and a subagent can preload skills with
its `skills` field.

## Try it

1. Ask `Use the bug-finder subagent on practice/`. Compare what it reports with
   the bugs you know from lesson 3.
2. Run `/context` before and after. How much did its reading cost you?
3. Look at [bug-finder.md](../../.claude/agents/bug-finder.md). It must name an
   input that goes wrong for every bug. Remove that rule, run it again and see
   what happens to the quality of the report. Then put it back.

## Exercise

Create `.claude/agents/doc-checker.md`, a subagent that checks whether the claims
in a document (commands, paths, behaviour) are true of this repo.

- Give it only the tools it needs.
- Say exactly what the report should contain. It is all you get back.

Run `npm run check 04`, then test it: add a false claim to a copy of the README
and ask for a check. Did it find yours? Did it invent others?

Reference: [Subagents](https://code.claude.com/docs/en/sub-agents)
