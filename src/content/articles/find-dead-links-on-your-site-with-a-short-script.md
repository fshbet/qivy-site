---
title: 'Find dead links on your site with a short script'
summary: 'A short Python script reads the links off a page, requests each one, and prints only the ones that are not fine.'
category: automation
publishDate: 2026-12-31
seoTitle: 'Find dead links with a Python script'
metaDescription: 'Use Python''s standard library to pull links off a page, check each with a HEAD request, and print only the broken ones.'
verification: researched
sources:
  - 'https://docs.python.org/3/library/html.parser.html'
  - 'https://docs.python.org/3/library/urllib.parse.html'
  - 'https://docs.python.org/3/library/urllib.request.html'
  - 'https://docs.python.org/3/library/urllib.error.html'
tags:
  - 'python'
  - 'broken-links'
  - 'website-maintenance'
  - 'automation'
---
A link on your site points at a documentation page that moved eight months ago. Nobody tells you. Visitors find a 404 and leave. Checking by hand means clicking every link on every page, so it never happens — but forty lines of Python will do the clicking, using only the standard library, with nothing to install.

## Pull the links out of the page

Python ships with a small HTML parser. You subclass `HTMLParser` and it calls your code once for each opening tag it meets.

```python
    def handle_starttag(self, tag, attrs):
        if tag == "a":
            for name, value in attrs:
                if name == "href" and value:
                    self.links.append(value)
```

The `tag` argument arrives lowercased, and `attrs` is a list of name and value pairs with the quotes already stripped off, so there is nothing to tidy up. Feed the parser the page text with its `feed` method.

Reference: [html.parser — Simple HTML and XHTML parser](https://docs.python.org/3/library/html.parser.html)

## Make the relative links absolute

A page is full of hrefs like `/about` or `../contact.html`. Those are not URLs you can request on their own. `urljoin` combines the address of the page you are on with the link you found and gives back a full address.

```python
from urllib.parse import urljoin

urljoin("https://example.com/guides/setup.html", "../contact.html")
# 'https://example.com/contact.html'
```

Reference: [urllib.parse — Parse URLs into components](https://docs.python.org/3/library/urllib.parse.html)

## Ask each link for its headers, not its body

Downloading every linked page just to learn whether it exists is rude and slow. A `HEAD` request asks only for the headers. Build one by passing `method="HEAD"` to `Request`, and set a `User-Agent` while you are there, because some servers refuse anything that does not identify itself.

The object `urlopen` returns has a `status` property, which is the number you want.

Reference: [urllib.request — Extensible library for opening URLs](https://docs.python.org/3/library/urllib.request.html)

## Turn a 404 into a line of output instead of a crash

By default a failing status comes back as an exception, which would stop the script on the first broken link. `HTTPError` carries the status code in its `code` attribute, and `URLError` — raised when the server could not be reached at all — carries a `reason`. Catch the specific one first, because `HTTPError` is a subclass of `URLError`.

Here is the whole script. Change `START` to one of your own pages and run it with Python 3 on Windows, macOS or Linux.

```python
import urllib.error
import urllib.request
from html.parser import HTMLParser
from urllib.parse import urljoin

START = "https://example.com/"
HEADERS = {"User-Agent": "link-check/1.0 (site maintenance)"}

def fetch(url, method):
    request = urllib.request.Request(url, headers=HEADERS, method=method)
    return urllib.request.urlopen(request, timeout=10)

class LinkFinder(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []

    def handle_starttag(self, tag, attrs):
        if tag == "a":
            for name, value in attrs:
                if name == "href" and value:
                    self.links.append(value)

with fetch(START, "GET") as response:
    page = response.read().decode("utf-8", "replace")

finder = LinkFinder()
finder.feed(page)

checked = set()
for href in finder.links:
    url = urljoin(START, href).split("#")[0]
    if not url.startswith(("http://", "https://")) or url in checked:
        continue
    checked.add(url)

    try:
        with fetch(url, "HEAD") as response:
            status = response.status
        if status in (403, 405, 501):
            with fetch(url, "GET") as response:
                status = response.status
    except urllib.error.HTTPError as error:
        status = error.code
    except urllib.error.URLError as error:
        status = f"unreachable: {error.reason}"
    except OSError as error:
        status = f"failed: {error}"

    if status != 200:
        print(f"{status}  {url}")
```

Reference: [urllib.error — Exception classes raised by urllib.request](https://docs.python.org/3/library/urllib.error.html)

## Expected result

One line per link that is not plainly fine, with the status code first so the output sorts usefully. A clean page prints nothing at all. The run takes a few seconds per page, most of it spent waiting.

## Read the output before you fix anything

A 404 or a 410 means the page is gone, and that is the one to act on. A 403 or a 429 usually means the server refused your script rather than that the link is broken — plenty of vendor help centres do this to anything that is not a browser, which is why the script retries those with a `GET`. Open a few in a browser before deleting any links.

To cover a whole site rather than one page, feed the script the addresses in your `sitemap.xml` one at a time, with a short pause between pages so you are not hammering your own server.
