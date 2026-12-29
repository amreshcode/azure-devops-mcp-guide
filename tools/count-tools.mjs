// Counts the tools in Microsoft's local Azure DevOps MCP server.
//
// It starts the server, asks "which tools do you have?" and prints the answer.
// The organization name and the token below are made up, so it does not sign in
// and cannot read or change anyone's work. The server itself may try to look up
// the made-up name on dev.azure.com. That fails, and it does not matter here.
//
// Needs Node.js 20 or newer and an internet connection. Run it like this:
//   node tools/count-tools.mjs            the version this guide describes
//   node tools/count-tools.mjs 2.8.0      any other version

import { spawn } from "node:child_process";

const version = process.argv[2] ?? "2.11.1";
if (!/^\d+\.\d+\.\d+$/.test(version)) {
  console.error("Give a version number such as 2.11.1");
  process.exit(1);
}

const groups = {
  "All domains": [],
  "core": ["core"],
  "work": ["work"],
  "work-items": ["work-items"],
  "repositories": ["repositories"],
  "pipelines": ["pipelines"],
  "test-plans": ["test-plans"],
  "wiki": ["wiki"],
  "search": ["search"],
  "advanced-security": ["advanced-security"],
  "Product Owner settings": ["core", "work-items", "wiki"],
  "Tester settings": ["core", "work-items", "test-plans"],
  "Developer settings": ["core", "work-items", "repositories", "pipelines"],
  "Scrum Master settings": ["core", "work", "work-items"],
};

function listTools(domains) {
  const args = ["-y", `@azure-devops/mcp@${version}`, "made-up-organization", "-a", "envvar"];
  if (domains.length > 0) args.push("-d", ...domains);

  return new Promise((resolve, reject) => {
    const server = spawn("npx", args, {
      env: { ...process.env, ADO_MCP_AUTH_TOKEN: "made-up-token" },
      shell: process.platform === "win32", // Windows needs a shell to run npx
    });
    const send = (message) => server.stdin.write(JSON.stringify({ jsonrpc: "2.0", ...message }) + "\n");
    const timer = setTimeout(() => finish(new Error("The server did not answer in 2 minutes")), 120_000);
    let output = "";
    let errors = "";

    function finish(error, tools) {
      clearTimeout(timer);
      server.stdin.end();
      server.kill();
      if (error) reject(error);
      else resolve(tools);
    }

    server.on("error", finish);
    server.on("exit", () => finish(new Error(`The server stopped early.\n${errors.slice(-500)}`)));
    server.stdin.on("error", () => {}); // the exit message above says more
    server.stderr.on("data", (text) => (errors += text));
    server.stdout.on("data", (text) => {
      output += text;
      const lines = output.split("\n");
      output = lines.pop(); // keep the unfinished line for next time
      for (const line of lines) {
        if (!line.trim().startsWith("{")) continue;
        const message = JSON.parse(line);
        if (message.id === 2) finish(null, message.result.tools);
      }
    });

    // The three messages every MCP client sends before it can use a tool
    send({
      id: 1,
      method: "initialize",
      params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "count-tools", version: "1.0.0" } },
    });
    send({ method: "notifications/initialized" });
    send({ id: 2, method: "tools/list" });
  });
}

console.log(`@azure-devops/mcp ${version}\n`);
console.log("Group".padEnd(26) + "Tools".padStart(6) + "Characters of tool text".padStart(26));
try {
  for (const [name, domains] of Object.entries(groups)) {
    const tools = await listTools(domains);
    const size = JSON.stringify(tools).length.toLocaleString("en-US");
    console.log(name.padEnd(26) + String(tools.length).padStart(6) + size.padStart(26));
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
