#!/usr/bin/env node
/**
 * @landedpilot/mcp — Zero-dependency stdio MCP bridge
 * Forwards JSON-RPC 2.0 messages from stdin to LandedPilot Hosted MCP Server.
 */
import readline from "node:readline";

const ENDPOINT =
  process.env.LANDEDPILOT_MCP_URL || "https://landedpilot.com/api/mcp";
const API_KEY = process.env.LANDEDPILOT_API_KEY || "";

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

function writeJson(obj) {
  process.stdout.write(`${JSON.stringify(obj)}\n`);
}

rl.on("line", async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;

  let msg;
  try {
    msg = JSON.parse(trimmed);
  } catch {
    writeJson({
      jsonrpc: "2.0",
      id: null,
      error: { code: -32700, message: "Parse error: invalid JSON" },
    });
    return;
  }

  // Notifications without an id do not expect a response
  const isNotification = msg.id === undefined;

  const headers = {
    "Content-Type": "application/json",
    "User-Agent": "landedpilot-mcp-stdio/0.1.0",
  };
  if (API_KEY) {
    headers["Authorization"] = `Bearer ${API_KEY}`;
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers,
      body: JSON.stringify(msg),
    });

    if (isNotification) return;

    const text = await res.text();
    try {
      const parsed = JSON.parse(text);
      writeJson(parsed);
    } catch {
      writeJson({
        jsonrpc: "2.0",
        id: msg.id ?? null,
        error: {
          code: -32000,
          message: `Upstream HTTP ${res.status}: ${text.slice(0, 200)}`,
        },
      });
    }
  } catch (err) {
    if (isNotification) return;
    writeJson({
      jsonrpc: "2.0",
      id: msg.id ?? null,
      error: {
        code: -32000,
        message: `Bridge network error: ${err instanceof Error ? err.message : String(err)}`,
      },
    });
  }
});
