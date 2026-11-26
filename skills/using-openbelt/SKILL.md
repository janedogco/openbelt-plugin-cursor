---
name: using-openbelt
description: Build, deploy, and use apps and connections in the OpenBelt workspace over MCP. Use when asked to build an internal app, deploy to OpenBelt, read app data, or call a workspace connection.
---

# Using OpenBelt

OpenBelt exposes two MCP tools:

- `search({ query })` finds the operations for a task (with their input schemas) and matching apps and connections in the workspace. `search({ query: "" })` lists every operation you may use.
- `call({ tool, args })` runs one operation, such as `call({ tool: "docs", args: { page: "apps" } })` or `call({ tool: "deploy_app", args: { app, files } })`.

Before building or editing an app:

1. Search existing apps and connections with `search({ query })`.
2. Read the current platform docs straight from OpenBelt:
   - `call({ tool: "docs", args: { page: "apps" } })`
   - `call({ tool: "docs", args: { page: "sdk" } })`
   - Follow those live docs as the current contract rather than relying on memory.
3. Deploy changes to a preview environment first when testing writes, and run `check_app` to verify the rendered app before sharing its link.

Never ask for credentials or secrets in chat; OpenBelt handles sign-in and secrets through its own browser links.

If OpenBelt's tools are unavailable, ask the person to connect or re-authenticate the OpenBelt MCP server in Cursor.
