---
title: 'Transcribe a recording on your own computer with Whisper'
summary: 'Run OpenAI Whisper on your own computer to turn audio into text without uploading your recording anywhere.'
category: ai
publishDate: 2026-12-29
seoTitle: 'Transcribe audio locally with Whisper'
metaDescription: 'Turn a recording into text on your own computer using OpenAI Whisper. Step-by-step install and run commands, plus what to expect when it finishes.'
verification: researched
sources:
  - 'https://github.com/openai/whisper'
  - 'https://github.com/openai/whisper#installation'
  - 'https://github.com/openai/whisper#usage'
tags:
  - 'whisper'
  - 'transcription'
  - 'ai'
  - 'local-ai'
---
You have a recording of a meeting, interview or voice note. You want it as text without sending the audio to another company's servers. Whisper runs on your own computer, so the file never leaves your machine.

## Install the tools Whisper needs
Whisper is a program that turns speech into text (people call this transcription). It needs two things already on your computer: Python and ffmpeg. ffmpeg is a free tool that lets Whisper read many audio file types, such as MP3, WAV or M4A.

1. Check that Python is installed:

   ```
   python --version
   ```

   If you see a version number, Python is ready. If not, install it from python.org.

2. Install ffmpeg for your system. On Ubuntu or Debian:

   ```
   sudo apt update && sudo apt install ffmpeg
   ```

   On macOS with Homebrew:

   ```
   brew install ffmpeg
   ```

   On Windows, download ffmpeg from ffmpeg.org and add it to your system path.

Reference: [Installation](https://github.com/openai/whisper#installation)

## Install Whisper
1. Open Terminal on macOS or Linux, or Command Prompt on Windows.

2. Run:

   ```
   pip install openai-whisper
   ```

   If `pip` is not recognised, try `pip3` instead.

This downloads Whisper and makes the `whisper` command available.

Reference: [Installation](https://github.com/openai/whisper#installation)

## Turn your recording into text
1. Copy your audio file into a folder you can find easily.

2. In Terminal or Command Prompt, go to that folder.

3. Run:

   ```
   whisper "recording.mp3"
   ```

   Replace `recording.mp3` with your file name.

If your computer is slow, use a smaller model. A model is the file Whisper uses to recognise speech — think of it as a dictionary of sounds that Whisper consults while it listens. Smaller models run faster on weaker computers but may miss more words.

   ```
   whisper "recording.mp3" --model base
   ```

On Windows PowerShell, if `whisper` is not recognised, try Command Prompt instead.

Reference: [Usage](https://github.com/openai/whisper#usage)

## Expected result
When the command finishes, a new text file appears in the same folder, such as `recording.txt`. Open it and you should see your speech written out as paragraphs. The recording stays on your computer throughout.
