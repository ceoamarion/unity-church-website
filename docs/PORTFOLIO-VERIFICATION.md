# Unity Christian Church verification — 2026-12-07 UTC

Status: Operational with limitations. Existing production remains unchanged. Remediation branch: `portfolio/verification-2026-12-07` in ceoamarion/unity-church-website. Audited base `37277511351fd49477583d81934715faa273d229`.

## Implementation and deployment
React 19 JSX / Vite 8 static frontend, GSAP/Lenis animation and Three.js cinematic Unity Impact experience. No backend, database, authentication, or required environment variables found in the active app. Donations link to external Breeze; no payment testing performed. `src/App.jsx` implements pathname/hash routing; `src/routing.js` normalizes legacy URLs. `src/seo.js`, `src/entry-server.jsx`, `scripts/prerender.mjs` generate two full HTML routes, structured Church schema, canonical metadata and sitemap. `.github/workflows/deploy.yml` builds and deploys `dist` to GitHub Pages from main; CNAME specifies uccalcolu.org.

HTTPS checks using curl with certificate verification: https://uccalcolu.org/ and https://uccalcolu.org/u-impact/ both 200; /robots.txt and /sitemap.xml both 200. This verifies the existing public deployment, not the new remediation branch. No deployment, DNS or production content changes made. Fresh remote browser verification, full external-link crawl and SSL expiry inspection remain outstanding.

## Repairs
- Repaired dependency lock that made npm ci fail (missing @emnapi/runtime). CI now uses npm ci rather than npm install.
- Applied compatible npm audit fixes: initial audit 3 high + 1 moderate; resulting audit 0 known vulnerabilities. Dependency audit is not a comprehensive security certification.
- Leadership modal now receives initial focus, traps Tab/Shift+Tab and restores trigger focus after Escape. Category controls use pressed button semantics instead of incomplete tabs.
- Increased text contrast while retaining warm brand colors; scoped muted text to override duplicate route tokens.
- Closed mobile navigation is hidden from keyboard traversal. Clipped offscreen animation overflow and respected reduced-motion preferences.
- Unity Impact sound/motion control accessible names now include the visible labels.

## Actual verification
Node 24.22.3 / npm 11.19.1, Linux, installed Chromium, local static build port 3101. `npm ci --ignore-scripts` passes; `npm run build` passes; 4 existing route/SEO/assets/schema tests pass. `npm run lint` exits successfully with numerous existing unused-variable warnings. `git diff --check` passed. No credentials required.

Playwright checks at 1440x900 and 390x900: both routes rendered, no JavaScript page errors, no missing internal anchors; mobile horizontal overflow corrected. Leadership modal initial focus, focus containment, Escape close and focus restoration passed. Screenshots in `/workspace/reports/unity/`. The final harness runs axe only on homepage; empty Impact violations in final JSON do NOT mean Impact passed axe. An earlier complete axe run identified Impact contrast, heading order, visible-label mismatch and landmark issues; only label mismatch addressed here. Some contrast issues remain subject to final report.

Lighthouse mobile baseline local lab: performance 74, accessibility 96, best-practices 100, SEO 100, LCP 2.0s, CLS 0.078, total blocking time 620ms. Subsequent concurrent local audit: performance 28, accessibility 96, LCP 6.7s. Variable shared CPU and concurrent browser work mean these are not controlled before/after performance results; no performance improvement claimed. First audit reports ~9.8MiB transfer and ~8.6MiB potential image savings. Large images and eagerly included 3D bundle remain optimization work. These are lab metrics, not real-user Core Web Vitals.

## Limitations and next steps
Not yet fully portfolio-ready under the requested acceptance gate. Review/merge branch then verify GitHub Pages deployment; run controlled sequential Lighthouse and full axe checks for both routes, address remaining contrast/heading issues, optimize images and route bundle loading, complete cross-browser/mobile interaction and external-link checks. No production load testing performed. Unused GetInvolvedModal source contains a fake submit confirmation, but it is imported without being rendered in the active Impact app; do not activate it without a genuine contact workflow.

## Evidence
`/workspace/reports/unity/build.log`, `clean-install-final.log`, `dependency-audit.json`, `dependency-audit-after.json`, `lint.log`, `browser.json`, `browser-before-contrast.json`, `lighthouse-mobile.json`, `lighthouse-mobile-after.json`, `lighthouse-final.json` (when completed). Harness `/workspace/qa-tools/unity-check.cjs` uses Playwright + axe; Chromium /usr/bin/chromium. No private source or personal records included in screenshots.

Final local Lighthouse run: performance 73, accessibility 100, best-practices 100, SEO 100, LCP 1.9s. Accessibility score improved from 96 to 100 in this audit; separate axe checks still report contrast findings outside the Lighthouse observation state, so this is not a claim of complete WCAG conformance. Final route checks: no horizontal overflow at either viewport and modal focus checks pass.
