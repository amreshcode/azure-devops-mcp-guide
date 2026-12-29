# The full example: one story and three test cases

This example is made up. It uses an online shop, and it follows the tools in version 2.11.1 of Microsoft's
local server.

**You type:**

```text
Create a user story to add items to the shopping cart, with 3 test cases, and link them.
Show me the draft first.
```

![Copilot reads the request, writes the story and three test cases, and waits for a yes. The MCP server then creates four linked items in Azure DevOps.](images/who-does-what.svg)

## Who does what

| Step | Who | What happens |
|---|---|---|
| 1 | **Copilot** | Reads the request: one story, three test cases, all linked |
| 2 | **Copilot** | Writes the title, the acceptance criteria and the test steps |
| 3 | **You** | Read the draft, ask for changes, then say yes |
| 4 | **MCP server** | Creates the story with the tool `wit_work_item_write` |
| 5 | **MCP server** | Creates each test case with the tool `testplan_test_case_write`, and links it to the story in the same step |
| 6 | **Copilot** | Shows you the numbers of the new items |

The story comes first, because each test case needs the story's number for its link.

## What the draft could look like

**User story: Add an item to the shopping cart**

As a shopper, I want to add an item to my cart, so that I can buy it with my other items.

- **AC1:** Given the Phone Case is in stock, when I select "Add to cart", then my cart shows 1 Phone Case.
- **AC2:** Given the Wireless Mouse is out of stock, when I open its page, then "Add to cart" is turned off
  and I see "Out of stock".
- **AC3:** Given only 5 Notebooks are left and all 5 are in my cart, when I add one more, then my cart stays
  at 5 and I see "No more in stock".

| Test case | Type | Steps | Expected result | Checks |
|---|---|---|---|---|
| **TC1** | Normal use | Open the Phone Case page. Select "Add to cart" | The cart shows 1 Phone Case | AC1 |
| **TC2** | Something is wrong | Open the Wireless Mouse page | "Add to cart" is turned off, and "Out of stock" shows | AC2 |
| **TC3** | At the limit | Put 5 Notebooks in the cart. Add one more | The cart stays at 5, and "No more in stock" shows | AC3 |

## How the items are linked

![The user story is linked to each of the three test cases. The story shows Tested By, and each test case shows Tests.](images/links.svg)

- Each test case has a **Tests** link to the story.
- The story shows the same link from its side, as **Tested By**.
- This is **not** a parent and child link. Parent and child are for breaking work into smaller parts, such as a
  story and its tasks.

This matters because Azure DevOps uses the Tested By link to show which test cases check a story.

## What to check before you say yes

- **Are the rules right?** Copilot can invent a rule that sounds good, such as a limit of 5.
- **Can someone test it?** "Works well" is not a test. "The cart shows 1 Phone Case" is.
- **Is it the right project?** Read the project name when VS Code asks to run the tool.

**Next:** [prompts for four roles](roles.md)

**Sources:** [link types in Azure DevOps](https://learn.microsoft.com/en-us/azure/devops/boards/queries/link-type-reference),
[tools in version 2.11.1](https://github.com/microsoft/azure-devops-mcp/blob/v2.11.1/docs/TOOLSET.md)
