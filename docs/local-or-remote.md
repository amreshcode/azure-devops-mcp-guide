# Local or remote server

This guide uses the remote server. Use the local one only if your AI app cannot connect to the remote one.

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

The setup guide lists [which AI apps can connect](setup.md#which-ai-apps-can-connect) to the remote server.

## A common mistake: "local means my data stays here"

It does not. With both servers, what you ask and what the tools return go to the AI service behind Copilot.
The local server only changes **where the connector runs**. Check the data rules that apply to you before you
use private data.

## Set up the local server

1. Install [Node.js 20 or newer](https://nodejs.org/). It only runs the server. You write no code.
2. Choose the file for your role, and copy it to the main folder of your project:
   [Product Owner](../configs/local-product-owner.json), [Tester](../configs/local-tester.json),
   [Developer](../configs/local-developer.json) or [Scrum Master](../configs/local-scrum-master.json).
3. Rename it to `.mcp.json`, and replace `your-account` with the name after `dev.azure.com/`.
4. Start and test it as in the [setup guide](setup.md#step-4-sign-in).

This is the file for a tester:

```json
{
  "mcpServers": {
    "azure-devops": {
      "type": "stdio",
      "command": "npx",
      "args": [
        "-y",
        "@azure-devops/mcp@2.11.1",
        "your-account",
        "-d",
        "core",
        "work-items",
        "test-plans"
      ]
    }
  }
}
```

- `@2.11.1` keeps the version fixed, so the tools do not change without you knowing.
- `-d` loads only some [groups of tools](domains.md).
- **These files can change things** in Azure DevOps. The local server has no read-only setting.
- **If Windows says that running scripts is disabled,** run
  `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned` in PowerShell.
- **If the server does not start,** run `node --version`. It must show 20 or higher.

## I already have `.vscode/mcp.json`

Many guides still use that file. The part of VS Code that reads it goes away in February 2027.
To move to `.mcp.json`:

| | Old file | New file |
|---|---|---|
| **Place** | `.vscode/mcp.json` | `.mcp.json` in the main folder |
| **First word inside** | `servers` | `mcpServers` |
| **Settings from your computer** | `${env:NAME}` | `${NAME}` |
| **Questions at the start** | `${input:name}` | Not supported |

**Next:** [the local server's groups of tools](domains.md)

**Sources, checked on 29 December 2026:**
[remote server guide](https://learn.microsoft.com/en-us/azure/devops/mcp-server/remote-mcp-server?view=azure-devops),
[general availability post](https://devblogs.microsoft.com/devops/azure-devops-remote-mcp-server-ga/),
[local server](https://github.com/microsoft/azure-devops-mcp),
[VS Code settings files](https://code.visualstudio.com/docs/agents/reference/mcp-configuration)
