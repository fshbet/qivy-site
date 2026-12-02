---
title: 'Delete files older than thirty days without deleting the wrong ones'
summary: 'List old files before you delete them, so you never remove the wrong ones by mistake.'
category: automation
publishDate: 2026-12-02
seoTitle: 'Delete old files safely without removing the wrong ones'
metaDescription: 'Use the find command to list files older than thirty days, check the list, then delete only those files.'
verification: researched
sources:
  - 'https://www.gnu.org/software/findutils/manual/html_node/find.html'
tags:
  - 'automation'
  - 'file-cleanup'
  - 'terminal'
  - 'linux'
---
Files gather in downloads folders, log folders, and temporary stores. A single mistyped command can remove files you still need. List the old files first, then delete only the ones on that list.

## See the files before you delete them
`find` searches a folder and every folder inside it. This is called recursive search, meaning it looks inside subfolders automatically. The option `-mtime +30` selects files whose modification time — the date they were last changed — is more than thirty days ago. Use `-type f` so it matches files only, not folders.

Think of your folder as a storeroom full of labelled boxes. You only want boxes that no one has opened in thirty days.

Run this in your terminal — the text app where you type commands. Replace `/path/to/folder` with your real folder:

```
find /path/to/folder -type f -mtime +30
```

This is a dry run: it shows what would be deleted without deleting anything.

Reference: [GNU find manual](https://www.gnu.org/software/findutils/manual/html_node/find.html)

## Delete only the old files
Once the list looks right, add `-delete` to the same command. This removes the files immediately. There is no undo, which is why the first step matters.

```
find /path/to/folder -type f -mtime +30 -delete
```

If you want to stay extra safe, run the list command again after deleting. It should return nothing.

Reference: [GNU find manual](https://www.gnu.org/software/findutils/manual/html_node/find.html)

## Expected result
The first command prints one file path per line. After the second command runs, those paths are gone from your folder. Running the first command again prints nothing.
