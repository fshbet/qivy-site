---
title: 'Work out what a configuration change actually changed'
summary: 'Change one setting at a time, keep a copy of the old one, and diff the results to see exactly what changed.'
category: ai
publishDate: 2026-12-09
seoTitle: 'Work out what a config change actually changed'
metaDescription: 'Change one AI setting at a time, save old and new outputs, and use diff to compare them so you know exactly what changed.'
verification: researched
sources:
  - 'https://www.gnu.org/software/coreutils/manual/diff-invocation.html'
tags:
  - 'ai'
  - 'configuration'
  - 'debugging'
  - 'diff'
  - 'testing'
---
You changed one setting in your AI setup—maybe the model, the randomness level, or the instructions you give the AI before your message—and now the answers look different. You cannot tell whether your change caused it or if something else shifted.

## Keep a copy before you edit
Save the old version before you touch anything. If the setting lives in a file, copy that file. If you paste text into a chat box, save that text in a note. Think of it like keeping the old recipe before you tweak one ingredient.

## Change one thing only
Edit exactly one setting. Keep the input identical. Do not change the model, the randomness level, and the instructions all at once. If you change several things at once, you will not know which one made the difference.

## Run the same input through both versions
Send the same question or task to the old setup and the new setup. Save each answer to its own file. Name them clearly, such as before.txt and after.txt.

## Compare the two files with diff
diff is a command-line tool that shows the differences between two files. It prints only the lines that changed, added, or deleted.

Run this in your terminal:

```
diff before.txt after.txt
```

No output means the files are identical. If diff prints lines, each block shows what changed. Example output:

```
< this line was in the old file
> this line is in the new file
```

The left side comes from the old file and the right side comes from the new file.
Reference: [diff command options](https://www.gnu.org/software/coreutils/manual/diff-invocation.html)

## Expected result
You see exactly which lines changed between the old answer and the new answer. If those lines match the setting you changed, you know what your configuration change did. If whole paragraphs changed that you did not touch, something else was involved too.
