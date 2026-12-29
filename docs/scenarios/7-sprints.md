# 7. See the workload

Sprint planning is tomorrow. You want to see if the team has too much work.

![You ask if the sprint is too full. Copilot picks the tools, the MCP server reads the sprint and the capacity, and you get a short summary for each person.](../images/scenario-sprints.svg)

| | |
|---|---|
| **Toolsets** | `work,wit` |
| **Changes anything?** | No, it only reads |
| **Tested?** | **Not tested yet.** The tools and limits come from Microsoft's pages. |

## Ask this

```text
In the online-shop project, compare the remaining work in the current sprint with the team's capacity.
Show one line for each person. Say which items have no estimate.
```

## What happens

| Step | Who | What | Tool |
|---|---|---|---|
| 1 | **MCP server** | Gets the current sprint and the capacity | `work` |
| 2 | **MCP server** | Gets the items in the sprint | `wit_work_item` |
| 3 | **Copilot** | Adds up the hours and compares them |  |

## What you could get

This example is made up.

| Person | Can work | Remaining work | Result |
|---|---:|---:|---|
| Asha | 30 hours | 26 hours | Fits |
| Ben | 24 hours | 34 hours | 10 hours too much |

2 tasks have no estimate, so the real number is higher.

## Check before you trust it

- **Add up one person's hours yourself.** AI can make mistakes with numbers.
- **Do not use it to judge people.** It shows the plan, not how hard someone works.

## Limits

- The answer is only as good as your data. The team must fill in capacity and remaining work.
- Free for the first 5 users with Basic access.

- The server gives data about items. It does not give velocity or burndown charts.

## Also try

- `Summarize the current sprint: done, in progress and not started.`
- `Which items did nobody update in the last 3 days?`

**Next:** [sort the security alerts](8-security-alerts.md) | [All scenarios](README.md)
