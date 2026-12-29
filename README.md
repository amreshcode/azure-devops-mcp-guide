# From Backlog to Done, with AI

> **Ask in plain English in VS Code, and work gets done in Azure DevOps. This guide shows how one MCP server makes
> that possible, with eight small examples and no app to build.**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Facts checked](https://img.shields.io/badge/Facts_checked-29_December_2026-1a237e.svg)](docs/whats-new.md)
[![Azure DevOps MCP server](https://img.shields.io/badge/Azure_DevOps-MCP_server-0078D4.svg)](https://github.com/microsoft/azure-devops-mcp)

**Who it is for:** product owners, testers and developers who use Azure DevOps and want to try it with GitHub Copilot.

- **The problem:** GitHub Copilot does not know your project. By itself, it cannot see your stories, pull requests or
  builds.
- **The fix:** Microsoft's **Azure DevOps MCP server** gives Copilot tools to read and change them.
- **What you get here:** a written guide, pictures and small settings files. There is no app to run and no code to write.

![You ask in VS Code, GitHub Copilot picks a tool and the MCP server runs it. One connection reaches work items, repos, pipelines, test plans, wiki, search, sprints and security alerts.](docs/images/big-picture.svg)

**Jump to:** [What is proven](#what-is-proven) | [Set it up](#set-it-up) | [Stay safe](#stay-safe) | [All pages](#all-pages)

## What is proven

This is a real request from my demo project. Copilot saved the story and named the MCP tool it used:

![I asked for a user story with three acceptance criteria. Copilot created User Story 24 with the tool wit_work_item_write.](docs/images/02-work-item.png)

I tested Microsoft's **remote** server on 29 December 2026, in my own small demo shop. Each link opens an example.

| | Area | What it can do | Proof |
|---:|---|---|---|
| 1 | [Work items](docs/scenarios/1-work-items.md) | Creates and updates stories, bugs and tasks | ✅ **Tested:** created a story |
| 2 | [Pull requests](docs/scenarios/2-pull-requests.md) | Creates branches and pull requests, and reads the changes | 🟡 **Partly:** a branch, a commit and a draft pull request linked to the story. Checking a pull request is tested only with the local server |
| 3 | [Pipelines](docs/scenarios/3-pipelines.md) | Creates and runs a pipeline, and reads its log | ✅ **Tested:** a syntax check, a secret scan, a deploy to a free web host, and a failed run explained |
| 4 | [Test cases](docs/scenarios/4-test-plans.md) | Saves test cases and links them to a story | ✅ **Tested:** three linked test cases. Test plans, suites and results are not tested |
| 5 | [Wiki](docs/scenarios/5-wiki.md) | Reads, creates and updates pages | 🟡 **Partly:** created a page. Updating is not tested |
| 6 | [Search](docs/scenarios/6-search.md) | Searches code, work items and wiki | ⚪ **Not tested** |
| 7 | [Sprints](docs/scenarios/7-sprints.md) | Reads sprints and team capacity | ⚪ **Not tested** |
| 8 | [Security alerts](docs/scenarios/8-security-alerts.md) | Reads alerts. It cannot fix them | ⚪ **Design only.** It needs a paid product |
| | [Read-only mode](docs/safety.md#three-layers-of-safety) | Stops the server from changing things | ✅ **Tested:** it refused to create a story |

- **Azure DevOps runs the pipeline, and Gitleaks finds the secrets.** The MCP server sets them up, starts runs and reads the
  results. I started the run with the fake secret by hand.
- **"Not tested"** means that I wrote it from Microsoft's pages.

## Set it up

**What you need, and what it costs:**

- **[VS Code](https://code.visualstudio.com/) with GitHub Copilot.** VS Code is free. Copilot's free plan is limited.
- **An Azure DevOps account that uses Microsoft Entra sign-in.** Personal accounts, such as Outlook.com, do not work.
- **For a new Azure DevOps account: an active Azure subscription.** The first 5 users with Basic access are free, but
  extras such as Test Plans cost money. [See the prices](docs/setup.md#what-is-free) before you turn anything on.

**Then:**

1. Copy [`configs/remote-read-only.json`](configs/remote-read-only.json) to the main folder of your project.
2. Rename it to `.mcp.json`, and replace `your-account` with the name after `dev.azure.com/` in your browser.
3. Open the folder in VS Code, and sign in when the browser opens.
4. Ask Copilot: `List my Azure DevOps projects`.

**Not tested yet:** the file name `.mcp.json` with the remote server. My tests used the older `.vscode/mcp.json`, with the
same server address and read-only line. [See the difference](docs/setup.md#step-3-add-the-settings-file).

The [setup guide](docs/setup.md) explains each step, and what to do if something does not work.

## Stay safe

- **Start in read-only mode,** and allow changes only when you need them. It covers only this server's tools.
- **Ask for a draft first,** and read it before you say yes.
- **Let a person approve and merge code.** Copilot can be wrong and still sound sure.
- **Never put passwords or tokens** in your repository or in a prompt.

Read more: [stay safe](docs/safety.md), with five free tests that you can run yourself.

## MCP server or API?

An **API** is made for programs, so a developer writes code. An **MCP server** is made for AI apps, so you write a sentence
and the AI picks the action. The MCP server does not replace the API. It uses the API for you.

The API does the same steps each time. The AI may not, so a person must check.
[See both side by side](docs/mcp-and-api.md).

## All pages

| I want to... | Read |
|---|---|
| Connect VS Code | [Setup guide](docs/setup.md) |
| Try it | [Eight scenarios](docs/scenarios/README.md) |
| Follow one request from start to end | [The full example](docs/example.md) |
| Get ideas for my job | [Prompts for four roles](docs/roles.md) |
| Avoid mistakes | [Stay safe](docs/safety.md) |
| Understand MCP | [MCP server and API](docs/mcp-and-api.md) |
| See how I built the demo project | [How I built this locally](docs/local-build.md) |
| Run the server on my own computer | [Local or remote](docs/local-or-remote.md) and [its groups of tools](docs/domains.md) |
| See what changed, and what is next | [What is new](docs/whats-new.md) and the [roadmap](docs/roadmap.md) |

## Good to know

- This is a personal project. It is not made or approved by Microsoft.
- **Tested once does not mean always.** Copilot can answer differently next time, so check the result in Azure DevOps.
- The shop is a small demo with made-up data. It is not a release for real customers.
- I do not claim any time saved, because I have not measured it.
- Found a mistake? See [how to report it](CONTRIBUTING.md). For anything private, read the [security note](SECURITY.md).

## Author

**Amresh Lenka**, Product Owner and Agile Leader

[LinkedIn](https://linkedin.com/in/amreshlenka) | [GitHub](https://github.com/amreshcode)

## License

[MIT](LICENSE)
