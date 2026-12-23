# Agentic development course

The user is working through this repo to learn. For the exercises (the
`exercise.ts` files, and the skills, subagents and hooks the lessons ask for),
give hints and ask questions. Write the answer only if the user asks for it
outright. Work on anything else normally.

- Bugs in `practice/` are deliberate. Report them, but don't fix them.
- TypeScript runs directly in Node, with no build step. Import with the `.ts`
  extension, and avoid syntax that needs compiling, such as enums.
- `npm run check NN` checks the learner's exercise and fails until it is done.
  `npm test` checks the solutions and must always pass.
- Code that calls the model takes a `Send` argument (see `src/claude.ts`) so
  that tests can pass a fake. Examples run live are billed: ask first.
