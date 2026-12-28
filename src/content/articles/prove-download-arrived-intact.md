---
title: 'Prove a download arrived intact'
summary: 'Compare the publisher''s file hash with your downloaded file''s hash to check it arrived intact and unaltered.'
category: tips
publishDate: 2026-12-28
seoTitle: 'Prove a download arrived intact'
metaDescription: 'Use PowerShell Get-FileHash to verify a downloaded file matches the publisher''s checksum and arrived intact.'
verification: researched
sources:
  - 'https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/get-filehash'
tags:
  - 'powershell'
  - 'file-hash'
  - 'download-verification'
  - 'security'
---
A download can fail partway through, or the file on the server can be changed after you start. Publishers often list a hash: a short string that works like a fingerprint for the file. If your copy produces the same hash, you know it arrived intact.

## Find the publisher's hash
Look at the download page for a value labelled SHA-256, MD5 or SHA1 next to the file. SHA-256 is the most common. Copy the value somewhere you can see it.

## Open PowerShell
Select Start, type PowerShell, and open Windows PowerShell.

## Get the hash of your file
Get-FileHash reads a file and prints its hash. A hash is a short string created from the file's contents. Change even one byte, a tiny piece of data, and the hash changes completely.

Run this command, replacing the path with your downloaded file:

`Get-FileHash -Path C:\Users\You\Downloads\example.iso -Algorithm SHA256`

Look at the Hash value in the output.

Reference: [Get-FileHash](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/get-filehash)

## Compare the two hashes
Compare the PowerShell hash with the publisher's hash, character by character. If they match exactly, the file arrived intact. If even one character differs, delete the file and download it again. Do not open or run it.

## Expected result
PowerShell prints a hash that matches the publisher's hash exactly. If they differ, the download is corrupted or tampered with.

A matching hash means you can trust the file. A mismatch means you should not use it.
