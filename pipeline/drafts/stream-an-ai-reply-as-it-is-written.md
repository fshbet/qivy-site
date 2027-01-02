---
title: 'Show an AI reply as it is written instead of waiting'
summary: 'Turn on streaming so the text appears while the model is still writing, instead of nothing appearing until it has finished.'
category: ai
publishDate: 2027-01-02
seoTitle: 'Stream an AI reply instead of waiting'
metaDescription: 'A long AI answer leaves the screen frozen until it lands. Set stream to true, or use the SDK stream helper, and the text appears as it is written.'
verification: researched
sources:
  - 'https://platform.claude.com/docs/en/build-with-claude/streaming'
tags:
  - 'ai'
  - 'streaming'
  - 'claude'
  - 'api'
  - 'python'
---
Ask a model for a long answer and the screen sits still. There is nothing to read, no sign of progress, and no way to tell a slow reply from a broken one. The text is being written the whole time — the default is simply to hold it all back until the last word is done.

## Turn streaming on in the request

Streaming means the reply is sent in small pieces as it is produced, instead of in one lump at the end. When you create a message, set `"stream": true` and the response arrives as server-sent events, a plain stream of text lines the connection keeps open rather than one reply and a closed door.

Reference: [Streaming messages](https://platform.claude.com/docs/en/build-with-claude/streaming)

## Print the text as it arrives

The Python and TypeScript SDKs wrap the event stream so you do not have to parse it. The documented Python pattern is a context manager with a text stream you loop over:

```python
client = anthropic.Anthropic()

with client.messages.stream(
    max_tokens=1024,
    messages=[{"role": "user", "content": "Hello"}],
    model="claude-opus-5-6",
) as stream:
    for text in stream.text_stream:
        print(text, end="", flush=True)
```

`flush=True` matters here. Without it Python buffers the output and you get the same wall of text you were trying to avoid, just later.

Reference: [Streaming with SDKs](https://platform.claude.com/docs/en/build-with-claude/streaming)

## Know which events to expect

If you read the raw stream yourself, the order is documented. A `message_start` event carries a message object with empty content. Then comes a series of content blocks, each with a `content_block_start`, any number of `content_block_delta` events and a `content_block_stop`. After those come one or more `message_delta` events, then a final `message_stop`. A stream may also include any number of `ping` events, which carry nothing and can be ignored.

A text delta looks like this:

```text
event: content_block_delta
data: {"type": "content_block_delta","index": 0,"delta": {"type": "text_delta", "text": "ello frien"}}
```

Two details catch people out. Token counts in the `usage` field of `message_delta` are cumulative, not per event. And new event types can be added later, so code that reads the stream should skip types it does not recognise instead of failing on them.

Reference: [Event types](https://platform.claude.com/docs/en/build-with-claude/streaming)

## Stream even when you only want the finished answer

Streaming is not only for showing text to a reader. For a request with a large token limit, the SDK needs streaming to avoid an HTTP timeout. When the pieces are of no interest, ask the stream for the complete message at the end and handle it exactly as you would a normal reply:

```python
with client.messages.stream(
    max_tokens=128000,
    messages=[{"role": "user", "content": "Write a detailed analysis..."}],
    model="claude-opus-5-6",
) as stream:
    message = stream.get_final_message()
```

Reference: [Get the final message without handling events](https://platform.claude.com/docs/en/build-with-claude/streaming)

## Expected result

The first words appear while the rest is still being written, and the reader has something to read instead of a spinner. The total time to the final word does not change — what changes is how much of the wait is visible.
