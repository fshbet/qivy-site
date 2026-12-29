---
title: 'Describe a photo on your computer with a local vision model'
summary: 'Use a local vision model through Ollama to describe an image on your computer without uploading it anywhere.'
category: ai
publishDate: 2026-12-29
seoTitle: 'Describe a local photo with a vision model'
metaDescription: 'Describe a photo on your own computer using a local Ollama vision model. Step-by-step, no cloud upload required.'
verification: researched
sources:
  - 'https://docs.ollama.com/capabilities/vision'
tags:
  - 'ai'
  - 'ollama'
  - 'vision-model'
  - 'local-ai'
---
You have an image file on your computer and you want to know what is in it. Sending it to a website means uploading your photo to someone else's server. A local vision model lets you describe the picture without it leaving your machine.

A vision model is an AI model that can look at images and answer questions about them. Local means it runs on your own computer rather than on a company's server.

## Install Ollama and pull a vision model

Download and install Ollama from ollama.com if you do not have it yet.

Open a terminal (the text app where you type commands) and pull a model that can see images. `llava` is one example.

```
ollama pull llava
```

This downloads the model so you can use it without an internet connection.

Reference: [Ollama vision capabilities](https://docs.ollama.com/capabilities/vision)

## Write a short script to describe your photo

Put your photo in a folder on your computer. In the same folder, create a file named `describe_photo.py`.

Install the Ollama Python package:

```
pip install ollama
```

On some computers you need to use `pip3` instead of `pip`.

Paste this into the file:

```python
import ollama

image_path = 'your-photo.jpg'

response = ollama.chat(
    model='llava',
    messages=[
        {
            'role': 'user',
            'content': 'Describe what is in this image.',
            'images': [image_path],
        }
    ],
)

print(response['message']['content'])
```

Replace `your-photo.jpg` with the real name of your image file, including `.jpg` or `.png`.

Run the script:

```
python describe_photo.py
```

On some computers the command is `python3` instead of `python`.

Reference: [Ollama vision capabilities](https://docs.ollama.com/capabilities/vision)

## Expected result

The script prints a sentence describing the photo, such as 'A bowl of noodles on a wooden table.' Ollama processes the image on your computer. It is not uploaded anywhere.

If you see an error, make sure Ollama is running by typing `ollama serve` in another terminal window. Check that the image file name matches exactly.

Reference: [Ollama vision capabilities](https://docs.ollama.com/capabilities/vision)
