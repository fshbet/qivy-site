---
title: 'Show a model what you do not want, not just what you want'
summary: 'Tell an AI to avoid bad output by giving it labelled counterexamples instead of only listing what you want.'
category: ai
publishDate: 2026-12-02
seoTitle: 'Show an AI what not to do with prompt examples'
metaDescription: 'Use labelled good and bad examples so an AI model stops repeating habits you only described in words.'
verification: researched
sources:
  - 'https://platform.openai.com/docs/guides/prompting'
tags:
  - 'prompting'
  - 'llm'
  - 'negative-prompting'
  - 'ai'
---
You ask an AI to write a short email, and it still opens with “I hope this email finds you well.” Telling it what you want often leaves room for the habits you dislike. Showing it a labelled bad example is usually faster.

## Give it one good example and one bad example
This is called few-shot prompting: you give the model a few worked examples before you ask it to do the real job. Think of it like two labelled boxes, one marked “pack like this” and one marked “do not pack like this.”

1. Open a chat with the model you use.
2. Paste one short example of the output you do want. Put the heading Good example above it.
3. Paste one short example of the output you do not want. Put the heading Bad example above it.
4. Under the bad example, add one sentence saying why it is wrong. Example: “Do not use this: it is too long and starts with an apology.”
5. Write your real task below the examples. Add this line: “Match the style of the good example. Do not copy anything from the bad example.”
6. Send the message.

Expected result
The reply should follow the good example and leave out the habit you flagged in the bad example. If it still slips up, paste its reply back and mark the offending line as another bad example before you ask again.

Reference: [Prompting strategies](https://platform.openai.com/docs/guides/prompting)
