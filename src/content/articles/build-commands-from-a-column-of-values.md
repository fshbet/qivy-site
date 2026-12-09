---
title: 'Build commands from a column of values'
summary: 'Turn a list of values into shell commands you can check and run, one line at a time.'
category: automation
publishDate: 2026-12-09
seoTitle: 'Build commands from a column of values'
metaDescription: 'Take a column of values in a text file and run one command for each value using xargs or a shell loop.'
verification: researched
sources:
  - 'https://www.gnu.org/software/coreutils/manual/html_node/xargs-invocation.html'
  - 'https://pubs.opengroup.org/onlinepubs/9699919799/utilities/read.html'
tags:
  - 'automation'
  - 'shell'
  - 'xargs'
  - 'command-line'
---
You have a column of values — usernames, order numbers, or file names — saved one per line in a text file. You need to run the same command for every value, swapping the value into the command each time. Typing each command by hand is slow, so you build them from the list instead.

## Get your list ready

Save each value on its own line in a file called `values.txt`. Do not add commas, quotes, or blank lines unless your command specifically needs them.

```
alice
bob
carol
```

One item per line is all you need. Your command will read the file from top to bottom.

## Check the command before you run it

Use `xargs` to read the file and insert each value into a command. `xargs` takes items from standard input, meaning data fed into a command, and runs a command once for each item. `-I {}` means "put each value where you see {}".

```
xargs -I {} echo curl -s https://example.com/api/{} < values.txt
```

`echo` prints the command instead of running it. This lets you check that the values land in the right place.

Expected result: you see one line per value, such as `curl -s https://example.com/api/alice`.

Reference: [xargs invocation](https://www.gnu.org/software/coreutils/manual/html_node/xargs-invocation.html)

## Run the command for real

Remove `echo` so the command executes.

```
xargs -I {} curl -s https://example.com/api/{} < values.txt
```

Expected result: `curl` runs once for every value and prints the response for each one.

Reference: [xargs invocation](https://www.gnu.org/software/coreutils/manual/html_node/xargs-invocation.html)

## Use a loop when the command needs more than one line

If you need to run several steps for each value, use a `while` loop. The shell reads one line at a time and runs the commands between `do` and `done`.

```
while IFS= read -r value; do
  echo "Processing $value"
  curl -s "https://example.com/api/$value"
done < values.txt
```

`IFS=` stops the shell from trimming spaces. `read -r` stops backslashes being treated as special characters. `< values.txt` feeds the file into the loop, one line at a time.

Think of it like calling a register one name at a time and doing the same task for each name.

Expected result: you see one line of output per value, followed by the response from each `curl` call.

Reference: [read](https://pubs.opengroup.org/onlinepubs/9699919799/utilities/read.html)

You can now turn any single column of values into commands you check before running.
