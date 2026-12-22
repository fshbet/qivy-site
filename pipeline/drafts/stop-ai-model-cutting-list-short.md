---
title: 'Stop an AI model cutting your list short'
summary: 'Add one sentence to your prompt so the model gives every item instead of stopping early.'
category: ai
publishDate: 2026-12-05
seoTitle: 'Stop AI model shortening your list'
metaDescription: 'Get a full list from an AI model by telling it not to summarise or skip items, and ask it to continue if it cuts off.'
verification: researched
sources:
  - 'https://platform.openai.com/docs/guides/prompting'
tags:
  - 'ai'
  - 'prompting'
  - 'llm'
---
You ask an AI model for a full list — every supplier, every error code, every line in a document — and it gives you a few items before trailing off. It shortens the list because it is trained to be brief, not exhaustive.

## Tell the model not to skip anything
Imagine asking a shop assistant for every item on a shelf and being shown only the top three. The model does the same unless you tell it otherwise.

1. Open your chat and write your request as normal.
2. Add this sentence at the end: "List every item in full. Do not summarise (give a shorter version instead of everything), shorten, or skip anything. Number each item starting at 1."
3. If you expect a long list, add: "If you cannot fit everything, stop where you are and wait. I will tell you to continue."
4. Send the message.

Reference: [Prompting](https://platform.openai.com/docs/guides/prompting)

## If the model cuts off, ask it to continue
1. When the model stops early, reply with: "Continue from the next item."
2. If it still misses items, ask: "Which numbers did you miss? List those now."

Reference: [Prompting](https://platform.openai.com/docs/guides/prompting)

## Expected result
The model returns a complete numbered list, or it pauses and waits for you to say continue instead of inventing an ending. You should see every item you asked for, with no "and so on".
