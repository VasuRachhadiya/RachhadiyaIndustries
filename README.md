# Rachhadiya Industries — Static Industrial Website

A zero-cost, responsive, static corporate website for **Rachhadiya Industries**, showcasing its two manufacturing divisions:
1. Small-scale plastic manufacturing
2. Steel cutting using power press machines (including round steel rod cutting)

---

## Key Compliance & Architecture Principles

- **Strict Zero-Cost Operation:** Zero paid APIs, zero paid fonts, zero paid icon/animation libraries, zero paid hosting, and zero external CDN requests.
- **Verified Local Dependencies Only:** Bootstrap `v5.3.9` (MIT) and optional lazy-loaded Three.js `0.187.0` (MIT) are bundled locally in `assets/vendor/` with full license notices preserved.
- **No Fake Claims:** All unverified business specifics (phone, WhatsApp, email, factory address, company background, machine tonnage) are clearly marked as editable placeholders.
- **Security Headers:** Configured via `_headers` for Cloudflare Pages (`CSP`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).

---

## Project Structure

```text
RachhadiyaIndustry/
├── index.html
├── about.html
├── manufacturing.html
├── products.html
├── contact.html
├── _headers
├── robots.txt
├── sitemap.xml
├── LICENSE
├── README.md
├── assets/
│   ├── css/
│   ├── icons/
│   ├── images/
│   ├── js/
│   └── vendor/
└── docs/
    ├── DEPENDENCY-AUDIT.md
    ├── THIRD-PARTY-NOTICES.md
    └── audit/
        ├── RACHHADIYA_COMPLIANCE_AUDIT.md
        └── ... (Cloudflare, CDN, Security, Privacy, Cost & Review reports)
```

See [docs/audit/RACHHADIYA_COMPLIANCE_AUDIT.md](./docs/audit/RACHHADIYA_COMPLIANCE_AUDIT.md), [docs/DEPENDENCY-AUDIT.md](./docs/DEPENDENCY-AUDIT.md), and [docs/THIRD-PARTY-NOTICES.md](./docs/THIRD-PARTY-NOTICES.md) for full compliance documentation.

---

## Before Publishing: Replace Editable Placeholders

Search for `[Placeholder:` across the HTML files and update with verified business information:
- Telephone (`tel:` link and display text) in `contact.html` and all footers
- WhatsApp (`https://wa.me/` link and display text) in `contact.html`
- Email (`mailto:` link and display text) in `contact.html` and all footers
- Factory address & optional map link in `contact.html` and all footers
- Company profile details in `about.html`
- Replace representative factory/product visuals in `assets/images/` with verified photography when available
- Update `sitemap.xml` and `robots.txt` if using a custom `*.pages.dev` project name

---

## Local Preview

Because `three-background.js` uses ES modules (`<script type="module">`), preview over a local HTTP server rather than `file://`:

```powershell
npx --yes serve .
```

Or with Python:

```powershell
python -m http.server 8080
```

---

## GitHub Free Upload Instructions

1. Create a new repository named `RachhadiyaIndustry` on GitHub Free.
2. Initialize and push from `c:\Projects\RachhadiyaIndustry`:

```powershell
git init
git add .
git commit -m "Initial commit: Rachhadiya Industries zero-cost static website"
git branch -M main
git remote add origin https://github.com/<your-username>/RachhadiyaIndustry.git
git push -u origin main
```

---

## Cloudflare Pages Free Deployment Instructions

1. Sign in to the Cloudflare Dashboard (no credit card required for static Pages Free).
2. Navigate to **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select the `RachhadiyaIndustry` repository.
4. Configure build settings:
   - **Framework preset:** `None`
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/` (root)
5. Click **Save and Deploy**.
6. Your site will be published on a free `https://<project>.pages.dev` HTTPS subdomain with `_headers` applied automatically.
