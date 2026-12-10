---
title: 'Summarise a thread by decisions, not by message'
summary: 'Ask your AI to sum up a chat or email thread by what was agreed, who owns it, and what is still open, instead of retelling every message.'
category: ai
publishDate: 2026-12-10
seoTitle: 'Summarise a thread by decisions, not message'
metaDescription: 'Paste a long chat or email thread into an AI and get a summary grouped by decisions, owners, and open questions instead of message order.'
verification: researched
sources:
  - 'https://platform.openai.com/docs/guides/prompting'
tags:
  - 'ai'
  - 'prompting'
  - 'summarisation'
---
A long chat or email thread (a chain of messages in one conversation) mixes decisions, questions, and chatter. Most summaries follow the order of messages, so the actual agreements get buried under who said what first. Ask the AI to sort by outcome instead.

## Ask for decisions first, not a timeline

Tell the AI to ignore the timeline and extract only what was agreed. A decision is any point where the group stopped discussing and picked an option. Think of it like meeting minutes: you read what was resolved, not every word spoken.

Paste this instruction before your thread:

```
Summarise the thread below by decision, not by message.

For each decision, list:
- What was decided
- Who is responsible
- Due date, if any

Then list open questions that still need an answer.

Ignore greetings, off-topic replies, and messages that repeat an earlier point.

Thread:

[PASTE THREAD HERE]
```

The instruction comes first so the AI reads the rule before it reads the content.

Reference: [Prompting guide](https://platform.openai.com/docs/guides/prompting)

## Use a clear break between instruction and thread

Separate your instruction from the pasted thread with a marker such as three dashes or a heading. This stops the AI from treating your instruction as part of the conversation it is supposed to summarise.

Example:

```
Summarise the thread below by decision, not by message.

For each decision, list:
- What was decided
- Who is responsible
- Due date, if any

Then list open questions that still need an answer.

---
Thread starts here
[PASTE THREAD HERE]
```

Without the break, the AI may summarise your own instruction as if it were a message in the thread.

Reference: [Prompting guide](https://platform.openai.com/docs/guides/prompting)

## Expected result

You should see a short list of decisions, each with an owner and a due date, followed by a short list of open questions. Greetings and off-topic chat should not appear.
