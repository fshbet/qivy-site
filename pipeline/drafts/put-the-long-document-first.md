---
title: 'Put the long document first and your question last'
summary: 'Order a long prompt so the document sits at the top and the question at the bottom, which is what the Claude documentation recommends.'
category: ai
publishDate: 2027-01-01
seoTitle: 'Put the long document first, question last'
metaDescription: 'Paste a long document above your question, label multiple documents with tags, and ask for quotes first: the documented way to prompt long inputs.'
verification: researched
sources:
  - 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#long-context-prompting'
tags:
  - 'prompt-engineering'
  - 'claude'
  - 'long-context'
  - 'ai'
  - 'documents'
---
You paste a question, then twenty pages of contract underneath it, and the answer comes back generic. Swap the two around and the same model, on the same document, does noticeably better. The order you put things in is a real setting, and it costs nothing to change.

## Put the document at the top and the question at the bottom

The documentation draws the line at large documents and data-rich inputs of 20,000 tokens or more. A token is a chunk of text, usually a word or part of one, and a long report is well past that. For anything that size, place the document near the top of your message, above your query, instructions and examples. The documentation says this improves performance across all models, and adds that queries at the end can improve response quality by up to 30 percent in its tests, especially with complex inputs drawn from several documents.

So the shape of the message is:

1. The long text, pasted or attached first.
2. Any rules about how to answer.
3. The actual question, last thing before you send.

A useful way to picture it: you are handing someone a thick report and then asking what to look for, rather than asking the question while they are still reaching for the report.

Reference: [Long context prompting](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#long-context-prompting)

## Label each document so the model can tell them apart

Two documents pasted one after another run together, and nothing marks where the first ends. The documentation's answer is to wrap each one in tags and give it a source. A tag is just a word in angle brackets, opened before the content and closed after it with a slash in front of the word.

```xml
<documents>
  <document index="1">
    <source>annual_report_2023.pdf</source>
    <document_content>
      PASTE THE FIRST DOCUMENT HERE
    </document_content>
  </document>
  <document index="2">
    <source>competitor_analysis_q2.xlsx</source>
    <document_content>
      PASTE THE SECOND DOCUMENT HERE
    </document_content>
  </document>
</documents>

Analyze the annual report and competitor analysis. Identify strategic advantages and recommend Q3 focus areas.
```

That is close to the documentation's own example. The question sits underneath everything, which is the whole point of the section above.

Reference: [Long context prompting](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#long-context-prompting)

## Ask for the quotes before the answer

One more line earns its place. For long document tasks the documentation suggests asking the model to quote the relevant parts of the documents first, before it does anything with them, which helps it focus on the relevant content and ignore the rest.

Add this as the last thing in the message:

```text
First quote the sentences that answer the question, with the source file named
for each one. Then answer, using only those quotes.
```

It gives you something to check as well. If a quote is not in the document, you know the answer is not either.

Reference: [Long context prompting](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#long-context-prompting)

## Expected result

The reply opens with quoted sentences and the file each came from, then answers from those quotes. Search the document for one of the quoted lines. If it is there word for word, the model read the document rather than filling in around it. If your question is now sitting at the bottom of a long message and the answers have stopped being vague, nothing else needs changing.
