import type { Page } from '@playwright/test';

export async function getScrollY(page: Page): Promise<number> {
  return page.evaluate(() => window.scrollY);
}

export async function scrollToBottom(page: Page): Promise<void> {
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
}

/** Scrolls like a mouse wheel. The pointer must be over the page. */
export async function wheelScroll(page: Page, deltaY: number): Promise<void> {
  await page.mouse.move(640, 360);
  await page.mouse.wheel(0, deltaY);
}