---
name: review-skill
description: Review a Claude Code skill for structure, triggering and instruction quality. Use when the user has written or edited a SKILL.md and wants feedback, or when a skill fires at the wrong time or not at all.
argument-hint: "[skill directory]"
---

Review the skill in: $ARGUMENTS

1. Run the structural check. It covers everything a script can decide:

   `node "${CLAUDE_SKILL_DIR}/scripts/lint-skill.ts" <skill directory>`

2. Read the skill, then judge it against
   [references/checklist.md](references/checklist.md). These points need
   judgement, so the script can't cover them.
3. Write three requests that should trigger the skill and three similar ones
   that should not. Say where the description would get one wrong.

Report the script's errors first, then at most five suggestions, most useful
first. Quote the line each one refers to and give the replacement text. If the
skill is good, say so and stop.
