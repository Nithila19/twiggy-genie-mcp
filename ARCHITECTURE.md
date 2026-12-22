# Architecture — twiggy-genie-mcp

## Overview
Twiggy Genie is built as a Next.js (App Router) application combining a commerce layer, a remote Streamable HTTP MCP server (`/mcp`), per-user authentication/eval token issuance (`/api/eval/token`), and the Genie ordering agent.

## System Diagram

```text
[Claude / Cursor / MCP Inspector / Genie Web UI]
                      |
                      v  (Authorization: Bearer <token>)
          POST /mcp  (Next.js App Router)
                      |
       +--------------+--------------+
       |                             |
       v                             v
[Auth & Guardrails]          [Commerce & Dataset]
- Bearer token check         - 120 restaurants / 3,000 dishes
- 401 / 405 guards           - Dataset & restaurants.json
- Diet & allergen checks     - Per-user carts & orders
- > ₹2,000 re-confirmation   - Order lifecycle simulator
- Confirmation-id gate
