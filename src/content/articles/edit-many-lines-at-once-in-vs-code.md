---
title: 'Edit many lines at once in VS Code'
summary: 'Add a cursor to every line that needs the same change in VS Code, then make the edit once instead of forty times.'
category: tips
publishDate: 2027-01-01
seoTitle: 'Edit many lines at once in VS Code'
metaDescription: 'Multi-cursor editing in VS Code: add cursors with Alt and click, select every copy of a word, drag a box selection, and move it off the Alt key.'
verification: researched
sources:
  - 'https://code.visualstudio.com/docs/editing/codebasics#_multiple-selections-multi-cursor'
  - 'https://code.visualstudio.com/docs/editing/codebasics#_column-box-selection'
  - 'https://code.visualstudio.com/docs/editing/codebasics#_multi-cursor-modifier'
tags:
  - 'vs-code'
  - 'editing'
  - 'shortcuts'
  - 'productivity'
---
You have forty lines of data and every one needs the same small change: a comma added, a prefix stripped, a word swapped. Doing it forty times by hand is slow, and you will get one of them wrong. VS Code can put a cursor on every line at once, so you make the change a single time and it happens everywhere.

Shortcuts below are Windows first. Linux and macOS differences are given where the documentation gives them.

## Put a cursor on every line you want to change

Two ways, and both are worth knowing.

1. Hold Alt and click at each spot. The documentation calls these secondary cursors and notes they are drawn thinner than the main one. Each cursor works independently, based on the context it sits in.
2. To add cursors straight up or down a column, press Ctrl+Alt+Down or Ctrl+Alt+Up. On Linux that is Shift+Alt+Down and Shift+Alt+Up. On macOS it is Option+Command+Down and Option+Command+Up.

Then type, and every cursor types the same thing.

If the second one does nothing at all, it is probably not VS Code's fault. The documentation carries a note that your graphics card driver, NVIDIA's for example, might overwrite these default shortcuts.

Reference: [Multiple selections (multi-cursor)](https://code.visualstudio.com/docs/editing/codebasics#_multiple-selections-multi-cursor)

## Select every copy of the same word

When the thing to change is a word rather than a position, let the editor find the copies.

1. Put the cursor in the word and press Ctrl+D, or Command+D on macOS. The documentation describes it as selecting the word at the cursor, or the next occurrence of the current selection. Press it again for the next one.
2. Hit one you do not want? Press Ctrl+K Ctrl+D, or Command+K Command+D, to skip that occurrence and move on. The documentation offers it exactly for avoiding unwanted selections in repeated text.
3. To take all of them in one go, press Ctrl+Shift+L, or Shift+Command+L, which adds a selection at every occurrence of the current selected text.

Stepping through with Ctrl+D is the safer habit. Taking all of them at once will also catch the word where it sits inside a longer word, somewhere off screen.

Reference: [Multiple selections (multi-cursor)](https://code.visualstudio.com/docs/editing/codebasics#_multiple-selections-multi-cursor)

## Select a rectangle instead of whole lines

Pasted a column of fixed-width text and want only the middle slice of every row? Place the cursor in one corner, hold Shift+Alt, and drag to the opposite corner. That selects a box rather than a run of lines. The documentation notes the keys change to Shift+Ctrl, or Shift+Command on macOS, if you have switched the multi-cursor modifier.

Reference: [Column (box) selection](https://code.visualstudio.com/docs/editing/codebasics#_column-box-selection)

## If Alt and click is taken by something else

On some Linux desktops, Alt and drag belongs to the window manager, so the editor never sees it. Move multi-cursor onto the Ctrl or Command key instead. The setting is `editor.multiCursorModifier`, and the documented values are `ctrlCmd`, which maps to Ctrl on Windows and Command on macOS, and `alt`, the existing default. There is also a menu item under Selection that switches between the two without opening settings.

The documentation adds a detail worth knowing before you change it: Go to Definition and Open Link adapt to the setting, so with `ctrlCmd` chosen, those move to Alt and click.

Reference: [Multi-cursor modifier](https://code.visualstudio.com/docs/editing/codebasics#_multi-cursor-modifier)

## Expected result

Several thin cursors appear at once, and one keystroke changes every line they sit on. Try it on a copy of the file the first time, so a misplaced cursor costs you nothing. When the count of cursors does not match the number of lines you meant, the usual cause is a blank line or an indent that moved one of them.
