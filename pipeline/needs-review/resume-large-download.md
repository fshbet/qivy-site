---
title: 'Resume a large download that keeps failing partway'
summary: 'Use Wget or curl to restart a failed download from where it stopped instead of starting over.'
category: automation
publishDate: 2026-12-04
seoTitle: 'Resume a failed download with Wget or curl'
metaDescription: 'Resume a large download that keeps failing partway using Wget or curl, without starting over.'
verification: researched
sources:
  - 'https://curl.se/docs/manpage.html'
  - 'https://www.gnu.org/software/wget/manual/wget.html'
tags:
  - 'download'
  - 'wget'
  - 'curl'
  - 'resume'
  - 'command-line'
---
A large download stops at 90 per cent and your browser starts it again from zero. On a slow or metered connection that wastes time and data. You can ask the server to send only the missing part instead of the whole file.

## Check whether the server allows resuming

Not every server supports resuming. A server is the computer that hosts the file. Ask it what it can do before you try.

1. Open a terminal, which is the command line window on your computer.
2. Run this command:

   curl -I https://example.com/large-file.iso

3. Look for `Accept-Ranges: bytes` in the reply. This header is a line of text from the server that says it can send part of a file. If you see it, resuming should work. If you see `Accept-Ranges: none` or nothing at all, resuming may not work.

Reference: [curl command line options](https://curl.se/docs/manpage.html)

## Resume with Wget

GNU Wget is a free command line tool for downloading files. The `-c` option means continue. It tells Wget to look for an already downloaded part of the file and ask for only the rest.

1. Install Wget if you need to. On Debian or Ubuntu run: `sudo apt install wget`. On macOS with Homebrew run: `brew install wget`.
2. Run: `wget -c https://example.com/large-file.iso`
3. Wget finds the partial file, sends a request for the missing bytes, and adds them to the end. A byte is a tiny piece of data.

Reference: [GNU Wget manual](https://www.gnu.org/software/wget/manual/wget.html)

## Resume with curl

If you already have curl, use `-C -`. The second dash means curl works out the resume point by itself.

1. Run: `curl -C - -o large-file.iso https://example.com/large-file.iso`
2. `-o` gives the file a name. `-C -` tells curl to resume from where the saved file ends.

Reference: [curl command line options](https://curl.se/docs/manpage.html)

## Expected result

The download picks up from where it stopped instead of starting over. When it reaches 100 per cent, the file is complete.

If the server refuses to resume, the tool starts from zero or shows an error. You cannot force a server to resume if it does not support it.
