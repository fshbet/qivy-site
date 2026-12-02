---
title: 'Paste the error message with your code when asking an AI to fix it'
summary: 'When you ask an AI to fix broken code, include the exact error message it printed so the model can find the real cause instead of guessing.'
category: ai
publishDate: 2026-12-02
seoTitle: 'Give AI your code and the error message'
metaDescription: 'Paste both your code and the full error message when asking an AI to debug, so it finds the real cause instead of guessing.'
verification: researched
sources:
  - 'https://docs.anthropic.com/claude/docs/prompt-engineering'
tags:
  - 'ai'
  - 'prompting'
  - 'debugging'
  - 'coding'
---
You paste your broken code into an AI chat and ask it to fix it. The model replies with a guess, changes the wrong line, or invents a problem that does not exist. It cannot see what actually went wrong unless you show it.

## Why the error message matters

An error message is the computer's note about exactly which line failed and why. Without it, the model is guessing from the code alone. With it, the model can match the failure to the cause and suggest a targeted fix.

Think of it like showing a mechanic the warning light on your dashboard instead of only describing the sound the car makes.

Reference: [Prompt engineering](https://docs.anthropic.com/claude/docs/prompt-engineering)

## What to copy before you paste

1. Copy the code block that caused the problem. You do not need your whole project unless the error names another file.
2. Copy the full error output exactly as it appeared. Include file names, line numbers, and the stack trace if there is one. A stack trace is the list of functions the program was running when it crashed.
3. Paste both into the same message. Add one sentence about what you were trying to do.
4. Ask the model to explain the cause and suggest a fix, not just to rewrite the code.

## Expected result

The model should point to the exact line, name the mistake, and give you code you can copy back. If it still guesses, ask it to quote the part of the error that led to its answer.
