---
title: 'Find out which app is using your internet connection'
summary: 'Use built-in Windows tools to see which programs and devices are using your bandwidth right now.'
category: tips
publishDate: 2026-12-08
seoTitle: 'Check what is using your internet connection'
metaDescription: 'Find which app or device is using your bandwidth with built-in Windows tools. No extra software needed.'
verification: researched
sources:
  - 'https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/netstat'
tags:
  - 'windows'
  - 'network'
  - 'bandwidth'
  - 'troubleshooting'
---
Your Wi-Fi feels slow, but you do not know if it is a background update, a video call, or another device on your network. You can find out in ten minutes without installing anything.

## See which program is using your network right now
1. Press the Windows key, type cmd, and press Enter.
2. Type or paste this command and press Enter:
   netstat -b
3. Wait a few seconds. Windows prints a list of active connections.
netstat reads the network statistics built into Windows. The -b flag tells it to show the program behind each connection. Think of it like checking which tap is running by following the pipes under the sink.

Expected result:
You see lines like:
chrome.exe ... ESTABLISHED ... 192.0.2.1:443
The name on the left is the program using the connection. “ESTABLISHED” means the connection is open right now. The address on the right is the other computer on the internet. If a program you do not recognise appears many times, it is probably using your bandwidth.

Reference: [netstat](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/netstat)

## Narrow it down
Close one app at a time, then run the command again. When a familiar name disappears from the list, you have found the program. If the list stays long even with all apps closed, the traffic may be coming from another device on your Wi-Fi. Check your router's manual for how to see connected devices.

## What to do when you find it
Pause large downloads or updates in the app itself. Close browser tabs playing video. If the name is unfamiliar, search for it online before deciding whether to uninstall.
