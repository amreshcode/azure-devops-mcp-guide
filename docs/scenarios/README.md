# Eight things you can do from VS Code

One simple example for each area of Azure DevOps. Every example uses the same small online shop, and you type
every request in the same chat.

![One chat in VS Code reaches eight areas of Azure DevOps through one MCP server.](../images/big-picture.svg)

| | Area | Example | Toolsets | Changes anything? | Tested? |
|---:|---|---|---|---|---|
| 1 | Work items | [Write a user story](1-work-items.md) | `wit` | Yes | Yes |
| 2 | Repos and pull requests | [Check a pull request](2-pull-requests.md) | `repos,wit` | No | Partly |
| 3 | Pipelines | [Build, scan and deploy](3-pipelines.md) | `pipelines,repos` | Yes | Yes |
| 4 | Test plans | [Write test cases](4-test-plans.md) | `testplan,wit` | Yes | Yes |
| 5 | Wiki | [Update a wiki page](5-wiki.md) | `wiki,wit` | Yes | Partly |
| 6 | Search | [Find something](6-search.md) | `repos,wit,wiki` | No | Not yet |
| 7 | Sprints | [See the workload](7-sprints.md) | `work,wit` | No | Not yet |
| 8 | Security alerts | [Sort the security alerts](8-security-alerts.md) | `advsec` | No | Design only |

**What "tested" means here:**

- **Yes:** it worked with the remote server on 29 December 2026, in my own demo project.
- **Partly:** some of it worked with the remote server. The page says which part.
- **Not yet:** written from Microsoft's list of tools. I have not run it.
- **Design only:** it needs a paid product that I do not have.

The [table in the README](../../README.md#what-it-solves-and-what-is-proven) shows which problem each area solves.

## Before you start

1. Finish the [setup](../setup.md).
2. Replace `online-shop`, the story numbers and the pull request number with your own.
3. For an example that changes something, use [`remote.json`](../../configs/remote.json). For the others, stay
   with [`remote-read-only.json`](../../configs/remote-read-only.json).

You can leave out `X-MCP-Toolsets` and load everything. If you want a shorter list, copy the toolsets from the
table:

```json
"headers": { "X-MCP-Toolsets": "wit,wiki" }
```

Reload the VS Code window after you change the file.

## One request can use several areas

This is where MCP helps most. You ask once, and Copilot uses one tool after another:

```text
Why did the last build of the shop fail? Which story does the change belong to?
Write a bug and link it to that story. Show me the draft first.
```

This uses pipelines and work items in one conversation. The more steps you ask for, the more there is to
check, so start small.

**Start with:** [write a user story](1-work-items.md)

**Source, checked on 29 December 2026:**
[Microsoft's list of tools](https://learn.microsoft.com/en-us/azure/devops/mcp-server/remote-mcp-server?view=azure-devops#available-tools)
