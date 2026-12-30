---
title: 'Run a small language model in Python with nothing leaving your PC'
summary: 'Run a small language model on your PC with Python so your data never leaves your machine.'
category: ai
publishDate: 2026-12-30
seoTitle: 'Run a local language model in Python'
metaDescription: 'Run a small language model on your own PC with Python and Hugging Face Transformers. Nothing is sent to a remote server.'
verification: researched
sources:
  - 'https://huggingface.co/docs/transformers/pipeline_tutorial'
tags:
  - 'python'
  - 'local-ai'
  - 'hugging-face'
  - 'transformers'
---
You want to use an AI language model without sending your writing to a remote server. Most chat tools upload your text to someone else’s computer. You can run a small language model entirely on your own PC with Python, so nothing leaves your machine.

A language model is a program that predicts the next word in a sentence.

## Install the Python libraries

Install the Transformers library and the PyTorch backend with pip, Python’s package installer.

1. Open a terminal or command prompt.
2. Run this command:

```
pip install transformers torch
```

This works on Windows, macOS and Linux. In Windows PowerShell, type the same command.

## Choose a small model

Pick a model that fits your computer’s RAM. RAM is your computer’s short-term working memory. A small model such as GPT-2 runs on many laptops without a graphics card. Bigger models need more memory and run more slowly.

Think of RAM like a desk: a bigger desk lets you spread out more papers, but a small desk is enough for a short letter.

## Write the script

Create a file named `local_model.py` and paste this code:

```
from transformers import pipeline

generator = pipeline("text-generation", model="gpt2")
result = generator("Explain photosynthesis in one sentence", max_new_tokens=50)
print(result[0]["generated_text"])
```

The `pipeline` tool loads the model and runs it for you. `text-generation` tells it to keep writing after your prompt. `max_new_tokens` sets how many new word-parts to add.

Reference: [Transformers pipeline tutorial](https://huggingface.co/docs/transformers/pipeline_tutorial)

## Run it on your PC

Run the script with Python:

```
python local_model.py
```

The first time, Python downloads the model files from Hugging Face and saves them on your PC. After that, disconnect your Wi-Fi and run the script again. It still works because everything is stored locally.

## Expected result

You should see printed text that continues from your prompt. If the script prints words without opening a website, the model is running entirely on your computer.

Your data stays on your PC, and you can run the script whenever you need it.
