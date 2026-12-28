---
title: 'Save a custom assistant as an Ollama Modelfile'
summary: 'Save your system instructions and model settings in an Ollama Modelfile, then launch your custom assistant with a single command.'
category: ai
publishDate: 2026-12-28
seoTitle: 'Save a custom assistant as an Ollama Modelfile'
metaDescription: 'Create an Ollama Modelfile to save a custom assistant''s system prompt and settings, then run it with one command.'
verification: researched
sources:
  - 'https://docs.ollama.com/modelfile'
tags:
  - 'ollama'
  - 'modelfile'
  - 'ai'
  - 'local-llm'
---
You type the same instructions at the start of every Ollama chat. A Modelfile saves those instructions and your model settings in one text file, so you can launch your custom assistant anytime.

## What a Modelfile does
A Modelfile is a plain text file that tells Ollama which model to use and how the assistant should behave. You can set the model, the system prompt (the hidden instruction that shapes answers), and parameters such as temperature, which controls how random or predictable the replies are.

Think of it like a recipe card taped to the side of a machine: once it is written, anyone can run the same setup without remembering the ingredients.

Reference: [Modelfile](https://docs.ollama.com/modelfile)

## Write your Modelfile
1. Check which models you have: `ollama list`
2. If you need one, pull it: `ollama pull llama3.2`
3. Open a text editor and create a file called `Modelfile` with no extension. Paste this:

```
FROM llama3.2
PARAMETER temperature 0.7
SYSTEM """
You are a concise assistant. Answer in short paragraphs. Do not say "Here is the answer" or add a preamble.
"""
```

Replace `llama3.2` with a model from your `ollama list` output. Save the file in a folder you can find again.

Reference: [Modelfile](https://docs.ollama.com/modelfile)

## Build and run the assistant
1. In your terminal, go to the folder with your Modelfile.
2. Create the assistant: `ollama create my-assistant -f Modelfile`
3. Start it: `ollama run my-assistant`

Type a question and press Enter.

Reference: [Modelfile](https://docs.ollama.com/modelfile)

## Expected result
Ollama builds the assistant from your file and replies without the preamble you banned. If you edit the Modelfile and run `ollama create` again, the new version replaces the old one.

Reference: [Modelfile](https://docs.ollama.com/modelfile)

Keep the Modelfile with your project files so you can rebuild the same assistant on another computer.
