---
title: 'Write a Git commit message from the diff'
summary: 'Turn your Git diff into a commit message with AI, then review and commit in minutes.'
category: ai
publishDate: 2026-12-11
seoTitle: 'Write a Git commit message from the diff'
metaDescription: 'Draft a commit message from your git diff using AI, then review and commit. Step-by-step with real commands.'
verification: researched
sources:
  - 'https://git-scm.com/docs/git-diff'
  - 'https://git-scm.com/docs/git-commit'
  - 'https://git-scm.com/docs/git-status'
tags:
  - 'git'
  - 'ai'
  - 'commit-message'
  - 'developer-tools'
---
You have edited a few files. Git shows you a long list of added and deleted lines. Now you must write a commit message, which is a short note saved with your changes so you and your team can understand them later. Typing it by hand repeats work the computer already has. Let an AI draft the message from the diff itself.

## Show Git exactly what changed
A diff is a list of exactly which lines changed, added or removed. Stage the files you want to include in this save.

```
git add filename.js
git diff --cached
```

The `--cached` flag tells Git to show only the changes you have staged, meaning marked ready to save. Copy the output.

Comparison: It is like showing someone only the pages you edited in a printed document, not the whole book.

Reference: [git-diff documentation](https://git-scm.com/docs/git-diff)

## Ask the AI to write the message
Paste the diff into your AI chat. Ask it to write a commit message, not an essay.

```
Write a Git commit message from this diff. Make the first line under 50 characters. Add a blank line, then one or two sentences explaining what changed and why. Use plain language.

PASTE DIFF HERE
```

The first line of a commit message is called the subject line. Keeping it short helps it display properly in lists and logs.

## Check the message, then commit
Copy the message the AI gave you. Check it against the diff to make sure it describes what actually changed. AI can invent details, so read it first.

Run:

```
git commit -m "Fix broken link on checkout page"
```

If your message contains line breaks, let Git open your editor instead:

```
git commit
```

This opens a text window. Paste your message, save the file and close the window.

Reference: [git-commit documentation](https://git-scm.com/docs/git-commit)

## Expected result
Git creates a new commit. Run:

```
git status
```

It should say nothing to commit, working tree clean. Your history now includes the message, so anyone can see what changed without reading the diff again.

Reference: [git-status documentation](https://git-scm.com/docs/git-status)

Keep the human in the loop: the AI drafts, you verify.
