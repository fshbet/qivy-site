---
title: 'Block a bad commit with a Git hook'
summary: 'Write a pre-commit hook that checks what you have staged and abandons the commit before it ever exists.'
category: automation
publishDate: 2026-12-31
seoTitle: 'Block a bad commit with a Git hook'
metaDescription: 'Write a Git pre-commit hook that inspects staged files and stops the commit, plus how to share it and how it gets bypassed.'
verification: researched
sources:
  - 'https://git-scm.com/docs/githooks'
  - 'https://git-scm.com/docs/git-diff'
  - 'https://git-scm.com/docs/git-commit'
tags:
  - 'git'
  - 'git-hooks'
  - 'pre-commit'
  - 'automation'
---
The commit that broke the build contained a debug print, a stray API key and a file that was never meant to leave your laptop. Code review catches some of that, eventually. A pre-commit hook catches it before the commit exists, on your machine, in under a second.

## Where Git looks for hooks

A Git hook is an ordinary program that Git runs at a set point in its own work. By default Git looks for them in the `hooks` directory inside `.git`, which is usually `.git/hooks`. The `core.hooksPath` setting moves that directory somewhere else, which is how teams keep hooks in a folder they can commit.

One rule catches almost everybody: hooks without the executable bit set are ignored. No error, no warning, nothing happens at all.

Reference: [githooks Documentation](https://git-scm.com/docs/githooks)

## What pre-commit can and cannot do

The `pre-commit` hook runs when you commit, before Git asks for the commit message. It gets no arguments. If it exits with a non-zero status, the commit is abandoned before anything is created.

That is the entire contract, and it is enough. Exit 0 and the commit proceeds. Exit 1 and there is no commit to undo.

Reference: [githooks Documentation](https://git-scm.com/docs/githooks)

## Write the check

Save this as `.git/hooks/pre-commit`. It refuses any commit that stages a line containing the word `TODO_REMOVE`, which is a marker you can put next to anything you want to be stopped on.

```bash
#!/bin/bash
# pre-commit -- refuse commits that still carry a removal marker.

bad=0
while IFS= read -r file; do
  if grep -q "TODO_REMOVE" "$file"; then
    echo "pre-commit: $file still contains TODO_REMOVE." >&2
    bad=1
  fi
done < <(git diff --cached --name-only --diff-filter=ACM)

if [ "$bad" -eq 1 ]; then
  echo "Remove the marker, then stage and commit again." >&2
  exit 1
fi
```

Then make it executable, or Git will quietly skip it:

```bash
chmod +x .git/hooks/pre-commit
```

This is a shell script, so on Windows run these commands in Git Bash rather than in PowerShell.

Two flags are doing the careful part. `--cached` looks at what is staged for the next commit, not at your whole folder, so an unfinished experiment you have not staged does not block an unrelated commit. `--diff-filter=ACM` keeps files that were added, copied or modified and drops deleted ones, so `grep` is never handed the name of a file that no longer exists.

Reference: [git-diff Documentation](https://git-scm.com/docs/git-diff)

## Expected result

Stage a file with `TODO_REMOVE` in it and commit. The commit stops, the file names are printed, and `git log` shows nothing new. Remove the marker, stage again, and the commit goes through with no message from the hook at all.

## The override, and why it exists

`git commit --no-verify`, or `git commit -n`, bypasses both the `pre-commit` and `commit-msg` hooks. That is documented behaviour, not a bug, and you will need it the day a hook is wrong at the worst possible moment.

It also means a pre-commit hook is a seatbelt, not a lock. Anyone can switch it off, and it lives in `.git/hooks`, which is not committed and so does not reach anyone else by itself. Use hooks to catch your own mistakes early; use the build server for the rules that actually have to hold.

Reference: [git-commit Documentation](https://git-scm.com/docs/git-commit)

## Share it with the team

Because `.git/hooks` is local, put the script somewhere that does get committed, such as a `githooks` folder in the repository, and have each person point Git at it once:

```bash
git config core.hooksPath githooks
```

Reference: [githooks Documentation](https://git-scm.com/docs/githooks)
