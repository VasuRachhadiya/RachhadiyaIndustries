# CDN & External Resources Audit

**Audit Date:** 2026-12-15  
**Scope:** All `.html`, `.css`, and `.js` files in `c:\Projects\RachhadiyaIndustry`

---

## 1. External CDN & Library Check

| Resource Type | Status | Findings |
| :--- | :--- | :--- |
| Bootstrap CDN | `VERIFIED` | Not used. Bootstrap `5.3.9` is bundled locally in `assets/vendor/bootstrap/`. |
| jsDelivr / unpkg / cdnjs | `VERIFIED` | Zero references found. |
| Google Fonts / Adobe Fonts | `VERIFIED` | Zero references found. System fonts only (`"Segoe UI", Roboto, Arial, sans-serif`). |
| Font Awesome | `VERIFIED` | Not used. Replaced with 13 local original SVG icons in `assets/icons/`. |
| jQuery | `VERIFIED` | Not used. Vanilla ES6+ JavaScript only. |
| Three.js | `VERIFIED` | `0.187.0` (MIT) bundled locally in `assets/vendor/three/`. Lazy-loaded via ES module only on desktop WebGL when visible and `prefers-reduced-motion` is not enabled. |
| External CSS / JS | `VERIFIED` | Zero external CSS or JS requests. |
| External Image / Video / Audio URLs | `VERIFIED` | Zero external media requests. |
| Analytics & Tracking Scripts | `VERIFIED` | Zero analytics, pixels, or telemetry scripts. |

---

## 2. Outbound User-Initiated Links (Non-Asset)

The only external `https://` URLs in the HTML codebase are user-initiated navigation links on `contact.html`:

1. `https://wa.me/910000000000` (`rel="noopener noreferrer"`, `target="_blank"`) — Direct WhatsApp link placeholder.
2. `https://maps.google.com/?q=Industrial+Area` (`rel="noopener noreferrer"`, `target="_blank"`) — Optional external map link fallback.

Neither loads automatically on page load or transmits user data without an explicit click.
