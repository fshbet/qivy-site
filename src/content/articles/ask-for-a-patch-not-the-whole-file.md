---
title: 'Ask for a patch instead of the whole file back'
summary: 'Ask the model for a unified diff and let Git test it before it touches anything, instead of reading a four-hundred-line paste to find the change.'
category: ai
publishDate: 2027-01-02
seoTitle: 'Ask an AI for a patch, not the file'
metaDescription: 'When an AI returns your whole file you cannot see what changed. Ask for a unified diff instead and let git apply check it before anything moves.'
verification: researched
sources:
  - 'https://git-scm.com/docs/git-apply'
  - 'https://git-scm.com/docs/git-diff'
tags:
  - 'ai'
  - 'git'
  - 'patch'
  - 'diff'
  - 'coding'
---
You ask a model to fix one function and it returns the whole file. Somewhere in those four hundred lines is the change you asked for, plus possibly a renamed variable, a dropped comment and a rewritten import you did not want. Reading it all to find out is slower than making the fix yourself.

Ask for a patch instead. A patch is a list of only the lines that change, with a few lines of surrounding context so the tools know where they belong.

## Ask for a unified diff with real paths

Say the format and the path in the prompt, or you get a patch against `file.py` that applies nowhere.

```text
Return your change as a unified diff, ready for git apply.
Path: src/billing/invoice.py
Three lines of context. No prose, no code fence, nothing else.
```

Git's own patch output is close to, but not the same as, the traditional diff format: it starts each file with a `diff --git` header, may add extended header lines, and marks each changed region with a hunk header. Context defaults to three lines and can be set with the `-U` option, so asking for three lines matches what the tools expect by default.

To give the model the current state in the same shape, generate the diff you already have the same way.

```bash
git diff --no-color > current.patch
```

Reference: [Generating patch text with -p](https://git-scm.com/docs/git-diff)

## Check the patch before it touches a file

This is the step that makes the whole approach safe. Git will test a patch without applying it.

```bash
git apply --check fix.patch
git apply --stat fix.patch
```

The `--check` option sees whether the patch applies to the working tree and the index and reports errors, with applying turned off. The `--stat` option prints a summary of what the patch would change, also without applying. Silence from the first and a plausible file list from the second is your answer: two commands instead of reading four hundred lines.

Reference: [git-apply Documentation](https://git-scm.com/docs/git-apply)

## Apply it, then look at the result

```bash
git apply fix.patch
git diff
```

Applying a patch does not create a commit, so the change sits in your working tree where you can read it, test it and throw it away with no history to clean up. If the patch was written against a slightly older version of the file, the `--3way` option attempts a three-way merge when Git has the blobs the patch names, and leaves conflict markers for you rather than refusing outright.

Reference: [git-apply Documentation](https://git-scm.com/docs/git-apply)

## Fix a patch written against the wrong directory

A patch whose paths start with an extra folder is a common result of a model guessing your layout. Rather than hand-editing the paths, strip the leading components. The `-p` option removes a given number of leading path components, so `-p2` applies a patch against `a/dir/file` directly to `file`. The default is 1, which is what removes Git's own `a/` and `b/` prefixes.

```bash
git apply -p2 fix.patch
```

Reference: [git-apply Documentation](https://git-scm.com/docs/git-apply)

## Expected result

A reply you can read in thirty seconds, a check that passes or fails before anything changes, and a working tree holding exactly the change you asked for. When the check fails, you have lost nothing — ask again with the real file contents pasted in, and keep the file you have.
