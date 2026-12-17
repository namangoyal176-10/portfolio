import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const target = process.env.PLAYWRIGHT_BASE_URL || 'http://127.0.0.1:3176';
await mkdir('artifacts', { recursive: true });
const browser = await chromium.launch();
async function showImages(page) {
  for (const image of await page.locator('main img').all()) {
    await image.scrollIntoViewIfNeeded();
    await image.evaluate(el => el.decode().catch(() => {}));
  }
  await page.evaluate(() => window.scrollTo(0, 0));
}
try {
  const desktop = await browser.newPage({ viewport: { width: 1440, height: 960 }, colorScheme: 'dark', reducedMotion: 'reduce' });
  await desktop.goto(target);
  await showImages(desktop);
  await desktop.screenshot({ path: 'artifacts/portfolio-desktop.png', fullPage: true, animations: 'disabled' });
  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, colorScheme: 'dark', reducedMotion: 'reduce' });
  await mobile.goto(target);
  await showImages(mobile);
  await mobile.screenshot({ path: 'artifacts/portfolio-mobile.png', fullPage: true, animations: 'disabled' });
  for (const [name, url] of [
    ['repomind', 'https://repomind-2u64.vercel.app/'],
    ['quantengine', 'https://quantengine-sable.vercel.app/'],
    ['flowmind', 'https://flowmind-ai-web.namangoyal176.workers.dev/demo'],
  ]) {
    try {
      const response = await desktop.goto(url, { waitUntil: 'domcontentloaded', timeout: 15000 });
      if (!response?.ok()) throw new Error('HTTP ' + response?.status());
      await desktop.locator('h1').first().waitFor({ timeout: 5000 });
      console.log(name, (await desktop.locator('h1').allTextContents()).join(' '));
      await desktop.screenshot({ path: 'artifacts/' + name + '.png', animations: 'disabled' });
    } catch (error) {
      console.warn(name, error.message);
    }
  }
} finally {
  await browser.close();
}
