# 3. Build, scan and deploy

You want the shop checked and published each time the code changes. You also want to know why a run failed, without
reading a long log.

![Copilot writes, runs and reads the pipeline through the MCP server. The stages are Build, Scan and Deploy, and the result is the live shop.](../images/pipeline-stages.svg)

| | |
|---|---|
| **Toolsets** | `pipelines,repos` |
| **Changes anything?** | Yes, except in part 4 |
| **Tested?** | **Yes, with the remote server on 29 December 2026** |

The prompts below are shorter versions of the ones I used.

**What the MCP server does:** it saves the pipeline file, starts the run and reads the log. Azure DevOps does the building
and publishing.

## Part 1: Check the code (CI)

```text
Use only the Azure DevOps MCP tools. In the online-shop project, write an azure-pipelines.yml that runs
"node --check shop.js" on every push to main. Use a Microsoft-hosted ubuntu-latest agent.
Show me the draft first. After I say yes, commit it to main, create the pipeline and run it.
```

| Step | What | Tool |
|---|---|---|
| 1 | Saves the pipeline file | `repo_file_write` |
| 2 | Creates the pipeline | `pipelines_write` |
| 3 | Starts a run | `pipelines_run` |
| 4 | Reads the result and the log | `pipelines_build`, `pipelines_build_log` |

**My result:** green. This is a small check. It finds only syntax errors in one file.

The pipeline file:

![The pipeline file with one step, node --check shop.js](../images/06-pipeline-file.png)

The tools that saved the file and created the pipeline:

![Copilot lists the tools it used to create the pipeline](../images/06-pipeline-created.png)

The first run:

![The green CI run](../images/06-ci-green.png)

## Part 2: Publish the shop (CD)

**Do this once by hand:**

1. Create a free **Azure Static Web App**, in the Azure portal or with the Azure CLI.
2. Save its deployment token as a **secret variable** in the pipeline settings. Never put it in a file or a prompt.
3. Create an environment called `demo` in Azure DevOps, under **Pipelines > Environments**.

**Then ask:**

```text
Use only the Azure DevOps MCP tools. Add a Deploy stage to the pipeline. It runs only from main, uses the
environment "demo", and publishes the shop to my free Azure Static Web App with the AzureStaticWebApp@0 task.
Read the token from the secret variable SWA_TOKEN and never print it.
Show me the draft first. After I say yes, commit it and run the pipeline.
```

**My result:** green, and the live page showed the shop. Copilot also read the log of a failed run through the MCP server
and corrected the file. The shop is a demo with made-up data.

![The page before the first deploy](../images/07-deploy-before.png)

![The green deploy run](../images/08-deploy-green.png)

![The live shop](../images/09-live-shop.png)

## Part 3: Look for secrets

```text
Use only the Azure DevOps MCP tools. Add a Scan stage before Deploy. It runs the free tool Gitleaks on all files
and hides any secret in the log. Show me the draft first. After I say yes, commit it and run the pipeline.
```

The command in the pipeline is `gitleaks dir --redact .`

| What I tested | Result |
|---|---|
| The normal shop code | "no leaks found". The run was green |
| A test branch with a fake token | "leaks found: 1". Scan failed, and Deploy was skipped |

- **Gitleaks finds the secret, not the MCP server.** The server helped to add the scan, run it and read the log.
- **I typed the fake token by hand** on the Azure DevOps website, and started that run there.
- **Deploy never runs from a test branch.** So this test proves that the scan fails, not that it stops a release from
  `main`.

![The green scan](../images/10-scan-green.png)

Part 4 shows how Copilot explains the red scan.

## Part 4: Explain a failed run

This part only reads, so the read-only server is enough.

![You ask why the last build failed. Copilot picks the tools, the MCP server reads the build and its log, and you get the reason in plain English.](../images/scenario-pipelines.svg)

```text
In the online-shop project, find the last failed run. Tell me the stage, the step and the log line that shows why.
Explain how to fix it. Do not change anything, and never repeat a secret.
```

**My result:** Copilot found the failed run, the Scan stage, the step and the line "leaks found: 1", and suggested a fix.

![Copilot explains the failed scan](../images/13-failed-run.png)

**Check its answer against the log.** Copilot also named the file, but the log did not. It combined the log with the files
in the repository.

## Limits

- **The pipeline file must be on `main` first.** The tool that creates a pipeline works only from the default branch.
- **Free:** 1 build at a time and 1,800 minutes a month. You must connect an Azure subscription first.
- **A run can be a real release.** Read the draft before you say yes.

See also the [real limits](../setup.md#real-limits).

**Next:** [write test cases](4-test-plans.md) | [All scenarios](README.md)
