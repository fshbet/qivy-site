---
title: 'Turn a vague bug report into steps you can follow'
summary: 'Use an AI assistant to turn a one-line bug report into numbered reproduction steps that anyone can follow.'
category: ai
publishDate: 2026-12-04
seoTitle: 'Turn vague bug reports into reproduction steps'
metaDescription: 'Turn a vague user bug report into exact steps to reproduce it using an AI assistant. No guessing, no wasted time.'
verification: researched
sources:
  - 'https://platform.openai.com/docs/guides/prompting'
tags:
  - 'ai'
  - 'debugging'
  - 'prompting'
  - 'bug-reports'
---
A user sends you one line: "The upload broke." You do not know what file they used, what button they clicked, or what they saw. You cannot fix a bug you cannot watch happen. Start by turning that vague report into exact steps to reproduce it.

## Paste the report exactly as it arrived
Copy the user's message into your AI conversation. Do not fix spelling, do not fill gaps, and do not summarise it first. The AI needs the original words, including the parts the user left out.

## Ask what facts are missing, not what caused the bug
Send a prompt like this:

```
What facts are missing from this bug report before I can reproduce it? List only the missing facts, one per line. Do not guess the cause.

Report:
<<paste the user's message here>>
```

"Reproduction steps" means a numbered list that another person can follow, step by step, to make the same bug appear on their own screen. Think of it like directions to a house. "Come over" is vague. "Turn left at the post office, then stop at the blue gate" is something anyone can follow.

Reference: [Prompting guide](https://platform.openai.com/docs/guides/prompting)

## Turn those facts into questions for the reporter
Ask the AI to rewrite the missing facts as short questions. Send those questions to the person who reported the bug. Wait for their answers before you do anything else.

## Build the numbered steps from their replies
Paste the user's answers back to the AI with this prompt:

```
Turn these answers into numbered steps to reproduce the bug. Each step must start with a verb. Do not add steps that were not mentioned.

Answers:
<<paste the user's replies here>>
```

Copy the result into your bug tracker. A bug tracker is a shared list where a team records problems that need fixing.

Expected result
You should see a short numbered list, such as:

1. Open the upload page.
2. Choose a file larger than 20 megabytes.
3. Click Upload.
4. Look for the red error banner.

Another person can follow those steps and see the same problem. That is a reproducible bug, and you can now fix it.
