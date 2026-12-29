# 3. Explain a failed build

The build of the shop is red. You want the reason without reading a long log.

![You ask why the last build failed. Copilot picks the tools, the MCP server reads the build and its log, and you get the reason in plain English.](../images/scenario-pipelines.svg)

| | |
|---|---|
| **Toolsets** | `pipelines` |
| **Changes anything?** | No, it only reads |
| **Tested?** | **Not tested yet.** The tools and limits come from Microsoft's pages. |

## Ask this

```text
In the online-shop project, why did the last build fail?
Show me the line from the log, and explain it in plain English.
```

## What happens

| Step | Who | What | Tool |
|---|---|---|---|
| 1 | **MCP server** | Finds the last build and its status | `pipelines_build` |
| 2 | **MCP server** | Reads the log | `pipelines_build_log` |
| 3 | **Copilot** | Finds the error and explains it |  |

## What you could get

This example is made up.

> Build 57 failed in the step "Run tests".
>
> Log line: `Expected "Out of stock" but found ""`
>
> In plain English: the test looked for the words "Out of stock" on the saved items page, but the page was empty.

## Check before you trust it

- **Ask for the exact log line.** Without it, Copilot may guess.
- **Look for the first error.** Later errors are often caused by the first one.

## Limits

- You need a pipeline that has already run.
- Free: 1 build at a time and 1,800 minutes a month. You must connect an Azure subscription first.
- In write mode, the server can also start a pipeline. If that pipeline releases your shop, this is a real release.
- This guide covers builds only (CI). It does not release anything (CD). The server can also add a pipeline, but this guide does not use or test that.

## Also try

- `Which builds failed this week?`
- `What changed between the last good build and the failed one?`

**Next:** [write test cases](4-test-plans.md) | [All scenarios](README.md)
