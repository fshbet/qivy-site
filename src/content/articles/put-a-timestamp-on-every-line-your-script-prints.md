---
title: 'Put a timestamp on every line your script prints'
summary: 'Add the date and time to every line your shell or Python script prints so you know exactly when each message appeared.'
category: automation
publishDate: 2026-12-05
seoTitle: 'Timestamp every line your script prints'
metaDescription: 'Add a date and time to every line your script prints. Practical shell and Python steps with copy-paste commands.'
verification: researched
sources:
  - 'https://www.gnu.org/software/coreutils/manual/html_node/date-invocation.html'
  - 'https://docs.python.org/3/library/datetime.html'
tags:
  - 'bash'
  - 'python'
  - 'scripts'
  - 'logging'
  - 'automation'
---
A script that prints many lines can be hard to debug. You see the messages, but you do not know when each one appeared. A timestamp on every line fixes that.

## Print the time in a shell script

The `date` command prints the current date and time. A format string tells it exactly how to lay that out. You can wrap your script's output so every line gets stamped before it reaches the screen.

```bash
stamp() {
  while IFS= read -r line; do
    echo "$(date '+%Y-%m-%d %H:%M:%S') $line"
  done
}
```

Run your script through it:

```bash
./my-script.sh | stamp
```

The pipe (`|`) sends your script's output into the `stamp` function. `IFS= read -r line` reads one line at a time. `echo` prints that line with the time in front.

It works like a clerk who stamps the time on each sheet of paper as it comes off a printer.

Reference: [date invocation](https://www.gnu.org/software/coreutils/manual/html_node/date-invocation.html)

## Print the time in a Python script

Use the `datetime` module from Python's standard library. Create a small helper so you do not have to type the time yourself.

```python
from datetime import datetime

def log(message):
    stamp = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
    print(f'{stamp} {message}')

log('Starting backup')
log('Backup finished')
```

`datetime.now()` gives the current date and time. `strftime` turns it into text using the format you supply. `print` sends the result to standard output, which is the normal place a script shows its messages.

It is like writing the time in the margin next to each line in your school exercise book.

Reference: [datetime — Basic date and time types](https://docs.python.org/3/library/datetime.html)

## Expected result

Run either version. Every line should start with the date and time, like this:

2026-01-15 09:14:02 Starting backup
2026-01-15 09:14:05 Backup finished

If the times change from line to line, it worked.

Now your logs tell you not just what happened, but when.
