# Unity Christian Church verification — 2026-12-07 UTC

Status: Operational with limitations. Repairs deployed through existing GitHub Pages infrastructure after PR #1 merge. Remediation branch: `portfolio/verification-2026-12-07` in ceoamarion/unity-church-website. Audited base `37277511351fd49477583d81934715faa273d229`.

## Implementation and deployment
React 19 JSX / Vite 8 static frontend, GSAP/Lenis animation and Three.js cinematic Unity Impact experience. No backend, database, authentication, or required environment variables found in the active app. Donations link to external Breeze; no payment testing performed. `src/App.jsx` implements pathname/hash routing; `src/routing.js` normalizes legacy URLs. `src/seo.js`, `src/entry-server.jsx`, `scripts/prerender.mjs` generate two full HTML routes, structured Church schema, canonical metadata and sitemap. `.github/workflows/deploy.yml` builds and deploys `dist` to GitHub Pages from main; CNAME specifies uccalcolu.org.

HTTPS checks using curl with certificate verification: https://uccalcolu.org/ and https://uccalcolu.org/u-impact/ both 200; /robots.txt and /sitemap.xml both 200. The repaired deployment was subsequently verified in fresh unauthenticated public browser contexts. No DNS or editorial content changes made. Full external-link crawl and origin SSL expiry inspection remain outstanding (the environment TLS proxy prevents direct origin-certificate inspection).

## Repairs
- Repaired dependency lock that made npm ci fail (missing @emnapi/runtime). CI now uses npm ci rather than npm install.
- Applied compatible npm audit fixes: initial audit 3 high + 1 moderate; resulting audit 0 known vulnerabilities. Dependency audit is not a comprehensive security certification.
- Leadership modal now receives initial focus, traps Tab/Shift+Tab and restores trigger focus after Escape. Category controls use pressed button semantics instead of incomplete tabs.
- Increased text contrast while retaining warm brand colors; scoped muted text to override duplicate route tokens.
- Closed mobile navigation is hidden from keyboard traversal. Clipped offscreen animation overflow and respected reduced-motion preferences.
- Unity Impact sound/motion control accessible names now include the visible labels.

## Actual verification
Node 24.22.3 / npm 11.19.1, Linux, installed Chromium, local static build port 3101. `npm ci --ignore-scripts` passes; `npm run build` passes; 4 existing route/SEO/assets/schema tests pass. `npm run lint` exits successfully with numerous existing unused-variable warnings. `git diff --check` passed. No credentials required.

Playwright checks at 1440x900 and 390x900: both routes rendered with no JavaScript page errors, missing internal anchors, horizontal overflow, or axe violations in the final full two-route scan. Leadership modal initial focus, focus containment, Escape close and focus restoration passed. Screenshots and full report in `/workspace/reports/unity/browser-full.json`. Later browser harness output is under `/workspace/reports/unity/final/`. Automated axe results cover observed states, not a WCAG certification or all possible interactions.

Additional repairs removed a conflicting dark-section text utility, darkened small gold labels on light backgrounds, brightened event dates on dark cards, corrected footer heading hierarchy, and hid the offscreen decoder video from assistive technology. These preserve the existing layout and branding.

Lighthouse mobile baseline local lab: performance 74, accessibility 96, best-practices 100, SEO 100, LCP 2.0s, CLS 0.078, total blocking time 620ms. Subsequent concurrent local audit: performance 28, accessibility 96, LCP 6.7s. Variable shared CPU and concurrent browser work mean these are not controlled before/after performance results; no performance improvement claimed. First audit reports ~9.8MiB transfer and ~8.6MiB potential image savings. Large images and eagerly included 3D bundle remain optimization work. These are lab metrics, not real-user Core Web Vitals.

## Limitations and next steps
Public deployment and primary workflows are verified. Broader acceptance work remains: run controlled sequential Lighthouse, optimize images and route bundle loading, complete cross-browser/mobile interaction and external-link checks. No production load testing performed. Unused GetInvolvedModal source contains a fake submit confirmation, but it is imported without being rendered in the active Impact app; do not activate it without a genuine contact workflow.

## Evidence
`/workspace/reports/unity/build.log`, `clean-install-final.log`, `dependency-audit.json`, `dependency-audit-after.json`, `lint.log`, `browser.json`, `browser-before-contrast.json`, `lighthouse-mobile.json`, `lighthouse-mobile-after.json`, `lighthouse-final.json` (when completed). Harness `/workspace/qa-tools/unity-check.cjs` uses Playwright + axe; Chromium /usr/bin/chromium. No private source or personal records included in screenshots.

Final local Lighthouse run: performance 73, accessibility 100, best-practices 100, SEO 100, LCP 1.9s. Accessibility score improved from 96 to 100 in this audit; the subsequent full axe regression now reports zero violations across both routes/viewports; neither result is a claim of complete WCAG conformance. Final route checks: no horizontal overflow at either viewport and modal focus checks pass.

## Reproduce browser checks
Build with `npm ci && npm run build`; serve dist using `python -m http.server 3101 --directory dist`. Install optional QA tools with `npm install --no-save --package-lock=false playwright @axe-core/playwright`, then run `CHROMIUM_PATH=/usr/bin/chromium node scripts/browser-audit.cjs`. Set BASE_URL and REPORT_DIR as appropriate. The script asserts HTTP200, no page errors, no missing anchors, no overflow, zero axe violations for both routes at desktop/mobile, and modal focus behavior. It writes JSON and screenshots. Dependencies were installed separately in `/workspace/qa-tools` for this audit; runtime commands used NODE_PATH to avoid modifying application dependencies.

## Verified production deployment
PR https://github.com/ceoamarion/unity-church-website/pull/1 merged into main at b86b0fe86d9223128e523b09bc0a6f70685392ce after confirming upstream main was unchanged since the audited base. GitHub Actions run https://github.com/ceoamarion/unity-church-website/actions/runs/47860464261 completed successfully (Node20 clean install, build, upload and Pages deployment). Hosted asset `/assets/index-BJo_d0t-.js` matches the tested local build.

`NODE_PATH=/workspace/qa-tools/node_modules BASE_URL=https://uccalcolu.org REPORT_DIR=/workspace/reports/unity/hosted node scripts/browser-audit.cjs` exited 0: both routes returned HTTP200; desktop1440 and mobile390 fresh unauthenticated contexts passed full axe (zero observed violations), horizontal-overflow, page-error, internal-anchor and modal-focus checks. Screenshots and JSON: `/workspace/reports/unity/hosted/`. These are actual hosted screenshots and should replace local-build screenshots in the portfolio. Live entry points: https://uccalcolu.org/ and https://uccalcolu.org/u-impact/. No credentials required. No donations or financial transactions were executed.
