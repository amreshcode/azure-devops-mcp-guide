# 6. Find something

The shop changes its free delivery limit. You need every place that mentions it.

![You ask where free delivery is mentioned. Copilot picks three searches, the MCP server looks in code, work items and wiki, and you get one list.](../images/scenario-search.svg)

| | |
|---|---|
| **Toolsets** | `repos,wit,wiki` |
| **Changes anything?** | No, it only reads |
| **Tested?** | **Not tested yet.** The tools and limits come from Microsoft's pages. |

## Ask this

```text
In the online-shop project, find "free delivery" in the code, the work items and the wiki.
Give me one table with the place and a link.
```

## What happens

| Step | Who | What | Tool |
|---|---|---|---|
| 1 | **MCP server** | Looks in the code | `search_code` |
| 2 | **MCP server** | Looks in stories, bugs and tasks | `search_workitem` |
| 3 | **MCP server** | Looks in the wiki | `search_wiki` |
| 4 | **Copilot** | Puts the results in one table |  |

## What you could get

This example is made up.

| Where | Found in |
|---|---|
| Code | `delivery.js` |
| Work items | Story 88 |
| Wiki | Delivery rules |

## Check before you trust it

- **Try a second word.** A search for "free delivery" does not find "free shipping".
- **An empty result is not proof.** You may not have the rights to see something.

## Limits

- Searching code needs the [Code Search extension](https://marketplace.visualstudio.com/items?itemName=ms.vss-code-search) and Basic access.
- Code search normally looks only in the default branch, such as `main`.
- There is no toolset called `search`. You need all three toolsets above.

## Also try

- `Find work items about the shopping cart.`
- `Where in the code is the stock number checked?`

**Next:** [see the workload](7-sprints.md) | [All scenarios](README.md)
