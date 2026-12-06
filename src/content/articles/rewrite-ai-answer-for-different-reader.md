---
title: 'Rewrite an AI answer for a different reader'
summary: 'Tell an AI to rephrase its answer for a child, a colleague, or a customer so anyone can act on it.'
category: ai
publishDate: 2026-12-06
seoTitle: 'Rewrite an AI answer for a different reader'
metaDescription: 'Ask an AI to rewrite its answer for a new reader. Keep the facts, change the language, and check the result before you send it.'
verification: researched
sources:
  - 'https://platform.openai.com/docs/guides/prompt-engineering'
tags:
  - 'ai'
  - 'prompting'
  - 'rewrite'
---
You ask an AI for help and get an answer full of specialist words you do not know. Or the answer is too simple for the person you need to send it to. Instead of starting over, ask the AI to rewrite the same answer for a different reader.

## Pick the answer you want to reuse
Open the conversation where the AI gave the first answer. Copy that answer into a new message. Staying in the same conversation, or thread, means the model can draw on the facts it already found instead of guessing them again.

Reference: [Prompt engineering guide](https://platform.openai.com/docs/guides/prompt-engineering)

## Name the reader, not just the topic
Do not just say 'make it simpler.' Say who will read it. Examples are 'a ten-year-old', 'a new employee', or 'a customer who has never used this software'. Add one thing they do not know, such as 'they have never heard of an application programming interface, or API, which lets two computer programs swap information'.

Comparison: it is like explaining a ticket machine to a daily commuter versus a visitor who has never seen one.

## Ask for the rewrite in one message
Paste this into the chat, replacing the part in square brackets with your own words:

Rewrite the answer above for a reader who is [describe the reader]. Keep all the facts the same. Remove specialist words, or explain each one the first time you use it. Use short sentences and one idea per paragraph.

## Check the result before you send it
Read the rewrite and look for words your reader would have to look up. Check that none of the original steps or facts disappeared. If something is missing, ask the AI to add it back.

Expected result
The person you send it to can act on the answer without messaging you to ask what a word means.
