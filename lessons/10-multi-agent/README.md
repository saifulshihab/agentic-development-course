# 10. Multi-agent patterns

**Start with one agent.** Every extra agent adds cost, and a handover where
detail gets lost. Add one when you can name the problem it solves.

| Pattern | Shape | Use when |
|---|---|---|
| Chain | A → B → C | The steps are fixed, and each needs a different prompt |
| Router | Classify, then one of several | Inputs fall into clearly different kinds |
| Parallel | Several at once, then merge | The parts are independent |
| Evaluator-optimizer | Write → judge → rewrite | You can state what "good" means |
| Orchestrator | One agent hands out tasks | You can't know the subtasks in advance |

In the first four, your code controls the flow, which makes them easier to debug.
Only the orchestrator leaves the plan to a model.

## What goes wrong

- **Thin handovers.** The other agent knows only what you send it. Include the
  goal, the material and the form of answer you want.
- **Agents that agree.** Tell a reviewer what you think, and you will hear it
  back. Send the work, not your opinion of it.
- **Two writers.** Parallel agents that edit the same thing make conflicting
  choices. Let many read and one write.
- **Loops without a limit.** Judges can always find something.

## Try it

[example.ts](example.ts) runs three reviewers with different concerns in
parallel, and a fourth call merges their reports:

```sh
node lessons/10-multi-agent/example.ts   # billed: four requests
```

Now compare it with a single request that lists all three concerns. Did three
reviewers find more of the four bugs? Was it worth about four times the
requests? On a file this small, it may well not be.

## Exercise

Implement the evaluator-optimizer loop in [exercise.ts](exercise.ts) and run
`npm run check 10`.

Return `passed: false` when the rounds run out. Code that hides an unfinished
result is worse than code that fails.

Then connect it to `send` from `src/claude.ts`: write a one-line product
description, and judge it on two rules you can check. Could plain code replace
the judge? If so, use the code.
