---
title: 'Turn a Markdown file into a Word document'
summary: 'Convert a Markdown file to a Word document using Pandoc with one command.'
category: automation
publishDate: 2026-12-28
seoTitle: 'Markdown to Word document conversion'
metaDescription: 'Turn a Markdown file into a Word document with Pandoc. Step-by-step instructions for the one command you need to run.'
verification: researched
sources:
  - 'https://pandoc.org/getting-started.html'
tags:
  - 'markdown'
  - 'word'
  - 'pandoc'
  - 'document-conversion'
---
You have a Markdown file and need a Word document. Markdown is plain text that uses simple symbols for formatting, such as # for a heading. A Word document is a .docx file that opens in Microsoft Word and similar programs. Pandoc is a free tool that converts files from one document format to another. You can convert your file in a single command.

## Install Pandoc
Download Pandoc for your operating system from the official getting started page and run the installer. Once it is installed, the pandoc command will work in your terminal or command prompt — the text-based place where you type commands.

Reference: [Getting started with Pandoc](https://pandoc.org/getting-started.html)

## Convert your Markdown file
Open your terminal or command prompt. Go to the folder that contains your Markdown file. Run this command, replacing myfile.md with your actual file name:

pandoc myfile.md -o myfile.docx

The -o flag tells Pandoc to write the output to a file. Think of a flag like a switch on a tool: it changes what the command does. myfile.docx is the name of the Word document you want to create.

Reference: [Getting started with Pandoc](https://pandoc.org/getting-started.html)

## Expected result
A file named myfile.docx appears in the same folder. Double-click it to open in Word, LibreOffice or any program that reads .docx files. Headings, bullet lists, bold text and links from your Markdown file should appear in the Word document.
