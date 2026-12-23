# 3. Better skills

A skill fails in one of three ways. Find out which before you edit.

| Symptom | Cause | Fix |
|---|---|---|
| It doesn't fire, or fires on the wrong task | Description | Rewrite the description |
| It fires but the result is poor | Body | Rewrite the instructions |
| Results vary on an exact step | Prose doing a script's job | Bundle a script |

## Descriptions

A good one says **what** it does, **when** to use it in the user's words, and,
if a similar skill exists, when **not** to.

> Weak: Helps with code quality.
>
> Strong: Review pricing or cart code in practice/ against the shop's rules. Use
> when the user asks to review, check or audit code in practice/. Not for
> explaining code or for reviewing skills.

Test it with **near misses**: requests that share words with the skill but
should not trigger it. Anyone can write a description that always fires.

Put the main use first. Claude Code cuts the listing at 1,536 characters.

## Splitting files

Keep in `SKILL.md` what every run needs. Move the rest into files beside it, and
say when to open each one. `review-skill` in this repo uses both kinds:

```
review-skill/
├── SKILL.md                 the steps
├── references/checklist.md  read during the review
└── scripts/lint-skill.ts    run, so its code never enters the context
```

Use a script when there is one right answer and prose when it takes judgement.

## Useful controls

| Frontmatter or syntax | Effect |
|---|---|
| `disable-model-invocation: true` | Only you can run it. Use for deploying or sending. |
| `user-invocable: false` | Only Claude can use it. Use for background knowledge. |
| `allowed-tools: Read Grep` | These tools run without asking while the skill is active |
| `context: fork` | Runs in a subagent (lesson 4) and returns the result |
| `` !`git status --short` `` | Runs first, and its output replaces the placeholder |

`allowed-tools` grants permission; it doesn't restrict anything. To take tools
away, use `disallowed-tools`. Read a skill from someone else before you use it:
it can run commands on your machine.

## Exercise

Write a skill named `practice-review` that checks code in `practice/` against
the shop's pricing rules.

1. Work out the rules from the comments in `practice/cart.ts`. Put them in a
   separate file in the skill's folder and link to it from `SKILL.md`.
2. Run `npm run check 03`.
3. Try three requests that should trigger it and three near misses, each after
   `/clear`. Write down what happened.
4. Fix the description and repeat until all six behave.
5. Use it on `cart.ts`, which has four bugs. How many did it find?

Keep your six requests. In lesson 11 you will automate this test.
