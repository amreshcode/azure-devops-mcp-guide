# 5. Update a wiki page

The sprint is over. You want a short release note that everyone can read.

![You ask for a release note, Copilot reads the stories and writes a page, you check it and say yes, and the MCP server saves it in the wiki.](../images/scenario-wiki.svg)

| | |
|---|---|
| **Toolsets** | `wiki,wit` |
| **Changes anything?** | Yes, it creates or changes a page |
| **Tested?** | **Not tested yet.** The tools and limits come from Microsoft's pages. |

## Ask this

```text
In the online-shop project, write a release note from stories 101 and 102.
Use simple words for shop staff. Show me the draft first.
After I say yes, save it in the wiki as "Release notes/January".
```

## What happens

| Step | Who | What | Tool |
|---|---|---|---|
| 1 | **MCP server** | Gets the stories | `wit_work_item` |
| 2 | **Copilot** | Writes the page |  |
| 3 | **You** | Read the draft and say yes |  |
| 4 | **MCP server** | Saves the page | `wiki_upsert_page` |

## What you could get

This example is made up.

> **January release**
>
> - Shoppers can save an item for later.
> - The cart shows which items are out of stock.

## Check before you trust it

- **Is each story really finished?** Copilot may write about work that is not live.
- **Does the page already exist?** Saving can replace the text that is there. Ask Copilot to read the page first.

## Limits

- The project needs a wiki. Create it once in Azure DevOps, under **Overview > Wiki**.
- Free for the first 5 users with Basic access.

## Also try

- `What does the wiki say about returns?`
- `Which wiki pages mention the old delivery price?`

**Next:** [find something](6-search.md) | [All scenarios](README.md)
