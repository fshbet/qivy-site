---
title: 'Understand a PowerShell command before you paste it'
summary: 'Learn how to inspect any PowerShell command and preview its effects so you never run something you do not understand.'
category: ai
publishDate: 2026-12-30
seoTitle: 'Understand a PowerShell command before pasting'
metaDescription: 'Inspect PowerShell commands before you run them. Use Get-Help, -WhatIf and Get-Member to check what a command does on Windows.'
verification: researched
sources:
  - 'https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/get-help'
  - 'https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_commonparameters'
  - 'https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/get-member'
tags:
  - 'powershell'
  - 'windows'
  - 'automation'
  - 'safety'
---
Someone pastes a PowerShell command from a forum or an AI chat and runs it straight away. The command could delete files, change settings, or send data elsewhere. Check it yourself before you press Enter.

## Read the built-in help
Use `Get-Help` to see what a command does on Windows, what parameters it accepts, and what each parameter means. Parameters are options or settings for a command.

1. Replace `Stop-Process` with the command you want to check:
   ```
   Get-Help Stop-Process
   ```
2. Read the `Synopsis`, `Syntax`, and `Parameters` sections.

Reference: [Get-Help](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/get-help)

## Preview the change with -WhatIf
Many commands accept `-WhatIf`. This is a common parameter: an option that works on many commands, not just one. It tells PowerShell to show what would happen without doing it. Think of it as asking "what would happen if I pressed this button?" without pressing the button.

1. Add `-WhatIf` to the end of the command:
   ```
   Remove-Item 'oldfile.txt' -WhatIf
   ```
2. Read the message PowerShell prints. It describes the action but does not perform it. Not every command supports `-WhatIf`. If nothing changes, the command ignores it.

Reference: [about_CommonParameters](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_commonparameters)

## Check what the command returns
PowerShell commands usually return objects. An object is a bundle of data with properties, not just plain text. A property is a piece of information stored on the object. Use `Get-Member` to see what kind of object a command produces. The pipe symbol `|` sends the output of one command into another.

1. Run the command and send it to `Get-Member`:
   ```
   Get-Process | Get-Member
   ```
2. Look at the `TypeName` and the list under `MemberType`. Properties hold information. Methods are actions the object can perform.

Reference: [Get-Member](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/get-member)

## Expected result
You should see a help description, a "what would happen" message, or a list of object members. If you see none of these, do not run the command until you find out what it does.
