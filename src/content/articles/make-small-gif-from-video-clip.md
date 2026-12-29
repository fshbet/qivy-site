---
title: 'Make a small GIF from a video clip'
summary: 'Turn a short video clip into a small animated GIF using FFmpeg, with steps to trim, resize, and limit colours.'
category: automation
publishDate: 2026-12-29
seoTitle: 'Make a small GIF from a video clip with FFmpeg'
metaDescription: 'Create a small animated GIF from a video clip using FFmpeg. Trim, resize, and limit colours to keep the file size down.'
verification: researched
sources:
  - 'https://ffmpeg.org/ffmpeg-filters.html'
tags:
  - 'ffmpeg'
  - 'gif'
  - 'video'
  - 'automation'
---
You have a video clip and need a tiny animated GIF. Most online converters make files that are too large or blocky. FFmpeg lets you trim the clip, shrink the picture, and limit the colours so the GIF stays small and clear.

## Choose just the seconds you need
A GIF grows larger with every second it lasts. Pick only the part you want to share.

`-ss` sets the start time. `-t` sets how long the clip runs. `-i` names your input file. Run these commands in your terminal (Linux, macOS, or Windows PowerShell).

```bash
ffmpeg -ss 00:00:10 -t 3 -i input.mp4 -vf "fps=10,scale=320:-2:flags=lanczos,palettegen" -y palette.png
```

`-y` tells FFmpeg to overwrite `palette.png` if it already exists.

A filter is a step FFmpeg runs on the video frames. `scale=320:-2` makes the video 320 pixels wide and works out the height to match the original shape. `fps=10` sets ten frames per second, which is plenty for a GIF. `palettegen` studies the clip and picks the best 256 colours.

Reference: [FFmpeg filter descriptions](https://ffmpeg.org/ffmpeg-filters.html)

## Use the palette to make the GIF
`paletteuse` draws the GIF using only the colours in `palette.png`. This keeps the file small without making it look washed out.

`-filter_complex` runs more than one filter step and joins them. `[0:v]` means the video from the first input file. `[1:v]` means the palette image from the second input.

```bash
ffmpeg -ss 00:00:10 -t 3 -i input.mp4 -i palette.png -filter_complex "[0:v]fps=10,scale=320:-2:flags=lanczos[x];[x][1:v]paletteuse" -y output.gif
```

`-i palette.png` adds the palette as a second input. `-y` overwrites `output.gif` if it exists.

Reference: [FFmpeg filter descriptions](https://ffmpeg.org/ffmpeg-filters.html)

## What to expect
You should see `output.gif` in the same folder. It will last about three seconds, be 320 pixels wide, and be far smaller than the original video. Open it in a web browser or image viewer to check it plays smoothly.

If the file is still too large, make the width smaller (for example `scale=240:-2`) or lower the frame rate (for example `fps=8`).
