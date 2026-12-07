---
title: 'Add a progress line to a script that takes minutes'
summary: 'Learn how to make a long-running script show one updating line instead of scrolling or staying silent.'
category: automation
publishDate: 2026-12-07
seoTitle: 'Add a progress line to a long-running script'
metaDescription: 'Make a slow script show one updating line in the terminal so you know it is still working and how far it has got.'
verification: researched
sources:
  - 'https://docs.python.org/3/library/functions.html#print'
  - 'https://docs.python.org/3/library/time.html#time.sleep'
tags:
  - 'automation'
  - 'python'
  - 'terminal'
---
A script that runs for minutes can look like it has frozen. It may print nothing at all, or it may print a new line for every file until your terminal fills up. Either way, you cannot tell whether it is near the end or stuck on the first item.

## Show progress on one line instead of many

By default, `print` starts a new line every time it runs. A progress line should overwrite the same line instead. You do this with two settings: `end='\r'` sends the cursor back to the start of the line (this is called a carriage return), and `flush=True` forces Python to show the text immediately instead of buffering it (waiting to send it in a larger chunk).

Think of it like a queue number at a counter: the number changes on the same display rather than printing a new ticket for every person.

Steps:
1. Open your script and find the loop that does the slow work.
2. Before the loop, add a counter: `done = 0`
3. Inside the loop, after each item finishes, add these two lines:
```
done = done + 1
print(f"Processed {done} items", end='\r', flush=True)
```
4. After the loop ends, add `print()` on its own. This moves the cursor to a new line so your next command does not overwrite the final count.

Reference: [print](https://docs.python.org/3/library/functions.html#print)

## Try it with a complete script

You can test it with this complete script:
```
import time

total = 5
done = 0

for i in range(total):
    time.sleep(1)
    done = done + 1
    print(f"Processed {done} of {total}", end='\r', flush=True)

print()
```
The `time.sleep(1)` line just waits one second so you can watch the line change.

Reference: [time.sleep](https://docs.python.org/3/library/time.html#time.sleep)

## Expected result

The terminal shows one line that changes, such as `Processed 3 of 5`, then `Processed 4 of 5`, without scrolling down. When the script finishes, the last line stays visible and the prompt appears on a new line underneath.
