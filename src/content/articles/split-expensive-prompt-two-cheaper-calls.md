---
title: 'Split one expensive AI prompt into two cheaper calls'
summary: 'Split a single complex AI job into a cheap extraction call and a smaller expensive call so you only pay the top model for what matters.'
category: ai
publishDate: 2026-12-05
seoTitle: 'Split one expensive AI prompt into two cheaper calls'
metaDescription: 'Cut AI costs by using a cheap model to extract the relevant bits, then sending only those bits to an expensive model for the final answer.'
verification: researched
sources:
  - 'https://platform.openai.com/docs/models'
tags:
  - 'ai'
  - 'prompting'
  - 'llm'
  - 'cost'
---
One big prompt often asks the AI to read a long document, decide what matters, and write a reply. You pay your most expensive model to read every word, even the ones that do not matter. Split the job into two calls and you pay the expensive rate only for the slice that actually needs it.

## Split the job into “find” and “write”

Think of it like asking an assistant to clip one article from a newspaper, then handing just the clipping to an expensive editor. The assistant is cheap. The editor only reads the clipping, not the whole paper.

In AI terms, a token is a chunk of text the model reads or writes, and providers bill you for them. A model is the AI system that turns your prompt into an answer.

1. Open your AI tool or API and pick the cheapest model that can still follow instructions. Save your expensive model for step two.
2. Paste the long text into the first prompt. Ask the cheap model to extract only the facts or quotes needed to answer your question. Tell it not to write the final answer yet.

   ```
   Read the text below. Extract only the sentences needed to answer: [your question]. Quote them exactly. Do not write the answer.
   ---
   [paste long text here]
   ```

3. Run the call. Copy the extracted quotes.
4. Start a new call with your expensive model. Paste only the quotes, then ask for the final answer.

   ```
   Using only these quotes, answer: [your question]
   ---
   [paste extracted quotes here]
   ```

Reference: [Choose a model](https://platform.openai.com/docs/models)

## Expected result

The expensive model receives a short, focused input instead of the full document. Your bill drops because you are not paying the top rate for irrelevant pages. The answer is often more accurate because the expensive model is not distracted by filler.
