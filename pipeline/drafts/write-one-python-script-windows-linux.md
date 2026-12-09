---
title: 'Write one Python script that runs on Windows and Linux without changes'
summary: 'Use Python’s pathlib to handle folder paths so the same script file works on Windows and Linux.'
category: automation
publishDate: 2026-12-09
seoTitle: 'One Python script Windows Linux unchanged'
metaDescription: 'Write a single Python script that runs unchanged on Windows and Linux by using pathlib for paths and avoiding OS-specific commands.'
verification: researched
sources:
  - 'https://docs.python.org/3/library/pathlib.html'
  - 'https://docs.python.org/3/library/sys.html'
tags:
  - 'python'
  - 'cross-platform'
  - 'automation'
  - 'scripting'
---
A script that runs on your laptop can break the moment you copy it to another computer. Windows and Linux use different characters to separate folder names. Hardcoding one stops the script working on the other.

## Use pathlib instead of hardcoding slashes

Python’s pathlib module builds file paths in a way that works on both Windows and Linux. You do not need to write separate code for each system. Think of it like an address: the street is the same, but the local post format changes automatically.

Save this as `check_files.py`:

```python
from pathlib import Path
import sys

folder = Path(sys.argv[1]) if len(sys.argv) > 1 else Path('.')
for file in folder.rglob('*.txt'):
    print(file, file.stat().st_size)
```

`Path('.')` means the current folder. `rglob('*.txt')` finds every text file in that folder and in every folder inside it. `file.stat().st_size` reads the file size in bytes. pathlib uses the correct slash for the operating system it is running on.

Reference: [pathlib — Object-oriented filesystem paths](https://docs.python.org/3/library/pathlib.html)

## Pass a folder path when you run the script

`sys.argv` lets you give the script a folder path without editing the file. If you do not supply one, it uses the current folder. The same file behaves identically on Windows and Linux.

Reference: [sys — System-specific parameters and functions](https://docs.python.org/3/library/sys.html)

## Save and run it unchanged

1. Copy the code block above into a file named `check_files.py`.
2. Open a terminal or command prompt.
3. Run `python check_files.py`. On Windows use `python`; on Linux use `python3` if `python` does not work.
4. To check another folder, add its path after the command: `python check_files.py C:/Users/You/Documents` or `python3 check_files.py /home/you/documents`.

Expected result:
The script prints every `.txt` file path and its size in bytes. The folder names in the output will differ between computers, but you do not change the script file itself.
