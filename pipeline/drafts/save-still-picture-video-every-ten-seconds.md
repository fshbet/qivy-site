---
title: 'Save a still picture from a video every ten seconds'
summary: 'Use FFmpeg to extract one still image from a video every ten seconds with a single command.'
category: automation
publishDate: 2026-12-29
seoTitle: 'Save a still picture from a video every ten seconds'
metaDescription: 'Extract one frame from a video every ten seconds using FFmpeg. Step-by-step command for macOS, Linux, and Windows.'
verification: researched
sources:
  - 'https://ffmpeg.org/ffmpeg.html'
tags:
  - 'ffmpeg'
  - 'video'
  - 'automation'
  - 'screenshots'
---
You have a video and you want one still picture from every ten seconds of it. Doing this by hand means pausing, saving, and repeating for minutes or hours. FFmpeg can do it in a single command.

## Check that FFmpeg is installed
FFmpeg is a free tool that converts and edits audio and video files. You run it by typing text in a terminal, which is a text-only way to control your computer instead of clicking icons.

Open Terminal on macOS or Linux, or Command Prompt on Windows, and type:

```
ffmpeg -version
```

If you see version details, FFmpeg is installed. If not, download it from the FFmpeg website.

Reference: [FFmpeg documentation](https://ffmpeg.org/ffmpeg.html)

## Save one frame every ten seconds
A frame is a single still picture from a video. This command writes one JPEG image for every ten seconds of your video. Run it in the same folder as your video file. Replace `holiday.mp4` with your file name.

```
ffmpeg -i holiday.mp4 -vf fps=1/10 frame-%04d.jpg
```

`-i` tells FFmpeg which input file to read. `-vf` adds a video filter, which is a set of instructions that changes the video as FFmpeg reads it. `fps=1/10` means one frame per ten seconds. `frame-%04d.jpg` names the files frame-0001.jpg, frame-0002.jpg, and so on.

It is like asking someone to photograph a TV screen every ten seconds while a film plays.

Reference: [FFmpeg documentation](https://ffmpeg.org/ffmpeg.html)

## Change the interval or file type
Use `fps=1/5` to save one picture every five seconds instead. Use `.png` at the end of the file name to save PNG images rather than JPEG.

```
ffmpeg -i holiday.mp4 -vf fps=1/5 frame-%04d.png
```

Reference: [FFmpeg documentation](https://ffmpeg.org/ffmpeg.html)

## Expected result
When the command finishes, the same folder contains one new image for every ten seconds of video. A one-minute video produces six pictures. Open one to check it looks right.
