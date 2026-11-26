---
name: openbelt-setup
description: Check the OpenBelt MCP connection in Cursor and verify the signed-in workspace.
---

Check whether OpenBelt's `search` and `call` MCP tools are available.

If they are:

1. Run `call({ tool: "whoami" })` to confirm the signed-in workspace, role, and groups.
2. Run `search({ query: "" })` to confirm operations and existing apps or connections load cleanly.
3. Summarize the workspace name, how many apps and connections are available, and confirm OpenBelt is ready. Do not print tokens or private data.

If the server asks for sign-in, guide the person to finish OpenBelt OAuth sign-in in their browser (pick, join, or create a workspace and approve access), then check again.

If the tools are missing, tell the person to enable or authenticate the `openbelt` MCP server in Cursor Settings -> Tools & MCP, then retry. Never ask for a token in chat.
