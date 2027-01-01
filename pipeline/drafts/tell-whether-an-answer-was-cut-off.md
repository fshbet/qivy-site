---
title: 'Tell whether an answer was cut off by its length limit'
summary: 'Check the stop reason on every API response so a reply that ran out of room is never stored as though it were finished.'
category: ai
publishDate: 2027-01-01
seoTitle: 'Spot an AI answer cut off by its limit'
metaDescription: 'Read stop_reason on a Claude API response to tell a finished answer from a truncated one, and what to do when it comes back as max_tokens.'
verification: researched
sources:
  - 'https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons'
tags:
  - 'claude'
  - 'api'
  - 'python'
  - 'ai'
  - 'troubleshooting'
---
A script asks a model for a list of thirty items and writes the answer to a file. The answer stops at item nineteen, mid-sentence. Nothing threw an error, nothing logged a problem, and the file looks like a normal answer until somebody reads it. The model did not fail. It ran out of room, and the reply told you so in a field your code ignored.

## Read the reason, not the text

Every response from the Claude API carries a `stop_reason` field saying why the model stopped. Check it before you use the text:

```python
response = client.messages.create(
    model="claude-opus-5-6",
    max_tokens=10,
    messages=[{"role": "user", "content": "Explain quantum physics"}],
)

if response.stop_reason == "max_tokens":
    # Response was truncated
    print("Response was cut off at token limit")
```

That is the documentation's own example, and the model name in it is the one the page shows; check the documentation for the current name before copying it. `max_tokens` is the cap you set on how long the reply may be, counted in tokens, which are chunks of text roughly the size of a word or part of one.

Reference: [Handling stop reasons](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons)

## What the other values mean

Truncation is not the only reason a reply ends, and treating them all the same is how a truncated answer gets saved as a finished one. The documented values and what each one is telling you:

1. `end_turn` — the model finished naturally. This is the one you want.
2. `max_tokens` — the reply hit the limit you set. The text is incomplete.
3. `stop_sequence` — one of your own stop sequences appeared, and `stop_sequence` on the response names which.
4. `tool_use` — the model is calling a tool and waiting for the result.
5. `pause_turn` — a long server-side tool loop reached its iteration limit; send the content back to carry on.
6. `refusal` — the model declined. This arrives as a normal successful response, not an error.
7. `model_context_window_exceeded` — the reply filled the model's whole context window rather than your own limit. Treat it as truncated.

Reference: [Handling stop reasons](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons)

## What to do when it says max_tokens

The documentation's advice is short: raise `max_tokens`, or continue the response.

Raising the cap is the fix when the reply was simply longer than you expected. For a reply that was cut off in the middle of a tool call, raising it is the only fix — the page says a truncated tool use block means retrying the request with a higher `max_tokens` to get the full call.

Mark the text rather than throwing it away. The documentation shows a helper that appends a note to a truncated reply:

```python
def handle_truncated(response):
    text = "".join(b.text for b in response.content if b.type == "text")
    if response.stop_reason == "max_tokens":
        text += "\n\n[Response truncated due to max_tokens limit]"
    return text
```

A note in the file beats a sentence that stops in the middle and looks deliberate.

Reference: [Handling stop reasons](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons)

## Expected result

Your script logs the stop reason next to every answer it stores. Short replies show `end_turn`. The run that used to produce nineteen items of thirty now shows `max_tokens` in the log, and you know to raise the cap rather than to blame the prompt.
