---
title: 'Record which versions a script run actually used'
summary: 'Record the interpreter and package versions each time your script runs so you can reproduce results later.'
category: automation
publishDate: 2026-12-08
seoTitle: 'Record script versions used — Qivy'
metaDescription: 'Learn how to log the Python interpreter and package versions your script actually used on each run, so you can reproduce results later.'
verification: researched
sources:
  - 'https://docs.python.org/3/library/sys.html'
  - 'https://docs.python.org/3/library/importlib.metadata.html'
  - 'https://docs.python.org/3/library/pathlib.html'
  - 'https://www.gnu.org/software/bash/manual/bash.html'
tags:
  - 'automation'
  - 'python'
  - 'version-control'
  - 'logging'
  - 'reproducibility'
---
You run a script again weeks later and get a different result. A package updated in the background, or you moved to another computer, and nobody wrote down which versions produced the first output. This shows you how to record the exact versions each run used, so you can reproduce it later.

## Record the interpreter and the packages it uses

The interpreter is the program that runs your code. In Python, that is `python` or `python3`. Packages are libraries your script imports, such as `requests` or `pandas`.

Add this block to the top of your script, before anything else runs:

```python
import sys
from datetime import datetime, timezone
from importlib.metadata import version, PackageNotFoundError

PACKAGES = ['requests', 'pandas']  # change to your packages

lines = []
lines.append(f'Run at: {datetime.now(timezone.utc).isoformat()}')
lines.append(f'Python: {sys.version.split()[0]}')
lines.append(f'Executable: {sys.executable}')
for name in PACKAGES:
    try:
        lines.append(f'{name}: {version(name)}')
    except PackageNotFoundError:
        lines.append(f'{name}: not installed')

print('\n'.join(lines))
```

`sys.version` gives the Python version string. `sys.executable` gives the full path to the Python program being used. `importlib.metadata.version` looks up the installed version of a package. Think of it like a recipe writing down the oven model and the brand of each ingredient.

Change `PACKAGES` to list the libraries your own script imports.

Reference: [sys — system-specific parameters and functions](https://docs.python.org/3/library/sys.html)
Reference: [importlib.metadata — access package metadata](https://docs.python.org/3/library/importlib.metadata.html)

## Save the block with every run

Printing the versions is not enough. You need them saved with the run, so add code to append the block to a log file.

```python
from pathlib import Path

log = Path('script_versions.log')
with log.open('a', encoding='utf-8') as handle:
    handle.write('\n' + '-' * 40 + '\n')
    handle.write('\n'.join(lines) + '\n')
```

`pathlib.Path` handles file paths in a way that works on Windows, macOS and Linux. Opening with `'a'` means append: each run adds to the end instead of overwriting what is already there.

Reference: [pathlib — object-oriented filesystem paths](https://docs.python.org/3/library/pathlib.html)

## If your script is not Python

The same idea works for Bash or any other language. At the start of the script, write the output of `bash --version` and the version flag of each program it calls into the same log file. A version flag asks a program to print its version number and exit.

Reference: [GNU Bash manual](https://www.gnu.org/software/bash/manual/bash.html)

## Expected result

When you run the script, you should see a block showing the run time, the Python version, the path to the Python program, and the version of each package. A missing package shows as `not installed`.

`script_versions.log` should grow by one block every time you run the script. If a result ever changes, compare the version block from the good run with the version block from the bad run.
