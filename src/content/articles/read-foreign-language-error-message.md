---
title: 'Read an error message written in a language you do not speak'
summary: 'Use an AI vision model to translate and explain technical errors from screenshots of software you cannot read.'
category: ai
publishDate: 2026-12-08
seoTitle: 'Translate foreign language error messages with AI'
metaDescription: 'Stop struggling with foreign language software errors. Use AI vision to translate and solve technical issues from screenshots.'
verification: researched
sources:
  - 'https://openai.com/index/hello-gpt-4o/'
tags:
  - 'ai'
  - 'troubleshooting'
  - 'translation'
  - 'productivity'
---
You are using a piece of software or a device configured in a language you do not speak. A critical error pops up on the screen. Because it is a system dialogue box, you cannot highlight the text to copy it into a translator.

## Capture the error as an image

Do not try to type the characters by hand. Technical terms in foreign languages often use symbols or specific scripts that are easy to mistype. Instead, take a screenshot of the entire window.

1. On Windows, press `Win + Shift + S` to capture the area.
2. On Mac, press `Cmd + Shift + 4` to select the error box.
3. On a physical device, take a clear photo of the screen with your phone.

## Use a vision model for context

Standard translators often fail with technical errors because they translate words literally. They might translate "Drive" as "steering a car" instead of "a hard disk". 

Use a vision-capable AI model (such as GPT-4o or Claude 3.5 Sonnet) which can "see" the image and understand the software context. This is like showing a photo of a broken engine to a mechanic instead of trying to describe the part in a language you barely know.

Upload the image and use this prompt:

`"I do not speak this language. Please translate this error message. Tell me exactly what is wrong and give me a step-by-step list of how to fix it. If the error refers to a specific setting or menu, tell me the English name of that setting."`

Reference: [GPT-4o Capabilities](https://openai.com/index/hello-gpt-4o/)

## Verify the translation

AI can occasionally misread a character. To ensure the advice is correct, ask the AI to provide the original text in the source language alongside the translation.

1. Request: "Show me the original text of the error and the translated version side-by-side."
2. Copy the original text.
3. Paste it into a second, different AI tool or a dedicated translator to see if the meaning remains the same.

## Expected result

You will receive a plain-English explanation of the error. Instead of seeing a string of unfamiliar characters, you will see a result like: "The software cannot find the license file. Go to Settings > Account and re-enter your key."
