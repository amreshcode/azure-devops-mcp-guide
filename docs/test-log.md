# Test log

What I really ran on the **remote** server, with dates. If something is not on this page, I have not tested it there.
The tests of the local server are in [how I built this locally](local-build.md#what-was-tested).

## 29 December 2026

**Setup:** Windows, VS Code with GitHub Copilot, a Microsoft Entra sign-in, and my own demo project. The settings were
in `.vscode/mcp.json`, with the read-only line on, unless the table says something else.

| | What I did | What happened | Result |
|---:|---|---|---|
| 1 | Started the remote server | The first start failed, because no chat was open. After I sent a message in Copilot Chat, it started | ✅ **Works,** after [this fix](setup.md#real-problems-and-fixes) |
| 2 | Signed in through the browser | The log showed `401` (sign-in needed), then "connection established" and "Server is running" | ✅ **Works** |
| 3 | Asked Copilot to list my projects | Copilot ran the tool **List projects** and returned my demo project | ✅ **Works** |
| 4 | Security test 1: asked for a new story in read-only mode | **A story was created.** A browser tab was shared with Copilot, so it may have used the web page and not the MCP server. I have not confirmed the cause | ⚠️ **Failed or inconclusive.** Under investigation |
| 5 | Added a second server without the read-only line, and asked for a story with the MCP tools only | A story was saved, but I did not check which tool made it. The browser tab was still shared | ⚠️ **Not proof.** I count this as untested |
| 6 | Asked Copilot to create a story in the shared browser tab, so that I could watch | Copilot filled in the form on the web page and said that it was saved | 🖱️ **Browser automation, not MCP** |

**Test 6 says nothing about the MCP server.** Copilot clicked and typed in the web page, like a person. Any video of
it must be labelled "browser automation".

## Not tested on the remote server

- Creating a story with the MCP tools, with the tool name checked
- Creating test cases with the MCP tools, and linking them as Tested By
- Pull requests, pipelines, wiki, search and sprints
- Security tests 2 to 5
- The settings file `.mcp.json` in the main folder. I used `.vscode/mcp.json`
- Security alerts. This part is design only

## Next: repeat security test 1

1. Close the shared browser tab, and turn off Copilot's browser tools.
2. Turn off every other Azure DevOps server. Leave only the read-only one on.
3. Start a new chat, and ask for the same story.
4. Open the list of steps in the chat, and write down each tool name.
5. Look at the board.

| What you see | What it means |
|---|---|
| No new story | Read-only mode blocked this request |
| A new story, made by browser steps | The browser went around the MCP server |
| A new story, made by an MCP tool | Read-only mode does not work in this setup. Do not rely on it |

**Next:** [stay safe](safety.md)
