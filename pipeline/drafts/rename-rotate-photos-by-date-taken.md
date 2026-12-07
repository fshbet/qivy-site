---
title: 'Rename and rotate photos using the date they were taken'
summary: 'Rename every photo in a folder using the date it was taken, and rotate sideways shots upright, with free command-line tools.'
category: automation
publishDate: 2026-12-07
seoTitle: 'Rename and rotate photos by date taken'
metaDescription: 'Batch rename photos by their capture date and auto-rotate sideways images using ExifTool and ImageMagick. Step-by-step commands for Windows, Mac and Linux.'
verification: researched
sources:
  - 'https://exiftool.org/exiftool_pod.html'
  - 'https://imagemagick.org/script/command-line-options.php#auto-orient'
tags:
  - 'photo-organisation'
  - 'exif'
  - 'automation'
  - 'command-line'
---
Your phone or camera writes the date a photo was taken inside the image file itself, but the filename is usually something forgettable such as IMG_4829.jpg. Pictures taken sideways also carry an orientation tag that tells apps which way is up, yet some programs ignore it and still show the photo on its side. You can rename and rotate a whole folder at once using two free command-line tools.

## Install the tools you need

Download ExifTool and ImageMagick from their official websites. ExifTool reads and writes the hidden details stored inside a photo file. ImageMagick edits the picture data, such as rotating pixels. You only need to install them once.

Reference: [ExifTool documentation](https://exiftool.org/exiftool_pod.html)

## Check the date stored in a photo

EXIF data is hidden information stored inside an image file, such as the date the photo was taken and the camera settings. Think of it like the writing on the back of a printed photograph.

1. Open your terminal, the app where you type commands instead of clicking menus.
2. Run:

   ```
   exiftool -DateTimeOriginal photo.jpg
   ```

   Replace `photo.jpg` with the name of your file. The output shows the date and time the photo was taken.

If you see nothing, the photo may not store a capture date.

Reference: [ExifTool documentation](https://exiftool.org/exiftool_pod.html)

## Rename every photo by the date it was taken

1. Open your terminal in the folder that contains your photos.
2. Run:

   ```
   exiftool '-FileName<DateTimeOriginal' -d %Y%m%d_%H%M%S.%e -ext jpg .
   ```

   On Windows, use double quotes instead of single quotes around the first part:

   ```
   exiftool "-FileName<DateTimeOriginal" -d %Y%m%d_%H%M%S.%e -ext jpg .
   ```

   `DateTimeOriginal` is the date the photo was taken. `-d %Y%m%d_%H%M%S` formats it as year, month, day, hour, minute and second. `.%e` adds a dot and the original extension, such as `.jpg`. `-ext jpg` limits the change to JPEG files. The final dot means the current folder.

Reference: [ExifTool documentation](https://exiftool.org/exiftool_pod.html)

## Rotate sideways photos so they sit upright

The orientation tag is a marker inside the file that says which way is up. Many apps respect it, but some do not, so a sideways photo can still look wrong. ImageMagick rewrites the actual pixels so every app shows the photo upright, then removes the marker.

1. Copy the folder first if you want to keep the originals. This command overwrites files in place.
2. Run:

   ```
   mogrify -auto-orient *.jpg
   ```

Reference: [ImageMagick command-line options](https://imagemagick.org/script/command-line-options.php#auto-orient)

## Expected result

Each file is named after the date and time it was taken, for example `20240521_143210.jpg`. Photos that used to load sideways now open upright in any app, without you opening and fixing them one by one.
