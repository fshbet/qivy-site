---
title: 'Show file extensions, and why hiding them is a security problem'
summary: 'Windows hides file extensions by default, so a program can pretend to be a document; learn how to show extensions and why it keeps you safer.'
category: tips
publishDate: 2026-12-10
seoTitle: 'Show file extensions to spot disguised files'
metaDescription: 'Windows hides file extensions by default. Here is how to show them in File Explorer and why hidden extensions let malicious files pose as documents.'
verification: researched
sources:
  - 'https://learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file'
tags:
  - 'windows'
  - 'file-extensions'
  - 'security'
  - 'file-explorer'
---
Windows hides file extensions by default. That means a file called invoice.pdf.exe appears as invoice.pdf. The icon can also be changed to look like a PDF or Word document. You might open it thinking it is safe, but it is actually a program that can install malware.

## Turn on file extensions in File Explorer

File Explorer is the program you use to browse files and folders on Windows. These steps work on Windows 10 and Windows 11.

1. Open File Explorer.
2. On Windows 10, click the View tab. Tick the box marked File name extensions.
3. On Windows 11, click View on the command bar, point to Show, then click File name extensions.

Expected result: File names now show their extension, such as .docx, .pdf, .jpg, or .exe.

Reference: [Naming a file](https://learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file)

## Why hiding extensions is a security problem

An extension tells Windows what kind of file it is. A PDF ends in .pdf and opens in a reader. An executable is a file that runs a program instead of opening a document. It usually ends in .exe. Malware is software designed to steal data or damage your computer.

When extensions are hidden, invoice.pdf.exe looks like invoice.pdf. Criminals often add a fake PDF icon too, so the file looks genuine. You click it, and the program runs instead of opening a document.

Think of it like a parcel labelled "books" that actually contains a toolbox. You trust the outside label because you cannot see what is inside.

Reference: [Naming a file](https://learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file)

## Spot a disguised file before you open it

Watch for these extensions on files you expected to be documents:

- .exe
- .scr
- .bat
- .vbs
- .js

If you see one, do not open the file. A real document should not end in any of these. You can also right-click a file and choose Properties to confirm its true type. Properties is a window that shows details about a file.

If a file shows two extensions, such as holiday.jpg.exe, treat it as dangerous. Windows acts on the last extension.

Expected result: You stop and check before opening a file that looks like a document but behaves like a program.

Keeping extensions visible is a one-time setting change. It removes a common disguise and takes effect immediately.

Reference: [Naming a file](https://learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file)
