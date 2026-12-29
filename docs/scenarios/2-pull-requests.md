# 2. Check a pull request

A developer finished a change. Before a person approves it, you want to know if it does what the story asked for.

![You ask if the code matches the story. Copilot picks the tools, the MCP server reads the pull request and the story, and you get a list of rules met and not met.](../images/scenario-pull-requests.svg)

| | |
|---|---|
| **Toolsets** | `repos,wit` |
| **Changes anything?** | No, it only reads |
| **Tested?** | **Partly.** Creating a pull request worked with the remote server on 29 December 2026. Checking one is tested only with the local server |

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

## Create one first

This worked with the remote server. It changes things, so use [`remote.json`](../../configs/remote.json):

```text
Use only the Azure DevOps MCP tools. In the online-shop project, create a branch for story 101 and add one line
to README.md. Then open a draft pull request and link it to the story.
Show me the plan first, and wait for my yes.
```

| Step | What | Tool |
|---|---|---|
| 1 | Creates the branch | `repo_create_branch` |
| 2 | Saves the change | `repo_file_write` |
| 3 | Opens the draft pull request and links the story | `repo_pull_request_write` |

![The draft pull request](../images/04-pr.png)

The story's **Links** tab shows the pull request:

![The pull request on the story's Links tab](../images/04-pr-link.png)

## Also try

- `Which pull requests are waiting for my review?`
- `List the open comments on pull request 42.`

**Next:** [explain a failed build](3-pipelines.md) | [All scenarios](README.md)
