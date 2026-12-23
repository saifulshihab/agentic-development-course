# 12. Capstone

Build something you will actually use. Pick a task you did at least three times
last month, so that you have real examples and can judge the results.

Some ideas:

- **Pull request reviewer** that knows your project's rules
- **Release notes writer** that works from commits and matches your past style
- **Dependency upgrader** that reads the changelog, upgrades, and runs the tests
- **Docs gardener** that finds claims in the docs that are no longer true

## Steps

**1. Write a one-page design.** What goes in, what comes out, and what would make
you throw the result away? Choose the simplest option that could work: a single
prompt, a skill, a workflow, an agent, several agents. Say why the one before it
isn't enough.

**2. Collect ten cases before you build**, including two where the right result
is "nothing to do". Decide how each will be graded.

**3. Build the smallest version.** Run it on every case and read all the output.

**4. Improve one thing at a time.** Re-run the cases after each change, and keep
it only if the score moves by more than the noise.

**5. Make it safe to leave alone.** Limit its steps, tools and access. Decide
what needs a person's approval.

## Is it done?

- [ ] It beats the plain prompt you would have typed, on your own cases.
- [ ] You know its most common failure, and what happens when it occurs.
- [ ] It has no tool or permission it doesn't use.
- [ ] You removed something that turned out not to help.
- [ ] Someone else could run it from your instructions.

## Where to go next

| To | Look at |
|---|---|
| Share skills, agents and hooks as one package | [Plugins](https://code.claude.com/docs/en/plugins) |
| Use Claude Code's own loop and tools from your code | [Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview) |
| Have Anthropic host the loop and the sandbox | [Managed Agents](https://platform.claude.com/docs/en/managed-agents/overview) |
| Go deeper on patterns | [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) |
