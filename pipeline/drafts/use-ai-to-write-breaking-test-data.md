---
title: 'Use an AI model to write test data that breaks your validation'
summary: 'Ask a model to generate invalid inputs for your validation rules, then run them to find bugs before users do.'
category: ai
publishDate: 2026-12-07
seoTitle: 'AI test data that breaks your validation'
metaDescription: 'Use an AI model to generate inputs that should fail your validation rules, then run them to catch bugs before they reach production.'
verification: researched
sources:
  - 'https://json-schema.org/understanding-json-schema/'
  - 'https://platform.openai.com/docs/guides/structured-outputs'
tags:
  - 'ai'
  - 'testing'
  - 'validation'
---
You wrote rules that check user input. For example, an email must contain an @ sign, or an age must be between 18 and 120. You assume bad data will be rejected. The only way to know is to feed it bad data on purpose.

## Paste your validation rules into the chat

Copy your validation code, schema, or form rules into the AI conversation. If you use JSON Schema, paste that. If you wrote a checking function, paste that instead.

Ask the model to generate inputs that should fail every rule. Include missing fields, wrong data types, empty text, numbers outside the allowed range, and lookalike addresses such as "user at example dot com".

Do not ask for good examples. Ask only for bad ones.

Think of it like giving a friend your house rules and asking them to find every way to break in.

Reference: [Understanding JSON Schema](https://json-schema.org/understanding-json-schema/)

## Ask for the data in a format your code can read

Tell the model to return the bad inputs as a JSON array or CSV. A JSON array is a list wrapped in square brackets. Each item can include the bad input and the error you expect.

Copy and paste this prompt:

"Here are my validation rules: [paste your rules here]. Generate 20 test inputs that should fail validation. Return them as a JSON array with these fields: input, expectedError, ruleBroken. Include edge cases such as empty strings, wrong types, and missing required fields."

An edge case is an input at the extreme edge of what is allowed, such as age 0 or age 200.

Reference: [Structured outputs](https://platform.openai.com/docs/guides/structured-outputs)

## Save the output and run it through your validator

Save the model's output as test-cases.json. A validator is a program that checks whether input follows your rules.

Run your validator against each item in the file. Any bad input that your validator accepts is a bug. Fix the rule, then generate more test data and repeat.

Reference: [Understanding JSON Schema](https://json-schema.org/understanding-json-schema/)

## Expected result

You should see a short list of inputs that broke your rules but were accepted anyway. Fix those rules. Then ask the model for new bad data and run the check again. Repeat until invalid data is rejected every time.
