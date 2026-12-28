---
title: 'Read one value from a JSON response on the command line'
summary: 'Pull a single value out of an API response or file using jq, without copying and pasting by hand.'
category: automation
publishDate: 2026-12-04
seoTitle: 'Read one JSON value on the command line'
metaDescription: 'Extract a single value from a JSON response on the command line using jq. Step-by-step commands for nested fields, arrays, and raw output.'
verification: researched
sources:
  - 'https://jqlang.github.io/jq/manual/'
tags:
  - 'json'
  - 'command-line'
  - 'jq'
  - 'automation'
---
You call an API or run a command and get back a screen full of JSON. You need just one value — an ID, an email address, a status. Copying it by hand is slow, and one wrong character breaks the next step.

jq is a small command-line program that reads JSON and prints out only the piece you ask for. JSON (JavaScript Object Notation) is a plain-text way to package data as labelled boxes. The command line is a text-only way to run programs on your computer.

## Install jq

Install jq using your package manager, or download the binary from the official jq website.

1. On Debian or Ubuntu, run:

   ```bash
   sudo apt update
   sudo apt install jq
   ```

2. On macOS with Homebrew, run:

   ```bash
   brew install jq
   ```

Reference: [jq manual](https://jqlang.github.io/jq/manual/)

## Pick one field

A pipe (the `|` symbol) sends the output of one command into another. Pass your JSON into jq and give it a path. The dot means the object, so `.name` means the field called name.

```bash
echo '{"name":"Avi","city":"Pune"}' | jq '.name'
```

Expected output:

"Avi"

Reference: [jq manual](https://jqlang.github.io/jq/manual/)

## Reach inside nested objects

Use dots to step through each box.

```bash
echo '{"user":{"email":"avi@example.in"}}' | jq '.user.email'
```

This tells jq to go into user, then take email.

Reference: [jq manual](https://jqlang.github.io/jq/manual/)

## Pick one item from a list

A list in JSON is called an array. Items are numbered starting at 0.

```bash
echo '{"tags":["india","automation"]}' | jq '.tags[0]'
```

Expected output:

"india"

Reference: [jq manual](https://jqlang.github.io/jq/manual/)

## Print the value without quotes

Add `-r` for raw output. This removes the quotation marks around text values.

```bash
echo '{"name":"Avi"}' | jq -r '.name'
```

Output:

Avi

Reference: [jq manual](https://jqlang.github.io/jq/manual/)

## Expected result

The command prints only the value you asked for, with no surrounding JSON. If you see `null`, the path does not exist in that JSON. If you see a parse error, the input is not valid JSON.

Now you can paste that value into the next command, or use it in a script.
