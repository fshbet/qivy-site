---
title: 'Check an AI''s labels against fifty you marked yourself'
summary: 'Label fifty items by hand, then use scikit-learn''s classification report and confusion matrix to measure how often the model agrees with you.'
category: ai
publishDate: 2026-12-31
seoTitle: 'Score an AI''s labels against your own'
metaDescription: 'Measure an AI classifier against fifty items you labelled yourself, using precision, recall and a confusion matrix in scikit-learn.'
verification: researched
sources:
  - 'https://scikit-learn.org/stable/modules/generated/sklearn.metrics.classification_report.html'
  - 'https://scikit-learn.org/stable/modules/model_evaluation.html'
tags:
  - 'evaluation'
  - 'scikit-learn'
  - 'classification'
  - 'ai'
---
An AI model is sorting your support email into "billing", "bug" and "other", and it looks right. Looking right is not a number. Before you let it sort ten thousand messages, label fifty yourself and measure how often it agrees with you. Fifty is small enough to do over a cup of tea and big enough to show you a problem.

## Build the fifty by hand first

Take fifty items at random from the real data, not the fifty you remember. Put your own label on each one before you look at what the model said, or you will quietly agree with it.

Save them as a two-column CSV called `labelled.csv`, with your label in one column and the model's in the other:

```text
text,mine,model
"Card was charged twice",billing,billing
"App crashes on launch",bug,bug
"Where do I change my address?",other,billing
```

Make sure every label you care about appears at least a few times. If "bug" shows up once in fifty, nothing you measure about "bug" will mean anything.

## Get the whole picture in one command

The one function to know is `classification_report`. The scikit-learn documentation describes it as building a text report showing the main classification metrics, and it is three lines to run.

Install it first with `pip install scikit-learn pandas`, then:

```python
import pandas as pd
from sklearn.metrics import classification_report

data = pd.read_csv("labelled.csv")
print(classification_report(data["mine"], data["model"]))
```

Your labels go first and the model's second. That order is what makes "precision" and "recall" mean what they are supposed to mean.

Reference: [classification_report](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.classification_report.html)

## Read the two numbers that matter

The report prints a row per label with `precision`, `recall`, `f1-score` and `support`. Two of those are worth understanding properly:

- **Precision** is the share of the items the model called "billing" that really were billing. Low precision means it cries billing too readily.
- **Recall** is the share of the real billing items it actually found. Low recall means it quietly misses them.

The official wording is worth keeping: precision is the ability of the classifier not to label as positive a sample that is negative, and recall is its ability to find all the positive samples.

`support` is simply how many of your fifty carried that label. A row with a support of 2 is noise, however good its score looks.

Reference: [3.4.4.9. Precision, recall and F-measures](https://scikit-learn.org/stable/modules/model_evaluation.html#precision-recall-and-f-measures)

## Do not stop at the accuracy line

The report also prints one accuracy figure, which is the fraction of the fifty the model got right. On its own it can flatter badly. If 80 per cent of your email is "other", a model that answers "other" every single time scores 0.80 and is useless. That is why scikit-learn offers balanced accuracy as well, which it says avoids inflated performance estimates on imbalanced datasets.

Reference: [3.4.4.2. Accuracy score](https://scikit-learn.org/stable/modules/model_evaluation.html#accuracy-score)

## See exactly which pairs it confuses

Scores tell you there is a problem; the confusion matrix tells you where it is. Each row is the true class and each entry at row i, column j is the number of items actually in group i that were predicted to be in group j.

```python
from sklearn.metrics import confusion_matrix

labels = ["billing", "bug", "other"]
print(labels)
print(confusion_matrix(data["mine"], data["model"], labels=labels))
```

Everything on the diagonal is agreement. Everything off it is a specific mistake you can look at — and usually a handful of examples you can add to the prompt.

Reference: [3.4.4.6. Confusion matrix](https://scikit-learn.org/stable/modules/model_evaluation.html#confusion-matrix)

## Expected result

A short table with a score per label, one accuracy figure, and a grid showing which label gets mistaken for which. You will typically find the model is strong on two labels and weak on one — which is a prompt problem you can fix, not a reason to abandon the whole idea.

Keep the fifty. When you change the prompt, run the same two commands again and compare. A number that moved is evidence; a prompt that feels better is not.
