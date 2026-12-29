import { expect, test, type Page } from '@playwright/test';
import { projects } from '../src/data/projects';
import { articles } from '../src/data/articles';

// Exercise the manual copy fallback on engines without clipboard permissions.
async function configureCopy(page: Page, browserName: string) {
  if (browserName === 'chromium')
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  else await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }));
}

async function checkCopy(page: Page, browserName: string, noun: string) {
  await page.getByLabel(`Copy ${noun} URL`).first().click();
  if (browserName === 'chromium')
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(page.url());
  else {
    await expect(page.getByRole('dialog').getByRole('textbox')).toHaveValue(page.url());
    await page.keyboard.press('Escape');
  }
}

test('project filters, empty state, sorting, management, and persistence', async ({ page }) => {
  await page.goto('/work');
  const items = page.locator('.project-link');
  await page.getByLabel('Search projects').fill('orbit');
  await expect(items).toHaveCount(1);
  await expect(items.first()).toHaveAttribute('href', '/work/orbit');
  await page.getByLabel('Category', { exact: true }).selectOption('Branding');
  await expect(page.getByText('No projects found.')).toBeVisible();
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await page.getByRole('button', { name: 'List view' }).click();
  await expect(page.locator('.project-list')).toBeVisible();
  await page.getByLabel('Sort projects').selectOption('Title A-Z');
  await expect(items.first()).toHaveAttribute('href', '/work/after-hours');
  await page.getByRole('button', { name: 'Featured', exact: true }).click();
  await expect(items).toHaveCount(4);
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await page.getByLabel('Category', { exact: true }).selectOption('Branding');
  await expect(items).toHaveCount(2);
  await page.getByRole('button', { name: 'Feature After Hours on the homepage' }).click();
  await page.getByRole('button', { name: 'Save After Hours to favorites' }).click();
  await page.getByRole('button', { name: 'Favorites', exact: true }).click();
  await page.reload();
  await expect(items).toHaveCount(1);
  await page.getByRole('button', { name: 'Grid view' }).click();
  await expect(page.locator('.project-grid')).toBeVisible();
  await items.first().click();
  await expect(page.locator('h1')).toHaveText('After Hours');
  await page.getByText('Back to work').click();
  await expect(items).toHaveCount(1);
  await page.locator('header .wordmark').click();
  await expect(page.locator('.selected-grid .project-link').first()).toHaveAttribute(
    'href',
    '/work/after-hours',
  );
  await page.locator('.selected-grid .project-link').first().click();
  await page.getByLabel('Remove After Hours from featured work').click();
  await page.getByLabel('Remove After Hours from favorites').click();
  await expect(page.getByLabel('Save After Hours to favorites')).toHaveAttribute('aria-pressed', 'false');
});

test('every project opens, supports the gallery, and leads to the next project', async ({
  page,
  browserName,
}) => {
  await configureCopy(page, browserName);
  await page.goto('/work');
  for (const [index, project] of projects.entries()) {
    await page.locator(`.project-link[href="/work/${project.slug}"]`).click();
    await expect(page.locator('h1')).toHaveText(project.title);
    await expect(page.locator('.gallery-image')).toHaveCount(project.images.length);
    await checkCopy(page, browserName, 'project');
    await page.locator('.gallery-image').first().click();
    const modal = page.getByRole('dialog');
    await expect(modal).toBeVisible();
    await modal.getByLabel('Next image').click();
    await expect(modal.locator('img')).toHaveAttribute('src', `/images/${project.images[1]}.webp`);
    await page.keyboard.press('ArrowLeft');
    await expect(modal.locator('img')).toHaveAttribute('src', `/images/${project.images[0]}.webp`);
    await page.keyboard.press('Escape');
    await expect(modal).not.toBeVisible();
    await expect(page.locator('.gallery-image').first()).toBeFocused();
    await expect(page.locator('.related-card')).toHaveCount(2);
    await page.locator('.next-project').click();
    await expect(page.locator('h1')).toHaveText(projects[(index + 1) % projects.length].title);
    await page.getByText('Back to work').click();
  }
});

test('journal search, categories, article sharing and navigation', async ({ page, browserName }) => {
  await configureCopy(page, browserName);
  await page.goto('/journal');
  await page.getByRole('button', { name: 'Typography', exact: true }).click();
  await expect(page.locator('.journal-entry')).toHaveCount(1);
  await page.getByLabel('Search articles').fill('abcxyz');
  await expect(page.getByText('No articles found.')).toBeVisible();
  await page.getByText('Clear filters').click();
  await page.getByLabel('Search articles').pressSequentially('quiet interface');
  await expect(page.getByLabel('Search articles')).toHaveValue('quiet interface');
  await page.locator('.journal-entry a').first().click();
  await expect(page.locator('h1')).toHaveText(articles[1].title);
  await checkCopy(page, browserName, 'article');
  await page.getByText('Back to journal').click();
  await expect(page.getByLabel('Search articles')).toHaveValue('quiet interface');
  await page.getByLabel('Clear search').click();
  await page.locator('.featured-article a').click();
  for (const entry of articles) {
    await expect(page.locator('h1')).toHaveText(entry.title);
    await expect(page.locator('blockquote')).toBeVisible();
    await expect(page.locator('.article-inline img')).toHaveCount(2);
    await expect(page.locator('.journal-entry')).toHaveCount(3);
    await page.getByText('Next article').click();
  }
  await page.getByText('Previous article').click();
  await expect(page.locator('h1')).toHaveText(articles[articles.length - 1].title);
});

test('service selection and accessible validation produce only a local brief', async ({ page }) => {
  const writes: string[] = [];
  page.on('request', (request) => {
    if (request.method() !== 'GET') writes.push(request.url());
  });
  await page.goto('/services');
  const row = page.locator('.service-row').filter({ hasText: 'Brand Identity' });
  await row.getByRole('button').click();
  await row.getByText('Inquire about this service').click();
  await expect(page.getByLabel('Project type')).toHaveValue('Brand Identity');
  const submit = page.getByRole('button', { name: 'Submit inquiry' });
  await submit.click();
  await expect(page.getByLabel('Name', { exact: true })).toBeFocused();
  await expect(page.locator('.field-error')).toHaveCount(5);
  await page.getByLabel('Name', { exact: true }).fill('Sam Patel');
  await page.getByLabel('Email', { exact: true }).fill('not-an-email');
  await page.getByLabel('Estimated budget').selectOption('Not sure yet');
  await page.getByLabel('Project timeline').selectOption('Flexible');
  await page.getByLabel('Project description').fill('Short');
  await submit.click();
  await expect(page.locator('.field-error')).toHaveCount(2);
  await expect(page.locator('.description-count')).toContainText('5 / 1500');
  await page.getByLabel('Email', { exact: true }).fill('sam@example.com');
  await page.getByLabel('Project description').fill('A new visual identity for our independent print shop.');
  await submit.click();
  await expect(page.locator('.demo-confirmation')).toContainText('no email was sent');
  const download = page.waitForEvent('download');
  await page.getByText('Download brief').click();
  expect((await download).suggestedFilename()).toMatch(/\.txt$/);
  await page.getByText('Edit brief').click();
  await expect(page.getByLabel('Name', { exact: true })).toHaveValue('Sam Patel');
  await page.getByText('Clear form').click();
  await expect(page.getByLabel('Project type')).toHaveValue('');
  await expect(page.getByLabel('Project description')).toHaveValue('');
  expect(writes).toEqual([]);
  expect(await page.evaluate(() => JSON.stringify(localStorage))).not.toContain('Sam Patel');
});

test('profile, appearance and sample data preview, persist and reset', async ({ page }) => {
  await page.goto('/customize');
  await page.getByLabel('Display name').fill('Lee Harper');
  await page.getByLabel('Professional title').fill('Art Director');
  await page.getByLabel('Hero headline').fill('A new identity.');
  await page.getByLabel('Short biography').fill('Independent design for museums.');
  await page.getByLabel('Location').fill('Paris, FR');
  await page.getByLabel('Availability status').selectOption('false');
  await page.getByLabel('Contact email').fill('lee@example.com');
  await page.getByLabel('Instagram URL').fill('wrong');
  await page.getByLabel('Accent hex code').fill('#d83752');
  await page.getByLabel('Theme preference').selectOption('dark');
  await expect(page.locator('.live-preview')).toContainText('Lee Harper');
  await expect(page.locator('.preview-paper')).toHaveAttribute('data-theme', 'dark');
  await page.getByText('Save changes').click();
  await expect(page.getByLabel('Instagram URL')).toHaveAttribute('aria-invalid', 'true');
  await page.getByLabel('Instagram URL').fill('https://example.com/design');
  await page.locator('.sample-editor summary').click();
  await page.getByLabel('Client name').fill('North Gallery');
  await page.getByLabel('Publication date').fill('2025-05-10');
  await page.getByLabel('Demo proficiency:').fill('82');
  await page.getByText('Save changes').click();
  await expect(page.locator('.toast')).toContainText('saved in this browser');
  await page.reload();
  await expect(page.getByLabel('Display name')).toHaveValue('Lee Harper');
  await page.getByText('View homepage').click();
  await expect(page.locator('h1')).toHaveText('A new identity.');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('.hero-byline')).toContainText('Lee Harper');
  await expect(page.locator('.hero-description')).toContainText('Independent design for museums.');
  await expect(page.locator('.location')).toHaveText('Paris, FR');
  await expect(page.locator('.availability')).toHaveText('Currently booked');
  await expect(page.locator('footer .social-links a').first()).toHaveAttribute(
    'href',
    'https://example.com/design',
  );
  expect(await page.evaluate(() => document.documentElement.style.getPropertyValue('--accent'))).toBe(
    '#d83752',
  );
  await page.goto('/work/forma');
  await expect(page.locator('.case-credits')).toContainText('North Gallery');
  await page.goto('/journal/away-from-the-screen');
  await expect(page.locator('time')).toHaveAttribute('datetime', '2025-05-10');
  await page.goto('/skills');
  await expect(page.getByRole('meter').first()).toHaveAttribute('aria-valuenow', '82');
  await page.goto('/builder');
  await page.getByText('Reset demo content').click();
  await page.getByText('Cancel').click();
  await expect(page.getByLabel('Display name')).toHaveValue('Lee Harper');
  await page.getByText('Reset demo content').click();
  await page.getByText('Restore defaults').click();
  await page.reload();
  await expect(page.getByLabel('Display name')).toHaveValue('Alex Morgan');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('mobile menu, theme, demo CV, tabs, timeline, and carousel', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByLabel('Switch to dark theme').click();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('.hero-art img')).toHaveAttribute('src', '/images/portrait-dark.webp');
  await page.getByLabel('Switch to light theme').click();
  await page.getByText('Scroll to explore').click();
  await expect(page.locator('#selected .section-header')).toBeInViewport();
  await page.getByText('Back to top').click();
  await expect(page.locator('header')).toBeInViewport();
  const menu = page.getByRole('button', { name: 'Open menu' });
  await menu.click();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await menu.click();
  await page.getByRole('dialog').getByText('About').click();
  const download = page.waitForEvent('download');
  await page.getByText('Download demo CV').click();
  expect((await download).suggestedFilename()).toMatch(/\.html$/);
  await page.getByText('Full experience').click();
  const role = page.locator('.experience-entry button').nth(1);
  await role.click();
  await expect(role).toHaveAttribute('aria-expanded', 'true');
  await page.getByText('Skills and tools').click();
  await page.getByRole('tab', { name: 'Development' }).click();
  await expect(page.getByRole('meter')).toHaveCount(5);
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab', { name: 'Creative' })).toHaveAttribute('aria-selected', 'true');
  await menu.click();
  await page.getByRole('dialog').getByText('Testimonials').click();
  await page.getByLabel('Next testimonial').click();
  await expect(page.locator('.quote-stage')).toContainText('Leon Hart');
  await page.getByLabel('Previous testimonial').click();
  await expect(page.locator('.quote-stage')).toContainText('Mira Tanaka');
});
