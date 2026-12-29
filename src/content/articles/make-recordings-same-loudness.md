---
title: 'Make every recording play at the same loudness'
summary: 'Use ffmpeg''s loudnorm filter so your audio files play at a consistent volume without you adjusting the volume between files.'
category: automation
publishDate: 2026-12-29
seoTitle: 'Normalise audio loudness with ffmpeg'
metaDescription: 'Make every recording play at the same loudness using ffmpeg''s loudnorm filter. Step-by-step commands and expected results.'
verification: researched
sources:
  - 'https://ffmpeg.org/ffmpeg-filters.html'
tags:
  - 'ffmpeg'
  - 'audio'
  - 'automation'
  - 'loudness-normalization'
---
Some recordings are quiet and others blast your speakers. You keep reaching for the volume knob between files. Loudness normalisation measures the average volume of a recording and raises or lowers it so every file plays at a similar level.

## What loudness normalisation does
It adjusts the overall loudness of a file to match a common standard, so you do not have to keep changing the volume. Think of it like asking everyone in a room to stand the same distance from a microphone before they speak.
Reference: [FFmpeg filters documentation](https://ffmpeg.org/ffmpeg-filters.html)

## Normalise one recording
1. Open Terminal on macOS or Linux.
2. Run this command:
   ```
   ffmpeg -i input.wav -af loudnorm output.wav
   ```
3. Replace `input.wav` with your file and `output.wav` with the name you want for the new file.

`-i` names the file you want to change. `-af` tells ffmpeg to use an audio filter. `loudnorm` is the filter that evens out loudness.
Reference: [FFmpeg filters documentation](https://ffmpeg.org/ffmpeg-filters.html)

## Normalise every recording in a folder
1. Open Terminal on macOS or Linux.
2. Run this loop:
   ```
   for f in *.wav; do ffmpeg -i "$f" -af loudnorm "normalised_$f"; done
   ```
It creates a `normalised_` copy of every WAV file in the current folder. On Windows, run the same loop in Git Bash or WSL.
Reference: [FFmpeg filters documentation](https://ffmpeg.org/ffmpeg-filters.html)

## Expected result
Play the original and the normalised file back to back. The overall loudness should feel similar without you touching the volume control. Quiet and loud parts inside the file still exist, but the average level is matched.
