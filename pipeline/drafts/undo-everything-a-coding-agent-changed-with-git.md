---
title: 'Undo everything a coding agent just changed with Git'
summary: 'Use git status, git restore and git clean to put a repository back the way it was before an agent session, without reading the diff.'
category: ai
publishDate: 2026-12-31
seoTitle: 'Undo every change a coding agent made'
metaDescription: 'Put your repository back to its last commit after an AI agent session, using git status, git restore and git clean safely.'
verification: researched
sources:
  - 'https://git-scm.com/docs/git-status'
  - 'https://git-scm.com/docs/git-restore'
  - 'https://git-scm.com/docs/git-clean'
tags:
  - 'git'
  - 'ai-agents'
  - 'version-control'
  - 'recovery'
---
The agent said it would rename one function. Twenty minutes later nine files have changed, three of them you have never opened, and the test suite is red. You do not want to read the diff and pick through it. You want the working tree back the way it was before the session started, and Git can do that in three commands.

## Look before you throw anything away

Nothing here is reversible, so start by seeing what there is to lose.

```bash
git status
```

The output splits the damage into three groups: files that differ between the staged snapshot and the last commit, files that differ between your folder and that snapshot, and files Git has never seen before. The first group is what a commit would include right now. The second and third are what it would include after a `git add`.

Reference: [git-status Documentation](https://git-scm.com/docs/git-status)

## Put the tracked files back

`git restore` rewrites files in your working folder from a saved copy. Run it from the top of the repository:

```bash
git restore .
```

The dot means "everything in this directory and below". From anywhere in the tree, `git restore :/` does the whole repository regardless of where you are standing.

By default the source is the staged snapshot, which Git calls the index. If the agent staged its changes, that snapshot is already wrong, so name the last commit instead:

```bash
git restore --source=HEAD --staged --worktree .
```

That restores both the staged snapshot and your folder from `HEAD`, the commit you were last on. One warning worth reading twice: if a file is tracked but does not exist in the restore source, Git removes it to match. A brand new file the agent added and staged will be deleted.

Reference: [git-restore Documentation](https://git-scm.com/docs/git-restore)

## Deal with the files Git has never seen

`git restore` only touches files Git already knows about. New files the agent created are untracked, so they survive it. Those need `git clean`, and that command deletes things off your disk with no copy kept anywhere.

Always look first. The dry run prints what would go without removing a thing:

```bash
git clean -nd
```

`-d` tells it to look inside untracked folders too, which it otherwise avoids so it cannot remove too much. Read that list properly. Your own notes, a local config file and a half-finished scratch script all live in exactly the same place as the agent's leftovers.

When the list contains only things you are happy to lose:

```bash
git clean -fd
```

`-f` is not optional padding. The `clean.requireForce` setting defaults to true, so Git refuses to delete anything without it.

Reference: [git-clean Documentation](https://git-scm.com/docs/git-clean)

## Expected result

Run `git status` again. It should say there is nothing to commit and the working tree is clean. Your editor may need a moment to notice that files changed underneath it.

## Keep the escape hatch for next time

The reason this is nerve-racking is that it is the only copy. Commit before you hand a repository to an agent, even a scrappy commit on a throwaway branch. Then undoing everything is a restore from a commit you chose, and `git clean` has far less work to do — because anything the agent added is either in that commit or genuinely rubbish.
