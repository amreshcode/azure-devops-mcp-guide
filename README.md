# From Backlog to Done, with AI

> **A plain-English guide to the Azure DevOps MCP server: how GitHub Copilot can write your user stories, link your test cases and check your pull requests, and where a person still has to decide.**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Facts checked](https://img.shields.io/badge/Facts_checked-29_December_2026-1a237e.svg)](docs/whats-new.md)
[![Azure DevOps MCP server](https://img.shields.io/badge/Azure_DevOps-MCP_server-0078D4.svg)](https://github.com/microsoft/azure-devops-mcp)

![You ask in plain English. GitHub Copilot decides what to do. The MCP server does it in Azure DevOps. The result comes back to your chat.](docs/images/big-picture.svg)

## The problem

GitHub Copilot knows a lot about code. By itself, it knows nothing about **your** project:

- It cannot see your sprint, so it cannot tell you what is late.
- It cannot see your pull requests, so it cannot tell you which ones wait for a review.
- It gives general answers, because it has never read your backlog.

## The fix

**MCP** (Model Context Protocol) is an open standard that connects AI apps to other tools. It works like a
USB-C port: one kind of plug for many devices.

Microsoft's **Azure DevOps MCP server** uses that standard. It gives Copilot tools to read and change
stories, test cases, pull requests, pipelines and wiki pages.

The local server's tools come in nine groups, called **domains**: `core`, `work`, `work-items`, `search`,
`test-plans`, `repositories`, `wiki`, `pipelines` and `advanced-security`. You can
[load only the ones you need](docs/domains.md).

| Part | Think of it as | What it does |
|---|---|---|
| **GitHub Copilot** | The chef | Understands your request, writes the text and picks the tool |
| **Azure DevOps MCP server** | The kitchen | Offers the tools and carries out the work |
| **You** | The guest who ordered | Check the result and decide |

More in [the ideas explained](docs/concepts.md).

## An example from an online shop

You type one sentence:

```text
Create a user story to add items to the shopping cart, with 3 test cases, and link them.
Show me the draft first.
```

![Copilot reads the request, writes the story and three test cases, and waits for a yes. The MCP server then creates four linked items in Azure DevOps.](docs/images/who-does-what.svg)

You get four items in Azure DevOps: one story and three test cases, each linked to the story.
See [the full example](docs/example.md).

## What is new

- **Microsoft now hosts the server for you.** The remote server became generally available in August 2026,
  and there is nothing to install.
- **The local server has fewer, larger tools:** 44 instead of 90. I [counted them](docs/domains.md).
- **VS Code is changing its settings file.** New projects should use `.mcp.json`, because support for
  `.vscode/mcp.json` ends in February 2027.

Dates and sources are in [what is new](docs/whats-new.md).

## Get started

You need [VS Code](https://code.visualstudio.com/) with GitHub Copilot, and an Azure DevOps project.

1. Copy [`configs/remote-read-only.json`](configs/remote-read-only.json) to the main folder of your project.
2. Rename it to `.mcp.json`, and replace `your-organization` with the name of yours.
3. Open the folder in VS Code and ask Copilot: `List my Azure DevOps projects`.
4. Sign in when the browser opens.

This first setup can only read. The [setup guide](docs/setup.md) shows how to allow changes, and how to use
the local server instead.

## Find your page

| I want to... | Read |
|---|---|
| Understand MCP, agents and servers | [The ideas explained](docs/concepts.md) |
| See what Copilot does and what the server does | [The full example](docs/example.md) |
| Know what I can ask in my job | [Prompts for four roles](docs/roles.md) |
| Set it up | [Setup guide](docs/setup.md) |
| Choose between the two servers | [Local or remote](docs/local-or-remote.md) |
| Load only the tools I need | [Domains](docs/domains.md) |
| Sign in safely | [Sign-in and safety](docs/sign-in.md) |
| See what changed in 2026 | [What is new](docs/whats-new.md) |
| See what is possible and what is not | [Roadmap](docs/roadmap.md) |

## What is in this project

```text
azure-devops-mcp-guide/
├── configs/     Six ready-made settings files: two remote, four local (one for each role)
├── docs/        The guide, one page for each topic
└── tools/       A small script that counts the server's tools
```

## Good to know

- This is a personal project. It is not made or approved by Microsoft.
- The shop examples are made up. They show how the parts work, and they are not measurements.
- I do not claim any time saved, because I have not measured it.
- The local settings use the same method as a live demo project of mine. The remote settings follow
  Microsoft's documentation, and I have not tested them yet.

## Author

**Amresh Lenka**, Product Owner and Agile Leader

[LinkedIn](https://linkedin.com/in/amreshlenka) | [GitHub](https://github.com/amreshcode)

## License

[MIT](LICENSE)
