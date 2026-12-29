# What is new

**Checked on 29 December 2026.** This area changes every month, so check the sources before you rely on a date.

## The changes that matter most

| Change | What it means for you |
|---|---|
| The remote server is generally available | Start there. There is nothing to install |
| The local server went from 90 to 44 tools | Older guides show tool names that no longer exist |
| VS Code stops reading `.vscode/mcp.json` in February 2027 | Use `.mcp.json` for new projects |
| Global access tokens stop on 27 January 2027 | Use browser sign-in, or a token for one organization |

## Remote server and Azure DevOps

| When | What | Source |
|---|---|---|
| December 2026 | Copilot code review for Azure Repos is generally available. The GitHub Copilot app works with Azure Repos (preview) | [Sprint 283](https://learn.microsoft.com/en-us/azure/devops/release-notes/2026/sprint-283-update) |
| November 2026 | Azure DevOps works inside Microsoft Copilot Cowork | [Sprint 282](https://learn.microsoft.com/en-us/azure/devops/release-notes/2026/sprint-282-update) |
| September 2026 | When there are too many requests, the remote server tells the AI how long to wait | [Sprint 279](https://learn.microsoft.com/en-us/azure/devops/release-notes/2026/sprint-279-update) |
| August 2026 | **The remote server is generally available.** It also works in Microsoft Foundry and Copilot Studio | [Sprint 278](https://learn.microsoft.com/en-us/azure/devops/release-notes/2026/sprint-278-update), [blog post](https://devblogs.microsoft.com/devops/azure-devops-remote-mcp-server-ga/) |
| March 2026 | The remote server starts as a public preview | [Blog post](https://devblogs.microsoft.com/devops/azure-devops-remote-mcp-server-public-preview) |

## Local server

| Version | Date | Main changes |
|---|---|---|
| [2.11.1](https://github.com/microsoft/azure-devops-mcp/releases/tag/v2.11.1) | 24 November 2026 | A safety check when it downloads pipeline files, and date fixes |
| [2.11.0](https://github.com/microsoft/azure-devops-mcp/releases/tag/v2.11.0) | 22 October 2026 | Creates and updates files in a repository. Adds attachments to work items. Lists your pull requests in the whole organization |
| [2.10.0](https://github.com/microsoft/azure-devops-mcp/releases/tag/v2.10.0) | 9 September 2026 | Can use the sign-in of your operating system. Reorders the backlog. Marks more outside text as untrusted |
| [2.9.0](https://github.com/microsoft/azure-devops-mcp/releases/tag/v2.9.0) | 29 July 2026 | **Joins small tools into bigger ones,** to match the remote server |
| [2.8.0](https://github.com/microsoft/azure-devops-mcp/releases/tag/v2.8.0) | 24 June 2026 | You can set a default project and team |
| [2.7.0](https://github.com/microsoft/azure-devops-mcp/releases/tag/v2.7.0) | 23 April 2026 | Small fixes for text formatting |
| [2.6.0](https://github.com/microsoft/azure-devops-mcp/releases/tag/v2.6.0) | 18 April 2026 | Accepts access tokens. Runs work item queries. Shows the files changed in a pull request. Starts to mark outside text as untrusted |

**Written, but not in a normal release yet:** completing a pull request, and checking its branch rules. Both are
in [Microsoft's code](https://github.com/microsoft/azure-devops-mcp/blob/main/docs/TOOLSET.md) after 2.11.1.

## The MCP standard

[The July 2026 version](https://modelcontextprotocol.io/specification/2026-07-28/changelog) lets each request
stand on its own, without a session that must stay open. That makes hosted servers simpler to run. You do not
have to change anything in this guide.

**Next:** [the roadmap](roadmap.md)
