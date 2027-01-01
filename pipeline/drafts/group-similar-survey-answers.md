---
title: 'Group similar survey answers without reading every one'
summary: 'Turn free-text survey answers into embeddings and let community detection sort them into themes, so you read eight piles instead of 800 answers.'
category: ai
publishDate: 2027-01-01
seoTitle: 'Group similar survey answers automatically'
metaDescription: 'Cluster hundreds of free-text survey answers into themes with sentence-transformers, using community detection to find the groups for you.'
verification: researched
sources:
  - 'https://sbert.net/docs/sentence_transformer/usage/semantic_textual_similarity.html'
  - 'https://sbert.net/docs/package_reference/util/retrieval.html#sentence_transformers.util.retrieval.community_detection'
  - 'https://sbert.net/examples/sentence_transformer/applications/clustering/README.html'
tags:
  - 'embeddings'
  - 'clustering'
  - 'python'
  - 'survey'
  - 'sentence-transformers'
---
Your survey has 800 free-text answers to "what should we fix first?". Reading every one takes an afternoon, and somewhere around answer 300 you stop noticing that forty people have said the same thing in forty different ways. Grouping the answers first turns that afternoon into a ten-minute skim of eight piles.

## Turn each answer into a list of numbers

A computer cannot compare meaning directly, but it can compare numbers. An embedding model reads a sentence and hands back a long list of numbers. Think of it as a position on a map: two sentences that mean the same thing land close together, even when they share no words.

Install the library first. The command is the same in Windows PowerShell, macOS and Linux.

```
pip install sentence-transformers
```

Then load a model and encode the answers:

```python
from sentence_transformers import SentenceTransformer

with open("answers.txt", encoding="utf-8") as handle:
    answers = [line.strip() for line in handle if line.strip()]

model = SentenceTransformer("sentence-transformers/all-MiniLM-L6-v2")
embeddings = model.encode(answers)
```

The documentation uses this same pair of calls: `model.encode` on a list of sentences, then `model.similarity` to score how close two of them are. Cosine similarity is the default scoring method.

Reference: [Semantic Textual Similarity](https://sbert.net/docs/sentence_transformer/usage/semantic_textual_similarity.html)

## Let the groups find themselves

You do not have to guess how many themes are in the box. `community_detection` looks for clusters of answers that are all highly similar to one another and ignores the loners.

```python
from sentence_transformers.util import community_detection

groups = community_detection(embeddings, threshold=0.6, min_community_size=5)

for number, group in enumerate(groups, start=1):
    print(f"Group {number}: {len(group)} answers")
    for index in group[:3]:
        print("   ", answers[index])
    print()
```

Two settings do the work. `threshold` is how alike two answers must be before they count as the same theme, and the documented default is 0.75. `min_community_size` is how many answers a theme needs before it is worth a pile, and its default is 10. Lower the threshold and you get fewer, broader piles; raise it and you get many tight ones. The function returns a list of groups, each group being a list of positions in the list you passed in, which is why the code above looks answers up by index.

Reference: [community_detection](https://sbert.net/docs/package_reference/util/retrieval.html#sentence_transformers.util.retrieval.community_detection)

## Pick the method that suits what you already know

The clustering page describes three approaches, and the right one depends on what you can say in advance:

1. k-Means, when you already know how many groups you want. You have to state the number up front.
2. Agglomerative clustering, when you do not. A threshold decides when two groups merge, so the count comes out of the data.
3. Fast clustering, when the list is large. It searches for local communities of highly similar sentences, and you set a cosine-similarity threshold and a minimum community size.

Reference: [Clustering](https://sbert.net/examples/sentence_transformer/applications/clustering/README.html)

## Expected result

You get a handful of numbered groups with the first three answers of each printed underneath. Read those three and you can name the theme. Answers that did not join any group are not lost: they are the genuinely unusual ones, and they are now a short list you can read properly.
