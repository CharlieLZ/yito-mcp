# Yito AI MCP Server (`yito-mcp`)

[![Remote MCP](https://img.shields.io/badge/MCP-Streamable%20HTTP%20%2B%20OAuth%202.1-7c3aed)](https://yito.ai/mcp)
[![Models](https://img.shields.io/badge/Models-55%20Video%20%2F%20Image%20%2F%20Audio-10b981)](https://yito.ai/models)
[![Pricing](https://img.shields.io/badge/API%20Rate-1.2x%20%2B%20%240%20Fail%20Refund-f59e0b)](https://yito.ai/pricing)

Official Remote **Model Context Protocol (MCP)** server and zero-dependency `stdio` bridge for **[Yito AI](https://yito.ai/mcp)** — giving Claude, ChatGPT, Cursor, Windsurf, and autonomous agents a single wallet to call **55 AI video, image, avatar, and audio models** including **Kling 3.0, Seedance 2.0, Veo 3.1, Wan 2.7, Hailuo 3, Nano Banana 2, and FLUX**.

## Why Yito AI MCP?

| Feature | Yito AI MCP | Single-Model / Raw Wrapper MCPs |
|---|---|---|
| **Auth** | **Zero-Key OAuth 2.1** (PKCE S256 + RFC 7591 DCR) + optional `Bearer sk_...` | Manual API key copy-paste |
| **Model Coverage** | **55 live models** (Video, Image, Avatar, Motion Control, Audio) | 1 vendor / 1 modality |
| **Routing & Failover** | **Cheap-first multi-provider waterfall** (Kie.ai → APIMart → EvoLink → official fallback) | Single upstream SPOF |
| **Pricing** | **1.2x transparent API rate** · Pay-Once packs ($49–$1,499) **never expire** | High markups or expiring subscriptions |
| **Failure Protection** | **Binding preflight quote + idempotencyKey + 100% auto-refund ($0 on failure)** | Silent double-charges on retries |

---

## Option 1: Zero-Key Remote MCP (Recommended — OAuth 2.1)

Connect directly to the hosted Streamable HTTP endpoint — no local install or manual API keys needed:

- **Remote MCP URL:** `https://yito.ai/api/mcp`
- **OAuth Protected Resource (RFC 9728):** `https://yito.ai/.well-known/oauth-protected-resource`
- **OAuth Authorization Server (RFC 8414 + DCR):** `https://yito.ai/.well-known/oauth-authorization-server`

### Claude Code (CLI)
```bash
claude mcp add --transport http yito https://yito.ai/api/mcp
```

### Claude Desktop / Claude.ai / ChatGPT Apps
Add custom Remote MCP Connector URL:
```text
https://yito.ai/api/mcp
```
Sign in with your Yito account in the browser consent screen and start generating immediately.

### Cursor / Windsurf (`mcp.json`)
```json
{
  "mcpServers": {
    "yito": {
      "url": "https://yito.ai/api/mcp"
    }
  }
}
```

---

## Option 2: API Key or Local `stdio` Bridge

For headless CI agents or stdio-only MCP clients, create a scoped key at [yito.ai/settings/security](https://yito.ai/settings/security) (`credits:read`, `generations:read`, `generations:write`):

```json
{
  "mcpServers": {
    "yito": {
      "command": "npx",
      "args": ["-y", "github:CharlieLZ/yito-mcp"],
      "env": {
        "YITO_API_KEY": "sk_your_yito_key"
      }
    }
  }
}
```

---

## Available MCP Tools

| Tool | Read-Only | Purpose |
|---|---|---|
| `list_models` | Yes | Inspect all 55 live models, 1.2x API pricing, and failover routing waterfalls (no auth required) |
| `get_credit_balance` | Yes | Check available, reserved, and expiring credits in your unified Yito wallet |
| `quote_generation` | Yes | Get an upfront binding credit quote before spending |
| `start_generation` | No | Start an idempotent video, image, avatar, or audio job (safe retry via `idempotencyKey`) |
| `get_generation_status` | Yes | Poll task completion and retrieve clean output URLs |
| `list_generation_history` | Yes | Retrieve recent tasks and artifacts |
| `list_brand_kits` / `list_campaigns` | Yes | Pull saved Brand Kits and campaign context into agent prompts |

---

## Links
- **MCP Hub & Live Pricing:** [https://yito.ai/mcp](https://yito.ai/mcp)
- **55-Model Catalog:** [https://yito.ai/models](https://yito.ai/models)
- **REST API Docs:** [https://yito.ai/docs](https://yito.ai/docs)
- **Pay-Once Credit Packs (Never Expire):** [https://yito.ai/pricing](https://yito.ai/pricing)
- **License:** MIT
