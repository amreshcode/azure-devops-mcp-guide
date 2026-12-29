# What an MCP server is, and how it differs from an API

## The short answer

- An **API** is a door for **programs**. A developer writes code to use it.
- An **MCP server** is a door for **AI apps**. The AI reads a list of tools and picks one, so you can ask in
  plain English.
- **MCP does not replace the API.** The MCP server uses the Azure DevOps API for you.

![With the API only, a developer writes a program that calls the API. With an MCP server, you ask in VS Code, Copilot picks a tool, and the MCP server calls the same API.](images/mcp-and-api.svg)

## Think of a restaurant

| In the restaurant | In this guide | What it does |
|---|---|---|
| **You**, the guest | You, in VS Code | Say what you want, in your own words |
| **The waiter** | GitHub Copilot | Understands you and chooses from the menu |
| **The menu** | The list of tools | Shows what is possible |
| **The order desk** | The MCP server | Takes the order in one fixed form and passes it on |
| **The kitchen** | Azure DevOps and its API | Does the real work |

With only an API, you walk into the kitchen yourself, and you must know how everything there works.

## Side by side

| | API | MCP server |
|---|---|---|
| **Made for** | Programs | AI apps, such as GitHub Copilot |
| **Who chooses the action?** | A developer, when writing the code | The AI, when you ask |
| **How do you learn what it can do?** | You read the manual | The AI app asks the server for its list of tools |
| **What do you write?** | Code | A sentence in plain English |
| **Same result every time?** | Yes, the code does the same steps | Not always. The AI can pick another tool or misunderstand you |
| **One standard way to connect?** | No, each API has its own rules | Yes, every MCP server follows the same rules |
| **Best for** | The same job, many times, with no person watching | Different questions, with a person checking |

## One request, both ways

You want to see story 101.

**With the API,** a program sends this. Someone must write the program, handle the sign-in and read the
answer, which comes back as data for a program:

```text
GET https://dev.azure.com/your-account/online-shop/_apis/wit/workitems/101?api-version=7.1
```

**With the MCP server,** you type this in VS Code:

```text
Show me story 101 and list its acceptance criteria.
```

Copilot picks the tool `wit_work_item`, the server gets the story, and Copilot explains it to you.

## When is the API the better choice?

- **The job must run every night,** with nobody watching.
- **The result must be exactly the same** each time.
- **You move thousands of items.** Code is faster, and it does not use up your Copilot allowance.

MCP is not better in every case. It is better when a person asks, reads and decides.

## Words to know

| Word | Meaning |
|---|---|
| **MCP** (Model Context Protocol) | The shared rules for how an AI app finds and uses tools |
| **MCP server** | A program that offers tools through those rules. This one has no AI inside |
| **Tool** | One thing the AI can ask for, such as "create a work item" |
| **Toolset** | A group of tools, such as `wiki` |
| **AI agent** | An app that plans and takes steps. Here, it is GitHub Copilot |
| **Remote server** | A server that Microsoft runs. You connect to its web address |
| **Local server** | The same idea, but the program runs on your computer |

**Next:** [set it up](setup.md)

**Sources, checked on 29 December 2026:**
[how MCP works](https://modelcontextprotocol.io/docs/learn/architecture),
[Azure DevOps API for work items](https://learn.microsoft.com/en-us/rest/api/azure/devops/wit/work-items/get-work-item)
