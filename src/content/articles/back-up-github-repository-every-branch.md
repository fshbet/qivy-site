---
title: 'Back up a GitHub repository with every branch'
summary: 'A mirror clone copies every branch, tag and note instead of one checked-out branch, and one command keeps the copy current.'
category: automation
publishDate: 2027-01-02
seoTitle: 'Back up a GitHub repo with every branch'
metaDescription: 'A plain git clone leaves most refs behind. Use a mirror clone to copy every branch, tag and note, then refresh the backup with one command.'
verification: researched
sources:
  - 'https://git-scm.com/docs/git-clone'
  - 'https://git-scm.com/docs/git-remote'
tags:
  - 'git'
  - 'github'
  - 'backup'
  - 'automation'
---
A plain clone feels like a backup and is not quite one. It gives you the history, but the other branches arrive as remote-tracking references rather than branches, and anything kept outside the usual branch and tag areas — notes, for example — does not arrive at all. If the account goes away, what is on your disk is less than you thought.

A mirror clone is the one that copies everything.

## Clone the repository as a mirror

Run this in whatever folder you keep backups in. Replace the owner and repository name with your own.

```bash
git clone --mirror https://github.com/OWNER/REPO.git REPO.git
```

The documentation describes `--mirror` as setting up a mirror of the source repository. It implies `--bare`, and it maps all refs — remote-tracking branches, notes and the rest — rather than only the local branches. Because it is bare there is no working tree, so the `REPO.git` folder holds the repository itself rather than a checkout of it. That is why the name ends in `.git`: it is a store, not somewhere to edit files.

Reference: [git-clone Documentation](https://git-scm.com/docs/git-clone)

## Refresh the copy with one command

A mirror clone writes a refspec configuration so that every mirrored ref is overwritten on update. That makes keeping it current a single command rather than a script.

```bash
git -C REPO.git remote update --prune
```

`--prune` deletes stale references, so a branch deleted upstream also disappears from the backup. Leave it off if you would rather the backup keep branches the original has thrown away — that is a real choice, not an oversight.

Reference: [git-remote Documentation](https://git-scm.com/docs/git-remote)

## Check the backup has the branches you expect

In a bare repository the remote branch heads are copied straight to local branch heads instead of being mapped under a remote name. So the branch list of the mirror is the branch list of the original.

```bash
git -C REPO.git branch --list
git -C REPO.git tag --list
```

Compare the counts with the branch and tag lists on the repository page. They should match.

Reference: [git-clone Documentation](https://git-scm.com/docs/git-clone)

## Get a working copy back out of it

The mirror is a normal Git repository, so it can be cloned like any other. Nothing here needs the network or the original account.

```bash
git clone REPO.git REPO-restored
```

That gives an ordinary working copy with a checkout, and every branch still reachable inside it.

Reference: [git-clone Documentation](https://git-scm.com/docs/git-clone)

## Expected result

One folder named `REPO.git` containing the whole repository, a refresh that takes one line, and a restore that works with the laptop offline. Put the refresh command wherever your other scheduled jobs live and the copy stays current without being thought about.

On Windows, all four commands work unchanged in PowerShell as long as Git for Windows is installed.
