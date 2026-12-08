---
title: 'Count rows in 100 CSV files without opening them'
summary: 'Use a short Python script to add up every row across many CSV files in a folder, so you never have to open one.'
category: automation
publishDate: 2026-12-08
seoTitle: 'Count rows in 100 CSV files without opening them'
metaDescription: 'Count total rows across many CSV files at once with a short Python script. No spreadsheets, no opening files.'
verification: researched
sources:
  - 'https://docs.python.org/3/library/glob.html'
  - 'https://docs.python.org/3/using/cmdline.html'
tags:
  - 'python'
  - 'csv'
  - 'automation'
  - 'command-line'
---
You have a hundred CSV files (comma-separated values, plain-text tables) in one folder and need the total row count. Opening each one in a spreadsheet is slow and can freeze your computer. A short script (a small program stored in a file) can count them all without opening a single file.

## Copy this script into the folder
Open a plain text editor such as Notepad or TextEdit. Paste the following text and save the file as `count_rows.py` in the same folder as your CSV files.

```python
import csv
import glob

total = 0

for path in glob.glob('*.csv'):
    with open(path, newline='', encoding='utf-8') as f:
        reader = csv.reader(f)
        rows = sum(1 for _ in reader)
        print(f'{path}: {rows}')
        total += rows

print(f'\nTotal rows: {total}')
```

How it works: `glob.glob('*.csv')` finds every file ending in `.csv` in the current folder. Think of it as asking for every box with a certain label. `csv.reader` opens each file and reads it row by row. A row is one record in the table. `sum(1 for _ in reader)` adds one for each row it finds.

Reference: [glob — Unix style pathname pattern expansion](https://docs.python.org/3/library/glob.html)

## Run the script
Open Terminal on macOS or Linux, or Command Prompt or PowerShell on Windows. Go to the folder with your CSVs. Run:

```
python count_rows.py
```

If `python` does not work, try `python3`.

Expected result: You will see one line per file with its row count, then a grand total at the bottom.

```
sales_jan.csv: 1240
sales_feb.csv: 1198
Total rows: 2438
```

The count includes any header row at the top of each file. A header row is the first line that names the columns. If your files have headers and you want data rows only, subtract one from each file count, or add `next(reader)` before the `sum` line to skip the first row.

Reference: [Command line and environment](https://docs.python.org/3/using/cmdline.html)
