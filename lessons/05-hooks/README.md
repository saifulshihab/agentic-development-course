# 5. Hooks

A **hook** is a command Claude Code runs at a fixed moment, whatever the model
thinks. Use one when "usually" isn't good enough.

| Event | Runs | Typical use |
|---|---|---|
| `PreToolUse` | Before a tool call | Block something dangerous |
| `PostToolUse` | After a tool call succeeds | Format or lint an edited file |
| `UserPromptSubmit` | When you send a message | Add context |
| `Stop` | When Claude is about to finish | Insist that tests pass |

Hooks are set in `.claude/settings.json`:

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Read|Edit|Write",
        "hooks": [{ "type": "command", "command": "node my-hook.ts" }]
      }
    ]
  }
}
```

The hook receives JSON on standard input, including `tool_name` and
`tool_input`. It answers with its exit code:

| Exit code | Meaning |
|---|---|
| 0 | Carry on. This does not skip the normal permission prompt. |
| 2 | Block. Claude sees what you wrote to standard error. |
| Anything else | The hook broke, and **the action goes ahead** |

The last row is a trap: a guard that crashes stops guarding. Catch errors and
exit with 2.

Write the message for Claude, not only for yourself. "Use --force-with-lease
instead" gets the job done; "Denied" gets a second attempt.

## Know what a hook doesn't cover

[protect-secrets.ts](../../.claude/hooks/protect-secrets.ts) stops the file tools
from opening `.env`. But `cat .env` goes through `Bash`, which it doesn't watch,
and there are endless ways to write that command. A hook that inspects commands
catches mistakes; it isn't a security boundary. For that, use sandboxing,
permission rules, and keeping secrets off the machine.

## Try it

Create `.env` containing `TOKEN=test`, then ask Claude to read it with the Read
tool. See how it responds to the hook's message. `/hooks` lists what is active.

## Exercise

Finish [exercise.ts](exercise.ts), a hook that blocks force pushes.

1. Run `npm run check 05` and see what fails.
2. Make it pass, including the case where the input can't be read.
3. Add it to `.claude/settings.json` with the matcher `Bash`. Use the command
   `node "${CLAUDE_PROJECT_DIR}/lessons/05-hooks/exercise.ts"`.
4. Find a force push that gets past your hook. (There is one that gets past the
   solution.) Is it worth fixing?

<details>
<summary>One answer to step 4</summary>

`git push origin +main` forces a push without any flag, and so does running a
script that contains `git push -f`. The first is worth a line. The second shows
why the server should also protect the branch.

</details>

Reference: [Hooks](https://code.claude.com/docs/en/hooks)
