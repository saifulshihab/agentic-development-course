# 2. Your first skill

A **skill** is a folder with a `SKILL.md`: instructions Claude loads when they
are relevant. If you keep pasting the same prompt, it should be a skill.

```markdown
---
name: explain-code
description: What it does, and when to use it.
---

The instructions.
```

Skills live in `.claude/skills/<name>/` for one project, or
`~/.claude/skills/<name>/` for all of yours.

## How loading works

1. At the start, Claude sees only each skill's name and **description**.
2. When a request fits a description, or you type `/name`, the **body** loads.
3. Files the body links to load only if Claude opens them.

This is called *progressive disclosure*. It is why you can have many skills
without filling the context window. It also means the description does all the
work of getting a skill used: Claude can't be persuaded by a body it hasn't read.

## Writing the body

Claude already knows how to code and write, so spend your words on what it
couldn't guess:

| Weak | Strong |
|---|---|
| Write a clear explanation. | Open with one sentence: what it is for, from the caller's point of view. |
| Be thorough. | Trace one concrete input through to its output. |
| Follow best practices. | *Delete it.* |

Say what finished looks like, and give the reason for any rule that seems odd.

## Try it

Read [quiz-me](../../.claude/skills/quiz-me/SKILL.md), then in Claude Code:

- `/quiz-me 1` calls it directly. `$ARGUMENTS` in the body becomes `1`.
- `Can you test me on lesson 1?` lets Claude choose it from the description.

## Exercise

Write `.claude/skills/explain-code/SKILL.md`, a skill that explains a file or
function to a newcomer. Decide what makes an explanation good *to you* and put
that in the body.

1. First ask Claude to explain `src/fake.ts` without the skill. Note what you
   would change. That list is your first draft.
2. Write the skill and run `npm run check 02`.
3. Ask again after `/clear`, once with `/explain-code src/fake.ts` and once in
   plain words. Did it get used? Was the answer better?
4. Run `/review-skill .claude/skills/explain-code` and decide which suggestions
   you agree with.

If a new skill doesn't show up, run `/reload-skills`.

Reference: [Skills](https://code.claude.com/docs/en/skills)
