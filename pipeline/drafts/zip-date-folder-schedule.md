---
title: 'Zip and date a folder on a schedule'
summary: 'Use Windows Task Scheduler and PowerShell to zip a folder and add today''s date to the filename, automatically.'
category: automation
publishDate: 2026-12-09
seoTitle: 'Zip and date a folder on a schedule'
metaDescription: 'Automatically zip a dated copy of a folder using PowerShell and Windows Task Scheduler. Step-by-step, no extra software.'
verification: researched
sources:
  - 'https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.archive/compress-archive?view=powershell-7.4'
  - 'https://learn.microsoft.com/en-us/windows/win32/taskschd/task-scheduler-start-page'
tags:
  - 'windows'
  - 'automation'
  - 'powershell'
  - 'task-scheduler'
---
You want a dated copy of a folder every day or week, but copying and zipping by hand is easy to forget. Windows can do this for you with tools already installed.

## Write the PowerShell script

PowerShell is the command-line tool built into Windows. A script is a text file that runs a list of commands.

1. Open Notepad.
2. Paste this script:

```
$source = "C:\Path\To\YourFolder"
$destination = "C:\Path\To\Backups\folder-$(Get-Date -Format 'yyyy-MM-dd').zip"
Compress-Archive -Path $source -DestinationPath $destination -Force
```

3. Save the file as `ZipFolder.ps1` in a folder such as `C:\Scripts`.
4. Create the backup folder if it does not exist yet.

`Compress-Archive` squashes files into a `.zip` file. `Get-Date -Format` creates the date stamp, such as `2026-05-20`. `-Force` replaces a same-named zip if one already exists.

Reference: [Compress-Archive](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.archive/compress-archive?view=powershell-7.4)

## Schedule it with Task Scheduler

Task Scheduler is Windows' built-in tool that starts programs on a timer you choose.

1. Open the Start menu, type `Task Scheduler`, and press Enter.
2. Click `Create Basic Task`.
3. Name it `Zip dated folder` and click Next.
4. Choose how often you want the zip to run, such as Daily or Weekly. Pick a time and click Next.
5. Choose `Start a program` and click Next.
6. In `Program/script`, type:

```
powershell.exe
```

7. In `Add arguments`, type:

```
-ExecutionPolicy Bypass -File "C:\Scripts\ZipFolder.ps1"
```

8. Click Next, then Finish.

`-ExecutionPolicy Bypass` lets this one script run without changing your Windows security settings. `-File` tells PowerShell which script to open.

Reference: [Task Scheduler start page](https://learn.microsoft.com/en-us/windows/win32/taskschd/task-scheduler-start-page)

## Expected result

At the scheduled time, a file such as `folder-2026-05-20.zip` appears in your backup folder. Each run uses today's date, so you keep a dated copy instead of overwriting the same file.

You now have a hands-off, dated backup.
