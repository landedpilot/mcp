# @landedpilot/mcp

Zero-dependency stdio MCP bridge for **[LandedPilot](https://landedpilot.com/mcp)** — deterministic 2026 US Post-De-Minimis tariff, landed cost, and Amazon FBA / Shopify / TikTok Shop true net margin engine.

## Quick Start (Claude Desktop / Cursor / Windsurf)

```json
{
  "mcpServers": {
    "landedpilot": {
      "command": "npx",
      "args": ["-y", "@landedpilot/mcp"]
    }
  }
}
```

Or connect directly over Streamable HTTP (no npx needed):

```bash
claude mcp add --transport http landedpilot https://landedpilot.com/api/mcp
```

## Available Tools

1. `lookup_hts_tariff` — Search official USITC HTS codes and MFN duty rates.
2. `calculate_landed_cost` — 2026 US FOB landed cost (MFN + Sec 301 + Sec 232 + Reciprocal + FY2026 MPF + Ocean HMF).
3. `calculate_channel_net_margin` — Compare true net margin, return-loss drag, and Break-Even ROAS across Amazon FBA (2026 5-tier + 3.5% fuel surcharge), Shopify, and TikTok Shop.
4. `batch_sku_margin_audit` — Stress-test up to 500 SKUs against tariff & return-rate shocks (up to 10 SKUs free; set `LANDEDPILOT_API_KEY` for larger batches).
