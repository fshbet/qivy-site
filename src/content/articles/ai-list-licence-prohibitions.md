---
title: 'Get an AI model to list what a licence forbids'
summary: 'Paste a licence into an AI chat and ask it to list every prohibition with exact quotes, so you know what you must not do.'
category: ai
publishDate: 2026-12-06
seoTitle: 'AI licence prohibitions: list what a licence forbids'
metaDescription: 'Use an AI model to read a software licence and list exactly what it forbids, with quotes you can check yourself.'
verification: researched
sources:
  - 'https://docs.anthropic.com/en/docs/build-with-claude/prompting'
tags:
  - 'ai'
  - 'licence'
  - 'prompting'
---
You want to reuse code, an image or a piece of text, but you are not sure what the licence stops you from doing. Licences are written in dense legal language, and it is easy to miss a single sentence that rules out your plan.

## Paste the licence text into the chat

Copy the entire licence text and paste it into the AI chat. Do not paste only a website link unless the model has a browsing tool, because it cannot follow links by itself. If the document is longer than the model can read at once, split it into parts. The maximum amount of text a model can read in one go is called its context window.

Comparison: it is like reading a rulebook through a cardboard tube — you can only see a few lines at a time.

Reference: [Anthropic prompting guide](https://docs.anthropic.com/en/docs/build-with-claude/prompting)

## Ask it to list what the licence forbids

Send a prompt like this:

```
Read the licence text below. List every thing it forbids you from doing. For each item, copy the exact words from the licence that say so. Cover selling copies, paid use, credit notices, and liability. If the licence allows something, say so.

Licence text:
PASTE THE LICENCE HERE
```

Jargon: a prohibition is a rule that says you must not do something.

Comparison: it is like asking someone to point out every "No" sign on a wall, instead of asking them to describe the room.

Reference: [Anthropic prompting guide](https://docs.anthropic.com/en/docs/build-with-claude/prompting)

## Check every quote against the original

Open the actual licence and read each quoted line yourself before you act on it. Models sometimes invent quotes that sound right but are not in the source.

Reference: [Anthropic prompting guide](https://docs.anthropic.com/en/docs/build-with-claude/prompting)

## Keep private licences out of public chats

Do not paste an internal company licence or a contract you do not own into a free AI chat. Assume anything you paste could be stored or read by the provider.

## Expected result

You should get a short numbered list. Each item names one forbidden act and quotes the exact licence words that back it up.

1. You may not sell copies of the software.
   "You may not sell or distribute copies for profit."

If the model gives you a general summary without quotes, ask it to try again and quote the text directly.
