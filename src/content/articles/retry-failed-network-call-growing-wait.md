---
title: 'Retry a failed network call with a wait that grows each time'
summary: 'Make your script wait and try again after a failed network call, with a longer pause each time.'
category: automation
publishDate: 2026-12-06
seoTitle: 'Retry network calls with exponential backoff in Python'
metaDescription: 'Learn how to retry a failed network call in Python with a wait that grows after each attempt, using only the standard library.'
verification: researched
sources:
  - 'https://docs.python.org/3/library/time.html#time.sleep'
  - 'https://docs.python.org/3/library/urllib.request.html#urllib.request.urlopen'
tags:
  - 'python'
  - 'automation'
  - 'retry'
  - 'network'
  - 'backoff'
---
A network call can fail for a short blip—a busy server, a Wi‑Fi hiccup, or a momentary DNS glitch. If your script gives up after one try, you lose work for no reason. You can make it wait and try again, leaving a longer pause after each failure.

## Wait longer after each failure

This pattern is called exponential backoff. It means you pause after a failed attempt, then make the next pause longer—often by doubling it. This gives the network or the server time to recover instead of hitting it again immediately.

Doubling is common, but you can grow the wait by any fixed amount. The point is that each pause is longer than the last.

It is like knocking on a door, waiting a few seconds, then a minute, then five minutes, instead of knocking every second.

Reference: [time.sleep — pause a Python program](https://docs.python.org/3/library/time.html#time.sleep)

## Write a retry loop in Python

You only need Python's standard library. No installation is needed.

1. Open a file called `retry.py`.
2. Paste this code:

```python
import time
import urllib.request

url = "https://example.com"
max_tries = 5
wait = 1

for attempt in range(1, max_tries + 1):
    try:
        with urllib.request.urlopen(url, timeout=10) as response:
            print(response.status)
            break
    except Exception as error:
        if attempt == max_tries:
            raise
        print(f"Attempt {attempt} failed: {error}")
        print(f"Waiting {wait} seconds before the next try")
        time.sleep(wait)
        wait = wait * 2
```

A network call is simply asking another computer over the internet for something. `urllib.request.urlopen` opens that web address. `timeout=10` stops waiting after ten seconds if nothing answers. An exception is an error that interrupts the script. `time.sleep` pauses the script. `wait = wait * 2` doubles the pause after every failure.

Reference: [urllib.request.urlopen — open a network address](https://docs.python.org/3/library/urllib.request.html#urllib.request.urlopen)

## Expected result

Run `python retry.py`. If the site answers, you will see a status such as `200` and the script stops. If the site is down, you will see the failing attempts and the growing waits, then the final error after the fifth try.

Add this loop wherever your script calls an API or downloads a file, and short blips will stop breaking your run.
