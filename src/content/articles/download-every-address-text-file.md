---
title: 'Download every address listed in a text file'
summary: 'Use a shell loop and curl to download every web address in a text file, one after another.'
category: automation
publishDate: 2026-12-28
seoTitle: 'Download every address in a text file with curl'
metaDescription: 'Download every file listed in a text file using curl and a shell loop. Step-by-step commands and official curl documentation.'
verification: researched
sources:
  - 'https://curl.se/docs/manpage.html'
tags:
  - 'curl'
  - 'command-line'
  - 'automation'
  - 'download'
---
You have a text file full of web addresses, and you want the file at every address. Opening each one in a browser and saving it manually is slow and easy to get wrong. This guide shows how to download them all from the command line using curl, a tool that transfers files between your computer and a server.

## Make your list of addresses

Open a plain text editor. Paste one web address per line. Save the file as `urls.txt` in the folder where you want the downloaded files to appear.

```
https://example.com/report.pdf
https://example.com/summary.csv
https://example.com/slides.pptx
```

Do not add blank lines unless you want curl to retry an empty address.

## Download every address

Open your terminal (the text-based program where you type commands to your computer) and run this command:

```bash
while read -r url; do curl -O "$url"; done < urls.txt
```

Here is what each part does:

- `while read -r url` reads one line at a time from the file and remembers it as `url`. A line is a single row of text.
- `do ... done` repeats the download command once for every line in the file.
- `curl -O "$url"` downloads the file at that address. The capital O tells curl to save it using the name already on the server.
- `< urls.txt` feeds your list into the loop.

Think of it like reading a shopping list aloud and collecting each item in turn, instead of returning to the list for every single thing.

Reference: [curl command line options](https://curl.se/docs/manpage.html)

## Give your downloads your own names

If you would rather call them `file1.pdf`, `file2.pdf`, and so on, use a counter:

```bash
n=1
while read -r url; do
  curl -o "file$n.pdf" "$url"
  n=$((n+1))
done < urls.txt
```

The lowercase `o` tells curl to save to the exact name you supply. The number increases by one after each download.

If two addresses have the same file name on the server, the second download overwrites the first when you use `-O`. Using numbered names avoids that.

Reference: [curl command line options](https://curl.se/docs/manpage.html)

## Expected result

When the command finishes, the folder contains one file for every address in `urls.txt`. If one address fails, curl prints an error for that line and moves on to the next one, so a bad link does not stop the whole list.
