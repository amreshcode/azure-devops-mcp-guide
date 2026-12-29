# 1. Write a user story

You have an idea for the shop. You want a clear story on the board, without filling in a form.

![You ask for a story, Copilot writes a draft, you check it and say yes, and the MCP server saves it in Azure Boards.](../images/scenario-work-items.svg)

| | |
|---|---|
| **Toolsets** | `wit` |
| **Changes anything?** | Yes, it creates a story |
| **Tested?** | **Yes, with the remote server on 29 December 2026.** I saw `wit_work_item_write` in the chat, and a new story. |

## Ask this

```text
Write a user story for the online-shop project: shoppers want to save items for later.
Add 3 acceptance criteria. Show me the draft first.
```

## What happens

| Step | Who | What | Tool |
|---|---|---|---|
| 1 | **Copilot** | Writes the title and the three acceptance criteria |  |
| 2 | **You** | Read the draft, change it if needed, and say yes |  |
| 3 | **MCP server** | Saves the story | `wit_work_item_write` |

## What you could get

This example is made up.

**Story 101: Save an item for later**

As a shopper, I want to save an item for later, so that I can find it again without searching.

- **AC1:** Given the Phone Case is in my cart, when I select "Save for later", then it moves to my saved items.
- **AC2:** Given the Phone Case is saved, when I select "Move to cart", then my cart shows 1 Phone Case.
- **AC3:** Given the Wireless Mouse is saved and out of stock, when I open my saved items, then I see
  "Out of stock".

![Copilot created the story and named the tool](../images/02-work-item.png)

This is the story that it saved:

![The story with its description and three acceptance criteria](../images/02-work-item-page.png)

## Check before you trust it

- **Did Copilot invent a rule?** It often adds one that sounds good.
- **Can someone test each line?** "Easy to use" is not a test.

## Limits

- Free for the first 5 users with Basic access.

## Also try

- `Which stories in the backlog have no acceptance criteria?`
- `Create a bug: the cart total is wrong with 2 Phone Cases. Link it to story 101.`

**Next:** [check a pull request](2-pull-requests.md) | [All scenarios](README.md)
