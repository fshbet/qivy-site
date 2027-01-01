---
title: 'Compare prompts by score instead of by feel'
summary: 'Build a small set of test cases and a grading rule so two versions of a prompt can be compared by a number instead of by impression.'
category: ai
publishDate: 2027-01-01
seoTitle: 'Compare two prompts by score, not by feel'
metaDescription: 'Score prompt versions against fixed test cases: write measurable success criteria, grade short answers in code, and use a grader model for prose.'
verification: researched
sources:
  - 'https://platform.claude.com/docs/en/test-and-evaluate/develop-tests#define-your-success-criteria'
  - 'https://platform.claude.com/docs/en/test-and-evaluate/develop-tests#eval-design-principles'
  - 'https://platform.claude.com/docs/en/test-and-evaluate/develop-tests#example-evals'
tags:
  - 'prompt-engineering'
  - 'evaluation'
  - 'claude'
  - 'ai'
  - 'testing'
---
You change a prompt, read three answers, and decide the new version is better. Next week you change it again and have no idea whether you have improved it or undone last week's improvement. "Better" was never written down as anything you could measure, so every comparison starts from scratch.

An evaluation, or eval, is the fix: a fixed set of test cases and a rule for scoring the answers. Run both prompts through it and the comparison becomes a number.

## Write down what "better" actually means

Vague goals cannot be compared. The documentation asks for success criteria that are specific, measurable, achievable and relevant, and shows what that turns a hazy goal into: instead of "safe outputs", something like "less than 0.1% of outputs out of 10,000 trials flagged for toxicity by the content filter".

Most jobs need more than one of these at once. The page lists task fidelity, consistency, relevance, tone and style, privacy, context use, latency and price as dimensions worth stating separately, because a prompt can get better on one and worse on another.

Reference: [Define your success criteria](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests#define-your-success-criteria)

## Collect twenty test cases, awkward ones included

Take real inputs, not invented ones, and make them look like the spread of work the prompt will actually see. The documentation's first design principle is to be task-specific and to mirror your real-world task distribution, and it names the edge cases people forget: irrelevant or nonexistent input, overly long input, poor or harmful user input, and genuinely ambiguous cases where humans would disagree too.

Its third principle is the one that saves the most time: prioritise volume over quality. More questions with slightly lower-signal automated grading beats fewer questions hand-graded by a person.

Store them as a CSV with the input and the answer you expect:

```text
input,expected
"Card was charged twice",billing
"App crashes on launch",bug
"asdfgh",other
```

Reference: [Eval design principles](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests#eval-design-principles)

## Score by code wherever the answer is short

If the right answer is a label, a number or a fixed phrase, a few lines of Python settle it. Tidy up spacing and case first so a trailing space does not count as a wrong answer.

```python
import csv

def score(rows, answer_for):
    hits = sum(1 for r in rows if answer_for(r["input"]).strip().lower() == r["expected"].strip().lower())
    return hits / len(rows)

with open("cases.csv", newline="", encoding="utf-8") as handle:
    rows = list(csv.DictReader(handle))

print("prompt A", score(rows, run_prompt_a))
print("prompt B", score(rows, run_prompt_b))
```

The documentation calls this exact match, and lists it alongside cosine similarity for paraphrased answers and ROUGE-L for summaries as the code-graded options.

Reference: [Example evals](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests#example-evals)

## When the answer is prose, have a second model grade it

Tone and style have no string to match against, so the documentation's approach is a grader model with a rating scale. Its own example prompt reads:

```text
Rate this customer service response on a scale of 1-5 for being {target_tone}:
<response>{model_output}</response>
1: Not at all {target_tone}
5: Perfectly {target_tone}
Output only the number.
```

One instruction in that page is easy to skip and matters: it is generally best practice to evaluate with a different model from the one used to generate the output being evaluated.

Reference: [Example evals](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests#example-evals)

## Expected result

Two numbers from the same twenty cases, and a list of which cases each prompt got wrong. Keep the CSV in the repository next to the prompt. Next month's change gets compared against a number rather than against a memory.
