# 8. Tool design

When an agent misbehaves, look at its tools before its prompt. The model sees
only a name, a description and an input schema, so that is where most mistakes
begin.

## Make tools easy to use

- **Describe when, not just what.** "Use this for any total instead of adding
  prices yourself" changes behaviour. "Calculates a subtotal" doesn't.
- **Make wrong input impossible.** Use an enum instead of free text, and a clear
  name such as `customer_email` instead of `id`.
- **Prefer few tools that do whole tasks.** Overlapping tools force a choice the
  model can get wrong.
- **Return what the next step needs.** Cut long output, and say that you cut it.
- **Write errors as advice.** Name the valid options.

## Make tools safe

The model may have read text written by an attacker, so treat its input like input
from the internet:

- Check paths, addresses and ids in code. A line in the prompt is not a check.
- Give each tool the least power that works. A tool that can read one folder is
  safer than a shell.
- Put a person in front of anything you can't undo.

A general `run_command` tool is flexible but opaque: your code sees only a
string. A dedicated `send_email` tool can be logged, limited and approved. Start
general, and split out the actions you need to control.

## Stop writing the loop

[example.ts](example.ts) uses the SDK's **tool runner**, which supplies the loop
from lesson 7 and checks inputs against a schema. Use it unless you need control
it doesn't offer.

```sh
node lessons/08-tool-design/example.ts   # billed
```

Its tool calls the buggy `subtotal` function, so it always fails. Does Claude say
so, or quietly do the sum itself? Which would you want in a shop?

## Exercise

Write `readFileTool` in [exercise.ts](exercise.ts): it reads files inside one
folder and nowhere else, and its errors help the model recover. Check it with
`npm run check 08`. The symlink case is the one people miss.
