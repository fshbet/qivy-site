---
title: 'Find the paragraph a long document repeats twice'
summary: 'Find the exact paragraph that appears twice in a long document using a short Python script or an AI prompt.'
category: ai
publishDate: 2026-12-07
seoTitle: 'Find repeated paragraph in long document'
metaDescription: 'Spot duplicate paragraphs in a long document with a short script. Paste the code, run it, and see the repeated text and where it first appeared.'
verification: researched
sources:
  - 'https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files'
  - 'https://docs.python.org/3/library/pathlib.html'
  - 'https://docs.python.org/3/using/cmdline.html'
tags:
  - 'ai'
  - 'duplicate-text'
  - 'python'
  - 'long-document'
---
A long document can contain the same paragraph twice because someone copied and pasted it by mistake. Reading through to find it takes time, and it is easy to miss. You can spot it in minutes by splitting the text into blocks and comparing them.

## Split the text into paragraphs
A paragraph is a block of text separated by a blank line. The computer reads each block as one item. If two items are exactly the same, one paragraph is a repeat. It is like laying out index cards on a table and noticing two cards with identical writing.

Reference: [Reading and writing files](https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files)

## Copy this script
Save this as `find_dup.py`. It is a small file of instructions that the computer runs. It reads `document.txt`, splits it at blank lines, and prints any paragraph that appears more than once. The `utf-8` part tells Python to read most languages and symbols correctly.

```python
from pathlib import Path

text = Path("document.txt").read_text(encoding="utf-8")
paragraphs = [p.strip() for p in text.split("\\n\\n") if p.strip()]

seen = {}
for number, para in enumerate(paragraphs, start=1):
    if para in seen:
        print(f"Duplicate paragraph at {number}")
        print(para)
        print(f"First appeared at paragraph {seen[para]}")
        print("-" * 40)
    else:
        seen[para] = number
```

Reference: [pathlib — Object-oriented filesystem paths](https://docs.python.org/3/library/pathlib.html)

## Run it
Place `document.txt` in the same folder as the script. Open a terminal or command prompt (a text-based way to run commands on your computer) there and run:

```
python find_dup.py
```

If your computer uses `python3` instead of `python`, use that command.

Reference: [Command line and environment](https://docs.python.org/3/using/cmdline.html)

## Expected result
If a paragraph is repeated, the script prints the paragraph text and the paragraph numbers where it appears. If nothing prints, there are no exact duplicates separated by blank lines.

## Ask an AI to write the script for you
If you prefer not to copy code, paste this into an AI chat: "Write a Python script that reads a text file, splits it into paragraphs at blank lines, and prints any paragraph that appears more than once with its paragraph number." Save the answer as `find_dup.py` and run it as above. A script works on files of any size.

Remove the duplicate, save the file, and you are done.
