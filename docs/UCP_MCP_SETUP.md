# UCP MCP Server Setup

This project can use the [UCP MCP server](https://github.com/sakinaroufid/ucp-mcp) so Cursor (and other MCP clients) have access to [Universal Commerce Protocol](https://ucp.dev) schemas and tools.

## What You Get

- **list_schemas** – Browse 50+ UCP schemas
- **get_schema** – Get a schema by name
- **validate_json** – Check JSON against a schema
- **get_openapi_spec** / **get_openrpc_spec** – REST and JSON-RPC specs
- **list_capabilities** – Checkout, payment, fulfillment, etc.
- **discover_merchant** – Call a merchant’s `/.well-known/ucp` discovery endpoint
- **generate_checkout_request** – Generate sample checkout payloads

## One-Time Setup

1. **Clone and build ucp-mcp** (in the project):

   ```bash
   mkdir -p tools
   git clone https://github.com/sakinaroufid/ucp-mcp.git tools/ucp-mcp
   cd tools/ucp-mcp
   npm install
   npm run build
   cd ../..
   ```

   On Windows (PowerShell):

   ```powershell
   New-Item -ItemType Directory -Force -Path tools
   git clone https://github.com/sakinaroufid/ucp-mcp.git tools/ucp-mcp
   cd tools/ucp-mcp; npm install; npm run build; cd ../..
   ```

2. **Point MCP config at the built server**

   The project’s `.cursor/mcp.json` is set up to run:

   `node <project>/tools/ucp-mcp/dist/index.js`

   If the server doesn’t start (e.g. “Cannot find module”), use the **full path** to `dist/index.js` in `.cursor/mcp.json` (on Windows, e.g. `C:/Users/You/OneDrive/Desktop/v10/tools/ucp-mcp/dist/index.js`).

3. **Restart Cursor** so it picks up the MCP server.

## Config Location

- **Project-level:** `.cursor/mcp.json` in this repo (already configured for `tools/ucp-mcp`).
- **User-level (Windows):** `%USERPROFILE%\.cursor\config\mcp.json` if you prefer a global config.

## References

- [UCP Core Concepts](https://ucp.dev/documentation/core-concepts/) – summarized in **docs/UCP_CORE_CONCEPTS.md**
- [ucp-mcp repo](https://github.com/sakinaroufid/ucp-mcp)
- [UCP spec](https://ucp.dev/specification/overview/)
