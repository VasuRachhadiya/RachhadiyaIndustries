# Third-Party Licenses Audit

**Audit Date:** 2026-12-15  
**Status:** `VERIFIED`

All third-party software dependencies are bundled locally in `assets/vendor/` with full upstream copyright and license files preserved.

---

## 1. Bootstrap

- **Exact Name & Version:** `bootstrap` `v5.3.9`
- **Official Source:** `https://github.com/twbs/bootstrap/releases/tag/v5.3.9`
- **License:** MIT License (`assets/vendor/bootstrap/LICENSE`)
- **Commercial-Use Rights:** Permitted without fee or royalty.
- **Attribution Requirements:** Retain copyright notice and MIT permission notice in distributions (`assets/vendor/bootstrap/LICENSE` and `THIRD-PARTY-NOTICES.md` retained).
- **Privacy Implications:** None (local static CSS/JS; no external network calls).
- **External Network Requests:** None.
- **Security & Maintenance Status:** Current Bootstrap 5.3.x release as of 2026-12-14.

---

## 2. Three.js

- **Exact Name & Version:** `three` `0.187.0` (`r187`)
- **Official Source:** `https://github.com/mrdoob/three.js` (npm tarball `https://registry.npmjs.org/three/-/three-0.187.0.tgz`)
- **License:** MIT License (`assets/vendor/three/LICENSE`)
- **Commercial-Use Rights:** Permitted without fee or royalty.
- **Attribution Requirements:** Retain copyright notice and MIT permission notice in distributions (`assets/vendor/three/LICENSE` and `THIRD-PARTY-NOTICES.md` retained).
- **Privacy Implications:** None (local ES module; no external network calls).
- **External Network Requests:** None.
- **Security & Maintenance Status:** Current release (`r187`) as of 2026-12-14; optional progressive enhancement with static fallback.
