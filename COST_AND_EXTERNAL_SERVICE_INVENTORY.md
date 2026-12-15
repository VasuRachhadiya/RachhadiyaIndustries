# Cost & External Service Inventory

**Audit Date:** 2026-12-15  
**Result:** `VERIFIED` — **$0/month operating cost; zero paid services or hidden billing triggers.**

| Service / Product | Free or Paid | Free-Tier Restrictions | Potential Usage Charges | Payment Method Required | Auto-Billing Risk | Necessary? | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Cloudflare Pages (Static) | Free | 500 builds/mo, 1 concurrent build, 20,000 files, 25 MiB/file, unlimited static bandwidth | None for static sites | No | None on static Free tier | Yes (Hosting) | `VERIFIED` |
| Cloudflare Pages Functions / Workers | N/A (Not Used) | 100k req/day, 10 ms CPU | Paid Workers if enabled & exceeded | N/A | None (disabled / no `functions/` dir) | No | `NOT APPLICABLE` |
| Cloudflare R2 / D1 / KV / Durable Objects | N/A (Not Used) | N/A | Usage-based if enabled | N/A | None (not enabled) | No | `NOT APPLICABLE` |
| GitHub Free (Source Control) | Free | Public/private repos, standard bandwidth | None for this static repo | No | None | Yes (Source) | `VERIFIED` |
| Email Services / Form Backends | N/A (Not Used) | N/A | N/A | No | None (`mailto:` link only) | No | `NOT APPLICABLE` |
| Maps APIs (Google Maps JS API) | N/A (Not Used) | N/A | Paid API if embedded via key | No | None (plain external link fallback only) | No | `NOT APPLICABLE` |
| CAPTCHA / AI / Analytics / Payment APIs | N/A (Not Used) | N/A | N/A | No | None | No | `NOT APPLICABLE` |
| External Fonts / Image CDNs | N/A (Not Used) | N/A | N/A | No | None (system fonts + local assets) | No | `NOT APPLICABLE` |
