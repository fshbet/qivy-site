---
title: 'Get the right Excel formula by describing it'
summary: 'Tell an AI assistant what you want your spreadsheet to do, then paste the formula it gives you into Excel.'
category: ai
publishDate: 2026-12-30
seoTitle: 'Get Excel formula by describing it | Qivy'
metaDescription: 'Describe the Excel result you need in plain words, get an AI-written formula, and paste it into your sheet. Includes an XLOOKUP example from Microsoft.'
verification: researched
sources:
  - 'https://support.microsoft.com/en-us/excel/functions/xlookup-function'
tags:
  - 'excel'
  - 'ai'
  - 'spreadsheet'
  - 'formula'
---
You need a formula but cannot remember the right function or how to arrange its brackets. Instead of hunting through menus, describe the result you want in plain words and let an AI assistant write the formula for you.

## Tell the AI what your sheet contains
Mention the column names, the cell you are looking at, and what the answer should look like. For example: "Column A has product names, column B has prices. Find the price for the product in cell D2." The more specific you are, the closer the formula will match your layout. Think of it like giving a taxi driver the full address instead of just the suburb.

## Ask the AI for the formula
Paste your description into the AI assistant. Ask it to return only the formula, with no explanation. Copy what it gives you.

## Paste it into the formula bar
Select the cell where the answer should appear. Click the formula bar — the box at the top of Excel where you enter or edit a formula — and paste the formula. Press Enter.

## Check the result
Look at the cell. If it shows the value you expected, the formula works. If it shows an error such as #N/A or #VALUE!, check that your column names and cell references match the sheet exactly.

Expected result: The cell displays the matching value, not an error message.

## When the formula uses XLOOKUP
XLOOKUP searches for a value in one range and returns a matching value from another range. A range is a group of cells, such as A2:A10. Microsoft describes it as a flexible replacement for older lookup functions.

```
=XLOOKUP(D2, A2:A10, B2:B10, "Not found")
```

This looks for the value in D2 inside A2:A10 and returns the matching value from B2:B10. If nothing matches, it shows "Not found".

Reference: [XLOOKUP function](https://support.microsoft.com/en-us/excel/functions/xlookup-function)
