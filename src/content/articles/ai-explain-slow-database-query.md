---
title: 'Get an AI model to explain why a database query is slow'
summary: 'Paste your SQL, table schema, and query plan into an AI model to find out why a database query is slow and what to change.'
category: ai
publishDate: 2026-12-07
seoTitle: 'AI explain slow database query'
metaDescription: 'Give an AI model your SQL query, schema, and EXPLAIN output so it can explain why a database query is slow and suggest fixes.'
verification: researched
sources:
  - 'https://www.postgresql.org/docs/current/sql-explain.html'
tags:
  - 'ai'
  - 'database'
  - 'sql'
  - 'prompting'
---
A slow database query makes your application wait. Sending only the SQL to an AI model is like showing a mechanic a photo of a car and asking what is wrong; the model needs to see what is happening under the hood.

## Give the model three things, not just the query
Paste these three items into the chat:
- the SQL query
- the table schema (the column names and data types)
- the query plan (the database's step-by-step plan for running the query, like a cooking recipe)

The schema matters because the model cannot tell whether a column is indexed without knowing the column types and constraints.

To get the query plan in PostgreSQL, put EXPLAIN in front of the query:

```sql
EXPLAIN SELECT * FROM orders WHERE customer_id = 123;
```

Copy the output. To get the schema, run `\d orders` in psql or `SHOW CREATE TABLE orders;` in MySQL.

Paste everything into your AI chat and ask: "Explain why this query is slow and suggest one or two changes."

Reference: [EXPLAIN](https://www.postgresql.org/docs/current/sql-explain.html)

## What to look for in the answer
A useful answer names a specific bottleneck. Common causes are a missing index, a sequential scan (reading every row in a table instead of using an index), or joining two large tables on columns that are not indexed.

The model might suggest adding an index (a lookup structure that helps the database find rows without reading every row):

```sql
CREATE INDEX idx_orders_customer ON orders(customer_id);
```

It might also suggest dropping `SELECT *` and asking only for the columns you need.

## Expected result
The model should point to a likely cause and give a concrete change, such as an index to add or a query to rewrite. Try that change on a copy of your database first. Then run EXPLAIN again. If the new plan uses an index scan instead of a sequential scan, the change is working.
