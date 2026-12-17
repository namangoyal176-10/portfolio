import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { projects } from '../lib/projects';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('theme', 'dark'));
});

test('landing page fits the viewport and project artwork loads', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => { if (response.status() >= 400 && response.request().resourceType() === 'image') errors.push(response.url()); });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Naman Goyal.' })).toBeVisible();
  await page.getByRole('link', { name: 'View my projects' }).click();
  for (const image of await page.locator('.project-card img').all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(await page.evaluate(() => innerWidth));
  expect(errors).toEqual([]);
});

test('category, technology, and text filters combine', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'AI & research' }).click();
  await page.getByLabel('Filter by technology').selectOption('FastAPI');
  await page.getByRole('searchbox', { name: 'Search projects' }).fill('QuantEngine');
  await expect(page.locator('.project-card')).toHaveCount(1);
  await page.locator('.project-card').click();
  await expect(page.getByRole('heading', { name: 'QuantEngine AI.' })).toBeVisible();
});

test('palette, terminal, and theme work with a keyboard', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Control+k');
  const palette = page.getByRole('dialog', { name: 'Command palette' });
  await expect(palette).toBeVisible();
  await palette.getByLabel('Search commands').fill('switch theme');
  await palette.getByLabel('Search commands').press('Enter');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  const terminal = page.getByRole('textbox', { name: 'Terminal command' });
  await terminal.fill('help');
  await terminal.press('Enter');
  await expect(page.getByRole('log')).toContainText('Available commands');
  await terminal.fill('<invalid>');
  await terminal.press('Enter');
  await expect(page.getByRole('log')).toContainText('Unknown command');
  await terminal.fill('clear');
  await terminal.press('Enter');
  await expect(page.getByRole('log')).toBeEmpty();
});

test('recruiter, resume, and contact are reachable', async ({ page }, info) => {
  await page.goto('/');
  if (info.project.name !== 'desktop') await page.getByRole('button', { name: 'Open menu' }).click();
  const recruiter = info.project.name === 'desktop' ? page.locator('.recruiter-link') : page.getByRole('navigation', { name: 'Mobile' }).getByRole('link', { name: 'Recruiter view' });
  await recruiter.click();
  await expect(page.getByRole('heading', { name: 'Education', exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'View printable resume' }).click();
  await expect(page.getByRole('button', { name: 'Print or save PDF' })).toBeVisible();
  await page.locator('.resume').getByRole('link', { name: 'Contact', exact: true }).click();
  await expect(page.getByRole('link', { name: /GitHub @/ })).toHaveAttribute('href', 'https://github.com/namangoyal176-10');
});

test('case studies, SEO assets, and GitHub endpoint respond', async ({ request }) => {
  const paths = ['/github', '/robots.txt', '/sitemap.xml', '/opengraph-image', '/icon.svg', ...projects.map(p => '/projects/' + p.slug)];
  for (const path of paths) expect((await request.get(path)).ok(), path).toBeTruthy();
  const response = await request.get('/api/github');
  expect(response.ok()).toBeTruthy();
  const data = await response.json();
  expect(data.count).toBeGreaterThan(0);
  expect(data.prs.some((p: { repo: string; state: string }) => p.repo === 'stdlib-js/stdlib' && p.state === 'merged')).toBeTruthy();
});

test('landing page passes WCAG 2.1 AA axe checks in both themes', async ({ page }) => {
  await page.goto('/');
  const scan = () => new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  expect((await scan()).violations).toEqual([]);
  await page.getByRole('button', { name: 'Switch theme' }).click();
  expect((await scan()).violations).toEqual([]);
});
