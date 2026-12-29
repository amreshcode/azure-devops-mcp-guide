# Roadmap: from one story to the whole delivery

The long-term idea is that AI does the repeated work and people make the decisions. This page says how much of
that is possible today.

| Phase | Goal | Today | What is missing |
|---|---|---|---|
| **1. Work items** | Write stories, test cases and pull requests from plain English | ✅ Possible | A person must still check each draft |
| **2. Pipelines** | Build, scan and publish, and explain failures | ✅ Possible | [Tested with a small demo shop](scenarios/3-pipelines.md). The server has no tool to undo a bad release |
| **3. Automatic tests** | Turn a story into a browser test with Playwright | 🔵 Idea | Copilot can write the test code, but nothing here connects it to the story yet |
| **4. Sprint insight** | Find blocked work and prepare the retro | 🟡 Partly | The server gives the sprint data. Copilot has to work out the meaning, and it can be wrong |
| **5. Many servers** | Connect Azure DevOps with GitHub, Jira or Slack | 🔵 Idea | MCP allows it, but each server adds sign-ins and risk |
| **6. The full flow** | Plan, build, test, release and monitor from one place | 🔵 Idea | Phases 2 to 5, with a person's approval at each important step |

✅ possible now | 🟡 some parts work | 🔵 not built here

## Next steps for this project

- [x] Connect to the remote server and list the projects (29 December 2026)
- [x] Create a story, linked test cases, a pull request and a wiki page with the MCP tools (29 December 2026)
- [x] Build, scan and publish the demo shop (29 December 2026)
- [x] Test read-only mode (29 December 2026)
- [ ] Run security tests 2 to 5
- [x] Add screenshots of the main tests
- [ ] Measure the time for one story with and without Copilot, and publish the method
- [ ] Run the scenarios marked "Not yet", and write down what really happened

**Back to** [the start](../README.md)
