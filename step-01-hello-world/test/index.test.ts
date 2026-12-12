import { exports } from "cloudflare:workers";
import { expect, it } from "vite-plus/test";

interface JsonRpcResponse {
	jsonrpc: string;
	id: number;
	result?: {
		structuredContent?: { message?: string };
		content?: { type: string; text?: string }[];
		tools?: { name: string }[];
	};
	error?: { code: number; message: string };
}

function parseBody(text: string, contentType: string | null): JsonRpcResponse {
	if (contentType?.includes("text/event-stream")) {
		const events = text
			.split("\n")
			.filter((line) => line.startsWith("data:"))
			.map((line) => line.slice(5).trim());
		return JSON.parse(events[events.length - 1] ?? "{}") as JsonRpcResponse;
	}
	return JSON.parse(text) as JsonRpcResponse;
}

async function rpc(payload: Record<string, unknown>): Promise<JsonRpcResponse> {
	const response = await exports.default.fetch(
		new Request("https://example.com/mcp", {
			method: "POST",
			headers: {
				"content-type": "application/json",
				accept: "application/json, text/event-stream",
			},
			body: JSON.stringify(payload),
		}),
	);
	expect(response.status).toBe(200);
	return parseBody(await response.text(), response.headers.get("content-type"));
}

it("lists the greet and get_time tools", async () => {
	const body = await rpc({ jsonrpc: "2.0", id: 1, method: "tools/list", params: {} });
	const names = body.result?.tools?.map((tool) => tool.name) ?? [];
	expect(names).toContain("greet");
	expect(names).toContain("get_time");
});

it("keeps concurrent tool calls apart", async () => {
	const names = Array.from({ length: 20 }, (_, index) => `caller-${index}`);

	const responses = await Promise.all(
		names.map((name, index) =>
			rpc({
				jsonrpc: "2.0",
				id: index + 100,
				method: "tools/call",
				params: { name: "greet", arguments: { name } },
			}),
		),
	);

	responses.forEach((response, index) => {
		expect(response.error).toBeUndefined();
		const message =
			response.result?.structuredContent?.message ?? response.result?.content?.[0]?.text ?? "";
		expect(message).toContain(names[index]);
	});
});
