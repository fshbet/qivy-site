---
title: 'Trim silence off the start of a recording'
summary: 'Remove dead air from the start of an audio file automatically with FFmpeg.'
category: automation
publishDate: 2026-12-10
seoTitle: 'Trim silence from the start of a recording'
metaDescription: 'Remove the silence from the start of a recording automatically using FFmpeg.'
verification: researched
sources:
  - 'https://ffmpeg.org/download.html'
  - 'https://ffmpeg.org/ffmpeg-filters.html#silenceremove'
tags:
  - 'ffmpeg'
  - 'audio'
  - 'automation'
---
Your recording starts with a few seconds of silence before anyone speaks. That dead air wastes time and makes the file harder to share or transcribe. You can cut it off automatically with FFmpeg, a free tool for processing audio and video that you run from a terminal (the text window where you type commands).

## Install FFmpeg

Download FFmpeg from the official website. If you use a package manager such as apt on Debian or Ubuntu, brew on macOS, or winget on Windows, install it that way instead.

Reference: Download FFmpeg (https://ffmpeg.org/download.html)

## Choose your silence level

The tool needs to know what counts as silence. This level is called the threshold (the volume below which the tool treats sound as silence). It is measured in decibels, a scale for loudness where a lower number means quieter.

Start with -50dB. If the tool also removes the first word of speech, raise it to -40dB or -30dB. If silence is still left at the start, lower it to -60dB.

Reference: silenceremove filter (https://ffmpeg.org/ffmpeg-filters.html#silenceremove)

## Run the trim command

Run this command:

```bash
ffmpeg -i "recording.mp3" -af "silenceremove=start_periods=1:start_duration=0:start_threshold=-50dB" "cleaned-recording.mp3"
```

Replace `recording.mp3` with your file name. The output is saved as `cleaned-recording.mp3`.

Here is what the filter (a change applied to the audio) does:

- `start_periods=1` removes the first continuous block of silence at the beginning.
- `start_duration=0` removes it as soon as it is detected.
- `start_threshold=-50dB` treats anything quieter than -50 decibels as silence.

The rest of your recording stays unchanged.

Reference: silenceremove filter (https://ffmpeg.org/ffmpeg-filters.html#silenceremove)

## Expected result

Play `cleaned-recording.mp3`. It should start at the first sound, with no silence at the beginning. If the first word is missing, run the command again with a higher threshold such as -40dB.

Keep the original file until you are happy with the result.
