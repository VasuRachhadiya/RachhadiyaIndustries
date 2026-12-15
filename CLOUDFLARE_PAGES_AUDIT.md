# Cloudflare Pages Compliance Audit

**Audit Date:** 2026-12-15  
**Business Disclosure:** Rachhadiya Industries is a **real manufacturing business** (small-scale plastic manufacturing and power press steel cutting). This website is a **commercial/business promotional digital visiting card** and is **not** classified as a personal/hobby project.

---

## 1. Official References Reviewed

- `https://developers.cloudflare.com/pages/`
- `https://developers.cloudflare.com/pages/platform/limits/`
- `https://developers.cloudflare.com/pages/functions/pricing/`
- `https://www.cloudflare.com/terms/`
- `https://www.cloudflare.com/service-specific-terms-application-services/`

---

## 2. Technical Limits vs. Project Actuals

| Cloudflare Pages Free Limit | Official Limit (Verified 2026-12-15) | Project Actual | Status |
| :--- | :--- | :--- | :--- |
| Static Asset Bandwidth & Requests | Unlimited for static assets | Purely static HTML/CSS/JS/SVG/JPG | `VERIFIED` |
| Files per Site Deployment | 20,000 files max | 48 files (58 after audit docs) | `VERIFIED` |
| Maximum Single Asset File Size | 25 MiB | 1.41 MiB (`three.core.js`) | `VERIFIED` |
| Monthly Builds | 500 builds/month | Static site; infrequent manual/Git updates | `VERIFIED` |
| Concurrent Builds | 1 concurrent build | Single-repo static deploy | `VERIFIED` |
| Build Timeout | 20 minutes | ~5–15 seconds (no build step required) | `VERIFIED` |
| Pages Functions (Workers Free) | 100,000 requests/day, 10 ms CPU | **0** Functions (`functions/` absent) | `NOT APPLICABLE` |
| Custom Domains | Up to 100 | 0 (`*.pages.dev` free subdomain only) | `VERIFIED` |

---

## 3. Terms of Service & Commercial Use Assessment

- **Commercial / Business Use on Free Plan:** `VERIFIED` (with `REQUIRES LEGAL REVIEW` note)  
  Cloudflare's Self-Serve Subscription Agreement does not restrict the Cloudflare Pages Free plan to non-commercial or personal use; static business websites are permitted under the Free tier, provided they comply with Cloudflare's Acceptable Use Policy (no malware, phishing, illegal content, or copyright infringement).
- **Historical CDN Section 2.8 (Disproportionate Media):** `VERIFIED`  
  Cloudflare removed the legacy Section 2.8 blanket restriction on non-HTML content from its Self-Serve Subscription Agreement. Furthermore, this site contains no audio (`ambient.mp3`) or video files, and its 3 `.jpg` images total ~1.82 MiB.
- **No Uptime SLA & Support:** `POTENTIAL RISK`  
  The Free plan provides no uptime SLA and community/documentation support only. For a business visiting card, this is acceptable if understood by the owner; if SLA guarantees are ever needed, an explicit owner decision to upgrade would be required.
- **Account & Deployment Verification:** `NOT VERIFIED` (Live Cloudflare Account)  
  The live Cloudflare Pages dashboard/deployment was not accessed during this local repository audit. The owner must connect `VasuRachhadiya/RachhadiyaIndustry` in their Cloudflare account and confirm no paid add-ons are enabled.
