# Roadmap: from one story to the whole delivery

The long-term idea is that AI does the repeated work and people make the decisions. This page says how much of
that is possible today.

| Phase | Goal | Today | What is missing |
|---|---|---|---|
| **1. Work items** | Write stories, test cases and pull requests from plain English | ✅ Possible | A person must still check each draft |
| **2. Pipelines** | Start builds and explain failures | 🟡 Partly | The server can start a run, read its logs and add a pipeline. This guide covers only builds. The server has no tool to undo a bad release |
| **3. Automatic tests** | Turn a story into a browser test with Playwright | 🔵 Idea | Copilot can write the test code, but nothing here connects it to the story yet |
| **4. Sprint insight** | Find blocked work and prepare the retro | 🟡 Partly | The server gives the sprint data. Copilot has to work out the meaning, and it can be wrong |
| **5. Many servers** | Connect Azure DevOps with GitHub, Jira or Slack | 🔵 Idea | MCP allows it, but each server adds sign-ins and risk |
| **6. The full flow** | Plan, build, test, release and monitor from one place | 🔵 Idea | Phases 2 to 5, with a person's approval at each important step |

✅ possible now | 🟡 some parts work | 🔵 not built here

## Next steps for this project

- [x] Connect to the remote server and list the projects (29 December 2026, see the [test log](test-log.md))
- [ ] Find out why a story was created in read-only mode, and repeat the test without a shared browser tab
- [ ] Create a story and linked test cases with the MCP tools, and write down the tool names
- [ ] Add screenshots
- [ ] Measure the time for one story with and without Copilot, and publish the method
- [ ] Run the scenarios marked "Not yet", and write down what really happened

**Back to** [the start](../README.md)
