---
title: 'Review your own diff with a model for what you cannot see'
summary: 'Paste your git diff into an AI model and ask it to spot edge cases and missing error handling before you commit.'
category: ai
publishDate: 2026-12-07
seoTitle: 'Review your own diff with an AI model'
metaDescription: 'Paste your git diff into an AI model and ask it to spot edge cases and missing error handling before you commit.'
verification: researched
sources:
  - 'https://git-scm.com/docs/git-diff'
tags:
  - 'ai'
  - 'code-review'
  - 'git'
  - 'prompting'
---
You wrote the code, so you read what you meant to write, not what you actually wrote. A diff shows every line you changed, but it does not show the cases you forgot to handle: an empty response, a failed network call, or a permission error. Because you already know what the code should do, your eyes skip over the gaps.

## Get the diff you want reviewed
1. Open a terminal in your project folder.
2. Run `git diff` to see unstaged changes, or `git diff --staged` to see changes you have marked for your next commit.
3. Copy the output.

Reference: [git diff](https://git-scm.com/docs/git-diff)

## Paste it to a model and ask for blind spots
Do not ask "is this okay?". A model will often be polite and say it looks fine. Instead, paste the diff and say:

"Review this diff for edge cases, missing error handling, assumptions about input, and side effects. Quote the exact line for each issue and suggest a fix. If there is nothing to change, say so."

This forces the model to look for what you cannot see because you already know how the code is supposed to behave. Think of it like showing your working at school: a teacher spots the step you skipped because it seemed obvious to you.

## Apply the fixes, then look again
Read each flagged item. Decide if it matters. Fix the ones that do. Run `git diff` again to see the new version. If the model still flags the same thing, reword your code or add a comment explaining why you left it as is. Then paste the new diff and ask once more, because a fix can introduce a new blind spot.

## Expected result
You catch missing error handling, empty responses, and failed calls before anyone else sees the code. Your next commit contains fewer surprises.
