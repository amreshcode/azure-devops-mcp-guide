# Setup guide

**What you need:**

- [VS Code](https://code.visualstudio.com/) with GitHub Copilot
- An Azure DevOps project, in an organization that is connected to **Microsoft Entra** (Microsoft's sign-in
  service for companies and schools)

To check the second point, open **Organization settings > Microsoft Entra** in Azure DevOps. Neither server
supports personal Microsoft accounts, such as Outlook.com.

## Choose a server

| | Remote server | Local server |
|---|---|---|
| **Who runs it** | Microsoft | Your computer |
| **What you install** | Nothing | [Node.js 20 or newer](https://nodejs.org/) |
| **Choose it when** | You are starting now | Your AI app does not work with the remote one |

Not sure? Take the remote one. Microsoft recommends it too. More in [local or remote](local-or-remote.md).

## Option A: the remote server

1. Copy [`remote-read-only.json`](../configs/remote-read-only.json) to the main folder of your project.
2. Rename it to `.mcp.json`.
3. Replace `your-organization` with the name after `dev.azure.com/` in your browser.

```json
{
  "mcpServers": {
    "azure-devops": {
      "type": "http",
      "url": "https://mcp.dev.azure.com/your-organization",
      "headers": {
        "X-MCP-Readonly": "true"
      }
    }
  }
}
```

The `X-MCP-Readonly` line blocks changes through this server. When you are ready to create stories, use
[`remote.json`](../configs/remote.json), which does not have that line.

> These settings follow Microsoft's documentation. I have not tested them yet.

## Option B: the local server

1. Install Node.js.
2. Choose the file for your role, and copy it to the main folder of your project:
   [Product Owner](../configs/local-product-owner.json), [Tester](../configs/local-tester.json),
   [Developer](../configs/local-developer.json) or [Scrum Master](../configs/local-scrum-master.json).
3. Rename it to `.mcp.json`, and replace `your-organization`.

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
        "your-organization",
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

## Start and test it

1. Open the folder in VS Code.
2. In the chat, choose **Copilot** as the session type.
3. Press `Ctrl+Shift+P`, run **Chat: Open Customizations** and select **MCP Servers**. You should see
   `azure-devops`.
4. Ask: `List my Azure DevOps projects`.
5. Read what VS Code asks before you trust the server. Then sign in when the browser opens.

If you see your projects, it works.

## I already have `.vscode/mcp.json`

Many guides still use that file. The part of VS Code that reads it goes away in February 2027.
To move to `.mcp.json`:

| | Old file | New file |
|---|---|---|
| **Place** | `.vscode/mcp.json` | `.mcp.json` in the main folder |
| **First word inside** | `servers` | `mcpServers` |
| **Settings from your computer** | `${env:NAME}` | `${NAME}` |
| **Questions at the start** | `${input:name}` | Not supported |

## If something does not work

| What you see | What to try |
|---|---|
| The server is not in the list | Check that the file is called `.mcp.json` and is in the folder you opened |
| Windows says that running scripts is disabled | Run `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned` in PowerShell |
| "Need admin approval" | Your company or school must allow the app. Ask its IT team |
| The local server does not start | Run `node --version`. It must show 20 or higher |
| Copilot writes to the wrong place | Turn off any other Azure DevOps server in the same list |

**Next:** [sign-in and safety](sign-in.md)

**Sources:** [remote server](https://learn.microsoft.com/en-us/azure/devops/mcp-server/remote-mcp-server?view=azure-devops),
[local server](https://github.com/microsoft/azure-devops-mcp/blob/main/docs/GETTINGSTARTED.md),
[VS Code settings files](https://code.visualstudio.com/docs/agents/reference/mcp-configuration)
