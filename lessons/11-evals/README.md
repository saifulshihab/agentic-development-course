# 11. Evals

You change a prompt, try it twice, and it seems better. Was it? The same prompt
can give different answers each time, so two tries tell you little. An **eval** is
a set of cases with a score, and it is what separates tuning from guessing.

An eval has three parts:

1. **Cases**: realistic inputs with the expected result.
2. **A run**: the system under test, once or more per case.
3. **A grader**: something that decides pass or fail.

## Choosing a grader

| Grader | Use for |
|---|---|
| Code | Anything with a checkable answer: the right label, valid JSON, passing tests |
| A model with a rubric | Open-ended output. Check its verdicts against yours first. |
| You | The first twenty outputs, always |

Prefer code. Read real outputs before you automate anything, since that is how
you learn which failures are worth measuring.

## Good cases

- Take them from real use, especially from failures.
- Include cases where the right move is to do **nothing**. A skill that always
  fires scores perfectly on a set where it always should.
- Keep some aside. If you tune against every case, you learn only that you can
  pass those.
- If everything passes, the set is too easy to tell you anything.

## Exercise

[example.ts](example.ts) automates your lesson 3 experiment: given only the
descriptions, does the model choose the right skill for each request in
[cases.ts](cases.ts)?

Accuracy says *whether* there is a problem. Write `score` in
[exercise.ts](exercise.ts) to say *which*: a skill that misses needs a broader
description, and one that fires falsely needs a narrower one. Check it with
`npm run check 11`.

## Try it

```sh
node lessons/11-evals/example.ts   # billed: one request per case
```

1. Add your six requests from lesson 3 to `cases.ts`.
2. Point the script at your own skills in `.claude/skills`, and update the
   expected names to match.
3. Weaken a description on purpose and see whether the score notices. If it
   doesn't, you need harder cases.
4. Run it three times without changing anything. The spread you see is noise; a
   change smaller than that is not an improvement.

This measures the choice in isolation. Inside Claude Code there is far more
competing for the model's attention, so confirm important results there too.
