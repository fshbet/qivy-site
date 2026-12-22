---
title: 'Make a script say what it would do before it does it'
summary: 'Add a dry-run switch to your scripts so they print what they would do before changing or deleting any files.'
category: automation
publishDate: 2026-12-04
seoTitle: 'Dry-run scripts: preview actions before they run'
metaDescription: 'Learn how to add a --dry-run switch to a Bash script so it shows exactly what it will do before deleting or moving files.'
verification: researched
sources:
  - 'https://www.gnu.org/software/bash/manual/bash.html#Conditional-Constructs'
tags:
  - 'automation'
  - 'bash'
  - 'dry-run'
  - 'scripting'
---
A script that deletes, renames or moves files can cause real damage if it targets the wrong ones. You need a way to see exactly what it will do before it changes anything.

## Add a dry-run switch to your script
A dry-run is a practice run. The script prints what it would do, but does not change or delete anything. It is like a rehearsal before a play.

Open your script in a text editor. Add a check for a flag, which is an option you add after a command to change its behaviour. If the flag is present, print the action instead of running it.

```bash
#!/bin/bash
DRY_RUN=0

if [[ "$1" == "--dry-run" ]]; then
  DRY_RUN=1
  echo "Dry run: no changes will be made"
fi

for file in *.tmp; do
  if [[ $DRY_RUN -eq 1 ]]; then
    echo "Would delete: $file"
  else
    rm "$file"
  fi
done
```

Save the file as `cleanup.sh`. Make it executable so the system allows you to run it as a program:

```bash
chmod +x cleanup.sh
```

Reference: [Conditional constructs](https://www.gnu.org/software/bash/manual/bash.html#Conditional-Constructs)

## Run the script in dry-run mode first
Run the script with the flag:

```bash
./cleanup.sh --dry-run
```

Read the list of files it would delete. If the list looks right, run it without the flag:

```bash
./cleanup.sh
```

If the list looks wrong, edit the script and try the dry-run again. Repeat until the output matches what you intend.

## Expected result
With `--dry-run`, the terminal shows each file the script would delete, but no files are removed. Without the flag, the script deletes the files for real.

Once the dry-run output looks correct, you can run the script knowing exactly what will happen.
