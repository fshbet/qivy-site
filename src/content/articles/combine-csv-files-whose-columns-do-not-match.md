---
title: 'Combine CSV files whose columns do not match'
summary: 'Stack CSV exports with different columns into one table using pandas, matching columns by name instead of by position.'
category: automation
publishDate: 2026-12-31
seoTitle: 'Combine CSVs with mismatched columns'
metaDescription: 'Use pandas concat to merge CSV files with different columns into one table, with blanks where a file never had that column.'
verification: researched
sources:
  - 'https://pandas.pydata.org/docs/reference/api/pandas.concat.html'
  - 'https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html'
  - 'https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.to_csv.html'
  - 'https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.rename.html'
  - 'https://docs.python.org/3/library/glob.html'
tags:
  - 'pandas'
  - 'csv'
  - 'python'
  - 'data-cleaning'
---
Twelve exports from the same system, and three of them have an extra column because somebody added a field in March. Paste them into one spreadsheet and the rows slide sideways under the wrong headings. Pandas can stack them by column name instead of by position, which is the difference between a clean table and a silent mess.

## Why matching by name is the whole trick

A spreadsheet stacks rows by position: whatever is in the fourth column goes under the fourth heading. Pandas stacks them by name, so an `amount` column lands under `amount` wherever it happens to sit in the file.

The part that does the work is `pandas.concat`. Its `join` argument takes `'inner'` or `'outer'` and defaults to `'outer'`, which means keep every column from every file. The documentation puts it plainly: columns outside the intersection are filled with `NaN` values, which is the pandas way of writing "nothing here".

Reference: [pandas.concat](https://pandas.pydata.org/docs/reference/api/pandas.concat.html)

## Read every file and stack them

Put the CSV files in one folder and run this from that folder. It is Python, and it works the same in Windows PowerShell, macOS and Linux.

```python
import glob
import pandas as pd

frames = []
for path in sorted(glob.glob("*.csv")):
    frame = pd.read_csv(path)
    frame["source_file"] = path      # so you can trace any row back
    frames.append(frame)

combined = pd.concat(frames, join="outer", ignore_index=True, sort=False)
combined.to_csv("combined.csv", index=False)
```

Install pandas first with `pip install pandas` if it is not already there.

Three arguments are doing something you want. `ignore_index=True` renumbers the rows from 0 upwards, so you do not end up with four rows all called 0. `sort=False` leaves the columns in the order they were met rather than alphabetically. `index=False` on the way out stops pandas writing the row numbers as a first unnamed column.

Reference: [pandas.read_csv](https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html)

## Write it back out without an extra column

The last line saves the result. `index=False` matters more than it looks: `to_csv` writes the row names by default, so leaving it out gives you a first column of numbers with no heading, which then breaks the next tool that reads the file.

Reference: [pandas.DataFrame.to_csv](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.to_csv.html)

## Sort the file names, do not trust the folder

`glob.glob` returns paths in no particular order, and the documentation says so outright: whether the results are sorted depends on the file system. Wrapping it in `sorted()` is one word and it makes the output of the script the same every time it runs.

Reference: [glob](https://docs.python.org/3/library/glob.html)

## Expected result

`combined.csv` holds every row from every file. It has the union of all the columns, and a cell is empty wherever a file never had that column. A `source_file` column tells you which export each row came from.

Check the shape before you trust it:

```python
print(combined.shape)
print(combined.isna().sum())
```

The first number from `shape` should equal the total rows across all the files. The second command counts the blanks per column, which is how you spot a column that exists in only one file — often a typo in a heading rather than a real new field.

## When the blanks are really a renamed column

An unexpected column full of blanks usually means two files spell the same thing differently, such as `Amount` and `amount`. Rename before stacking, not after:

```python
frame = frame.rename(columns=str.lower)
```

`columns` accepts a function as well as a dictionary, so `str.lower` lowercases every heading in one go. Do that to each frame before it joins the list, then stack.

Reference: [pandas.DataFrame.rename](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.rename.html)
