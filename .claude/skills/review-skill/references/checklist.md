# Skill review checklist

**Description**
- Says what the skill does and when to use it.
- Uses words the user would actually type.
- Is narrow enough not to fire on neighbouring tasks.

**Instructions**
- Tell Claude things it couldn't guess: project conventions, the order that
  matters, known traps. Delete general advice such as "write clean code".
- Define what finished looks like.
- Give the reason for a rule that looks arbitrary, so it generalises.

**Structure**
- `SKILL.md` holds what every run needs. Occasional detail is in linked files,
  and the text says when to open each one.
- Exact, repeatable steps are scripts, not prose.
- Skills with side effects (deploying, sending) set
  `disable-model-invocation: true`.
