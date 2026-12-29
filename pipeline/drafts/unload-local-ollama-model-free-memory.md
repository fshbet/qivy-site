---
title: 'Unload a local Ollama model to free its memory straight away'
summary: 'Tell Ollama to unload a model immediately after a reply so RAM and graphics memory are free for other apps.'
category: ai
publishDate: 2026-12-29
seoTitle: 'Unload Ollama model to free memory straight away'
metaDescription: 'Free RAM or VRAM straight away by telling Ollama to unload a local AI model as soon as its reply finishes.'
verification: researched
sources:
  - 'https://docs.ollama.com/faq'
tags:
  - 'ollama'
  - 'ai'
  - 'memory'
  - 'ram'
---
After you finish a prompt, Ollama keeps the model loaded in your computer's memory. A local model runs on your own computer instead of on a remote server. The model waits for several minutes so the next answer starts quickly, but it holds RAM or graphics memory (VRAM, which is memory on your graphics card) that other apps could use. If you need that memory back right now, you can tell Ollama to let go.

## Tell Ollama to unload after one request

Ollama calls this waiting time "keep alive". By default it keeps a model loaded for five minutes after your last prompt. You can override this for one request by sending `keep_alive` set to zero to Ollama's API. An API is a way for one program to send instructions to another. The endpoint is the web address Ollama listens on.

Comparison: keep alive is like leaving a book open on your desk. Setting it to zero is shelving the book the moment you finish reading.

1. Check the model name:
   ```bash
   ollama list
   ```
   This lists models you have downloaded. It works on Linux, macOS, and Windows where Ollama is installed.

2. Send a request that unloads the model when it finishes:
   On Linux or macOS, or in Git Bash on Windows:
   ```bash
   curl http://localhost:11434/api/generate -d '{"model":"llama3.2","prompt":"hello","keep_alive":0}'
   ```
   Replace `llama3.2` with a model from step 1. This does not work in Windows PowerShell because `curl` means something different there.

   In Windows PowerShell:
   ```powershell
   Invoke-RestMethod -Uri http://localhost:11434/api/generate -Method Post -Body '{"model":"llama3.2","prompt":"hello","keep_alive":0}' -ContentType "application/json"
   ```

Reference: [Ollama FAQ](https://docs.ollama.com/faq)

## Expected result

Ollama replies, then removes the model from memory. The RAM or VRAM it was using becomes free for other programs. The next reply will take longer because Ollama loads the model again.

## Unload every model by default (optional)

You can make this the normal behaviour by starting Ollama with the environment variable `OLLAMA_KEEP_ALIVE=0`. An environment variable is a setting you attach to a program when you launch it. Ollama then unloads each model as soon as its reply finishes, so memory is not tied up between prompts. The steps to set an environment variable depend on your operating system.

Reference: [Ollama FAQ](https://docs.ollama.com/faq)

Use the per-request method when you need memory back once. Use the environment variable if you always want models unloaded immediately.
