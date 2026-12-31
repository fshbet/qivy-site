---
title: 'Run your tests after every agent edit with a hook'
summary: 'Use a PostToolUse hook in Claude Code so your test suite runs after every file the agent edits, and failures go straight back to it.'
category: ai
publishDate: 2026-12-31
seoTitle: 'Run tests after every AI agent edit'
metaDescription: 'Set up a Claude Code PostToolUse hook that runs your tests after every agent edit and hands failures back to the agent.'
verification: researched
sources:
  - 'https://code.claude.com/docs/en/hooks-guide'
  - 'https://code.claude.com/docs/en/hooks'
tags:
  - 'claude-code'
  - 'hooks'
  - 'testing'
  - 'ai-agents'
  - 'automation'
---
A coding agent edits four files, says it is done, and the tests have not run once. You find out ten minutes later, after the next three changes have piled on top of the broken one. A hook fixes this: it is a shell command Claude Code runs automatically at a set point, so the tests run whether or not the agent thought of it.

## What a hook actually is

Hooks are shell commands you put in a settings file. Claude Code runs them at fixed points in its own lifecycle, which the documentation describes as deterministic control: the thing always happens, instead of depending on the model choosing to do it.

The event you want here is `PostToolUse`, which fires after a tool call succeeds. Narrow it with a matcher so it only fires after edits, not after every single tool call. The matcher `Edit|Write` matches the `Edit` and `Write` tools and nothing else.

Reference: [Automate actions with hooks](https://code.claude.com/docs/en/hooks-guide)

## Write the script that runs your tests

Save this as `.claude/hooks/run-tests.sh` in your project. Swap `npm test` for whatever your project uses.

```bash
#!/bin/bash
# run-tests.sh -- run the test suite, and tell Claude if it broke.

cat > /dev/null   # the hook gets JSON on stdin; this throws it away

if ! output=$(npm test 2>&1); then
  echo "The tests failed after that edit:" >&2
  echo "$output" | tail -n 30 >&2
  exit 2
fi
```

Two details matter. The message goes to standard error, written as `>&2`, which is the channel Claude Code reads for hook feedback. And the script ends with `exit 2`, which for a `PostToolUse` hook shows that message to Claude even though the tool has already run. So the agent learns that its last edit broke the suite and can fix it in the same turn.

On macOS and Linux the script must be executable, or Claude Code ignores it:

```bash
chmod +x .claude/hooks/run-tests.sh
```

Reference: [Hooks reference: exit code 2 behaviour per event](https://code.claude.com/docs/en/hooks#exit-code-2-behavior-per-event)

## Register the hook in your project settings

Add this to `.claude/settings.json` in the root of the project:

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "\"$CLAUDE_PROJECT_DIR\"/.claude/hooks/run-tests.sh"
          }
        ]
      }
    ]
  }
}
```

If the file already has a `hooks` key, add `PostToolUse` beside the event names already in it rather than replacing the whole object.

Where you put the settings decides who gets the hook. `.claude/settings.json` covers one project and can be committed, so the whole team gets it. `~/.claude/settings.json` covers all your projects but stays on your machine.

Reference: [Configure hook location](https://code.claude.com/docs/en/hooks-guide#configure-hook-location)

## Check it is loaded

Type `/hooks` at the Claude Code prompt. It opens a browser of your configured hooks, grouped by event, and the new one should be listed under `PostToolUse`.

Reference: [Automate actions with hooks](https://code.claude.com/docs/en/hooks-guide)

## Expected result

Ask the agent to change one file. After the edit, the tests run on their own. A passing run shows nothing in the conversation and the agent carries on. A failing run stops being your discovery and becomes the agent's problem, with the last thirty lines of test output handed straight back to it.

## One thing to watch

A `PostToolUse` hook runs after every matching edit, so a slow test suite slows every edit the agent makes. If a full run takes minutes, point the hook at a fast subset instead, and keep the full suite for the end of the session.
