# OpenBelt for Cursor

Build and run small web apps for your workspace over MCP. [OpenBelt](https://openbelt.com) hosts apps with data, realtime updates, server functions, preview environments, and shared workspace connections, with no build step and instant deploys.

## Install

Install **OpenBelt** from the Cursor Marketplace (`cursor.com/marketplace`), or add it to a Cursor team marketplace from this repository.

## Sign in

The plugin connects to `https://openbelt.com/mcp` over Streamable HTTP with OAuth:

1. In Cursor, authenticate the `openbelt` MCP server when prompted (or under **Settings -> Tools & MCP**).
2. OpenBelt opens in your browser. Sign in, pick or create a workspace, and approve access.
3. Run `/openbelt-setup` to verify the connection.

Running a self-hosted OpenBelt instance? Point Cursor's MCP config at `https://<workspace>.<your-domain>/mcp` instead.

## What this plugin includes

- `mcp.json`: hosted OpenBelt MCP server (`https://openbelt.com/mcp`).
- `skills/using-openbelt`: how to discover operations with `search`, run them with `call`, and read live docs from the server.
- `commands/openbelt-setup.md`: quick connection check (`/openbelt-setup`).

## Validation

```bash
npm run validate
```

## Support

[openbelt.com](https://openbelt.com) · [OpenBelt source](https://github.com/janedogco/openbelt) · [Issues](https://github.com/janedogco/openbelt-plugin-cursor/issues) · [hello@openbelt.com](mailto:hello@openbelt.com)

## License

MIT
