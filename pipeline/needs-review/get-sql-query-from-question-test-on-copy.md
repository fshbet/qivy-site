---
title: 'Get an SQL query from a question and test it on a copy'
summary: 'Ask an AI to write SQL from a plain-language question, then run it safely on a copy of your database before touching the original data.'
category: ai
publishDate: 2026-12-30
seoTitle: 'Get SQL from a question and test it on a copy'
metaDescription: 'Turn a question into SQL with AI, copy your SQLite database, and run the query on the copy to check it before using it on real data.'
verification: researched
sources:
  - 'https://www.sqlite.org/cli.html'
tags:
  - 'ai'
  - 'sqlite'
  - 'sql'
  - 'database'
---
You have a question about your data, but writing SQL takes time, and one mistake can change or delete the wrong rows. SQL is the language used to ask a database for information. Ask an AI to write the query for you, then try it on a copy of the database so you can see the result without risking the original.

## Turn your question into SQL

Paste your question into your AI assistant. If you know them, include the table names. For example: "Which customers spent more than ₹1,000 last month?" Ask it to show its working, which people call chain-of-thought prompting, so you can check the logic before you run anything. Copy the SQL block it gives you.

## Copy the database file first

SQLite keeps a whole database in one ordinary file. Copying it first means your experiment cannot harm the original.

1. Find your file ending in `.db`.
2. Make a copy.

Linux or macOS:

    ```bash
    cp sales.db sales-copy.db
    ```

Windows PowerShell:

    ```powershell
    Copy-Item sales.db sales-copy.db
    ```

This is like photocopying a form before you fill it in.

## Open the copy and run the query

SQLite comes with a command-line tool. CLI means you type text commands instead of clicking buttons. Open your terminal and run:

```bash
sqlite3 sales-copy.db
```

Paste the query from the AI and press Enter:

```sql
SELECT name, total FROM customers WHERE total > 1000;
```

When you are finished, type `.quit` and press Enter.

Reference: [SQLite command-line shell](https://www.sqlite.org/cli.html)

## Expected result

You should see rows of data, or a message saying no rows match. If you see an error such as `no such table: customers`, check the spelling in your query and try again. Because you ran it on a copy, the original file is unchanged.

## Next steps

If the results look right, run the same query on your real database or save the query in a `.sql` file. If they look wrong, adjust your question and ask the AI again. Testing on a copy means a bad query only wastes a few seconds.
