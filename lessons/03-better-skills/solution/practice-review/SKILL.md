---
name: practice-review
description: Review pricing or cart code in practice/ against the shop's rules. Use when the user asks to review, check or audit code in practice/. Not for explaining code or for reviewing skills.
argument-hint: "[file]"
---

Review: $ARGUMENTS (default: every file in `practice/`)

1. Read [pricing-rules.md](pricing-rules.md). It is the source of truth; where
   the code disagrees with it, the code is wrong.
2. For each rule, work one boundary example through the code by hand.
3. Report a table: rule, example input, expected, actual, `file:line`.

Report only. The bugs in `practice/` are deliberate, so don't fix them.
