---
title: 'Fill a Word letter from a list of names'
summary: 'Keep the letter as a Word template with placeholders, then loop over a CSV of names and save one finished document per row.'
category: automation
publishDate: 2027-01-02
seoTitle: 'Fill a Word letter from a CSV of names'
metaDescription: 'Write the letter once in Word with placeholders, then let Python save one copy per name from a CSV, keeping every heading and logo intact.'
verification: researched
sources:
  - 'https://docxtpl.readthedocs.io/en/latest/'
  - 'https://docs.python.org/3/library/csv.html'
tags:
  - 'python'
  - 'word'
  - 'automation'
  - 'docx'
  - 'mail-merge'
---
Forty letters, forty names, one Word file. Copying the name in, saving under a new filename and doing it again is an hour of work in which the only interesting thing that can happen is a mistake. The letter stays the same; only a few fields move.

Keep the letter in Word, put placeholders where the names go, and let a short script produce one file per row.

## Put placeholders in the Word file

Open the letter in Word and replace the parts that change with a placeholder in double curly braces, such as `{{ first_name }}` or `{{ invoice_total }}`. Save it as `letter_template.docx`.

The library used below renders Word files with Jinja2, a template language where `{{ name }}` means "put the value of name here". Its documentation notes that because Jinja2 does the work, all Jinja2 tags and filters can be used inside the Word document. Formatting is not affected: the placeholder keeps the font, the heading styles and the logo around it, because you are editing the text of a real Word file rather than rebuilding it.

Reference: [Welcome to python-docx-template's documentation!](https://docxtpl.readthedocs.io/en/latest/)

## Install the library under its short name

The package is published as `docxtpl`, not under the longer project name.

```bash
pip install docxtpl
```

Reference: [Welcome to python-docx-template's documentation!](https://docxtpl.readthedocs.io/en/latest/)

## Put the names in a CSV with matching column headings

Make a file called `names.csv` whose first row names the columns, using exactly the words inside your placeholders.

```text
first_name,last_name,invoice_total
Asha,Menon,14250
Ravi,Kulkarni,9800
```

Python reads that with `csv.DictReader`, which maps each row to a dictionary keyed by the first row's headings — so the column names become the placeholder names with nothing in between. Open the file with `newline=""`, which the documentation asks for: without it, newlines inside quoted fields are not read correctly and an extra carriage return can appear on writing.

Reference: [csv — CSV file reading and writing](https://docs.python.org/3/library/csv.html)

## Render one document per row

Save this as `merge.py` next to the template and the CSV.

```python
import csv
from pathlib import Path

from docxtpl import DocxTemplate

Path("letters").mkdir(exist_ok=True)

with open("names.csv", newline="", encoding="utf-8") as handle:
    for row in csv.DictReader(handle):
        doc = DocxTemplate("letter_template.docx")
        doc.render(row)
        doc.save(f"letters/{row['first_name']}-{row['last_name']}.docx")
```

Then run it:

```bash
python merge.py
```

The template is loaded again inside the loop on purpose, so every letter starts from the untouched original rather than from the previous one. `row` is handed to `render` as it stands, which is why the headings have to match the placeholders.

Reference: [Welcome to python-docx-template's documentation!](https://docxtpl.readthedocs.io/en/latest/)

## Expected result

A `letters` folder holding one `.docx` per row, named after the person, each one identical to the template except for the filled fields. Open two of them and check the formatting survived before sending any.

Both commands work the same way in Windows PowerShell. If `python` is not found there, try `py` instead.
