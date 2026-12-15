# Dependency & Hosting Compliance Audit

**Project:** Rachhadiya Industries Static Website  
**Audit Date:** 2026-12-14  
**Zero-Cost Policy Status:** PASS (No paid dependencies, no external CDNs, no paid APIs, no paid fonts, no tracking scripts)

---

## 1. Software Dependency Audit

| Name | Version | Official Source | License Type | Commercial Use Permitted | Attribution Requirements | Local Usage Location | Verification Date |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Bootstrap | 5.3.9 | https://github.com/twbs/bootstrap/releases/tag/v5.3.9 | MIT License | Yes | Retain copyright & permission notice (`assets/vendor/bootstrap/LICENSE` & `THIRD-PARTY-NOTICES.md`) | `assets/vendor/bootstrap/css/bootstrap.min.css`, `assets/vendor/bootstrap/js/bootstrap.bundle.min.js` | 2026-12-14 |
| Three.js | 0.187.0 (r187) | https://github.com/mrdoob/three.js (npm tarball `three-0.187.0.tgz`) | MIT License | Yes | Retain copyright & permission notice (`assets/vendor/three/LICENSE` & `THIRD-PARTY-NOTICES.md`) | `assets/vendor/three/three.module.js`, `assets/vendor/three/three.core.js` (lazy-loaded only on desktop WebGL) | 2026-12-14 |

---

## 2. Fonts, Icons & Visual Assets Audit

| Asset Category | Source | License / Ownership | External Requests | Commercial Use Permitted | Verification Date |
| :--- | :--- | :--- | :--- | :--- | :--- |
| System Fonts | OS built-in (`"Segoe UI", Roboto, Arial, sans-serif`) | Native OS fonts | None | Yes | 2026-12-14 |
| Brand Logo & Favicon | Original SVG artwork (`assets/images/logo/`) | Project-owned original work | None | Yes | 2026-12-14 |
| UI Icons | Original SVG icons (`assets/icons/`) | Project-owned original work | None | Yes | 2026-12-14 |
| Plastic Product Visual | Original SVG illustration (`assets/images/plastic/plastic-components.svg`) | Project-owned original work | None | Yes | 2026-12-14 |
| Industrial & Steel Visuals | Original generated assets (`hero-industrial.jpg`, `steel-rod-cutting.jpg`, `factory-floor.jpg`) | Project-owned original assets (no trademarks/watermarks) | None | Yes | 2026-12-14 |

---

## 3. Hosting & Source Control Terms Audit

### Cloudflare Pages Free
- **Verified Date:** 2026-12-14
- **Commercial Use:** Permitted on the Free plan under Cloudflare's Self-Serve Subscription Agreement (no personal/non-commercial restriction on static hosting).
- **Static Hosting Limits:** Unlimited static bandwidth and requests; up to 500 builds/month; 1 concurrent build; up to 20,000 files per deployment; 25 MiB max per asset file; free `*.pages.dev` subdomain included.
- **Payment / Auto-Upgrade:** No credit card required for static Pages Free tier; no automatic paid upgrades.
- **Note:** Free tier has no uptime SLA and community/docs support only.

### GitHub Free
- **Verified Date:** 2026-12-14
- **Purpose:** Source control repository (`RachhadiyaIndustry`).
- **Commercial Use:** GitHub Free supports public and private repositories for individuals and organizations at $0/month without requiring a credit card.
