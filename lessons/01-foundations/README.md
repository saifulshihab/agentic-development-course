# 1. Foundations

## What an agent is

A language model turns text into text. An **agent** is a model in a loop with
tools:

1. The model reads the conversation so far.
2. It either answers or asks for a tool, such as "read this file".
3. A program runs the tool and adds the result to the conversation.
4. Back to step 1, until the model answers.

Claude Code is such a program. In lesson 7 you will write one.

The model decides which step comes next. If *your code* decides, it is a
**workflow**. Workflows are cheaper and more predictable, so use an agent only
when you can't write the steps down in advance.

## Context is the budget

Everything the model knows about your task is in its **context window**: your
messages, the files it read, the output of every command. This explains most of
what you will see:

- It can't use what isn't there. Vague requests get guesses.
- Irrelevant text competes for attention. More context is not better context.
- Long sessions fill up with old output, and quality drops.

Most of the features in this course are ways to put the right text in front of
the model at the right time.

## Which tool for which problem

| You want | Use | In context |
|---|---|---|
| Facts that apply to every task here | `CLAUDE.md` | Always |
| Instructions for one kind of task | Skill | Description always, the rest when used |
| A noisy side task kept out of the way | Subagent | Only its final report |
| A rule that must hold every time | Hook | Nothing; it is code, not a request |
| Access to an outside system | MCP server | Tool names and descriptions |

The line people most often miss is between asking and enforcing. `CLAUDE.md` and
skills *ask*, and a model can overlook a request. Hooks *enforce*.

## Try it

In Claude Code, in this folder:

1. Run `/context` to see what fills the window before you have typed anything.
2. Ask `Is the code good?` and then, after `/clear`, ask
   `Does practice/cart.ts do what its comments say? Give an input that goes wrong for each problem.`
   Compare what each one reads and reports.
3. Run `/context` again.

## Exercise

Choose a tool for each of these, then open the answers.

1. Claude keeps using `npm` in a project that uses `pnpm`.
2. Release notes must follow a 40-line style guide.
3. Nobody may commit directly to `main`, ever.
4. Finding why a test fails means reading 5,000 lines of logs.
5. Claude should look up tickets in your issue tracker.
6. Convert 200 support emails to JSON with the same five fields.

<details>
<summary>Answers</summary>

1. `CLAUDE.md`. It is one line and applies to every task.
2. A skill. It is long and only matters for release notes.
3. A hook, backed by branch protection on the server. "Ever" rules out asking.
4. A subagent. You want the cause, not the logs.
5. An MCP server, or a skill that explains the tracker's command-line tool if it
   has one.
6. None. The steps are fixed, so write a script that makes one model call per
   email. That is a workflow.

</details>
