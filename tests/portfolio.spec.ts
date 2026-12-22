import { test, expect } from '@playwright/test';

const dimensions = [360, 390, 768, 1024, 1440];
for (const width of dimensions) {
  for (const language of ['ar', 'en'] as const) {
    test(`${language} at ${width}px: layout, photography, links and dialogs`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.addInitScript(lang => { localStorage.setItem('mix-language', lang); sessionStorage.setItem('mix-intro', '1'); }, language);
      const failures: string[] = [];
      page.on('pageerror', error => failures.push(error.message));
      await page.goto('/');
      await expect(page.locator('html')).toHaveAttribute('lang', language);
      await expect(page.locator('html')).toHaveAttribute('dir', language === 'ar' ? 'rtl' : 'ltr');
      await expect(page.locator('h1')).toBeVisible();
      await page.evaluate(() => document.fonts.ready);
      const overflow = await page.evaluate(() => ({ content: document.documentElement.scrollWidth, viewport: document.documentElement.clientWidth }));
      expect(overflow.content).toBeLessThanOrEqual(overflow.viewport + 1);
      await expect(page.locator('.project-card')).toHaveCount(7);
      await page.locator('#about').scrollIntoViewIfNeeded();
      await page.locator('.alexandria-section').scrollIntoViewIfNeeded();
      const images = page.locator('main img');
      for (const image of await images.all()) {
        await image.scrollIntoViewIfNeeded();
        await expect(image).toHaveJSProperty('complete', true);
        expect(await image.evaluate((element: HTMLImageElement) => element.naturalWidth)).toBeGreaterThan(0);
      }
      const mediaFireLinks = page.locator('.project-actions a');
      expect(await mediaFireLinks.nth(0).getAttribute('href')).toContain('mvjf32oshcz92br');
      expect(await mediaFireLinks.nth(1).getAttribute('href')).toContain('nlkroziasge00s0');
      await expect(page.locator('.whatsapp-button')).toHaveAttribute('href', 'https://wa.me/201027607988');
      await page.locator('.project-filters button').nth(3).click();
      await expect(page.locator('.project-card')).toHaveCount(4);
      await page.locator('.project-card .icon-button').first().click();
      await expect(page.locator('.project-dialog')).toBeVisible();
      await expect(page.locator('#project-dialog-title')).toHaveText('MIX MOVE');
      await page.keyboard.press('Escape');
      await expect(page.locator('.project-dialog')).not.toBeVisible();
      await page.locator('.project-filters button').nth(0).click();
      await expect(page.locator('.project-card')).toHaveCount(7);
      expect(failures).toEqual([]);
    });
  }
}

test('language switching persists, translates hidden UI and preserves navigation', async ({ page }) => {
  await page.goto('/');
  await page.locator('.language-toggle').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('h1')).toHaveText(/Think Beyond/);
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.locator('.project-filters button').nth(2).click();
  await expect(page.locator('.project-card')).toHaveCount(1);
  await page.locator('.project-card .icon-button').click();
  await expect(page.locator('.project-dialog')).toBeVisible();
  await page.locator('.dialog-close').click();
  await expect(page.locator('.project-dialog')).not.toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('.mobile-menu-button').click();
  await expect(page.locator('.mobile-menu')).toBeVisible();
  await page.keyboard.press('Tab');
  expect(await page.evaluate(() => Boolean(document.activeElement?.closest('.mobile-menu')))).toBe(true);
  await page.keyboard.press('Escape');
  await expect(page.locator('.mobile-menu-button')).toBeFocused();
  await page.locator('.mobile-menu-button').click();
  await page.locator('.mobile-menu a[href="#projects"]').click();
  await expect(page.locator('.mobile-menu')).not.toBeVisible();
  await expect(page).toHaveURL(/#projects/);
});

test('reduced motion and unavailable WebGL retain a readable static experience', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('.intro')).not.toBeVisible();
  await expect(page.locator('.spade-fallback')).toBeVisible();
  await expect(page.locator('.spade-scene canvas')).toHaveCount(0);
  await context.close();
  const fallbackContext = await browser.newContext();
  const fallbackPage = await fallbackContext.newPage();
  await fallbackPage.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, contextId: string, ...args: unknown[]) {
      if (contextId.includes('webgl')) return null;
      return Reflect.apply(original, this, [contextId, ...args]);
    } as typeof original;
  });
  await fallbackPage.goto('/');
  await expect(fallbackPage.locator('.spade-fallback')).toBeVisible();
  await expect(fallbackPage.locator('h1')).toBeVisible();
  await fallbackContext.close();
});

test('core content and navigation survive without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('.project-card')).toHaveCount(7);
  await expect(page.locator('.download-link').first()).toBeVisible();
  await context.close();
});

test('WebGL hero renders and falls back on context loss', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.spade-scene')).toHaveClass(/scene-ready/, { timeout: 15000 });
  await expect(page.locator('.spade-scene canvas')).toBeVisible();
  await page.locator('.spade-scene canvas').evaluate(canvas => canvas.dispatchEvent(new Event('webglcontextlost', { cancelable: true })));
  await expect(page.locator('.spade-scene')).not.toHaveClass(/scene-ready/);
  await expect(page.locator('.spade-fallback')).toBeVisible();
});
