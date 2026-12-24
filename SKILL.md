---
name: yito-ai-mcp
description: Generate AI videos, images, avatars, and audio across 55 models (Kling 3.0, Seedance 2.0, Veo 3.1, Wan 2.7, Hailuo 3, Nano Banana 2, FLUX) via Yito AI Remote MCP with 1.2x API pricing, cheap-first multi-provider failover, upfront credit quotes, and automatic $0 failure refunds.
---

# Yito AI — 55-Model Media Generation MCP Skill

- **Remote Streamable-HTTP MCP**: `https://yito.ai/api/mcp`
- **OAuth 2.1 Protected Resource**: `https://yito.ai/.well-known/oauth-protected-resource`
- **OAuth 2.1 Authorization Server (PKCE S256 + RFC 7591 DCR)**: `https://yito.ai/.well-known/oauth-authorization-server`
- **Docs & Model Pricing**: `https://yito.ai/mcp` · `https://yito.ai/models` · `https://yito.ai/pricing`

## Recommended Tool Call Sequence
1. Call `list_models` (read-only, no auth required) to inspect all 55 live models, 1.2x API credit prices, and cheap-first upstream failover waterfalls.
2. Call `get_credit_balance` to check available shared wallet credits before spending.
3. Call `quote_generation` (read-only) to obtain a binding credit quote for your chosen model, resolution, and duration.
4. Call `start_generation` with a caller-generated `idempotencyKey` (safe to retry on timeout without double-charging).
5. Poll `get_generation_status` with the returned `taskId` until `status === "completed"` to retrieve clean output URLs. Failed jobs automatically refund 100% of reserved credits ($0 net cost).

## Billing & Safety Rules
- Uses one shared Yito wallet across Web Studio, REST API v1, and Remote MCP.
- Pay-Once credit packs ($49–$1,499) never expire; annual subscriptions start from $29/mo billed annually.
- Never retry `start_generation` with a new `idempotencyKey` after an ambiguous network timeout.
