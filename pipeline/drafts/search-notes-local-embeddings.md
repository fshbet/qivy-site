---
title: 'Search your own notes by meaning with local embeddings'
summary: 'Search your text notes by meaning using Ollama embeddings that run entirely on your computer.'
category: ai
publishDate: 2026-12-29
seoTitle: 'Search notes by meaning with local embeddings'
metaDescription: 'Build a local notes searcher with Ollama embeddings. Find notes by meaning, not just keywords, without sending your data anywhere.'
verification: researched
sources:
  - 'https://docs.ollama.com/capabilities/embeddings'
tags:
  - 'ai'
  - 'ollama'
  - 'embeddings'
  - 'notes'
---
You remember that you wrote something down, but you cannot remember the exact phrase. A keyword search looks for those exact words and finds nothing. You can search by meaning instead, using embeddings that run locally on your own computer.

## What an embedding does
An embedding turns a piece of text into a list of numbers. Text about similar ideas gets similar numbers, so you can match by meaning rather than by spelling. This is called semantic search. Think of it as placing every note on a map: notes about the same topic land next to each other.

Reference: [Embeddings](https://docs.ollama.com/capabilities/embeddings)

## Get Ollama and an embedding model
Install Ollama from ollama.com if you have not already. Then pull an embedding model in your terminal:

```
ollama pull nomic-embed-text
```
This works on macOS, Linux and Windows where Ollama is installed.

## Save the search script
Put your notes as .md files in a folder called notes next to the script. Install the requests library once:

```
pip install requests
```

Save this as notes_search.py:

```python
import math
import sys
from pathlib import Path

import requests

NOTES_DIR = Path("notes")
OLLAMA_URL = "http://localhost:11434/api/embeddings"
MODEL = "nomic-embed-text"


def get_embedding(text):
    payload = {"model": MODEL, "prompt": text}
    response = requests.post(OLLAMA_URL, json=payload)
    response.raise_for_status()
    return response.json()["embedding"]


def cosine_similarity(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    norm_a = math.sqrt(sum(x * x for x in a))
    norm_b = math.sqrt(sum(x * x for x in b))
    return dot / (norm_a * norm_b)


def load_notes():
    notes = []
    for path in NOTES_DIR.glob("*.md"):
        notes.append({"file": path.name, "text": path.read_text()})
    return notes


def main():
    if len(sys.argv) < 2:
        print("Usage: python notes_search.py \"your search phrase\"")
        return

    query = sys.argv[1]
    query_embedding = get_embedding(query)
    notes = load_notes()

    scored = []
    for note in notes:
        note_embedding = get_embedding(note["text"])
        score = cosine_similarity(query_embedding, note_embedding)
        scored.append((score, note))

    scored.sort(key=lambda item: item[0], reverse=True)

    for score, note in scored[:5]:
        print(f"{score:.3f}  {note['file']}")


if __name__ == "__main__":
    main()
```

The script sends your query and each note to Ollama, turns them into embeddings, and shows the closest matches.

## Run a search
Run the script from the folder that contains it and the notes folder:

```
python notes_search.py "budget meeting"
```
Use PowerShell or Command Prompt on Windows, or Terminal on macOS and Linux.

## Expected result
The script prints up to five notes with a score. The score runs from -1 to 1, and higher means more relevant. The top result should be the note about the same topic, even if it does not contain the exact words you typed.
