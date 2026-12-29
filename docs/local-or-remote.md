# Local or remote server

![The local server runs on your computer with Node.js. The remote server is run by Microsoft. Both connect Copilot to Azure DevOps.](images/local-or-remote.svg)

| | Local server | Remote server |
|---|---|---|
| **Where it runs** | On your computer | At Microsoft |
| **Status** | Supported. New features go to the remote server first | Generally available since August 2026 |
| **Install** | Node.js | Nothing |
| **Sign-in** | Microsoft sign-in, Azure CLI or a token | Microsoft sign-in only |
| **Choose groups of tools** | `-d` with domain names | `X-MCP-Toolsets` |
| **Read-only setting** | No | Yes, `X-MCP-Readonly` |
| **Record test results** | No | Yes |
| **Future** | Microsoft says the remote server will replace it in time | Where new work happens |

## Which AI apps work with the remote server?

| AI app | Remote server |
|---|---|
| VS Code and Visual Studio with GitHub Copilot | Yes |
| GitHub Copilot CLI and the GitHub Copilot app | Yes |
| Microsoft Foundry and Microsoft Copilot Studio | Yes |
| Cursor and Claude Code | Only after extra setup in Microsoft Entra |
| Claude Desktop and Codex | No. Use the local server |

## A common mistake: "local means my data stays here"

It does not. With both servers, what you ask and what the tools return go to the AI service behind Copilot.
The local server only changes **where the connector runs**. Check your company's rules before you use
company data.

**Next:** [choose groups of tools](domains.md)

**Sources, checked on 29 December 2026:**
[remote server guide](https://learn.microsoft.com/en-us/azure/devops/mcp-server/remote-mcp-server?view=azure-devops),
[general availability post](https://devblogs.microsoft.com/devops/azure-devops-remote-mcp-server-ga/),
[local server](https://github.com/microsoft/azure-devops-mcp)
