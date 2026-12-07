---
title: 'Extract one page from a PDF'
summary: 'Pull a single page out of a PDF with a short Python script and the pypdf library.'
category: automation
publishDate: 2026-12-07
seoTitle: 'Extract one page from a PDF'
metaDescription: 'Extract a single page from a PDF using Python and pypdf. Step-by-step commands, expected result, and how to choose any page.'
verification: researched
sources:
  - 'https://pypdf.readthedocs.io/en/stable/user/installation.html'
  - 'https://pypdf.readthedocs.io/en/stable/user/usage.html'
tags:
  - 'pdf'
  - 'python'
  - 'automation'
---
You have a long PDF and need to send someone just one page from it. Attaching the whole file is wasteful and makes the right page harder to find. You can pull out a single page with a short Python script and the pypdf library.

## Install pypdf

pypdf is a Python library for reading and writing PDF files. A library is a bundle of code you import into your own program so you do not have to write everything from scratch.

1. Open a terminal — the app where you type commands instead of clicking menus.
2. Run:

```bash
pip install pypdf
```

Reference: [Installation](https://pypdf.readthedocs.io/en/stable/user/installation.html)

## Copy one page into a new PDF

Save this code as `extract_page.py`:

```python
from pypdf import PdfReader, PdfWriter

reader = PdfReader("input.pdf")
writer = PdfWriter()

# Page 1 is index 0 because Python counting starts at zero
writer.add_page(reader.pages[0])

with open("output.pdf", "wb") as output_file:
    writer.write(output_file)
```

1. Put `input.pdf` in the same folder as `extract_page.py`.
2. Run:

```bash
python extract_page.py
```

It works like tearing one sheet out of a ring binder and filing it in a new envelope.

Reference: [Usage](https://pypdf.readthedocs.io/en/stable/user/usage.html)

## Expected result

A new file called `output.pdf` appears in the same folder. It contains only the first page of the original PDF. If you open it, the rest of the document is gone.

## Pick a different page

To extract page 3, change `reader.pages[0]` to `reader.pages[2]`. The number inside the brackets is the index. Because counting starts at zero, page 3 is index 2.

Reference: [Usage](https://pypdf.readthedocs.io/en/stable/user/usage.html)
