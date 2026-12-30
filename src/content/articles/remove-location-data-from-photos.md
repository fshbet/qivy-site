---
title: 'Remove location data from photos before sharing them'
summary: 'Learn how to strip GPS coordinates from your photos with ExifTool so you do not accidentally share where you live or where you were.'
category: automation
publishDate: 2026-12-30
seoTitle: 'Remove location data from photos before sharing'
metaDescription: 'Strip GPS and location metadata from photos before sharing them online, using ExifTool on Windows, Mac or Linux.'
verification: researched
sources:
  - 'https://exiftool.org/exiftool_pod.html'
tags:
  - 'photos'
  - 'privacy'
  - 'exiftool'
  - 'metadata'
---
Every photo you take can carry hidden location data. Before you post or send a picture, you can remove those coordinates so strangers cannot work out where you were. This takes one command and works on Windows, Mac and Linux.

## What location data looks like inside a photo
Phones and cameras save more than the picture. They save metadata, which is hidden information stored inside the file, such as the date, the device model and the GPS coordinates. Those coordinates are called GPS tags. Think of it like writing the address on the back of a printed photograph and handing it to someone without realising.
Reference: [ExifTool documentation](https://exiftool.org/exiftool_pod.html)

## Remove the location tags with ExifTool
ExifTool is a command-line program that reads and edits this hidden data. Install it from your package manager, or download it from exiftool.org.

Open Terminal or Command Prompt in the folder with your photo and run:

```
exiftool -gps:all= photo.jpg
```

Replace `photo.jpg` with your file name. The `-gps:all=` part tells ExifTool to delete every GPS tag it finds. ExifTool keeps a copy of the original as `photo.jpg_original` so you do not lose anything by mistake.

If you do not want the backup file, add `-overwrite_original`:

```
exiftool -gps:all= -overwrite_original photo.jpg
```

On Windows in PowerShell, if ExifTool is in the current folder, type `.\exiftool.exe` instead of `exiftool`.
Reference: [ExifTool documentation](https://exiftool.org/exiftool_pod.html)

## Strip a whole folder at once
To clean every image in a folder, point ExifTool at the folder and list the extensions you want:

```
exiftool -gps:all= -ext jpg -ext jpeg -ext png .
```

The dot at the end means the current folder. Run this before you upload anything to social media or send files by email.
Reference: [ExifTool documentation](https://exiftool.org/exiftool_pod.html)

## Check that the location is gone
Run this to see what GPS data remains:

```
exiftool -gps:all photo.jpg
```

Expected result
The command prints nothing. If it prints lines of latitude and longitude, run the delete command again. The photo still looks the same; only the hidden tags are gone.
