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

```powershell
Get-FileHash -Path C:\Users\You\Downloads\example.iso -Algorithm SHA256
```

Look at the Hash value in the output. If the publisher lists MD5 or SHA1 instead, change `SHA256` to that name. The two hashes must be the same type.

Reference: [Get-FileHash](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/get-filehash)

## Compare the two hashes
Compare the PowerShell hash with the publisher's hash. Capital and small letters do not matter. To let PowerShell compare them, paste the publisher's hash between the last quotes:

```powershell
(Get-FileHash -Path C:\Users\You\Downloads\example.iso -Algorithm SHA256).Hash -eq "PASTE HASH HERE"
```

`True` means the file arrived intact. `False` means something differs, so delete the file and download it again. Do not open or run it.

## Expected result
PowerShell prints `True`. Your copy is the same as the one the publisher made the hash from.

A matching hash does not prove the file is safe. If someone changed both the file and the hash on the download page, they would still match. Take the hash from the publisher's own site, and prefer SHA-256, because MD5 and SHA1 are no longer considered secure against tampering.
