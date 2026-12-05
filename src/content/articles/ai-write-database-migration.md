---
title: 'Get an AI model to write your database migration'
summary: 'Ask an AI to draft the SQL for a database schema change, then review and test it before applying it.'
category: ai
publishDate: 2026-12-05
seoTitle: 'AI write database migration SQL'
metaDescription: 'Get an AI model to draft an up and down migration for a schema change, then test it safely before running it on your database.'
verification: researched
sources:
  - 'https://www.postgresql.org/docs/current/sql-altertable.html'
  - 'https://www.postgresql.org/docs/current/tutorial-transactions.html'
  - 'https://www.postgresql.org/docs/current/app-psql.html'
tags:
  - 'ai'
  - 'database'
  - 'sql'
  - 'migration'
---
You need to change a table in your database—for example, add a column to store a phone number. Writing the migration SQL by hand is slow and easy to get wrong. An AI model can write the first draft, but you must read it and test it before it touches your data.

## Paste your current table structure first

A schema is the shape of your database tables. A migration is a script that changes that shape safely.

Copy your current `CREATE TABLE` statement and paste it into the AI chat. Then say exactly what you want to change.

Example prompt:

```
Here is my current table:
CREATE TABLE customers (
    id serial primary key,
    name text not null
);

Add a nullable phone_number column of type text. Write an up migration and a down migration for PostgreSQL. Wrap each in a transaction.
```

Do not send real customer data. Send only the table structure.

This is like showing a builder the existing wall before asking them to add a doorway.

Reference: [ALTER TABLE](https://www.postgresql.org/docs/current/sql-altertable.html)

## Ask for an up migration and a down migration

An up migration applies the change. A down migration reverses it. Asking for both means you can undo the change if something goes wrong.

Tell the model to use a transaction. A transaction groups commands so they all succeed or none of them do.

Check that the generated SQL names the right table and column. If the model guesses a column type you do not want, correct it and ask again.

Reference: [Transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html)

## Run it on a copy first

Never run a migration on your live database the first time.

Create a test database and apply the migration there:

```
createdb customers_test
psql -d customers_test -f up.sql
```

`psql` is the command-line tool for PostgreSQL. `-f` tells it to run the SQL file.

## Expected result

The command finishes without errors. Query the table to confirm the new column exists. Then run the down migration and confirm the column is gone. Once you are satisfied, apply the up migration to your live database during a quiet period.
