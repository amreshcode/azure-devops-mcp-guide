# Prompts for four roles

Everyone uses the same server. What changes is what you ask, and which tools you load.

- **Remote server:** choose your [toolsets](setup.md#choose-the-tools-you-want).
- **Local server:** use the file named under your role.

The numbers and names below are made up. Use your own.

## Product Owner

- `Write a user story: shoppers want to save items for later. Show me the draft first.`
- `Which stories in the backlog have no acceptance criteria?`
- `Compare story 101 and story 102. Do they ask for the same thing?`

**You decide:** what is worth building, and if the draft says what you mean.

Local settings: [local-product-owner.json](../configs/local-product-owner.json)

## Tester

- `Write 3 test cases for story 101: normal use, something wrong, and at the limit. Show me the draft first.`
- `Which stories in this sprint have no linked test cases?`
- `Create a bug: the cart total is wrong when I add 2 Phone Cases. Link it to story 101.`

**You decide:** if the test cases are complete, and if a test really passed.

- You need the "Basic + Test Plans" access level to manage test plans in Azure DevOps.
- The project must use a process that has test cases, such as Agile or Scrum. The Basic process has none.
- Only the remote server has a tool to [record test results](local-or-remote.md).

Local settings: [local-tester.json](../configs/local-tester.json)

## Developer

- `Show my open work items for this sprint.`
- `Which pull requests are waiting for my review?`
- `Compare pull request 42 with its story. Which acceptance criteria are not met?`
- `Why did the last build of the shop fail?`

**You decide:** if the code is right, and when to merge.

Local settings: [local-developer.json](../configs/local-developer.json)

## Scrum Master

- `Summarize the current sprint: done, in progress and not started.`
- `Which items in this sprint did nobody update in the last 3 days?`
- `Compare the planned work with the team's capacity for the next sprint.`

**You decide:** what the numbers mean, and what to talk about with the team. An item without updates is
not always blocked.

Local settings: [local-scrum-master.json](../configs/local-scrum-master.json)

## Three habits for every role

1. **Ask for a draft first.** Say yes only when it is right.
2. **Give the exact words and numbers.** If you leave them out, Copilot may guess.
3. **Check the result in Azure DevOps,** not only in the chat.

**Next:** [set it up](setup.md)

**Source:** [access levels for test plans](https://learn.microsoft.com/en-us/azure/devops/test/manual-test-permissions)
