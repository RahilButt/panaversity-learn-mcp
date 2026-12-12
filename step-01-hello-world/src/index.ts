import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";

const GreetInput = z.object({
  name: z.string().min(1).max(100).describe("The person's name to greet"),
});

const GreetOutput = z.object({
  message: z.string(),
});

const GetTimeInput = z.object({
  timezone: z
    .string()
    .min(1)
    .max(64)
    .optional()
    .describe("IANA time zone name such as Asia/Karachi or Europe/London. Defaults to UTC."),
});

const GetTimeOutput = z.object({
  iso: z.string(),
  timeZone: z.string(),
  formatted: z.string(),
});

function createServer(): McpServer {
  const server = new McpServer({
    name: "learn-mcp-step-01",
    version: "1.0.0",
  });

  server.registerTool(
    "greet",
    {
      title: "Greet a person",
      description:
        "Return a friendly greeting for a named person. Use this when the user asks to be greeted or introduces themselves.",
      inputSchema: GreetInput,
      outputSchema: GreetOutput,
      annotations: { readOnlyHint: true },
    },
    async ({ name }) => {
      const message = `Hello, ${name}! Welcome to the Stockroom sales assistant.`;
      return {
        content: [{ type: "text", text: message }],
        structuredContent: { message },
      };
    },
  );

  server.registerTool(
    "get_time",
    {
      title: "Get the current time",
      description:
        "Return the current date and time, optionally in an IANA time zone such as Asia/Karachi. Use this when the user asks what time or date it is.",
      inputSchema: GetTimeInput,
      outputSchema: GetTimeOutput,
      annotations: { readOnlyHint: true },
    },
    async ({ timezone }) => {
      const timeZone = timezone ?? "UTC";
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-US", {
          dateStyle: "full",
          timeStyle: "long",
          timeZone,
        }).format(now);
        const result = { iso: now.toISOString(), timeZone, formatted };
        return {
          content: [{ type: "text", text: `${formatted} (${timeZone})` }],
          structuredContent: result,
        };
      } catch {
        return {
          isError: true,
          content: [
            {
              type: "text",
              text: `Unknown time zone "${timeZone}". Use an IANA name such as UTC, Asia/Karachi or Europe/London.`,
            },
          ],
        };
      }
    },
  );

  return server;
}

const handler = createMcpHandler(createServer, { route: "/mcp" });

export default {
  fetch(request, env, ctx) {
    return handler(request, env, ctx);
  },
} satisfies ExportedHandler;
