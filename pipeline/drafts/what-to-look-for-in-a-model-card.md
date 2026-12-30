---
title: 'What to look for in a model card'
summary: 'Learn which sections of a model card tell you if an AI model is safe and suitable to download and use.'
category: ai
publishDate: 2026-12-30
seoTitle: 'What to look for in a model card'
metaDescription: 'Read a model card before downloading an AI model. Key sections to check, what they mean, and how to spot missing information.'
verification: researched
sources:
  - 'https://huggingface.co/docs/hub/en/model-cards'
tags:
  - 'ai'
  - 'model-card'
  - 'hugging-face'
  - 'llm'
---
You download an AI model and it behaves nothing like the description promised. Or it refuses to say what data it was trained on. A model card is the document that travels with a model and explains what it does, how it was built, and what it should not be used for.

## Check who made the model and why
Look for the organisation or person who released the model. The card should say what the model is for, such as answering questions, writing code, or generating images. It should also say who the intended users are. If this section is missing, treat the model as untested for your purpose.
Reference: [Model cards](https://huggingface.co/docs/hub/en/model-cards)

## Look at the training data
Training data is the examples used to teach the model. The card should list where the data came from and whether it contains personal information. It should warn you if the data leans heavily toward one language, country, or point of view. This helps you spot bias before you use the model. Bias means the model treats some people or topics unfairly because of patterns in its training data.
Reference: [Model cards](https://huggingface.co/docs/hub/en/model-cards)

## Read the limitations and ethical considerations
The card should list what the model cannot do well. It might struggle with mathematics, facts, or languages other than English. It should also explain risks, such as producing harmful advice or copying private text from its training data. Use this section to decide if the model is safe for your task.
Reference: [Model cards](https://huggingface.co/docs/hub/en/model-cards)

## Find the licence and how you may use it
A licence is the legal permission that says what you are allowed to do with the model. Some licences allow only personal use. Others allow commercial use, which means using the model in a product or service you charge for. Check this before you build anything around the model.
Reference: [Model cards](https://huggingface.co/docs/hub/en/model-cards)

## See how it was evaluated
Evaluation means tests run to check how well the model performs. The card should show scores on standard tests and say how the model compares with others. It should also say who ran the tests and whether they were independent. High scores on a test do not mean the model will work well for your specific data.
Reference: [Model cards](https://huggingface.co/docs/hub/en/model-cards)

## Expected result
After reading these sections, you should be able to answer three questions: what the model is for, whether you are allowed to use it for your purpose, and where it is likely to fail. If the card does not answer them, look for another model or contact the publisher before you download.
