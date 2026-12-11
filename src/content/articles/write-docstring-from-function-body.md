---
title: 'Write the docstring from the function body'
summary: 'Turn an existing function into self-explaining code by asking an AI to write its docstring from the body.'
category: ai
publishDate: 2026-12-11
seoTitle: 'Write a docstring from a function body using AI'
metaDescription: 'Paste a function body into an AI assistant and get a docstring that explains what the code does, its arguments and its return value.'
verification: researched
sources:
  - 'https://docs.python.org/3/tutorial/controlflow.html#documentation-strings'
  - 'https://peps.python.org/pep-0257/'
tags:
  - 'ai'
  - 'python'
  - 'docstring'
  - 'coding'
---
You have a function that works, but no one knows what it does without reading every line. A docstring fixes that. It is a short piece of text attached to a function that explains what the function does, what goes in, and what comes out.

## Copy the function body
1. Open the file that contains the function.
2. Select everything inside the function, from the first indented line to the last line before the next top-level item. This is the function body: the code that runs when the function is called.
3. Copy it to your clipboard.

## Ask an AI assistant to write the docstring
Paste the function body into your AI coding assistant with a prompt like this:

```
Write a docstring for this Python function. Explain what it does, what each argument means, and what it returns. Do not change the code.

<paste the function body here>
```

An argument is a value you pass into the function. A return value is the result the function sends back.

A docstring works like a label on a storage box: anyone can see what is inside without opening the box.

Reference: [Documentation strings](https://docs.python.org/3/tutorial/controlflow.html#documentation-strings)

## Paste the docstring above the function
1. Copy the docstring the assistant gives you.
2. Place it immediately below the `def` line and above the first line of the function body.
3. Open and close it with triple double quotes:

```python
def calculate_total(price, tax_rate):
    """Work out the total price including tax.

    Args:
        price: The cost before tax.
        tax_rate: The tax rate as a decimal, for example 0.18 for 18 per cent.

    Returns:
        The total price after adding tax.
    """
    return price + (price * tax_rate)
```

## Expected result
The function starts with a readable explanation. You or a colleague can understand what the function does, what to pass in, and what to expect back without tracing through the logic.

Reference: [PEP 257 — Docstring Conventions](https://peps.python.org/pep-0257/)
