---
title: 'Find a file you saved and cannot remember where'
summary: 'Use built-in search tools on Windows, Mac or Linux to find a file by name or by words inside the document.'
category: tips
publishDate: 2026-12-09
seoTitle: 'Find a lost file on your computer'
metaDescription: 'Find a saved file you cannot locate using PowerShell, Terminal or built-in search on Windows, Mac and Linux.'
verification: researched
sources:
  - 'https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-childitem'
  - 'https://www.gnu.org/software/findutils/manual/html_node/find_html/'
  - 'https://www.gnu.org/software/grep/manual/grep.html'
tags:
  - 'find-file'
  - 'lost-file'
  - 'powershell'
  - 'terminal'
  - 'search'
---
You saved a file and now you cannot remember which folder it is in. Do not open folders one by one. Search by name or by words inside the file.

## Search by name on Windows
PowerShell is a command-line tool built into Windows. You type instructions instead of clicking menus. It can look inside subfolders, which are folders inside other folders.
1. Press the Windows key.
2. Type PowerShell and press Enter.
3. Paste this command and press Enter:
```powershell
Get-ChildItem -Path $HOME -Recurse -Filter *invoice*
```
Replace `invoice` with a word from the file name. The asterisks are wildcards, meaning they stand for any text.
4. Look at the results. Each line shows the file name and its full path, which is the address of the file on your computer.

Reference: [Get-ChildItem](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-childitem)

## Search by name on Mac or Linux
Open Terminal. This is the app where you type commands to your computer. On a Mac, press Command and Space, type Terminal, then press Enter. On Linux, open Terminal from your applications menu.
Paste this command and press Enter:
```bash
find ~ -iname "*invoice*"
```
The `~` symbol means your home folder, the main folder for your user account. `iname` searches by name and ignores uppercase and lowercase letters.

Reference: [find](https://www.gnu.org/software/findutils/manual/html_node/find_html/)

## Search by words inside the file
If you remember a phrase in the document, search for that phrase instead of the file name.
On Windows in PowerShell:
```powershell
Get-ChildItem -Path $HOME -Recurse | Select-String -Pattern "meeting notes"
```
On Mac or Linux:
```bash
grep -r "meeting notes" ~
```
This checks text files for those words and shows you which files contain them.

Reference: [grep](https://www.gnu.org/software/grep/manual/grep.html)

## Expected result
You see a list of matching files with their folder paths. Copy a path, paste it into the address bar of File Explorer on Windows or Finder on a Mac, and press Enter. The folder containing your file opens.
