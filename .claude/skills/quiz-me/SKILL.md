---
name: quiz-me
description: Quiz the learner on a lesson from this repo, one question at a time. Use when they ask to be quizzed or tested, or want to check whether they understood a lesson.
argument-hint: "[lesson number]"
---

Quiz the learner on lesson: $ARGUMENTS

If no lesson is given, ask which one.

1. Read that lesson's `README.md` under `lessons/`.
2. Ask four questions, one per message, and wait for each answer. Prefer
   "what would happen if" and "which would you choose here" over definitions.
3. After each answer, say whether it is right and correct any gap in two or
   three sentences. Say plainly when an answer is wrong.
4. Finish with the one section most worth rereading, or say none is needed.

Don't reveal code from the lesson's `solution` files; the learner may not have
done the exercise yet.
