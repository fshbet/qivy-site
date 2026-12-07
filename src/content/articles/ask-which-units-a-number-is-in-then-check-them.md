---
title: 'Ask which units a number is in, then check them'
summary: 'When an AI gives you a number without units, ask what unit it is in and check it before you act.'
category: ai
publishDate: 2026-12-07
seoTitle: 'Ask which units a number is in, then check them'
metaDescription: 'AI answers often miss units. Ask what unit a number is in, then check it against a trusted source before you use it.'
verification: researched
sources:
  - 'https://platform.openai.com/docs/guides/prompt-engineering'
tags:
  - 'ai'
  - 'prompting'
  - 'verification'
---
A number without a unit is meaningless. An AI might tell you a dose is 5 or a wall is 100 thick, but not say milligrams or millimetres. If you act on the wrong unit, the result can be wrong or dangerous.

## Ask for the unit before you use the number
A prompt is the message you type into an AI tool. Add an instruction to your prompt. Tell the AI to state the unit for every number, and to say when it does not know.

Example:
```
For every number in your answer, state the unit it is in. If you are not sure of the unit, say so instead of guessing.
```
This is like asking a builder whether a measurement is in millimetres or inches before you cut the wood.

Reference: [Prompt engineering](https://platform.openai.com/docs/guides/prompt-engineering)

## The same number means different things in different units
One hundred could be 100 millimetres, about the width of a smartphone, or 100 centimetres, about the height of a kitchen counter. The AI does not know which one you mean unless you ask.

Reference: [Prompt engineering](https://platform.openai.com/docs/guides/prompt-engineering)

## Check the unit against something you trust
Do not assume the AI is right. Compare the unit with the packet, manual, or specification sheet for the item, material, or medicine.

Steps:
1. Copy the number and unit from the AI answer.
2. Open the label, manual, or specification sheet for what you are measuring.
3. Confirm the unit matches what the AI said.
4. If it does not match, tell the AI the correct unit and ask it to recalculate.

Reference: [Prompt engineering](https://platform.openai.com/docs/guides/prompt-engineering)

## Expected result
The AI returns numbers with units attached. You catch mismatches before you cut material, mix ingredients, or enter a value into a form. If the unit is wrong, you fix it before it wastes time or money.
