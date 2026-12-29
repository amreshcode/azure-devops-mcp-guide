# 8. Sort the security alerts

A security scan found problems in the shop's code. You want to know where to start.

![You ask which alerts to fix first. Copilot picks the tool, the MCP server reads the alerts, and you get a short list with the most serious first.](../images/scenario-security-alerts.svg)

| | |
|---|---|
| **Toolsets** | `advsec` |
| **Changes anything?** | No, these tools can only read |
| **Tested?** | **Design only.** I have not built or tested this, because it needs a paid product. In my project, `advsec_alerts` answered that it is not enabled. |

**Want a free option that I tested?** See the [secret scan in the pipeline](3-pipelines.md#part-3-look-for-secrets). It uses Gitleaks,
and finds passwords and tokens in the code.

## Ask this

```text
In the online-shop project, list the open security alerts for the shop repository.
Put the most serious first. Explain each one in one plain sentence.
```

## What happens

| Step | Who | What | Tool |
|---|---|---|---|
| 1 | **MCP server** | Lists the alerts | `advsec_alerts` |
| 2 | **MCP server** | Gets the details of one alert | `advsec_alerts` |
| 3 | **Copilot** | Sorts and explains them |  |

## What you could get

This example is made up.

| Level | Alert | In plain English |
|---|---|---|
| Critical | A password in the code | Anyone who can read the code can use it. Change the password first |
| High | An old package | It has a known weakness. Update it |

## Check before you trust it

- **Ask a security expert about serious alerts.** Copilot explains. It does not decide.
- **Changing the code is not enough for a leaked password.** Change the password too.

## Limits

- It needs GitHub Advanced Security for Azure DevOps: $19 (secrets) or $30 (code) a month for each person who commits code. I found no free amount on Microsoft's price page.
- The server can read alerts. It cannot close or fix them.

## Also try

- `Which alerts are new since last week?`
- `Write a bug for the most serious alert. Show me the draft first.`

**Next:** [stay safe](../safety.md) | [All scenarios](README.md)
