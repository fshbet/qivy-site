---
title: 'Compare two text files and see only what differs'
summary: 'Learn how to spot the differences between two text files using tools already on your computer.'
category: tips
publishDate: 2026-12-04
seoTitle: 'Compare two text files and see only what differs'
metaDescription: 'Use diff on Mac or Linux, fc in Command Prompt, or Compare-Object in PowerShell to see exactly what changed between two text files.'
verification: researched
sources:
  - 'https://www.gnu.org/software/coreutils/manual/html_node/diff-invocation.html'
  - 'https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/fc'
  - 'https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/compare-object'
tags:
  - 'compare-files'
  - 'diff'
  - 'command-line'
  - 'text-files'
---
You have two text files that look almost the same. You need to know what changed, but reading both from start to end wastes time and it is easy to miss a small edit.

## Use diff on Linux or macOS
`diff` is a command that compares two text files line by line and prints only the lines that are not the same. “Line by line” means it checks each row of text separately, like a teacher marking only the wrong answers on a page instead of re-reading the whole essay.

1. Open Terminal (the text-only app on Mac and Linux where you type commands instead of clicking icons).
2. Make sure you are in the folder that contains the files, or type the full path to each file.
3. Type `diff file1.txt file2.txt` and press Enter. If a file name has spaces, wrap it in quotes: `diff "my notes.txt" "my notes old.txt"`.
4. Read the output. A line starting with `<` exists only in the first file. A line starting with `>` exists only in the second file. The numbers at the start are line numbers.

Reference: [diff invocation](https://www.gnu.org/software/coreutils/manual/html_node/diff-invocation.html)

## Use fc in Windows Command Prompt
`fc` stands for file compare. It prints only the parts of the two files that differ, so you do not have to read both files in full.

1. Open Command Prompt (Windows’ text-only app for typing commands).
2. Type `fc file1.txt file2.txt` and press Enter.

Reference: [fc](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/fc)

## Use Compare-Object in PowerShell
`Compare-Object` is a PowerShell command that shows lines that exist in one file but not the other.

1. Open PowerShell (Windows’ more advanced text-only app for typing commands).
2. Type `Compare-Object (Get-Content file1.txt) (Get-Content file2.txt)` and press Enter.

Reference: [Compare-Object](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/compare-object)

## Expected result
If the files are different, you see only the lines that changed, often with line numbers. If the files are identical, you see nothing at all. That silence means there is no difference.
