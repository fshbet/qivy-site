---
title: 'Undo your last Git commit and keep the work'
summary: 'Remove your last Git commit while leaving every change exactly where it was, then commit again with a corrected message.'
category: tips
publishDate: 2027-01-01
seoTitle: 'Undo your last Git commit, keep the work'
metaDescription: 'Remove your last Git commit without losing the changes: what soft, mixed and hard reset each do, and how to redo the commit with its old message.'
verification: researched
sources:
  - 'https://git-scm.com/docs/git-reset#_options'
  - 'https://git-scm.com/docs/git-reset#_examples'
tags:
  - 'git'
  - 'version-control'
  - 'command-line'
---
You committed, then noticed the typo in the message, or that you swept in a file that should not be there. The work itself is fine. You want the commit gone and the changes still sitting in front of you, ready to commit again properly.

One command does that. Picking the wrong version of it deletes the work instead, so the difference is worth thirty seconds of reading.

## Undo the commit and keep every change

Run this in the project folder:

```
git reset --soft HEAD^
```

`HEAD` means the commit you are on, and `HEAD^` means the one before it. So this moves the branch back one commit. The `--soft` mode is described in the documentation as leaving your working tree files and the index unchanged, which means nothing you wrote is touched. Your changes go back to being staged, exactly as they were a moment before you typed commit.

Reference: [git reset options](https://git-scm.com/docs/git-reset#_options)

## The three modes, and how much each one throws away

The mode is the part that decides whether this is a small fix or a bad afternoon.

1. `--soft` moves the branch and leaves everything else alone. Your changes stay staged.
2. `--mixed`, which is the default if you name no mode, leaves your working directory unchanged but updates the index to match the new `HEAD`, so nothing is staged. The files still hold your edits; you just have to add them again.
3. `--hard` overwrites all files and directories with the version from the commit you named, and removes tracked files that are not in it. This is the one that destroys work, and the documentation says plainly that it may overwrite untracked files too.

If all you want is the commit undone, you never need `--hard`.

Reference: [git reset options](https://git-scm.com/docs/git-reset#_options)

## Redo the commit without retyping the message

Git keeps a copy of where you were before the reset, in something called `ORIG_HEAD`. The documentation's own "undo a commit and redo" example uses it:

```
git commit ...
git reset --soft HEAD^
git commit -a -c ORIG_HEAD
```

The `-c ORIG_HEAD` part starts the new commit with the old commit's message and opens your editor so you can correct it. The documentation notes that `-C` instead of `-c` reuses the message without stopping to edit it.

Reference: [git reset examples](https://git-scm.com/docs/git-reset#_examples)

## One thing not to do

Do not reset away a commit you have already pushed to a branch other people use. The documentation's warning on the `--hard` example is explicit: do not do this if you have already given these commits to somebody else. Rewriting history that others have pulled makes everyone else's copy disagree with yours. For a pushed commit, make a new commit that corrects it instead.

Reference: [git reset examples](https://git-scm.com/docs/git-reset#_examples)

## Expected result

`git status` shows your changes staged and ready, and `git log` no longer lists the commit you undid. Nothing in your editor has changed. You commit again with a better message, and the only trace of the mistake is in your own memory.
