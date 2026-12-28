---
title: 'Convert a folder of Word files to PDF in one command'
summary: 'Use LibreOffice from the command line to turn every Word file in a folder into a PDF at once.'
category: automation
publishDate: 2026-12-28
seoTitle: 'Convert Word files to PDF in one command'
metaDescription: 'Convert all Word documents in a folder to PDF with a single LibreOffice command. Free, works on Windows, Mac and Linux.'
verification: researched
sources:
  - 'https://help.libreoffice.org/latest/en-US/text/shared/guide/start_parameters.html'
tags:
  - 'automation'
  - 'libreoffice'
  - 'word-to-pdf'
  - 'batch-conversion'
---
You have a folder full of Word files and need them as PDFs. Opening each one and exporting it takes too long. LibreOffice can convert the whole folder in one command, without opening its window.

## Run the conversion from the command line
LibreOffice can work without showing a window. People call this headless mode. It can change the file type of every document that matches a pattern you give it.

Reference: [LibreOffice start parameters](https://help.libreoffice.org/latest/en-US/text/shared/guide/start_parameters.html)

## What you need
- LibreOffice installed. It is free to download and use.
- A folder containing your .docx or .doc files.

## Steps
1. Open a terminal. On Windows, open PowerShell. On Mac or Linux, open Terminal.
2. Go to the folder with your Word files:
   ```bash
   cd "/path/to/your/folder"
   ```
3. Run the command. On Linux:
   ```bash
   libreoffice --headless --convert-to pdf --outdir pdf *.docx
   ```
   On a Mac:
   ```bash
   /Applications/LibreOffice.app/Contents/MacOS/soffice --headless --convert-to pdf --outdir pdf *.docx
   ```
   In Windows PowerShell:
   ```powershell
   & "C:\Program Files\LibreOffice\program\soffice.exe" --headless --convert-to pdf --outdir pdf (Get-ChildItem *.docx).FullName
   ```
   The `*.docx` part means every file ending in .docx. The new folder is called `pdf`.
4. If you also have older .doc files, run the same command again with `*.doc` instead of `*.docx`.

## Expected result
A new folder called `pdf` appears next to your Word files. It contains one PDF for each Word file, with the same name. The original Word files stay exactly where they are.

## If the command is not found
The Mac and Windows commands above use the usual install folder. If you installed LibreOffice somewhere else, change that part of the command to match.

Run the command again whenever a new batch of Word files arrives.
