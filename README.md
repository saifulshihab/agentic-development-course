# Agentic Development Course

A hands-on course in AI skills and agents, from your first skill to multi-agent
systems you can measure. Each lesson has a short explanation, a working example,
an exercise, and usually a check that tells you whether you got it.

## Take the course

You need Git, Node 22.18 or later and [Claude Code](https://code.claude.com/docs).

```sh
git clone https://github.com/saifulshihab/agentic-development-course.git
cd agentic-development-course
git switch -c learning   # your own branch, so main stays clean
npm install
claude                   # open Claude Code here, and approve the `progress` MCP server
```

Then open [lesson 1](lessons/01-foundations/README.md) and take the lessons in
order. Each one builds on those before it.

Do all your work on the `learning` branch, and commit after each lesson. You
don't need to push it. To get course updates later, commit your work, then run:

```sh
git switch main && git pull
git switch learning && git merge main
```

### What it costs

Lessons 1–6 need nothing beyond Claude Code. In lessons 7–11 the exercises are
checked offline with a scripted fake model. Running the *examples* there calls
the Claude API, which is billed to a Claude Console organization and needs
credentials:

```sh
ant auth login   # or set ANTHROPIC_API_KEY, ant CLI: https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart
```

## Lessons

| | Lesson | You will be able to |
|---|---|---|
| | **Part 1: Use agents well** | |
| 1 | [Foundations](lessons/01-foundations/README.md) | Say what an agent is, and pick the right tool for a problem |
| 2 | [Your first skill](lessons/02-first-skill/README.md) | Write a skill that Claude finds and follows |
| 3 | [Better skills](lessons/03-better-skills/README.md) | Fix triggering, and split detail into files and scripts |
| 4 | [Subagents](lessons/04-subagents/README.md) | Delegate work, and know when not to |
| 5 | [Hooks](lessons/05-hooks/README.md) | Enforce rules that must hold every time |
| 6 | [MCP](lessons/06-mcp/README.md) | Connect Claude to your own tools and data |
| | **Part 2: Build agents** | |
| 7 | [The agent loop](lessons/07-agent-loop/README.md) | Write an agent from scratch |
| 8 | [Tool design](lessons/08-tool-design/README.md) | Build tools that are safe and easy for a model to use |
| 9 | [Skills from scratch](lessons/09-skills-from-scratch/README.md) | Implement skills in your own agent |
| 10 | [Multi-agent patterns](lessons/10-multi-agent/README.md) | Combine agents, and tell when one is enough |
| 11 | [Evals](lessons/11-evals/README.md) | Measure whether a change helped |
| 12 | [Capstone](lessons/12-capstone/README.md) | Design, build and evaluate your own |

## How to work through a lesson

1. Read the lesson's README and try its example.
2. Do the exercise, then check it: `npm run check 02`.
3. Compare with the solution in the same folder. Yours may be better.
4. In Claude Code, run `/quiz-me 2`, then say "I've finished lesson 2" to record
   your progress.

Do the exercises by hand the first time. If you ask Claude for help, ask for a
hint; `CLAUDE.md` tells it to coach you instead of handing over the answer.

## Layout

| Path | Contents |
|---|---|
| `lessons/` | The course |
| `.claude/` | Working skills, a subagent and a hook, which are also the examples for lessons 2–5 |
| `practice/` | Code with deliberate bugs, for reviewers to find |
| `src/` | Shared helpers: the API call, the fake model, the frontmatter parser |

`npm test` checks every solution, and `npm run typecheck` checks the types.
