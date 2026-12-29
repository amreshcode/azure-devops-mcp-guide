# Set up the remote server

The remote server is run by Microsoft. You install nothing for it, and you write no code. You add one small
settings file to a folder and sign in.

![Six steps: account, sign-in check, settings file, sign in, first question, and then allow changes.](images/setup-steps.svg)

> I have not tested these remote settings yet. They follow Microsoft's pages, checked on 29 December 2026.

## What you need

| You need | Good to know |
|---|---|
| [VS Code](https://code.visualstudio.com/) | Free |
| GitHub Copilot | The free plan is limited, and GitHub does not say clearly if it includes MCP. [Compare the plans](https://docs.github.com/en/copilot/get-started/plans) |
| An Azure DevOps account and one project | To make a **new** account, you need an active Azure subscription |
| A **Microsoft Entra** sign-in | The Azure DevOps account must be connected to Microsoft Entra, Microsoft's sign-in service. A personal account, such as Outlook.com, does not work |

## Step 1: Azure DevOps account

**If you have one,** go to step 2.

**If you do not have one:**

1. Create an [Azure account](https://azure.microsoft.com/) with a pay-as-you-go subscription. Microsoft says
   that you cannot use the Azure free trial to buy Azure DevOps services.
2. Open [Azure DevOps](https://go.microsoft.com/fwlink/?LinkId=307137), create a new account, and choose the
   subscription for billing.
3. Create a project. Under **Advanced**, choose the **Agile** process if you want test cases. The Basic process
   has none.

A subscription can cost money. Look at [what is free](#what-is-free) before you turn on anything extra.

## Step 2: Check the sign-in

1. Open `https://dev.azure.com/your-account`.
2. Select the gear icon at the bottom left, then the page called **Microsoft Entra ID** or **Microsoft Entra**.
3. If you see the name of a directory, you are ready.
4. If you see **Connect directory**, the account is not connected yet. Follow
   [Microsoft's steps](https://learn.microsoft.com/en-us/azure/devops/organizations/accounts/connect-organization-to-azure-ad).
   You must be a member of that directory, not a guest.

## Step 3: Add the settings file

1. Copy [`remote-read-only.json`](../configs/remote-read-only.json) to the main folder of your project.
2. Rename it to `.mcp.json`. The dot at the start matters.
3. Replace `your-account` with the name after `dev.azure.com/` in your browser.

```json
{
  "mcpServers": {
    "azure-devops": {
      "type": "http",
      "url": "https://mcp.dev.azure.com/your-account",
      "headers": {
        "X-MCP-Readonly": "true"
      }
    }
  }
}
```

| Line | What it means |
|---|---|
| `"type": "http"` | The server is on the internet, not on your computer |
| `"url"` | Microsoft's server, plus the name of your account |
| `"X-MCP-Readonly": "true"` | This server can only read. It cannot change anything |

## Step 4: Sign in

1. Open the folder in VS Code.
2. In the chat, choose **Copilot** as the session type.
3. Press `Ctrl+Shift+P`, run **Chat: Open Customizations** and select **MCP Servers**. You should see
   `azure-devops`.
4. Read what VS Code asks before you trust the server.
5. Sign in with your Microsoft Entra account when the browser opens.

You do not need an access token. The remote server does not accept one.

## Step 5: Ask your first question

```text
List my Azure DevOps projects.
```

If you see your projects, it works. Then try a [scenario](scenarios/README.md) that only reads.

## Step 6: Allow changes, when you are ready

Use [`remote.json`](../configs/remote.json) instead. It has no read-only line, so Copilot can create and change
things. Read [how to stay safe](safety.md) first.

## Choose the tools you want

By default you get every tool. A shorter list helps Copilot pick the right one. Add this header with the
toolsets you need:

```json
"headers": {
  "X-MCP-Readonly": "true",
  "X-MCP-Toolsets": "wit,wiki"
}
```

| Toolset | What it is for |
|---|---|
| `wit` | Work items: stories, bugs and tasks |
| `repos` | Code and pull requests |
| `pipelines` | Builds and their logs |
| `testplan` | Test plans, test cases and test results |
| `wiki` | Wiki pages |
| `work` | Sprints and team capacity |
| `advsec` | Security alerts |
| `elm` | Moving code to GitHub. A preview that this guide does not cover |

- **There is no `search` toolset.** Each search tool is inside `repos`, `wit` or `wiki`.
- The tools that list your projects and teams are always there.
- `X-MCP-Tools` lets you name single tools. Do not use it together with `X-MCP-Toolsets`.
- `X-MCP-Insiders` gives you new tools early. They can change.

## Which AI apps can connect?

| AI app | Remote server |
|---|---|
| VS Code and Visual Studio with GitHub Copilot | Yes |
| GitHub Copilot CLI and the GitHub Copilot app | Yes |
| Microsoft Foundry and Microsoft Copilot Studio | Yes |
| Cursor and Claude Code | Only after extra setup in Microsoft Entra |
| Claude Desktop and Codex | No. Use the [local server](local-or-remote.md) |

Microsoft's pages do not fully agree about Cursor and Claude Code. The setup page explains how to connect
them. The troubleshooting page says they do not work.

## What is free

Prices are in US dollars and can change. See [Microsoft's price page](https://azure.microsoft.com/pricing/details/devops/azure-devops-services/).

| Part | Free | After that |
|---|---|---|
| Stories, code and wiki | The first 5 users with Basic access | $6 for each user a month |
| Builds on Microsoft's computers | 1 build at a time, up to 60 minutes each, 1,800 minutes a month. You must connect a subscription first | $40 a month for each paid one, without the time limits |
| Builds on your own computer | 1 build at a time, no limit on minutes | $15 a month for each extra one |
| Test Plans | A 30-day trial | $52 for each user a month |
| Security alerts | No free amount listed | $19 (secrets) or $30 (code) a month for each person who commits code |

**Watch the end of the Test Plans trial.** If billing is set up, Microsoft starts to charge for each user who
still has the "Basic + Test Plans" access level.

## If something does not work

| What you see | Likely reason | What to try |
|---|---|---|
| The server is not in the list | The file has the wrong name or place | Check that `.mcp.json` is in the folder you opened |
| "Server not found" | The address is wrong | Use only the account name after `mcp.dev.azure.com/`, and `"type": "http"` |
| Connection refused, or it takes too long | A firewall, proxy or VPN blocks it | Try without the VPN, or ask IT to allow `mcp.dev.azure.com` |
| No sign-in page opens | An old sign-in is stuck, or it is a personal account | Run **Accounts: Sign Out**, then **Developer: Reload Window** |
| `AADSTS65001` or "Need admin approval" | An administrator must allow the app | Ask the person who manages your Microsoft Entra directory |
| `AADSTS50076` | A second sign-in check is needed | Finish the check on your phone |
| Sign-in works, but you see no data | You have no rights in that project | Ask to be added to the project |
| No tools appear | The server is not connected, or there are too many tools | Reload the window. Choose fewer toolsets. The limit is 128 tools for all servers together |
| "Missing required parameter" | Copilot does not know the project | Write the project name in your request |
| Copilot does not save anything | The read-only line is still there | Use `remote.json` |
| Changes happen in read-only mode | A second Azure DevOps server is running | Turn it off in the same list |
| Copilot shows old information | It uses an earlier answer | Add "Do not use earlier data" to your request |

**Next:** [the scenarios](scenarios/README.md)

**Sources, checked on 29 December 2026:**
[remote server](https://learn.microsoft.com/en-us/azure/devops/mcp-server/remote-mcp-server?view=azure-devops),
[troubleshooting](https://learn.microsoft.com/en-us/azure/devops/mcp-server/remote-mcp-server-troubleshooting?view=azure-devops),
[VS Code settings files](https://code.visualstudio.com/docs/agents/reference/mcp-configuration),
[creating an Azure DevOps account](https://learn.microsoft.com/azure/devops/organizations/accounts/create-organization),
[free builds](https://learn.microsoft.com/azure/devops/pipelines/licensing/concurrent-jobs),
[Test Plans trial](https://learn.microsoft.com/azure/devops/organizations/billing/try-additional-features-vs),
[billing questions](https://learn.microsoft.com/en-us/azure/devops/organizations/billing/billing-faq)
