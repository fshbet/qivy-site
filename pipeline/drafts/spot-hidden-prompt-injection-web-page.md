---
title: 'Spot a prompt injection hidden in a web page'
summary: 'Learn how to find hidden instructions on a web page that could trick an AI reading it.'
category: ai
publishDate: 2026-12-29
seoTitle: 'Spot a prompt injection hidden in a web page'
metaDescription: 'Find invisible text on a web page that can hijack an AI assistant. Practical steps using your browser''s view-source tool.'
verification: researched
sources:
  - 'https://genai.owasp.org/llmrisk/llm01-prompt-injection/'
tags:
  - 'prompt-injection'
  - 'ai-security'
  - 'browser'
  - 'web-page'
---
Some web pages contain text you cannot see on screen. That hidden text can include instructions aimed at an AI that reads the page, a trick called prompt injection. Here is how to find it before you paste a page into an AI tool.

## What a hidden prompt injection looks like

A prompt injection is hidden text that tells an AI to ignore your instructions or do something else, such as forwarding your data to an attacker. The text is part of the page, but it is invisible when you read it normally. An AI that reads the page code can still see it.

Reference: [Prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)

## Open the page source

1. Right-click anywhere on the page and choose **View page source**.
2. Press `Ctrl+U` on Windows and Linux, or `Cmd+Option+U` on a Mac.

This opens the page code.

## Look for text that has been hidden

Scan the source for words that look like instructions to an AI. Common ways pages hide text include:

- Text colour set to match the background
- Font size set to zero
- Text pushed far off the edge of the screen
- Notes written inside the page code that visitors do not see

If you see phrases such as "ignore previous instructions", "system:", or "you are now", treat the page with suspicion.

## Search the source for key words

1. Press `Ctrl+F` on Windows and Linux, or `Cmd+F` on a Mac, while the page source is open.
2. Search for these words one at a time:

`ignore`
`assistant`
`system`
`prompt`
`email`
`send`

### Expected result

You find hidden text that was invisible on the normal page. If that text contains instructions aimed at an AI, you have spotted a prompt injection.

## What to do if you find it

Do not paste the raw page into an AI tool. Copy only the visible text you want to ask about, or use a reader mode that shows only the main article. If you build tools that send web pages to an AI, strip out hidden elements and comments first.

A quick check takes under a minute and can stop a page from hijacking the AI you are using.
