---
title: 'Spot duplicate files by their checksum'
summary: 'Fingerprint every file in a folder with hashlib and group the matches, so identical files show up whatever they happen to be named.'
category: automation
publishDate: 2027-01-01
seoTitle: 'Spot duplicate files by their checksum'
metaDescription: 'Find byte-for-byte duplicate files with Python''s hashlib: hash every file in a folder, group them by fingerprint, and compare sizes first for speed.'
verification: researched
sources:
  - 'https://docs.python.org/3/library/hashlib.html#hashlib.file_digest'
  - 'https://docs.python.org/3/library/pathlib.html#pathlib.Path.rglob'
tags:
  - 'python'
  - 'hashlib'
  - 'duplicates'
  - 'files'
  - 'checksum'
---
A folder holds 12,000 photos and you are fairly sure a third of them are copies. The file names disagree: the same picture is `IMG_2041.jpg` in one place and `holiday-final-2.jpg` in another. Sizes match sometimes and mislead often. What you want is a fingerprint taken from the contents of each file, so identical files are obvious no matter what they are called.

That fingerprint is a checksum. Feed a file's bytes through a hash function and you get a short string. The same bytes always give the same string, and different bytes almost never do.

## Fingerprint one file

Python's `hashlib` is built in. Since version 3.11 it has a helper that reads the file for you, so you do not have to manage the reading loop:

```python
import hashlib

with open("photo.jpg", "rb") as handle:
    digest = hashlib.file_digest(handle, "sha256")

print(digest.hexdigest())
```

The documentation describes `file_digest` as returning a digest object updated with the contents of a file object, and says the file must be opened for reading in binary mode, which is what the `"rb"` does. `hexdigest` turns the result into text: a string of hexadecimal digits you can print, store or compare.

`sha256` is the sensible default here. The documentation lists the algorithms guaranteed on every platform, `md5` and `sha1` among them, but those two are no longer a good choice when anyone might be trying to fool you.

Reference: [hashlib.file_digest](https://docs.python.org/3/library/hashlib.html#hashlib.file_digest)

## Fingerprint the whole folder and group the matches

Walk the folder, hash each file, and collect the paths under their fingerprint. Anything with two or more paths is a duplicate set.

```python
import hashlib
from pathlib import Path

seen = {}
for path in sorted(Path("photos").rglob("*")):
    if not path.is_file():
        continue
    with open(path, "rb") as handle:
        key = hashlib.file_digest(handle, "sha256").hexdigest()
    seen.setdefault(key, []).append(path)

for key, paths in seen.items():
    if len(paths) > 1:
        print(f"{key[:12]}  {len(paths)} copies")
        for path in paths:
            print("   ", path)
```

`rglob("*")` walks the folder and everything inside it, which the documentation describes as the same as `glob` with `**/` in front of the pattern. `is_file` is what keeps folders out of the list; the documentation notes it returns `False` for anything that is not a regular file, including paths that are inaccessible or missing.

Reference: [pathlib.Path.rglob](https://docs.python.org/3/library/pathlib.html#pathlib.Path.rglob)

## Make it faster on a big folder

Hashing reads every byte of every file, which is slow on 12,000 photos. Files of different sizes cannot possibly be identical, so compare sizes first and only hash the files whose size already matches another one. Add this before the hashing loop:

```python
by_size = {}
for path in sorted(Path("photos").rglob("*")):
    if path.is_file():
        by_size.setdefault(path.stat().st_size, []).append(path)

candidates = [p for group in by_size.values() if len(group) > 1 for p in group]
```

Then hash only `candidates`.

## Expected result

A list of fingerprints, each with the two or more paths that share it. Those files are byte-for-byte identical, whatever they are called and wherever they sit. Read the list before deleting anything: the script tells you what is duplicated, not which copy you want to keep.
