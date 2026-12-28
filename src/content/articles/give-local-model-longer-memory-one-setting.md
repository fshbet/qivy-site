---
title: 'Give a local model a longer memory with one setting'
summary: 'Raise your Ollama model''s context limit with the num_ctx parameter in a Modelfile so it remembers more of your conversation.'
category: ai
publishDate: 2026-12-28
seoTitle: 'Give a local AI model longer memory with one setting'
metaDescription: 'Increase your Ollama model''s context length by setting num_ctx in a Modelfile so it remembers more of your conversation.'
verification: researched
sources:
  - 'https://docs.ollama.com/context-length'
  - 'https://docs.ollama.com/modelfile'
  - 'https://ollama.com/library/llama3.2'
tags:
  - 'ollama'
  - 'local-ai'
  - 'context-length'
  - 'memory'
---
Your local AI model forgets the start of a conversation after a few messages. It can only hold a fixed amount of text in its working memory, called the context length. You can raise that limit with one setting.

## What the setting controls

The context length is the number of tokens the model can remember from your current chat. Tokens are short pieces of text that the model reads, often part of a word. Once the chat passes this limit, the model starts forgetting the earliest messages. Think of it like a whiteboard that gets rubbed out from the top when it runs out of space.

In Ollama, the setting is called `num_ctx`. It lives in a Modelfile, a text file that tells Ollama how to build a version of a model.

Reference: [Modelfile](https://docs.ollama.com/modelfile)

## Make a model with a longer memory

1. Download the base model if you do not already have it:
   ```
   ollama pull llama3.2
   ```
2. Create a file named `Modelfile`:
   ```
   FROM llama3.2
   PARAMETER num_ctx 8192
   ```
   `FROM` picks the base model. `PARAMETER num_ctx` sets how many tokens it can remember.
3. Build the custom model:
   ```
   ollama create my-long-memory -f Modelfile
   ```
4. Run it:
   ```
   ollama run my-long-memory
   ```

Reference: [Context length](https://docs.ollama.com/context-length)

## Expected result

Ollama should show a prompt such as `>>> `. You can now send longer messages and refer back to things said earlier in the same conversation. Try pasting a few paragraphs, then asking about the first paragraph. If the model still forgets, change `8192` to `16384` in the Modelfile and rebuild.

Every model has an upper limit, and a number above it does not help. The page for `llama3.2` lists 128K, but the older `llama3` stops at 8K. Check the page for your model before you raise the setting.

Reference: [Llama 3.2 in the Ollama library](https://ollama.com/library/llama3.2)

## Keep it within your computer's limits

A larger context uses more RAM, the memory your computer uses while running programs. If your computer slows down, pick a lower number such as 4096.

Reference: [Context length](https://docs.ollama.com/context-length)
