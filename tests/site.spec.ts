import { expect, test } from '@playwright/test';
import { projects } from '../src/data/projects';
import { articles } from '../src/data/articles';

const widths = [
  [1440, 900],
  [1280, 800],
  [1024, 768],
  [768, 1024],
  [390, 844],
  [360, 800],
];
const urls = [
  '/',
  '/about',
  '/work',
  '/services',
  '/experience',
  '/skills',
  '/journal',
  '/testimonials',
  '/contact',
  '/customize',
  '/builder',
  ...projects.map((p) => `/work/${p.slug}`),
  ...articles.map((a) => `/journal/${a.slug}`),
];

for (const [width, height] of widths) {
  test(`all portfolio routes, links and images at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    page.on('response', (response) => {
      if (response.status() >= 400) errors.push(response.url());
    });

    for (const url of urls) {
      await page.goto(url);
      await expect(page.locator('h1'), url).toBeVisible();
      await expect(page, url).not.toHaveTitle(/Page not found/);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /\S/);
      if (url === '/') {
        await expect(page.locator('.title-line')).toHaveCount(4);
        await expect(page.locator('.selected-grid article')).toHaveCount(4);
      }
      if (url === '/work') await expect(page.locator('.project-link')).toHaveCount(projects.length);
      if (url === '/journal') await expect(page.locator('main article')).toHaveCount(articles.length);

      const issues = await page.evaluate(async (paths) => {
        const problems: string[] = [];
        const images = [...document.images];
        images.forEach((img) => {
          img.loading = 'eager';
        });
        await Promise.allSettled(images.map((img) => img.decode()));
        await document.fonts.ready;
        if (document.documentElement.scrollWidth > innerWidth)
          problems.push(`Overflow: ${document.documentElement.scrollWidth}`);
        for (const img of images)
          if (!img.naturalWidth || !img.alt) problems.push(`Invalid image: ${img.src}`);
        for (const a of document.links) {
          if (a.origin === location.origin && !paths.includes(a.pathname))
            problems.push(`Unknown route: ${a.href}`);
          if (a.hash && a.pathname === location.pathname && !document.getElementById(a.hash.slice(1)))
            problems.push(`Missing anchor: ${a.hash}`);
        }
        return problems;
      }, urls);
      expect.soft(issues, `${url} at ${width}`).toEqual([]);
    }
    expect(errors).toEqual([]);
  });
}

test('deep links with unknown slugs show a usable recovery route', async ({ page }) => {
  for (const path of ['/missing', '/work/missing', '/journal/missing']) {
    await page.goto(path);
    await expect(page).toHaveTitle(/Page not found/);
    await page.getByText('Return home').click();
    await expect(page.locator('.hero-title')).toBeVisible();
  }
});
