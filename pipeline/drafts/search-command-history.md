---
title: 'Search your command history instead of pressing up forty times'
summary: 'Stop pressing the up arrow repeatedly. Learn to search your terminal history with Ctrl+R and rerun old commands by number.'
category: tips
publishDate: 2026-12-06
seoTitle: 'Search command history Ctrl R bash zsh'
metaDescription: 'Find old terminal commands fast with reverse search and history grep instead of pressing up forty times. Works in Bash and Zsh.'
verification: researched
sources:
  - 'https://www.gnu.org/software/bash/manual/bash.html#History-Interaction'
tags:
  - 'command-line'
  - 'terminal'
  - 'bash'
  - 'zsh'
---
You type a long command, forget part of it, and press the up arrow again and again. Your terminal keeps a list of every command you have run. You can search that list instead of scrolling through it.

## Press Ctrl+R to search backwards
Your shell (the program that reads your commands, such as Bash or Zsh) saves your command history. Pressing Ctrl+R starts a reverse search: you type a few letters, and it shows the most recent command containing those letters. It is like flipping through a notebook to find a page by a keyword, rather than reading every page from the front.

1. Press Ctrl+R in your terminal window (the app where you type commands). The prompt changes to show you are searching.
2. Type part of the command you want, such as `ssh` or `tar`. The terminal shows the most recent match.
3. Press Ctrl+R again to go further back through older matches.
4. When you see the command you want, press Enter to run it. Or press the left or right arrow key to edit it first.

Reference: [Bash History Interaction](https://www.gnu.org/software/bash/manual/bash.html#History-Interaction)

## Use history and grep when you remember a keyword
The `history` command prints your saved commands with numbers. `grep` searches text for a word you type. The `|` symbol sends the output of one command into another.

1. Type `history | grep "backup"` and press Enter. Replace `backup` with a word from the command you want, such as `deploy` or `tar`.
2. Find the number at the start of the line you want.
3. Type `!` followed by that number and press Enter, such as `!452`. The shell runs that command again.

Reference: [Bash History Interaction](https://www.gnu.org/software/bash/manual/bash.html#History-Interaction)

## Expected result
After you press Ctrl+R and type letters, your terminal shows a matching older command. Press Enter to run it without retyping it. After `history | grep`, you see a numbered list of matching commands. Typing `!` and the number runs that command again.
