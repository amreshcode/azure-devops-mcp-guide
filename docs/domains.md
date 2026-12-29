# Domains: load only the tools you need

A domain is a group of tools in the local server. Copilot has to read the description of every tool you load.
A shorter list gives it less to read and fewer tools to confuse.

## The nine domains

Counted in version 2.11.1:

| Domain | Tools | What it covers |
|---|---:|---|
| `core` | 3 | Projects and teams. **Always include this one** |
| `work` | 3 | Sprints and team capacity |
| `work-items` | 9 | Stories, bugs, tasks and queries |
| `repositories` | 11 | Code, branches and pull requests |
| `pipelines` | 6 | Builds, logs and pipeline runs |
| `test-plans` | 5 | Test plans, suites and test cases |
| `wiki` | 2 | Wiki pages |
| `search` | 3 | Search in code, work items and wiki pages |
| `advanced-security` | 2 | Security alerts |
| **All** | **44** | |

## What a shorter list saves

| Settings | Domains | Tools | Text Copilot must read |
|---|---|---:|---:|
| Everything | all nine | 44 | 82,976 characters |
| [Developer](../configs/local-developer.json) | `core` `work-items` `repositories` `pipelines` | 29 | 59,163 |
| [Tester](../configs/local-tester.json) | `core` `work-items` `test-plans` | 17 | 30,436 |
| [Scrum Master](../configs/local-scrum-master.json) | `core` `work` `work-items` | 15 | 28,632 |
| [Product Owner](../configs/local-product-owner.json) | `core` `work-items` `wiki` | 14 | 26,889 |

The tester's settings give Copilot **63% less text** to read than loading everything.

## Why older guides say "90 tools"

![Version 2.8.0 has 90 tools, version 2.9.0 has 40 and version 2.11.1 has 44.](images/tool-count.svg)

- They were right at the time. Version 2.8.0 (June 2026) has 90 tools.
- In July 2026, Microsoft joined small tools into bigger ones. For example, one tool now creates **and**
  updates work items.
- **Fewer tools does not mean much less text.** The number of tools fell by 51%, but the text fell by only 15%,
  because each tool now explains more. So choosing domains still helps.

## Count them yourself

You need Node.js. You do not need an Azure DevOps account.

```bash
node tools/count-tools.mjs
node tools/count-tools.mjs 2.8.0
```

The second line counts an older version. The [script](../tools/count-tools.mjs) starts the server and asks for
its list of tools.

## The remote server

It uses the word "toolsets", with slightly different names: `repos`, `wit`, `pipelines`, `wiki`, `work`,
`testplan` and `advsec`. You choose them with a header:

```json
"headers": { "X-MCP-Toolsets": "wit,testplan" }
```

I did not count the remote server's tools, because that needs a sign-in. Microsoft
[lists them here](https://learn.microsoft.com/en-us/azure/devops/mcp-server/remote-mcp-server?view=azure-devops#available-tools).

**Next:** [what is new](whats-new.md)
