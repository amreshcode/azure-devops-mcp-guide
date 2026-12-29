# How I built this locally

This page shows how I built and ran the demo project on my own Windows computer, in the order I did it. It also
lists what went wrong.

![Set up once: account, two folders, MCP server, skills and demo shop. Then repeat for each change: story, test cases, branch, edit, check, commit, push, pull request, review and merge.](images/local-build.svg)

- **When:** December 2026.
- **Which server:** Microsoft's **local** server, not the remote one in the [setup guide](setup.md).
- **What I built:** a very small online shop. It exists only so that there is something real to change.
- **Where the files are:** in my working project,
  [Azure DevOps AI Delivery Assistant](https://github.com/amreshcode/azure-devops-ai-delivery-assistant).
- **About the commands:** they show how to do each step. They are not a recording of every key I pressed.

## Part 1: Set up once

### Step 1: Azure DevOps account and project

- I created an Azure DevOps account. A new one needs an active Azure subscription.
- I created a project called `online-shop-demo`.
- Under **Advanced**, I chose the **Agile** process. The Basic process has no Test Case type.

### Step 2: Two folders on my computer

I installed [VS Code](https://code.visualstudio.com/), [Node.js](https://nodejs.org/) (version 20 or newer) and
[Git](https://git-scm.com/downloads). Then I used two separate folders:

| Folder | What is in it | Where it came from |
|---|---|---|
| `C:\Project\delivery` | The MCP settings, Copilot's rules and the skills | A download of my working project |
| `C:\Project\online-shop-demo` | The shop's code | A clone of the project's repository in Azure Repos (step 6) |

**Why two?** Copilot's rules stay in one place, and the shop's code has its own history and pull requests.

### Step 3: Open the folder in VS Code

- Open `C:\Project\delivery` itself, not the folder above it. If you open the wrong one, VS Code does not find the
  settings or the skills.
- Sign in to GitHub Copilot, and choose **Copilot** as the session type in the chat.

### Step 4: Connect the MCP server

1. Save the account name and the project name on the computer. In PowerShell:

   ```powershell
   [Environment]::SetEnvironmentVariable("ADO_ORG", "your-account", "User")
   [Environment]::SetEnvironmentVariable("ADO_PROJECT", "online-shop-demo", "User")
   ```

2. Close every VS Code window and open the folder again, so that VS Code reads the new values.
3. Check the file `.mcp.json` in the main folder. This is a shorter version of mine, without
   the access token setting and the list of single tools:

   ```json
   {
     "mcpServers": {
       "azure-devops-delivery": {
         "type": "stdio",
         "command": "npx",
         "args": [
           "-y", "@azure-devops/mcp@2", "${ADO_ORG}",
           "--authentication", "interactive",
           "-d", "core", "work-items", "test-plans", "repositories"
         ],
         "env": { "ado_mcp_project": "${ADO_PROJECT}" }
       }
     }
   }
   ```

4. Press `Ctrl+Shift+P`, run **Chat: Open Customizations** and select **MCP Servers**.
5. **Turn off any older Azure DevOps server.** Then start `azure-devops-delivery`.
6. Ask `List my Azure DevOps projects`, and sign in when the browser opens.

The account name is not in the file, so the file is safe to share. When Copilot listed `online-shop-demo`, the
connection worked.

### Step 5: The three Copilot skills

A skill is a text file that tells Copilot how to do one job. Mine are in `.github/skills`:

| You type | What Copilot does | What it must not do |
|---|---|---|
| `/write-user-story` | Writes one story with acceptance criteria | Save it before I say yes |
| `/write-test-cases` | Writes test cases and links them to the story | Save them before I say yes |
| `/check-pull-request` | Compares the code with the story | Approve or merge |

The file `.github/copilot-instructions.md` holds the rules for every request, such as "show a draft first".

### Step 6: Put the demo shop in Azure Repos

1. In Azure DevOps, open **Repos** and copy the address under **Clone**.
2. Clone it, copy the shop into it, and push:

   ```powershell
   git clone <the address you copied> C:\Project\online-shop-demo
   robocopy C:\Project\delivery\demo-shop C:\Project\online-shop-demo /E
   cd C:\Project\online-shop-demo
   git add .
   git commit -m "Add the demo shop"
   git push origin HEAD:main
   ```

3. Double-click `index.html` to see the shop. There is nothing to install.

## Part 2: The loop for each change

My first change was to **show in the cart if each item is in stock, out of stock or on backorder**.

| | Step | Who | What happened |
|---:|---|---|---|
| 1 | **Story** | Copilot | Wrote User Story 1. I read the draft and said yes |
| 2 | **Test cases** | Copilot | Wrote 4 test cases and linked them to the story, after my yes |
| 3 | **Branch** | Me | Made `feature/1-item-availability` |
| 4 | **Edit** | Copilot | Changed two files, `shop.js` and `style.css` |
| 5 | **Check** | Me | Read `git diff`, then tried the shop in the browser |
| 6 | **Commit** | Me | Saved the change |
| 7 | **Push** | Me | Sent the branch to Azure Repos |
| 8 | **Pull request** | Copilot | Opened pull request 1 and linked it to the story |
| 9 | **Review** | Copilot | Found that one criterion was not met. After the fix, it checked again |
| 10 | **Merge** | Me | Clicked **Complete** in Azure DevOps |

These are the Git commands for steps 3 to 7:

```powershell
cd C:\Project\online-shop-demo
git switch -c feature/1-item-availability

# Copilot edits the files here

git diff
git add shop.js style.css
git commit -m "Show item availability in the cart"
git push -u origin feature/1-item-availability
```

**Do not skip `git diff`.** It shows what really changed. The chat only shows what Copilot says it changed.

## What went wrong, and what I learned

| What happened | Why | Lesson |
|---|---|---|
| **There were two Azure DevOps servers.** An old one was called `azure-devops`, the same name I first used | It was left over from earlier work and could point to a different account | Give your server its own name, and turn the old one off |
| **VS Code did not see my saved account name** | It read the settings before I saved them | Close every VS Code window. If that does not help, restart the computer, as I did |
| **PowerShell said that running scripts is disabled** | Windows blocked `npx`, which starts the server | Run `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned` |
| **Copilot timed out or said "Failed to find api location"** | The account name was empty or wrong | Run `echo $env:ADO_ORG` first. It must print your account name |
| **VS Code showed a strange branch and hundreds of changes** | My project was inside another folder that Git already tracked | Give each project its own folder. Do not commit until this is fixed |
| **Copilot said "implemented", but no file had changed** | Copilot can report work that it did not do | Check `git diff` every time. This is now a rule in Copilot's instructions |
| **Copilot worked in the wrong copy of the shop** | Both folders had a copy | Give the full folder path in your request |

Most of the setup time went on small settings, not on the AI.

## What was tested

| Part | Tested? |
|---|---|
| Local server on Windows with browser sign-in | ✅ Yes |
| Story, test cases, pull request and review with Copilot | ✅ Yes, on a live demo project |
| The full loop, from story to merge | ✅ Yes, once |
| A second change (block checkout for out-of-stock items) | 🟡 Merged, but Copilot did not review it first |
| Test results saved in Azure DevOps | ❌ No. I checked by hand in the browser |
| A Mac, or an access token | ❌ No |
| The remote server | Not part of this page. See the [setup guide](setup.md) |
| Pipelines and putting the shop online | Not with the local server. [Done later with the remote server](scenarios/3-pipelines.md) |

I played all the roles myself, so nobody else reviewed the code.

**Next:** [set up the remote server](setup.md), or [read how to stay safe](safety.md)
