# The ideas explained

## Five words to know

| Word | Meaning |
|---|---|
| **LLM** (large language model) | The AI that reads and writes text. By itself, it knows only what it learned in training |
| **AI agent** | An app that uses an LLM to plan and take steps. Here, it is GitHub Copilot |
| **Tool** | One thing the agent can ask for, such as "create a work item" |
| **MCP** (Model Context Protocol) | The shared rules for how an AI app finds and uses tools |
| **MCP server** | A program that offers tools through those rules |

## Agent or server: what is the difference?

People often mix these up. You need both.

| | AI agent (the chef) | MCP server (the kitchen) |
|---|---|---|
| **In this guide** | GitHub Copilot | Azure DevOps MCP server |
| **Its job** | Decides what to do | Does what it is asked |
| **Has AI inside?** | Yes | No. It passes requests to Azure DevOps |
| **Example** | "This needs a story and three test cases" | Creates the story and returns its number |

The chef can cook only with what is in the kitchen. If a server has no tool for something, Copilot cannot do
it through that server.

**This is not a safety lock.** Copilot can also have other tools, such as the terminal or a second server.
The real limit is what your account may do in Azure DevOps. See [sign-in and safety](sign-in.md).

## The two sides of MCP

| Side | What it does | In this guide |
|---|---|---|
| **Client** | Sits inside the AI app. It asks the server which tools it has, and sends the requests | GitHub Copilot in VS Code |
| **Server** | Lists its tools, runs them and sends back the results | Azure DevOps MCP server |

If you know REST or GraphQL, MCP plays a similar part for AI apps. It is a set of rules, not a library.

Because the rules are open, one server can work with many AI apps, and one AI app can use many servers.

**Next:** [see both sides work on a real request](example.md)

**Source:** [Model Context Protocol](https://modelcontextprotocol.io/)
