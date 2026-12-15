# Manual Review & Owner Action Required

**Audit Date:** 2026-12-15

The following items cannot be completed solely through code inspection and require **owner verification** or **professional legal review** before public business launch:

---

## 1. Requires Owner Approval (`REQUIRES OWNER APPROVAL`)

1. **Replace Contact Placeholders:**
   - Update `[Placeholder: +91 00000 00000]` (telephone & WhatsApp `https://wa.me/...`), `[Placeholder: contact@example.com]`, and `[Placeholder: Factory Address...]` in `contact.html` and all page footers.
2. **Update Company Profile & Capability Placeholders:**
   - Review and fill in or remove `[Placeholder: ...]` notices in `about.html` and `manufacturing.html`.
3. **Replace Representative Visuals with Verified Factory/Product Photos:**
   - Replace `assets/images/factory/factory-floor.jpg`, `assets/images/steel/steel-rod-cutting.jpg`, and `assets/images/plastic/plastic-components.svg` with real photographs owned by Rachhadiya Industries when available.
4. **Confirm Brand Logo & Name Rights:**
   - Confirm that the typographic SVG logo (`assets/images/logo/logo.svg`) matches approved company branding.
5. **Update Sitemap & Robots URL:**
   - Update `https://rachhadiyaindustry.pages.dev/` in `robots.txt` and `sitemap.xml` if Cloudflare assigns a different `*.pages.dev` subdomain.

---

## 2. Not Verified in Local Environment (`NOT VERIFIED`)

1. **Live Cloudflare Pages Deployment & Headers:**
   - Connect `VasuRachhadiya/RachhadiyaIndustry` in the Cloudflare Pages dashboard, verify zero paid add-ons are enabled, and inspect live HTTP response headers (`curl -I https://<project>.pages.dev`) after deployment.
2. **Live Chrome DevTools Rendering:**
   - Earlier Chrome DevTools connection failed (`DevToolsActivePort` not enabled). Perform a quick visual check on desktop and mobile after deploying to `*.pages.dev`.

---

## 3. Requires Legal Review (`REQUIRES LEGAL REVIEW`)

1. **Cloudflare Free-Plan Commercial Terms:**
   - While Cloudflare's Self-Serve Subscription Agreement does not prohibit static business websites on the Free plan, obtain formal legal review or written Cloudflare clarification if the business later relies on SLA guarantees or high-volume commercial campaigns.
2. **Trademark & Business Registration Alignment:**
   - Confirm business name, trade mark, and consumer-facing descriptions comply with Indian Trade Marks Act, 1999 and Consumer Protection Act, 2019.
