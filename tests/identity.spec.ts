import { expect, test } from '@playwright/test';
import { readFile } from 'node:fs/promises';

test('direct links resolve the tab icons, manifest and page metadata at the root', async ({
  page,
  request,
}) => {
  await page.goto('/work/forma');
  await expect(page).toHaveTitle(/Forma .* FolioX/);
  const paths = await page
    .locator('head link')
    .evaluateAll((tags) => tags.map((el) => new URL((el as HTMLLinkElement).href).pathname));
  expect(paths).toEqual(
    expect.arrayContaining([
      '/favicon.svg',
      '/favicon.ico',
      '/favicon-32x32.png',
      '/apple-touch-icon.png',
      '/foliox.svg',
      '/site.webmanifest',
    ]),
  );
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', /\/work\/forma$/);
  const paper = await page
    .locator('.masthead')
    .evaluate((el) => getComputedStyle(el, '::after').backgroundImage);
  expect(paper).toContain(new URL('/images/paper.webp', page.url()).href);
  await page.locator('.skip-link').focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/work\/forma#main$/);
  await expect(page.locator('#main')).toBeFocused();

  const ico = await request.get('/favicon.ico');
  expect(ico.ok()).toBeTruthy();
  const icon = await ico.body();
  expect([...icon.subarray(0, 6)]).toEqual([0, 0, 1, 0, 3, 0]);
  expect([icon[6], icon[22], icon[38]]).toEqual([16, 32, 48]);
  const manifest = await (await request.get('/site.webmanifest')).json();
  expect(manifest.short_name).toBe('FolioX');
  expect(manifest.icons).toContainEqual(expect.objectContaining({ purpose: 'maskable', sizes: '512x512' }));
  const sizes = await page.evaluate(
    async (sources: string[]) =>
      Promise.all(
        sources.map(async (src) => {
          const image = new Image();
          image.src = src;
          await image.decode();
          return [image.naturalWidth, image.naturalHeight];
        }),
      ),
    [
      '/favicon-32x32.png',
      '/apple-touch-icon.png',
      ...manifest.icons.map((icon: { src: string }) => icon.src),
      '/foliox-cover.jpg',
    ],
  );
  expect(sizes).toEqual([
    [32, 32],
    [180, 180],
    [192, 192],
    [512, 512],
    [512, 512],
    [1200, 630],
  ]);

  await page.goto('/journal/away-from-the-screen');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('#foliox-icon')).toHaveAttribute('href', '/favicon.svg');
  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'article');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    /^https?:\/\/.+\/foliox-cover\.jpg$/,
  );
  await page.locator('.masthead .wordmark').click();
  await expect(page).toHaveTitle(/^FolioX \|/);
  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'website');
});

test('a custom favicon previews, downloads, persists, and resets with the accent', async ({ page }) => {
  await page.goto('/customize');
  const current = page.locator('#foliox-icon');
  const preview = page.getByAltText('FolioX favicon preview');
  await page.getByLabel('Accent hex code').fill('#ef4c20');
  await expect(preview).toHaveAttribute('src', /%23ef4c20/);
  await expect(current).toHaveAttribute('href', '/favicon.svg');
  const waiting = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download favicon' }).click();
  const download = await waiting;
  expect(download.suggestedFilename()).toBe('favicon.svg');
  const svg = await readFile(await download.path(), 'utf8');
  expect(svg).toContain('fill="#ef4c20"');
  expect(svg).toContain('<title>FolioX</title>');
  await page.getByRole('button', { name: 'Save changes' }).click();
  await expect(current).toHaveAttribute('href', /%23ef4c20/);
  await page.reload();
  await expect(current).toHaveAttribute('href', /%23ef4c20/);
  await page.getByRole('button', { name: 'Reset demo content' }).click();
  await page.getByRole('button', { name: 'Restore defaults' }).click();
  await expect(current).toHaveJSProperty('href', new URL('/favicon.svg', page.url()).href);
});

test('contact email can be copied even when the browser blocks clipboard access', async ({
  page,
  browserName,
}) => {
  if (browserName === 'chromium')
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  else await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }));
  await page.goto('/contact');
  const address = await page.locator('.email-contact a').innerText();
  const button = page.getByRole('button', { name: 'Copy email address' });
  await button.click();
  if (browserName === 'chromium') {
    await expect(page.locator('.toast')).toContainText('Email address copied');
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(address);
  } else {
    await expect(page.getByRole('dialog').getByRole('textbox')).toHaveValue(address);
    await page.keyboard.press('Escape');
    await expect(button).toBeFocused();
  }
});
