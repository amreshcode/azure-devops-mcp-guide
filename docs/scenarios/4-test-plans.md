# 4. Write test cases

Story 101 is ready. You want test cases that show how to check it.

![You ask for three test cases for a story, Copilot writes them, you check them and say yes, and the MCP server saves and links them.](../images/scenario-test-plans.svg)

| | |
|---|---|
| **Toolsets** | `testplan,wit` |
| **Changes anything?** | Yes, it creates test cases |
| **Tested?** | **Yes, with the remote server on 29 December 2026.** I saw `testplan_test_case_write` in the chat. It created three test cases and linked them to the story. Test plans, suites and test results are not tested. |

## Ask this

```text
Read story 101 in the online-shop project. Write 3 test cases: normal use, something wrong, and at the limit.
Show me the draft first. After I say yes, save them and link them to the story.
```

## What happens

| Step | Who | What | Tool |
|---|---|---|---|
| 1 | **MCP server** | Gets the story | `wit_work_item` |
| 2 | **Copilot** | Writes the steps and the expected results |  |
| 3 | **You** | Read the draft and say yes |  |
| 4 | **MCP server** | Saves each test case | `testplan_test_case_write` |
| 5 | **MCP server** | Links it to the story, if the step before did not | `wit_work_item_link_write` |

## What you could get

This example is made up.

| Test case | Type | Steps | Expected result | Checks |
|---|---|---|---|---|
| **TC1** | Normal use | Put the Phone Case in the cart. Select "Save for later" | It is in saved items, not in the cart | AC1 |
| **TC2** | Something wrong | Save the Wireless Mouse. Set its stock to 0. Open saved items | "Out of stock" shows | AC3 |
| **TC3** | At the limit | Save the last Notebook. Select "Move to cart" | The cart shows 1 Notebook | AC2 |

![Copilot created three test cases and linked them to the story](../images/03-test-cases.png)

The story's **Links** tab shows all three under **Tested By**:

![Three test cases under Tested By](../images/03-test-cases-links.png)

## Check before you trust it

- **Does each criterion have a test?** Use the last column.
- **Did the test really pass?** Copilot can write a test case. A person or a test tool has to run it.

## Limits

- **Test Plans is the paid part.** Creating test plans and suites needs the "Basic + Test Plans" access level: a 30-day trial, then $52 for each user a month.
- In my demo project, saving and linking test cases worked without that license.
- The project needs a process with test cases, such as Agile or Scrum. Basic has none.

## Also try

- `Which stories in this sprint have no linked test cases?`
- `List the test cases in the Checkout test suite.`

**Next:** [update a wiki page](5-wiki.md) | [All scenarios](README.md)
