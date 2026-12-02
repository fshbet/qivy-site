---
title: 'Stop an assistant editing code you did not ask it to touch'
summary: 'Tell your AI coding assistant exactly which files to change, review every edit with git diff, and undo anything you did not ask for.'
category: ai
publishDate: 2026-12-02
seoTitle: 'Stop AI assistant editing unasked code'
metaDescription: 'Scope your AI coding assistant to specific files, review changes with git diff, and restore files you did not ask it to edit.'
verification: researched
sources:
  - 'https://docs.github.com/en/copilot/using-github-copilot/chatting-with-copilot-in-vs-code'
  - 'https://git-scm.com/docs/git-diff'
  - 'https://git-scm.com/docs/git-restore'
tags:
  - 'ai'
  - 'coding-assistant'
  - 'git'
  - 'code-editing'
---
AI coding assistants often fix more than you asked for. A request to change one button can end up rewriting the whole navigation bar. Here is how to keep it inside the lines you draw.

## Name the files you want touched
1. Open your assistant chat.
2. Paste the exact path of the file you want changed, or use your editor's file reference command if it has one.
3. Say: "Only edit this file. Do not touch anything else."

An AI coding assistant is a program that writes or changes code inside your editor. Without a boundary, it treats your whole project as fair game. Naming one file is like showing a tradesperson one room instead of giving them keys to the house.

Reference: [Chatting with GitHub Copilot in VS Code](https://docs.github.com/en/copilot/using-github-copilot/chatting-with-copilot-in-vs-code)

## Ask for a plan before any edits
Type: "List the files you would change and what you would change in each. Do not edit anything yet."

Read the list. If it names a file you did not ask about, stop and clarify. This is like asking for a quote before a tradesperson starts work.

## Review every change with git diff
1. Open your terminal in the project folder.
2. Run:

```bash
git diff
```

3. Read the output. Lines with a minus sign were removed. Lines with a plus sign were added. If you see changes in files you did not authorise, do not accept them.

Reference: [git-diff](https://git-scm.com/docs/git-diff)

## Undo anything you did not ask for
1. To put one file back exactly as it was, run:

```bash
git restore <file>
```

2. Replace `file` with the path to the file, such as `src/styles.css`. The assistant's edits vanish and your previous version returns.

Reference: [git-restore](https://git-scm.com/docs/git-restore)

## Expected result
After git diff, you see only the changes you requested. After git restore, any unwanted file is back to its previous state. The assistant has edited nothing outside your list.
