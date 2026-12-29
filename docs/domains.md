# Local server: load only the tools you need

> This page is about the **local** server. For the remote one, see [the setup guide](setup.md#choose-the-tools-you-want).

A domain is a group of tools in the local server. Copilot has to read the description of every tool you load.
A shorter list gives it less to read and fewer tools to confuse.

## The nine domains

Counted in version 2.11.1:

| Domain | Tools | What it is for | Most useful to | Try asking |
|---|---:|---|---|---|
| `core` | 3 | Projects and teams. **Always include this one** | Everyone | `List my projects` |
| `work` | 3 | Sprints and team capacity | Scrum Master | `Show the team's capacity for this sprint` |
| `work-items` | 9 | Stories, bugs, tasks and queries | Everyone | `Show my open work items` |
| `search` | 3 | Finds words in code, work items and wiki pages | Everyone | `Find work items about the shopping cart` |
| `test-plans` | 5 | Test plans, suites and test cases | Tester | `List the test cases in this test suite` |
| `repositories` | 11 | Code, branches and pull requests | Developer | `Show the open pull requests` |
| `wiki` | 2 | Reads and writes wiki pages | Product Owner | `Read the wiki page about returns` |
| `pipelines` | 6 | Builds, logs and pipeline runs | Developer | `Why did the last build fail?` |
| `advanced-security` | 2 | Security alerts in your code. It needs GitHub Advanced Security for Azure DevOps | Developer | `Show the open security alerts` |
| **All** | **44** | | | |

## How to choose them

Write `-d` in your settings file, then the domains you want. This example loads three:

```json
"args": ["-y", "@azure-devops/mcp@2.11.1", "your-account", "-d", "core", "work", "work-items"]
```

- **To add one,** put its name at the end of the list, such as `"search"`.
- **To load all nine,** remove `-d` and the names after it.
- **The four role files do not include** `search` or `advanced-security`, to keep the list short. Add them if you
  need them.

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

## How I counted

I started each version of the local server and asked it for its list of tools. That list is part of MCP, so any
MCP app can do the same. Microsoft also
[publishes the list](https://github.com/microsoft/azure-devops-mcp/blob/v2.11.1/docs/TOOLSET.md).

## The remote server

It calls these groups "toolsets" and uses other names. See [the setup guide](setup.md#choose-the-tools-you-want).
I did not count its tools, because that needs a sign-in.

**Next:** [what is new](whats-new.md)
