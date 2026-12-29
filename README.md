# From Backlog to Done, with AI

> **Ask in plain English in VS Code, and work gets done in Azure DevOps. This guide shows how one MCP server makes
> that possible, with eight small examples and no app to build.**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Facts checked](https://img.shields.io/badge/Facts_checked-29_December_2026-1a237e.svg)](docs/whats-new.md)
[![Azure DevOps MCP server](https://img.shields.io/badge/Azure_DevOps-MCP_server-0078D4.svg)](https://github.com/microsoft/azure-devops-mcp)

![You ask in VS Code, GitHub Copilot picks a tool and the MCP server runs it. One connection reaches work items, repos, pipelines, test plans, wiki, search, sprints and security alerts.](docs/images/big-picture.svg)

## What this is

- **The problem:** GitHub Copilot does not know your project. By itself, it cannot see your stories, pull
  requests or builds.
- **The fix:** Microsoft's **Azure DevOps MCP server** gives Copilot tools to read and change them.
- **The result:** you stay in one chat in VS Code, and do not have to open eight different pages.

**Is there an app to run? No.** Microsoft runs the server.

**Which programming language is it? None.** This project is a written guide (Markdown), pictures, and small
settings files (JSON). You copy one settings file, change one name and sign in.

## MCP server or API: what is the difference?

| | API | MCP server |
|---|---|---|
| **Made for** | Programs | AI apps, such as GitHub Copilot |
| **You write** | Code | A sentence in plain English |
| **Who picks the action?** | A developer, in advance | The AI, when you ask |
| **Same result every time?** | Yes | Not always, so a person must check |

Think of a restaurant. The API is the kitchen. Copilot is the waiter who understands you, and the MCP server is
the order desk that passes the order on. **The MCP server does not replace the API. It uses the API for you.**

![With the API only, a developer writes a program. With an MCP server, you ask in VS Code and the server calls the same API.](docs/images/mcp-and-api.svg)

Read more: [what an MCP server is](docs/mcp-and-api.md)

## Set it up

![Six steps: account, sign-in check, settings file, sign in, first question, and then allow changes.](docs/images/setup-steps.svg)

You need [VS Code](https://code.visualstudio.com/) with GitHub Copilot, and an Azure DevOps account that uses
Microsoft Entra sign-in. Personal accounts, such as Outlook.com, do not work.

1. Copy [`configs/remote-read-only.json`](configs/remote-read-only.json) to the main folder of your project.
2. Rename it to `.mcp.json`, and replace `your-account` with the name after `dev.azure.com/` in your browser.
3. Open the folder in VS Code, and sign in when the browser opens.
4. Ask Copilot: `List my Azure DevOps projects`.

This first setup is meant to only read, but [I have not proven that yet](docs/safety.md#what-my-first-test-showed). The
[setup guide](docs/setup.md) explains each step, what is free, and the
[real problems I had](docs/setup.md#real-problems-and-fixes).

## What it solves, and what is proven

The "Proof" column is about the **remote** server. So far, only the connection is proven. The
[test log](docs/test-log.md) shows what I ran, and when.

| Area | Problem | What the remote server does | Proof |
|---|---|---|---|
| **Connection** | Copilot cannot see your projects | Signs you in and lists your projects | **Tested on 29 December 2026** |
| **Work items** | Writing stories and bugs in forms is slow | Creates, updates and links stories, bugs and tasks | **Untested.** Stories were created on 29 December 2026, but not provably by the MCP server. It worked with the local server |
| **Repos** | It is hard to see if a change does what the story asked for | Creates branches and pull requests, and reads the changes | **Untested.** Opening and checking a pull request worked with the local server. Creating a branch is not tested on either |
| **Pipelines** (CI only) | A failed build has a long log | Starts a build of the shop and reads its log. Copilot explains the error | **Untested** |
| **Test plans** | Stories have no test cases | Saves test cases and links them to the story | **Untested.** This worked with the local server |
| **Wiki** | Release notes and guides get old | Reads, creates and updates wiki pages | **Untested** |
| **Security** (basic practice) | An AI tool could change or show too much | Can be set to read-only, and cannot do more than your own rights allow | **Failed or inconclusive.** A story was created in read-only mode on 29 December 2026. [The cause is not confirmed](docs/safety.md#what-my-first-test-showed) |
| **Security alerts** | It is hard to know which alert to fix first | Reads the alerts. It cannot fix them | **Design only.** It needs a paid product |

- **Tested:** I ran it on the remote server and saw the result.
- **Untested:** written from Microsoft's pages. I have not proven it on the remote server.
- **Failed or inconclusive:** I ran it and did not get the expected result. I am still looking for the reason.
- **Design only:** I have not built it.
- **Test Plans can cost money.** Test plans and suites need a paid license or a 30-day trial. If billing is set up,
  Microsoft starts to charge when the trial ends. [See the prices](docs/setup.md#what-is-free).

**Not covered here:**

- **Releasing the shop (CD).** Nothing in this guide is deployed, and there is no place set up to deploy to.
- **Writing pipelines.** The server can add a pipeline, but this guide does not use or test that.
- **Failed logins, passwords and account lockout.** Microsoft's sign-in service handles these, not the MCP server.

## Eight scenarios

Each page has one request, one picture, the tools used, an example result and the limits.

| | Area | Example | Toolsets | Changes anything? | Tested? |
|---:|---|---|---|---|---|
| 1 | Work items | [Write a user story](docs/scenarios/1-work-items.md) | `wit` | Yes | Local server only |
| 2 | Repos and pull requests | [Check a pull request](docs/scenarios/2-pull-requests.md) | `repos,wit` | No | Local server only |
| 3 | Pipelines | [Explain a failed build](docs/scenarios/3-pipelines.md) | `pipelines` | No | Not yet |
| 4 | Test plans | [Write test cases](docs/scenarios/4-test-plans.md) | `testplan,wit` | Yes | Local server only |
| 5 | Wiki | [Update a wiki page](docs/scenarios/5-wiki.md) | `wiki,wit` | Yes | Not yet |
| 6 | Search | [Find something](docs/scenarios/6-search.md) | `repos,wit,wiki` | No | Not yet |
| 7 | Sprints | [See the workload](docs/scenarios/7-sprints.md) | `work,wit` | No | Not yet |
| 8 | Security alerts | [Sort the security alerts](docs/scenarios/8-security-alerts.md) | `advsec` | No | Design only |

**Local server only** means that the same kind of request worked with Microsoft's local server in my own demo
project, but I have not proven it with the remote server. [More about the labels](docs/scenarios/README.md).

**Want to see how I set up that demo project?** Read [how I built this locally](docs/local-build.md): the folders, the
settings, each step from story to merge, and what went wrong.

## Stay safe

![A change must pass three gates: the read-only setting, your yes in VS Code, and your rights in Azure DevOps.](docs/images/safety.svg)

- **Start in read-only mode,** but do not trust it alone. It covers only this server's tools.
- **Do not share a browser tab with Copilot** while you test. It can make changes on the web page instead.
- **Ask for a draft first,** and read it before you say yes.
- **Let a person approve and merge code.** Copilot can be wrong and still sound sure.
- **Never put passwords or tokens** in your repository or in a prompt.
- **Test it yourself** with [five free security tests](docs/safety.md#security-tests-you-can-run).

Read more: [stay safe](docs/safety.md)

## All pages

| I want to... | Read |
|---|---|
| Understand MCP | [MCP server and API](docs/mcp-and-api.md) |
| Connect VS Code | [Setup guide](docs/setup.md) |
| Try it | [Eight scenarios](docs/scenarios/README.md) |
| Follow one request from start to end | [The full example](docs/example.md) |
| See how I built the demo project on my computer | [How I built this locally](docs/local-build.md) |
| Get ideas for my job | [Prompts for four roles](docs/roles.md) |
| Avoid mistakes | [Stay safe](docs/safety.md) |
| See what I really tested, and when | [Test log](docs/test-log.md) |
| Run the server on my own computer | [Local or remote](docs/local-or-remote.md) and [its groups of tools](docs/domains.md) |
| See what changed in 2026 | [What is new](docs/whats-new.md) |
| See what is possible and what is not | [Roadmap](docs/roadmap.md) |

```text
azure-devops-mcp-guide/
├── configs/          Six settings files to copy: two remote, four local
└── docs/             The guide, one page for each topic
    ├── scenarios/    Eight examples
    └── images/       The pictures
```

## Good to know

- This is a personal project. It is not made or approved by Microsoft.
- **On the remote server, I have proven only the sign-in and the list of projects.** The rest follows Microsoft's
  pages. See the [test log](docs/test-log.md).
- The shop, the names and the numbers in the examples are made up.
- I do not claim any time saved, because I have not measured it.

## Author

**Amresh Lenka**, Product Owner and Agile Leader

[LinkedIn](https://linkedin.com/in/amreshlenka) | [GitHub](https://github.com/amreshcode)

## License

[MIT](LICENSE)
