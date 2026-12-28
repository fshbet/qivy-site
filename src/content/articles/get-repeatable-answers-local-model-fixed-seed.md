---
title: 'Get repeatable answers from a local model with a fixed seed'
summary: 'Set a fixed seed in an Ollama Modelfile so the same prompt gives the same answer every time.'
category: ai
publishDate: 2026-12-28
seoTitle: 'Get repeatable answers from a local model with a fixed seed'
metaDescription: 'Use a fixed seed in an Ollama Modelfile to make a local AI model give repeatable answers to the same prompt.'
verification: researched
sources:
  - 'https://docs.ollama.com/modelfile'
tags:
  - 'ai'
  - 'ollama'
  - 'local-ai'
  - 'seed'
---
You ask a local model the same question twice and get two different answers. A local model is an AI model that runs on your own computer instead of a remote server. Ollama makes random choices while it writes, so the output changes each time. A fixed seed locks those choices in place so the model repeats itself.

## What a seed does
A seed is a starting number for the random choices a model makes while generating text. Think of it like using the same starting throw in a dice game. The same seed produces the same sequence of choices, and therefore the same answer. Change the seed, and the answer can change. Keep everything else the same, and the answer should repeat.

Reference: [Modelfile parameters](https://docs.ollama.com/modelfile)

## Create a Modelfile with a fixed seed
A Modelfile is a text file that tells Ollama how to build a model. A parameter is a setting you change in that file.

1. Open a plain text editor.
2. Paste these two lines:
```
FROM llama3.2
PARAMETER seed 42
```
3. Save the file as `Modelfile` with no file extension.
4. Open a terminal, the command-line window on your computer.
5. Build the model:
```
ollama create my-repeatable-model -f Modelfile
```
6. Run it:
```
ollama run my-repeatable-model "Explain why the sky is blue."
```

`FROM` tells Ollama which model to start from. `PARAMETER seed 42` sets the random seed to 42. Any whole number works.

Reference: [Modelfile parameters](https://docs.ollama.com/modelfile)

## Expected result
Run the same prompt again:
```
ollama run my-repeatable-model "Explain why the sky is blue."
```
The answer should match the first run word for word. Open a new terminal and run the same command. It should still match.

## What can still change the answer
A fixed seed only locks random choices inside one model. The answer will change if you use a different model, change the prompt even slightly, change other settings such as temperature, or upgrade Ollama or the model file.

Reference: [Modelfile parameters](https://docs.ollama.com/modelfile)

A fixed seed helps when you are testing prompts or building a script that needs the same answer every time.
