#!/usr/bin/env node
/**
 * Yito AI Remote MCP stdio bridge (zero runtime dependencies, Node >= 20).
 *
 * For OAuth 2.1 zero-key setup in Claude / ChatGPT / Cursor, connect directly to:
 *   https://yito.ai/api/mcp
 *
 * For stdio-only MCP hosts, run:
 *   YITO_API_KEY=sk_... npx -y yito-mcp
 */
import readline from 'node:readline';

const ENDPOINT = (process.env.YITO_MCP_URL || 'https://yito.ai/api/mcp').trim();
const API_KEY = (process.env.YITO_API_KEY || '').trim();
const PROTOCOL_VERSION = '2025-03-26';

async function forwardJsonRpc(line) {
  const trimmed = line.trim();
  if (!trimmed) return;
  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    process.stdout.write(
      JSON.stringify({
        jsonrpc: '2.0',
        id: null,
        error: { code: -32700, message: 'Parse error' },
      }) + '\n'
    );
    return;
  }

  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    'MCP-Protocol-Version': PROTOCOL_VERSION,
  };
  if (API_KEY) {
    headers.Authorization = `Bearer ${API_KEY}`;
  }

  try {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers,
      body: JSON.stringify(parsed),
    });
    if (response.status === 202 || response.status === 204) return;
    const text = await response.text();
    if (text.trim()) {
      process.stdout.write(text.trim() + '\n');
    }
  } catch (error) {
    if (parsed && typeof parsed === 'object' && 'id' in parsed) {
      process.stdout.write(
        JSON.stringify({
          jsonrpc: '2.0',
          id: parsed.id ?? null,
          error: {
            code: -32000,
            message: `Yito MCP network error: ${error instanceof Error ? error.message : String(error)}`,
          },
        }) + '\n'
      );
    }
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on('line', (line) => {
  void forwardJsonRpc(line);
});
