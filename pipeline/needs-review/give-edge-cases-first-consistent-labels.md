---
title: 'Give edge cases first when you want consistent labels'
summary: 'List rare exceptions before ordinary examples when asking an AI to label things, so the model does not default to the most common category.'
category: ai
publishDate: 2026-12-04
seoTitle: 'Give edge cases first for consistent AI labels'
metaDescription: 'A prompting trick: put edge cases before common cases so your AI labels items consistently instead of defaulting to the most frequent tag.'
verification: researched
sources:
  - 'https://platform.openai.com/docs/guides/prompting'
tags:
  - 'prompting'
  - 'ai-labels'
  - 'classification'
---
Ask an AI to label customer emails and it will usually mark almost everything as "general". It chooses the most common label and ignores the rare but important exceptions. List those exceptions first, before the ordinary cases, and the labels stay consistent.

## Why the order changes the answer
A label is a category tag, like "spam", "urgent", or "refund". An edge case is an unusual item that could belong to more than one category. When you describe the normal cases first, the AI learns the common pattern and treats everything that follows as more of the same. When you lead with the exceptions, the model checks them first and only uses the common label when nothing else fits.

Think of it like showing a teacher the odd examples before the easy ones, so the rule does not swallow the exception.

Reference: [Prompt engineering](https://platform.openai.com/docs/guides/prompting)

## Put the edge cases first in your prompt
1. Decide on your labels. Write them down before you open the chat.
2. List the tricky items. These are messages or rows that look like one label but should be another.
3. Write your prompt — the instruction you type into the AI. Start with the labels, then give two or three edge cases with the correct label for each. Add the ordinary examples last.
4. Tell the model to check the edge cases before it picks the common label. The common label is the default, meaning the option the AI chooses when it is not sure.

Example:

Label each support ticket as billing, technical, or other.

Edge cases — check these first:
- "I was charged after I cancelled" = billing
- "The app works on my phone but not my laptop" = technical

Normal tickets:
- "Where is my invoice?" = billing
- "How do I reset my password?" = technical

Now label this ticket:
[Paste your ticket here]

Reference: [Prompt engineering](https://platform.openai.com/docs/guides/prompting)

## Expected result
The model returns the same label for the same kind of tricky ticket every time. It no longer marks every unclear message as the most common category. If you run the same prompt on ten similar tickets, the labels should not jump around for no reason.

## Test it on five items
Copy five real items that caused problems before. Run them through the prompt. If two similar items get different labels, add that pair as another edge case at the top of the prompt and try again.

Start with the exceptions. The common cases will wait.
