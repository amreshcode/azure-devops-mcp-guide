# 2. Check a pull request

A developer finished a change. Before a person approves it, you want to know if it does what the story asked for.

![You ask if the code matches the story. Copilot picks the tools, the MCP server reads the pull request and the story, and you get a list of rules met and not met.](../images/scenario-pull-requests.svg)

| | |
|---|---|
| **Toolsets** | `repos,wit` |
| **Changes anything?** | No, it only reads |
| **Tested?** | **Not tested with the remote server yet.** The same kind of request worked with the local server in my own demo project in December 2026. |

## Ask this

```text
In the online-shop project, compare pull request 42 with story 101.
For each acceptance criterion, say met or not met, and show me the file.
Do not change anything.
```

## What happens

| Step | Who | What | Tool |
|---|---|---|---|
| 1 | **MCP server** | Gets the pull request and its changed files | `repo_pull_request` |
| 2 | **MCP server** | Gets the story | `wit_work_item` |
| 3 | **MCP server** | Opens the files, if Copilot needs more detail | `repo_file` |
| 4 | **Copilot** | Compares them and writes the list |  |

## What you could get

This example is made up.

| Criterion | Result | Where |
|---|---|---|
| AC1: save an item | Met | `cart.js` |
| AC2: move it back | Met | `cart.js` |
| AC3: show "Out of stock" | **Not met.** The page shows no message | `saved.js` |

## Check before you trust it

- **Open the file yourself.** "Met" is Copilot's opinion, not a test.
- **A person approves and merges.** Do not ask Copilot to do it.

## Limits

- It works with code in **Azure Repos**. For code on GitHub, you need GitHub's own MCP server.
- Free for the first 5 users with Basic access.
- **Be careful in write mode.** The tool `repo_pull_request_write` can vote and can turn on auto-complete, which merges the code when all rules are met.

## Also try

- `Which pull requests are waiting for my review?`
- `List the open comments on pull request 42.`

**Next:** [explain a failed build](3-pipelines.md) | [All scenarios](README.md)
