---
title: 'Ask for the working so you can check the arithmetic'
summary: 'Ask an AI to show its calculation steps before the final answer so you can check the arithmetic yourself.'
category: ai
publishDate: 2026-12-02
seoTitle: 'Ask AI to show its working before the answer'
metaDescription: 'Get an AI to break down a calculation step by step so you can verify the arithmetic instead of trusting the final number.'
verification: researched
sources:
  - 'https://platform.openai.com/docs/guides/gpt-best-practices'
tags:
  - 'ai'
  - 'prompting'
  - 'verification'
---
An AI can give you a confident total in seconds, but it can also add the wrong row or use the wrong rate. If you only see the final number, you cannot tell where it went wrong. Ask it to show its working first.

## Tell the model to show its working
A model is the AI program that writes the answer. The message you send is called a prompt. Asking it to show its working means writing out each step before giving the final total. It is the same idea as showing your working at school: you can see exactly where a mistake happened.

Models can skip a line, repeat a number, or place a decimal point wrongly. Seeing the steps lets you check the logic, not just the result.

1. Paste the numbers you want calculated into the chat.
2. Add this instruction: Show each step of the calculation, then give the final answer.
3. Read every line and compare it with your source figures. If a step looks wrong, say so and ask the model to recalculate.

Reference: [GPT best practices](https://platform.openai.com/docs/guides/gpt-best-practices)

## Expected result
You should see each line of maths written out, followed by the final answer. If the working contains an error, you can spot it before you use the number.
