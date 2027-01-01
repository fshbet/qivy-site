---
title: 'Find notes that say the same thing in different words'
summary: 'Score every pair of notes in a folder for meaning rather than wording, so you can find a duplicate pair that shares no vocabulary at all.'
category: ai
publishDate: 2027-01-01
seoTitle: 'Find notes that repeat, in different words'
metaDescription: 'Compare notes by meaning, not spelling: encode each file with sentence-transformers and list the pairs scoring above your similarity threshold.'
verification: researched
sources:
  - 'https://sbert.net/docs/sentence_transformer/usage/semantic_textual_similarity.html'
  - 'https://sbert.net/docs/sentence_transformer/usage/semantic_textual_similarity.html#similarity-calculation'
  - 'https://docs.python.org/3/library/pathlib.html#pathlib.Path.rglob'
tags:
  - 'embeddings'
  - 'semantic-search'
  - 'python'
  - 'notes'
  - 'sentence-transformers'
---
You have four years of notes in one folder. Somewhere in there are two files about the same decision, written eighteen months apart, using none of the same words. Searching for a phrase will never find that pair, because neither file contains the other's phrasing. What you need is a comparison of meaning rather than of spelling.

## Compare meaning instead of words

An embedding model turns a piece of text into a long list of numbers that stands for its meaning. Two notes that say the same thing get two lists that sit close together, even with no shared vocabulary.

Install the library once. The command is the same on Windows, macOS and Linux.

```
pip install sentence-transformers
```

The documentation's own example encodes two lists of sentences and then scores every pair:

```python
from sentence_transformers import SentenceTransformer

model = SentenceTransformer("sentence-transformers/all-MiniLM-L6-v2")
embeddings1 = model.encode(["The new movie is awesome"])
embeddings2 = model.encode(["The new movie is so great"])
similarities = model.similarity(embeddings1, embeddings2)
print(similarities)
```

In the documentation's worked example, "The new movie is awesome" against "The new movie is so great" scores 0.8939. Not one important word is shared.

Reference: [Semantic Textual Similarity](https://sbert.net/docs/sentence_transformer/usage/semantic_textual_similarity.html)

## Know what the score means

`model.similarity` returns a grid: one score for every pairing of the first list against the second. Cosine similarity is the default measure, and it runs from 1 for "as close as the model can tell" downwards. The documentation lists four measures in total, named `SimilarityFunction.COSINE`, `DOT_PRODUCT`, `EUCLIDEAN` and `MANHATTAN`, and stores the active one in `SentenceTransformer.similarity_fn_name`. Leave it on cosine unless you have a reason not to.

There is no universal number that means "duplicate". Start at 0.8, read what it catches, and move it.

Reference: [Similarity Calculation](https://sbert.net/docs/sentence_transformer/usage/semantic_textual_similarity.html#similarity-calculation)

## Score every pair of notes in a folder

This reads every Markdown and text file under a folder, compares all of them against each other, and prints only the pairs above the threshold:

```python
from pathlib import Path
from sentence_transformers import SentenceTransformer

THRESHOLD = 0.8
files = sorted(p for p in Path("notes").rglob("*") if p.is_file() and p.suffix in {".md", ".txt"})
texts = [p.read_text(encoding="utf-8", errors="ignore")[:2000] for p in files]

model = SentenceTransformer("sentence-transformers/all-MiniLM-L6-v2")
scores = model.similarity(model.encode(texts), model.encode(texts))

for i in range(len(files)):
    for j in range(i + 1, len(files)):
        if scores[i][j] >= THRESHOLD:
            print(f"{scores[i][j]:.2f}  {files[i].name}  <>  {files[j].name}")
```

`rglob` walks the folder and every folder inside it, which the documentation describes as adding `**/` in front of the pattern. The slice at 2000 characters keeps long files from being judged on their opening paragraph alone; raise it if your notes are short.

Reference: [pathlib.Path.rglob](https://docs.python.org/3/library/pathlib.html#pathlib.Path.rglob)

## Expected result

A short list of file pairs with a score against each, highest first if you sort it. Open the top few. Some will be genuine duplicates to merge, and some will be a topic you revisited on purpose, which is worth knowing too. If everything scores above 0.8, raise the threshold until the list is short enough to read.
