#!/usr/bin/env node
const url = "https://indiacos.com/mcp";
if (process.argv.includes("--url") || process.argv.includes("-u")) {
  process.stdout.write(url + "\n");
  process.exit(0);
}
process.stdout.write(
  `IndiaCos is a hosted MCP server.\n` +
  `Add this URL in Claude, ChatGPT, Cursor or any Streamable HTTP client:\n` +
  url + "\n" +
  `Docs: https://indiacos.com/api\n`
);
