---
title: 'Save the tables on a web page with pandas'
summary: 'One pandas call reads every table on a page into a list of data frames, and the match argument picks the one you want before you save it.'
category: automation
publishDate: 2027-01-02
seoTitle: 'Save web page tables with pandas'
metaDescription: 'Copying a table off a web page by hand mangles the columns. The pandas read_html call pulls every table into a data frame, ready to save as CSV.'
verification: researched
sources:
  - 'https://pandas.pydata.org/docs/reference/api/pandas.read_html.html'
  - 'https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.to_csv.html'
tags:
  - 'pandas'
  - 'python'
  - 'csv'
  - 'automation'
  - 'web-scraping'
---
The figures you need are in a table on a web page. Selecting it and pasting into a spreadsheet drops the columns into one cell, or turns dates into something else, or quietly loses the last row. Saving the page and picking the numbers out by hand is worse.

pandas reads tables off a page directly. One call, and every table on it comes back as something you can save.

## Install pandas and a parser

The reader needs a parsing library underneath it, and the documentation is explicit that one of three must be present: lxml, html5lib or beautifulsoup4. With none of them, the call fails before it reaches the page.

```bash
pip install pandas lxml
```

Reference: [pandas.read_html](https://pandas.pydata.org/docs/reference/api/pandas.read_html.html)

## Read every table on the page

The first argument can be a URL, a path or a file-like object. The result is always a list of data frames — a data frame being pandas' name for a table in memory, with named columns and numbered rows.

```python
import pandas as pd

tables = pd.read_html("https://example.com/report.html")
print(len(tables))
print(tables[0].head())
```

The documentation is clear that the function always returns a list or fails outright: it does not hand back an empty list except in rare cases. So a result of one table is still a list with one item in it, and `tables[0]` is how you reach it.

One caveat from the docs is worth knowing before you blame your code: lxml accepts only the http, ftp and file protocols for a URL.

Reference: [pandas.read_html](https://pandas.pydata.org/docs/reference/api/pandas.read_html.html)

## Pick the table you want instead of counting them

A page with navigation and layout tables can return a dozen entries, and the index you want today will be a different index tomorrow. The `match` parameter solves this: only tables containing text matching that string or regular expression are returned.

```python
tables = pd.read_html("https://example.com/report.html", match="Revenue")
df = tables[0]
```

The default is `'.+'`, which matches any non-empty string and therefore returns everything. The documentation suggests that unless the page is extremely simple, you will probably want to pass something here.

Reference: [pandas.read_html](https://pandas.pydata.org/docs/reference/api/pandas.read_html.html)

## Write it out as a CSV

Once the table is a data frame, saving it is one method call. Pass `index=False` unless you want the row numbers as a first column, since `index` controls whether row names are written and defaults to true.

```python
df.to_csv("revenue.csv", index=False)
```

Reference: [pandas.DataFrame.to_csv](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.to_csv.html)

## Expected result

A CSV with the same columns as the table on the page, in the same order, with the numbers intact. Open it once and compare the first and last rows against the page before you build anything on top of it.

All four snippets work the same in Windows PowerShell. Re-running the script is how you get next month's figures, so keep it rather than the CSV.
