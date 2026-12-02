---
title: 'Strip the audio out of a video in one command'
summary: 'Remove audio from any video file with a single ffmpeg command without re-encoding the video.'
category: automation
publishDate: 2026-12-02
seoTitle: 'Strip audio from video in one command'
metaDescription: 'Remove audio from a video file in one command using ffmpeg. Keep the video quality unchanged and finish almost instantly.'
verification: researched
sources:
  - 'https://ffmpeg.org/download.html'
  - 'https://ffmpeg.org/ffmpeg.html'
tags:
  - 'ffmpeg'
  - 'video'
  - 'audio'
  - 'automation'
---
You have a video and you only need the moving pictures. Maybe the wind noise ruins the clip, or you want to replace the soundtrack later. You do not need a video editor. One command removes the audio track while leaving the video exactly as it is.

## Check that ffmpeg is installed
ffmpeg is a command-line tool. That means you run it by typing text into a terminal instead of clicking buttons in an app. It converts and edits audio and video files.

Open a terminal or command prompt and type:
```
ffmpeg -version
```
If you see a version number, you are ready. If not, download it from the official FFmpeg site for Windows, macOS or Linux.
Reference: [FFmpeg download](https://ffmpeg.org/download.html)

## Remove the audio in one command
Go to the folder where your video is saved. Run:
```
ffmpeg -i input.mp4 -c copy -an output.mp4
```

Here is what each part does:
- `-i input.mp4` tells ffmpeg which file to read.
- `-c copy` copies the video stream without re-encoding it. Re-encoding would rebuild the video frame by frame and could lower quality. Copying keeps it identical and finishes almost instantly.
- `-an` turns off audio. The "a" stands for audio and the "n" means none.
- `output.mp4` is the name of the new file ffmpeg creates.

Change the filenames to match your own file.
Reference: [FFmpeg documentation](https://ffmpeg.org/ffmpeg.html)

## Expected result
A new file called `output.mp4` appears in the same folder. It looks identical to the original but plays without sound. The video quality is unchanged because ffmpeg copied the video stream instead of rebuilding it.

That is all. No timeline, no export settings, no waiting.
