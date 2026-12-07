// Optional QA dependencies: npm install --no-save --package-lock=false playwright @axe-core/playwright
const { chromium } = require('playwright');
const { default: AxeBuilder } = require('@axe-core/playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const baseURL = process.env.BASE_URL || 'http://127.0.0.1:3101';
const reportDir = process.env.REPORT_DIR || 'artifacts/browser';
fs.mkdirSync(reportDir, { recursive: true });

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args: ['--no-sandbox'],
  });
  const results = [];
  try {
    for (const width of [1440, 390]) {
      const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      for (const route of ['/', '/u-impact/']) {
        errors.length = 0;
        const response = await page.goto(baseURL + route, { waitUntil: 'domcontentloaded' });
        assert.equal(response.status(), 200);
        await page.waitForTimeout(1500);
        const axe = await new AxeBuilder({ page }).analyze();
        const details = await page.evaluate(() => ({
          title: document.title,
          overflow: document.documentElement.scrollWidth > innerWidth,
          missingAnchors: [...document.querySelectorAll('a[href^="#"]')]
            .map(a => a.getAttribute('href'))
            .filter(href => href.length > 1 && !document.getElementById(href.slice(1))),
        }));
        results.push({ width, route, ...details, errors: [...errors], violations: axe.violations.map(v => ({
          id: v.id, impact: v.impact, nodes: v.nodes.map(n => ({ target: n.target, summary: n.failureSummary })),
        })) });
        await page.screenshot({ path: `${reportDir}/${width}-${route === '/' ? 'home' : 'impact'}.png` });
      }
      await context.close();
    }
    const page = await browser.newPage();
    await page.goto(baseURL + '/');
    const trigger = page.getByRole('button', { name: /meet.*team/i });
    await trigger.click();
    await page.waitForTimeout(300);
    const first = await page.evaluate(() => document.activeElement.getAttribute('aria-label'));
    await page.keyboard.press('Shift+Tab');
    const trapped = await page.evaluate(() => !!document.activeElement.closest('[role="dialog"]'));
    await page.keyboard.press('Escape');
    const restored = await trigger.evaluate(element => element === document.activeElement);
    results.push({ modal: { first, trapped, restored } });
  } finally {
    fs.writeFileSync(`${reportDir}/browser.json`, JSON.stringify(results, null, 2));
    await browser.close();
  }
  for (const result of results) {
    if (result.route) {
      assert.equal(result.overflow, false, `Horizontal overflow: ${result.route}`);
      assert.deepEqual(result.errors, []);
      assert.deepEqual(result.missingAnchors, []);
      assert.deepEqual(result.violations, [], `Accessibility violations: ${result.route}`);
    } else {
      assert.equal(result.modal.first, 'Close Team Modal');
      assert.equal(result.modal.trapped, true);
      assert.equal(result.modal.restored, true);
    }
  }
  console.log('Both routes passed desktop/mobile axe, overflow, anchor, JavaScript and modal focus checks.');
})().catch(error => { console.error(error); process.exitCode = 1; });
