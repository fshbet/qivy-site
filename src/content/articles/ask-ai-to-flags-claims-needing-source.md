---
title: 'Ask an AI to flag claims that need a source'
summary: 'Ask your AI model to scan your draft and list every claim that needs a source, so you can fix or delete unsupported statements before publishing.'
category: ai
publishDate: 2026-12-06
seoTitle: 'Ask an AI to flag claims that need a source'
metaDescription: 'Paste your draft into an AI chat and ask it to flag every claim that needs a source. A quick pre-publish check for unsupported statements.'
verification: researched
sources:
  - 'https://platform.openai.com/docs/guides/prompt-engineering'
tags:
  - 'ai'
  - 'prompting'
  - 'writing'
  - 'fact-checking'
---
You wrote a draft, but you are not sure which statements need evidence. Ask your AI model to scan it and list every claim that needs a source. The check takes minutes and happens before you publish.

## Paste your draft into the chat
1. Open your AI chat tool and start a new chat.
2. Paste your draft into the message box.
3. On a new line, paste this prompt:

```
Read the draft below. For every sentence that makes a claim about the world — a statistic, a quote, a cause-and-effect statement, or anything that is not common knowledge — flag it. List each flagged claim, quote the exact words, and say briefly why it needs a source. Do not rewrite the draft.
```

4. Send the message.

## Check what the model returns
The model replies with a list. Each item shows the exact sentence and a short reason.

Example:

Claim: "The average temperature has risen by 1.1 degrees Celsius since 1850."
Reason: It is a specific statistic. Readers cannot check it without a source.

Claim: "Everyone agrees we must act now."
Reason: It is a generalisation, not a fact anyone can verify.

Think of it like showing your working in maths: you state the answer and point to the proof.

Reference: [OpenAI prompt engineering guide](https://platform.openai.com/docs/guides/prompt-engineering)

## Fix or remove each flag
For every flagged claim, pick one:
- Add a link to a source you trust.
- Reword it so it is clearly your opinion.
- Delete it if you cannot back it up.

Do not change the draft until you have reviewed every flag.

## Expected result
You get a short list of sentences to check. The draft stays unchanged until you edit it. You publish knowing which statements need evidence.
