---
title: 'Export every table in a database to its own CSV'
summary: 'Save every table in a SQLite database as its own CSV file with a short Python script you can run in ten minutes.'
category: automation
publishDate: 2026-12-06
seoTitle: 'Export every database table to CSV'
metaDescription: 'Export every table in a SQLite database to its own CSV file using a short Python script and the standard library.'
verification: researched
sources:
  - 'https://docs.python.org/3/library/sqlite3.html'
  - 'https://docs.python.org/3/library/csv.html'
tags:
  - 'sqlite'
  - 'csv'
  - 'python'
  - 'automation'
  - 'database'
---
You have a database with many tables, and you need each one as its own CSV file. CSV means comma-separated values: a plain-text file where each row is separated by commas. Saving the tables one by one is slow.

## What you need
- A SQLite database file. SQLite keeps every table in a single file on your disk, like a workbook with many sheets.
- Python. It is already on most computers, and it includes the tools for reading databases and writing CSV files.

## Save and run the script
1. Copy the code below into a file named `export_tables.py`.
2. Open a terminal or command prompt in the same folder as your database file.
3. Run this command, replacing `mydatabase.db` with your file name:

```bash
python3 export_tables.py mydatabase.db
```

If your computer calls it `python` instead of `python3`, use that word.

```python
import csv
import sqlite3
import sys

if len(sys.argv) != 2:
    print("Usage: python export_tables.py <database-file>")
    raise SystemExit(1)

db_path = sys.argv[1]
connection = sqlite3.connect(db_path)
cursor = connection.cursor()

cursor.execute("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name")
tables = cursor.fetchall()

for (table_name,) in tables:
    cursor.execute(f"SELECT * FROM {table_name}")
    rows = cursor.fetchall()
    column_names = [description[0] for description in cursor.description]

    with open(f"{table_name}.csv", "w", newline="", encoding="utf-8") as csvfile:
        writer = csv.writer(csvfile)
        writer.writerow(column_names)
        writer.writerows(rows)

connection.close()
print(f"Exported {len(tables)} tables.")
```

## Expected result
You will see one new `.csv` file for every table in the database, sitting in the same folder. Each file is named after its table. The first line contains the column names. Every line after that contains one row of data.

## How it works
The script asks SQLite for the names of all tables. It then reads each table row by row. The column names come from the query result, and Python's CSV writer turns the rows into comma-separated text. Think of it like opening each sheet in a workbook and choosing "Save as CSV" for each one, except the computer does all the sheets at once.

Reference: [sqlite3 module](https://docs.python.org/3/library/sqlite3.html)
Reference: [csv module](https://docs.python.org/3/library/csv.html)
