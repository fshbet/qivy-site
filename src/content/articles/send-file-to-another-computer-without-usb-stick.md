---
title: 'Send a file to another computer on your desk without a USB stick'
summary: 'Move a file to the computer next to you using your network and a built-in tool—no USB stick, email, or cloud account needed.'
category: automation
publishDate: 2026-12-10
seoTitle: 'Send a file to another computer without a USB stick'
metaDescription: 'Share a file between two computers on the same desk using Python''s built-in web server. No USB stick, email, or cloud upload required.'
verification: researched
sources:
  - 'https://docs.python.org/3/library/http.server.html'
tags:
  - 'file-transfer'
  - 'local-network'
  - 'python'
  - 'automation'
---
You need to move a file to the computer on the next desk. You do not have a USB stick, and emailing it to yourself is slow. If both machines are on the same Wi-Fi or Ethernet network, you can send the file directly with a command already on your computer.

## Find the sending computer's network address

Find your computer's address on your current network. It looks like `192.168.1.23`.

- Windows: open Command Prompt and run `ipconfig`. Look for IPv4 Address.
- macOS: open System Settings, choose Network, select your connection, and read the IP address.
- Linux: open a terminal and run `hostname -I`.

Write this address down. You will type it on the second computer.

## Start a temporary file server

Python is installed on most computers by default. It includes a small web server. A web server is a program that sends files to a browser when it asks for them. This server is temporary. It runs only while the terminal window is open.

1. Open Terminal (macOS or Linux) or Command Prompt (Windows).
2. Move to the folder with your file. For example:
   `cd Desktop`
3. Start the server:
   `python3 -m http.server 8000`
   The number `8000` is a port. A port is a doorway number that lets more than one program use the network at once.
4. Keep the terminal window open.

Reference: [Python http.server module](https://docs.python.org/3/library/http.server.html)

## Download the file on the other computer

1. Open a web browser on the second machine.
2. Type the address you found earlier, add `:8000/`, then the file name. For example:
   `http://192.168.1.23:8000/report.pdf`
3. Press Enter.

The browser will download the file.

## Expected result

The file lands in the second computer's Downloads folder, or opens in the browser. When you are finished, return to the sending computer and press `Ctrl+C` in the terminal to stop the server.

No USB stick, no cloud upload, no email.
