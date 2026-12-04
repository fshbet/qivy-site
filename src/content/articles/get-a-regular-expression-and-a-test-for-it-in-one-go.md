---
title: 'Get a regular expression and a test for it in one go'
summary: 'Ask your AI for a regex and matching and non-matching example strings in the same reply, then verify it in your browser console.'
category: ai
publishDate: 2026-12-04
seoTitle: 'Get a regex and a test for it in one go'
metaDescription: 'Ask an AI to write a regular expression and test strings at the same time, then check it in your browser console in minutes.'
verification: researched
sources:
  - 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions'
  - 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/test'
tags:
  - 'ai'
  - 'prompting'
  - 'regular-expression'
  - 'testing'
---
You need a regular expression to check or find text, but you are not sure whether the pattern actually works. Writing the regex and testing it separately wastes time, and one misplaced character can make it match nothing at all.

## Ask for the pattern and a test string together

Open your AI chat and ask for the regex and example strings in the same message. Say which flavour you need, because a JavaScript regular expression behaves slightly differently from a Python one. A flavour is the set of rules a program uses to read the pattern.

Copy-paste this prompt:

Write a JavaScript regular expression that matches [your pattern]. Give me one string that should match and one string that should not. Return only the regex and the two strings.

This is like asking for a key and a lock that fits it, so you can try the key straight away.

Reference: [Regular expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions)

## Test it in your browser console

Open any webpage and press F12 to open developer tools. Click the Console tab. The console is the panel where you can type commands and see the result immediately.

Paste the regex from the AI into this command, replacing PATTERN and TEST STRING:

```
const regex = /PATTERN/;
console.log(regex.test('TEST STRING'));
```

Press Enter. Then run the same line with the non-matching string.

Reference: [RegExp.prototype.test()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/test)

## Expected result

The console prints true when the string matches the pattern and false when it does not. If both results match your expectation, the regex works. If the matching string returns false, paste the result back to the AI and ask it to fix the pattern.

Reference: [RegExp.prototype.test()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/test)

You now have a working pattern and proof that it works, all from a single AI reply.
