---
title: 'Pull dates and amounts out of an email into fields'
summary: 'Ask an AI to read an invoice email and return the date and amount in fixed fields you can copy into a spreadsheet.'
category: ai
publishDate: 2026-12-04
seoTitle: 'Extract email dates and amounts with AI'
metaDescription: 'Use an AI model to pull invoice dates and amounts from an email into fixed fields for your spreadsheet.'
verification: researched
sources:
  - 'https://platform.openai.com/docs/guides/structured-outputs'
tags:
  - 'email'
  - 'ai'
  - 'structured-data'
  - 'spreadsheet'
---
You receive invoices by email. Copying the date and amount into a spreadsheet by hand is slow and easy to get wrong. Ask an AI to read the email and return the details in fixed fields instead. Fixed fields are labelled boxes where each piece of information goes.

## Paste the email into an AI chat

1. Open the email and copy the message body.
2. Open a chat with an AI model that can return information in a plain-text format made of labelled boxes, called JSON.
3. Paste this prompt, then paste the email body below it:

```
Return the dates and money amounts in this email as JSON with these fields:
- invoice_date
- due_date
- amount
- currency

If a field is not in the email, leave it blank. Do not add any other text.

Email:
<PASTE EMAIL HERE>
```

4. Send the message.

Reference: [Structured outputs](https://platform.openai.com/docs/guides/structured-outputs)

## Check the fixed fields

The model should reply with only the JSON block. Look for the four labelled boxes: invoice_date, due_date, amount and currency. Copy each value into the matching column in your spreadsheet or database. If a box is empty, the email did not contain that detail.

## Expected result

You should see a short block like this:

```
{
  "invoice_date": "2024-05-10",
  "due_date": "2024-05-25",
  "amount": "1250.00",
  "currency": "INR"
}
```

If the model adds sentences around the block, ask it to reply with JSON only.

If the email contains bank details or customer information, use a local model or your organisation's approved AI instead of a public chat.
