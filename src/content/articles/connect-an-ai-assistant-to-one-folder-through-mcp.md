---
title: 'Connect an AI assistant to one folder through MCP'
summary: 'Configure the MCP filesystem server so an AI assistant can reach one named folder and nothing else on your computer.'
category: ai
publishDate: 2026-12-31
seoTitle: 'Give an AI assistant one folder via MCP'
metaDescription: 'Set up the MCP filesystem server in Claude Desktop so an AI assistant reaches exactly one folder, with config for macOS and Windows.'
verification: researched
sources:
  - 'https://modelcontextprotocol.io/docs/2026-07-28/develop/connect-local-servers'
tags:
  - 'mcp'
  - 'claude-desktop'
  - 'ai-assistants'
  - 'file-access'
---
Copying files into a chat window one at a time is not a workflow. The alternative is to let the assistant reach your files directly — but handing over every file you own is far too much. MCP lets you name the folders, and nothing outside them is reachable at all.

## What MCP is, in one paragraph

MCP stands for Model Context Protocol. An MCP server is a small program that runs on your own computer and offers the assistant a fixed set of actions. The filesystem server is the one to start with: it can read files and folder listings, create files and folders, move and rename things, and search for files by name or content. Think of it as a hatch in a wall. The assistant can reach through the hatch, and the hatch opens onto the rooms you chose and no others.

Reference: [Connect to local MCP servers](https://modelcontextprotocol.io/docs/2026-07-28/develop/connect-local-servers)

## Check you have Node.js

The filesystem server runs on Node.js and needs version 24 or later. Check what you have:

```bash
node --version
```

If that prints nothing or an older number, install the LTS build from the Node.js website first.

Reference: [Connect to local MCP servers](https://modelcontextprotocol.io/docs/2026-07-28/develop/connect-local-servers)

## Point it at one folder

In Claude Desktop, click the Claude menu in your system's menu bar — not the settings inside the Claude window — and choose **Settings...**. Open the **Developer** tab, then select **Edit Config**. That opens `claude_desktop_config.json`, which lives at `~/Library/Application Support/Claude/claude_desktop_config.json` on macOS, `%APPDATA%\Claude\claude_desktop_config.json` on Windows and `~/.config/Claude/claude_desktop_config.json` on Linux.

On macOS, put this in it and change `username` to your own:

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem@2.4.1",
        "/Users/username/Documents/work-notes"
      ]
    }
  }
}
```

On Windows the path is written with doubled backslashes:

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem@2.4.1",
        "C:\\Users\\username\\Documents\\work-notes"
      ]
    }
  }
}
```

Every path after the package name is a folder the server is allowed to touch. One path means one folder. Paths must be absolute, not relative.

Pin the version, as shown. The documentation is explicit about this: check the package's npm page for the current version and update the pin when a security fix lands. Note that the pin does not cover the package's own dependencies.

Reference: [Connect to local MCP servers](https://modelcontextprotocol.io/docs/2026-07-28/develop/connect-local-servers)

## Restart and confirm it connected

Quit Claude Desktop completely and open it again; it reads the config file at startup. Then click the **Add files, connectors, and more** indicator at the bottom left of the message box, hover over **Connectors**, click **Manage connectors**, and select **filesystem** to see the tools it offers.

Reference: [Connect to local MCP servers](https://modelcontextprotocol.io/docs/2026-07-28/develop/connect-local-servers)

## Expected result

Ask something that can only be answered from that folder, such as which files in it mention a particular project. The assistant asks your permission before each file operation, then answers from the real files. Ask it about a folder you did not list and it cannot see anything there.

## The limit worth understanding

The server runs with your user account's permissions, so it can do anything to those folders that you could do by hand. Only list folders you are comfortable having read and changed, and read each approval prompt rather than clicking through it. If nothing shows up after a restart, check the config file for a stray comma and look at `mcp.log`, which sits in `~/Library/Logs/Claude` on macOS and `%APPDATA%\Claude\logs` on Windows.
