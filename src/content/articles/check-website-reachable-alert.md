---
title: 'Check a website is reachable and alert you when it is not'
summary: 'A short Python script checks a site every minute and prints an alert the moment it stops responding.'
category: automation
publishDate: 2026-12-09
seoTitle: 'Check if a website is down and get an alert'
metaDescription: 'Run a simple Python script that monitors a website and tells you the moment it becomes unreachable. No extra tools needed.'
verification: researched
sources:
  - 'https://docs.python.org/3/library/urllib.request.html'
  - 'https://docs.python.org/3/library/time.html#time.sleep'
tags:
  - 'automation'
  - 'monitoring'
  - 'python'
  - 'uptime'
---
A website can go down while you are doing something else. You usually only find out when you try to open it and the page fails to load.

## Check the site every minute

You need Python 3, which is already on most computers. Open a terminal — the text-only app where you type commands — and create a file called `check_site.py`.

A script is a text file with commands the computer runs one after another.

Paste this into the file:

```python
import time
import urllib.request

url = "https://example.com"

while True:
    try:
        with urllib.request.urlopen(url, timeout=10) as response:
            status = response.status
            if status >= 400:
                print(f"{time.strftime('%H:%M:%S')} Site returned {status}")
    except Exception as error:
        print(f"{time.strftime('%H:%M:%S')} Site not reachable: {error}")
    time.sleep(60)
```

`urllib.request` opens web addresses from inside Python. `timeout=10` means the script gives up after ten seconds instead of waiting forever. `time.sleep(60)` waits sixty seconds before the next check. The `while True` line makes the computer repeat the check until you stop it.

Change `https://example.com` to the address of the site you want to watch.

Reference: [urllib.request — URL handling library](https://docs.python.org/3/library/urllib.request.html)
Reference: [time.sleep](https://docs.python.org/3/library/time.html#time.sleep)

## Run the script

Save the file, then run it:

```bash
python3 check_site.py
```

While the site works, the terminal stays quiet. The moment the site cannot be reached, or replies with an error code such as 404 or 500, the script prints the time and the problem.

Press `Ctrl + C` to stop the script.

## Expected result

While the site is up, you see nothing. If it goes down, you see a line like this:

```
14:32:05 Site not reachable: <urlopen error [Errno 111] Connection refused>
```

You normally see it within sixty seconds of the failure.
