import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { writeFile, mkdir } from 'node:fs/promises';

const browser = await chromium.launch();
const results = [];
try {
  for (const language of ['ar', 'en']) {
    const context = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 1000 } });
    const page = await context.newPage();
    await page.addInitScript(l => localStorage.setItem('mix-language', l), language);
    await page.goto(process.env.TEST_URL || 'http://localhost:3000');
    await page.evaluate(() => document.fonts.ready);
    const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    results.push({ language, violations: audit.violations });
    console.log(`${language}: ${audit.violations.length} accessibility violations`);
    for (const issue of audit.violations) console.log(issue.id, issue.nodes.map(n => ({ target: n.target, summary: n.failureSummary })));
    await context.close();
  }
  await mkdir('verification', { recursive: true });
  await writeFile('verification/accessibility.json', JSON.stringify(results, null, 2));
  if (results.some(r => r.violations.length)) process.exitCode = 1;
} finally { await browser.close(); }
