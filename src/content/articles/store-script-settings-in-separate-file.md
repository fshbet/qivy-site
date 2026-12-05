---
title: 'Store your script''s settings in a separate file'
summary: 'Stop editing your script every time a folder path or threshold changes. Put those values in a settings file and edit only that.'
category: automation
publishDate: 2026-12-05
seoTitle: 'Store script settings in a separate file'
metaDescription: 'Learn how to move settings out of your Python script and into a separate JSON file so you can change behaviour without touching the code.'
verification: researched
sources:
  - 'https://docs.python.org/3/library/json.html'
  - 'https://docs.python.org/3/library/pathlib.html'
tags:
  - 'python'
  - 'automation'
  - 'settings-file'
  - 'scripting'
---
Hard-coding settings inside a script means opening and editing the code every time a folder path, email address, or threshold changes. That risks breaking the script and makes it hard to share. Put those values in a separate settings file instead.

## What goes in a settings file

A settings file holds values your script reads while it is running. Things like file paths, names, and numbers belong there. The script itself should only contain the steps that do the work.

Everyday comparison: it is like keeping a shopping list on the fridge instead of memorising it. You can change the list without rewriting your recipe.

## Create the settings file

1. Open a plain text editor.
2. Save a file called `settings.json` in the same folder as your script.
3. Paste in labelled values using JSON (JavaScript Object Notation, a plain-text way to store data as name-and-value pairs):

```json
{
  "input_folder": "/home/you/documents/invoices",
  "output_folder": "/home/you/documents/processed",
  "threshold": 100
}
```

Reference: [json — JSON encoder and decoder](https://docs.python.org/3/library/json.html)

## Read the settings from your script

1. Import `json` and `pathlib` (pathlib is Python's built-in tool for working with file paths).
2. Point Python at the `settings.json` file next to your script.
3. Load the file and read the values by their labels.

Copy this into your script:

```python
import json
from pathlib import Path

settings_path = Path(__file__).parent / "settings.json"
with open(settings_path, "r", encoding="utf-8") as f:
    settings = json.load(f)

print(settings["input_folder"])
print(settings["threshold"])
```

`Path(__file__).parent` means "the folder containing this script". Using it means the script finds its settings file no matter where you run it from.

Reference: [pathlib — Object-oriented filesystem paths](https://docs.python.org/3/library/pathlib.html)

## Expected result

Run the script. It prints the folder path and the number from `settings.json`. Change `threshold` in the settings file, save it, and run the script again. The output changes without you opening or editing the `.py` file.

## Why this helps

You can share the script with someone else and they only edit `settings.json`. You can run the same script on different computers by changing only the settings file. The code stays the same, so there is less chance of breaking it while you tweak a value.
