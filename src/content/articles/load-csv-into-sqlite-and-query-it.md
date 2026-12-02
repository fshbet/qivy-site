---
title: 'Load a CSV into SQLite and query it instead of scrolling'
summary: 'Open a big CSV in SQLite and run questions against it, so you never have to scroll through thousands of spreadsheet rows again.'
category: automation
publishDate: 2026-12-02
seoTitle: 'Load CSV into SQLite and query it'
metaDescription: 'Load a CSV into SQLite, inspect the columns, and run queries instead of scrolling through a spreadsheet. Step-by-step commands for the sqlite3 command-line t...'
verification: researched
sources:
  - 'https://www.sqlite.org/cli.html'
  - 'https://www.sqlite.org/lang_select.html'
tags:
  - 'sqlite'
  - 'csv'
  - 'automation'
---
A CSV with thousands of rows is a pain to read in a spreadsheet. You scroll, filter, and still lose your place. SQLite stores that file in a single database file on your computer, so you can ask it for exactly the rows you want instead of scrolling.

## Check that sqlite3 is installed

Open your terminal. Type:

```bash
sqlite3 --version
```

If you see a version number, you are ready. If the computer says the command is not found, download the SQLite command-line tool from the SQLite website.

sqlite3 is the command-line program that lets you talk to a SQLite database. A database is an organised collection of data, and SQLite keeps the whole thing in one ordinary file on your disk.

Reference: [SQLite command-line shell](https://www.sqlite.org/cli.html)

## Start a database and load your CSV

1. Move your CSV file into an empty folder.
2. In your terminal, open that folder and start a new database:

```bash
sqlite3 expenses.db
```

expenses.db is the file that will hold your database. You can call it anything.

3. Tell SQLite to read CSV files:

```
.mode csv
```

4. Turn on headers so column names show up later:

```
.headers on
```

5. Import the file:

```
.import expenses.csv expenses
```

expenses after the filename is the name of the table SQLite will create. A table is like one sheet in a spreadsheet, with rows and columns.

Because the table does not exist yet, SQLite creates it and uses the first line of your CSV as column names. Everything below that line becomes data.

Reference: [SQLite command-line shell — .import and .mode](https://www.sqlite.org/cli.html)

## See the columns and ask your first question

Check what columns were created:

```
.schema expenses
```

Switch to a tidy table view:

```
.mode column
.headers on
```

Look at the first few rows:

```sql
SELECT * FROM expenses LIMIT 5;
```

LIMIT 5 means "show me only five rows."

Now ask a question instead of scrolling. For example, if your CSV has a column called amount:

```sql
SELECT * FROM expenses WHERE amount > 1000;
```

SQL is Structured Query Language, a plain-text way to ask a database for specific rows. WHERE means "only give me rows where this is true."

Reference: [The SELECT statement](https://www.sqlite.org/lang_select.html)

## Expected result

After `.import`, SQLite should import without an error message. After `SELECT`, you should see a small, tidy table instead of a long scrolling sheet. If you see column names and data, it worked.

You can keep adding queries. `SELECT SUM(amount) FROM expenses;` adds up a column. `SELECT COUNT(*) FROM expenses;` counts rows.

Close the database with:

```
.quit
```
