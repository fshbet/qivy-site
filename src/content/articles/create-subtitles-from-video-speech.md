---
title: 'Create subtitles for a video from its own speech'
summary: 'Use Whisper to turn the speech in a video file into an SRT subtitle file you can play back with the video.'
category: ai
publishDate: 2026-12-29
seoTitle: 'Create subtitles from video speech with Whisper'
metaDescription: 'Generate SRT subtitles from the speech in any video using OpenAI Whisper, with install steps and expected output.'
verification: researched
sources:
  - 'https://github.com/openai/whisper'
tags:
  - 'ai'
  - 'whisper'
  - 'subtitles'
  - 'video'
---
You have a video file and want subtitles for the speech in it. Typing them by hand is slow. Whisper can listen to the audio in your video and write a subtitle file for you automatically.

## Install Whisper
Whisper is a speech-to-text tool: it turns spoken audio into written text. You install it with pip, Python's package installer.

```
pip install -U openai-whisper
```

Whisper needs ffmpeg to read video files. ffmpeg is a free tool that opens and converts audio and video. Install ffmpeg first.

On Ubuntu or Debian:

```
sudo apt update && sudo apt install ffmpeg
```

On macOS:

```
brew install ffmpeg
```

On Windows, download ffmpeg from ffmpeg.org and add it to your PATH.

Reference: [OpenAI Whisper](https://github.com/openai/whisper)

## Create the subtitle file
Run Whisper on your video and ask for SubRip format. SubRip files, usually called .srt files, are plain text files that pair each piece of speech with a start and end time. Video players can show them on screen.

Replace `video.mp4` with the name of your file:

```
whisper "video.mp4" --model base --output_format srt
```

`--model base` picks the base model. It is a good balance of speed and accuracy for clear speech. `--output_format srt` tells Whisper to save subtitles instead of just printing text. The first time you run this, Whisper downloads the model file automatically.

Reference: [OpenAI Whisper](https://github.com/openai/whisper)

## Check the result
Expected result: a new file called `video.srt` appears in the same folder as your video. Open it in any text editor. You should see numbered blocks like this:

```
1
00:00:01,000 --> 00:00:04,000
Hello, and welcome to the video.

2
00:00:04,500 --> 00:00:07,200
This is how subtitles look.
```

Most video players load the subtitles automatically if the .srt file has the same name as the video and sits in the same folder. Otherwise, open the subtitle file through your player's subtitle menu.

If the words are wrong or missing, try a larger model such as `--model small` or `--model medium`. Larger models take longer but usually recognise speech more accurately.

Reference: [OpenAI Whisper](https://github.com/openai/whisper)
