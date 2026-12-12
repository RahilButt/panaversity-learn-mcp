# Step 01: Hello World — Notes

Live MCP endpoint: https://learn-mcp-step-01.rahil4u729.workers.dev/mcp

## What this server is

A minimal remote MCP server on Cloudflare Workers (Worker `learn-mcp-step-01`), served at `/mcp` over Streamable HTTP with the stateless `createMcpHandler` from `agents/mcp/server` and MCP SDK v2 (`@modelcontextprotocol/server` 2.4.0). Tools:

- `greet` — takes a required `name`; returns a friendly greeting.
- `get_time` — takes an optional IANA `timezone`; returns the current time (defaults to UTC).

Both tools are read-only, with Zod input and output schemas (`z.object(...)`), structured content and a text summary.

## Run locally

```sh
npm install
npm run dev
```

`cf dev` prints the local URL (Vite+ serves it at http://localhost:5173/). The MCP endpoint is http://localhost:5173/mcp. Point the MCP Inspector at that URL to list and call the tools.

## Test

```sh
npm test
```

Two Vitest tests run in the Workers runtime with `@cloudflare/vitest-plugin`:

1. `tools/list` returns `greet` and `get_time`.
2. 20 concurrent `tools/call` requests to `greet` each return their own name, proving no request state is shared. This would break if the `McpServer` were created once at module level instead of inside the handler's factory.

Also run:

```sh
npm run typecheck
```

## Deploy

```sh
npm run deploy
```

The Worker deploys to `https://learn-mcp-step-01.rahil4u729.workers.dev`, and clients connect to `https://learn-mcp-step-01.rahil4u729.workers.dev/mcp`.

## Verified

- `tools/list` → 200, returns both tools.
- `greet {"name":"Rahil"}` → 200, "Hello, Rahil! Welcome to the Stockroom sales assistant."
- `get_time {"timezone":"Asia/Karachi"}` → 200, "Saturday, December 12, 2026 at 12:04:50 PM GMT+5 (Asia/Karachi)".
- `npm test` → 2/2 pass; `npm run typecheck` → pass.

## Still to do

- Add the `/mcp` URL as a custom connector in Claude and as a custom MCP server in ChatGPT.
- Save screenshots of the model calling `greet` in each client as `claude.png` and `chatgpt.png`.
- Answer the practice questions on one line here (`Practice: 1 ?, 2 ?, ...`).

## Reflection

- What I learned: how a stateless MCP server is built and deployed on Cloudflare Workers, and why the handler takes a server factory instead of one shared `McpServer`.
- What was hard and how I got past it: the deploy needed a `workers.dev` subdomain that had never been registered; after registering it in the Cloudflare dashboard, `cf deploy` published the Worker.
- What I will learn next on my own: how to design tool names, descriptions and schemas that make the model choose the right tool (Step 02).
