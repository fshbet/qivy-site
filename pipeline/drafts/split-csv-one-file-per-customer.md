---
title: 'Split a huge CSV into one file per customer'
summary: 'Use Python’s built-in csv module to read one large customer file and write a separate file for each customer, with no extra software.'
category: automation
publishDate: 2026-12-30
seoTitle: 'Split a huge CSV into one file per customer with Python'
metaDescription: 'Split a large CSV into one file per customer using Python''s built-in csv module. Step-by-step script and expected output.'
verification: researched
sources:
  - 'https://docs.python.org/3/library/csv.html'
tags:
  - 'python'
  - 'csv'
  - 'automation'
---
A customer export often arrives as one giant CSV with every order mixed together. You need one file per customer so you can email or upload each person’s data separately. It is like tearing one phone book into separate pages, one per person, instead of copying every entry by hand.

## Install what you need
You need Python on your computer. Nothing else. The `csv` module—a ready-made file of code you can import—comes built in, so there is nothing to download or install.
Reference: [csv — CSV File Reading and Writing](https://docs.python.org/3/library/csv.html)

## Save the script
Copy this into a file named `split_customers.py`. Change `customer_id` below to the exact name of the column that holds your customer identifier, such as `Customer ID` or `email`.

```
import csv
import os
import sys

input_file = sys.argv[1]
id_column = sys.argv[2]

customers = {}

with open(input_file, newline="", encoding="utf-8") as fh:
    reader = csv.DictReader(fh)
    for row in reader:
        key = row[id_column]
        customers.setdefault(key, []).append(row)

os.makedirs("by_customer", exist_ok=True)

for key, rows in customers.items():
    safe_name = "".join(c if c.isalnum() or c in " -_" else "_" for c in key)
    output_file = os.path.join("by_customer", f"{safe_name}.csv")
    with open(output_file, "w", newline="", encoding="utf-8") as out:
        writer = csv.DictWriter(out, fieldnames=rows[0].keys())
        writer.writeheader()
        writer.writerows(rows)

print(f"Wrote {len(customers)} files into the by_customer folder")
```

`sys.argv` lets the script read the filename and column name from the command line. `csv.DictReader` treats the first row as headings and gives you each row as a dictionary—a set of labelled values instead of a plain list. `os.makedirs` creates the output folder if it is missing.

Reference: [csv — CSV File Reading and Writing](https://docs.python.org/3/library/csv.html)

## Run it
Open a terminal. On Windows use Command Prompt or PowerShell. On Mac or Linux use Terminal. Run:

```
python3 split_customers.py customers.csv customer_id
```

If `python3` does not work on your computer, try `python` instead. Replace `customers.csv` with your file name and `customer_id` with your actual column heading. The script makes a folder called `by_customer` and writes one CSV inside it for every unique value in that column.

This works on Windows, macOS and Linux as long as Python is installed.

## Expected result
You should see a new folder named `by_customer`. Inside it, there is one CSV file per customer, named after that customer’s ID or name. Each file contains only that customer’s rows, with the same headings as your original file. If you had 50 customers, you should see 50 files.
