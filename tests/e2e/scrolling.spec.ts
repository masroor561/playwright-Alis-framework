import { test, expect } from '../../src/fixtures';
import { getScrollY, scrollToBottom, wheelScroll } from '../../src/utils/scroll';

test.describe('Scrolling', () => {
  test.beforeEach(async ({ catalogPage }) => {
    await catalogPage.open();
  });

  test('the footer is below the fold until the page is scrolled', async ({ page }) => {
    const footer = page.getByRole('contentinfo');

    await expect(footer).not.toBeInViewport();
    await footer.scrollIntoViewIfNeeded();
    await expect(footer).toBeInViewport();
  });

  test('mouse wheel and scroll-to-bottom move the page', async ({ page }) => {
    expect(await getScrollY(page)).toBe(0);

    await wheelScroll(page, 600);
    // Wheel scrolling can animate, so poll instead of reading once.
    await expect.poll(() => getScrollY(page)).toBeGreaterThan(0);

    const afterWheel = await getScrollY(page);
    await scrollToBottom(page);
    await expect.poll(() => getScrollY(page)).toBeGreaterThan(afterWheel);
  });

  test('clicking pagination scrolls to it automatically and loads page 2', async ({
    page,
    catalogPage,
  }) => {
    const firstPage = (await catalogPage.getNames()).join('|');

    // No manual scrolling: click() scrolls the button into view first.
    await page.getByRole('button', { name: 'Page-2' }).click();

    await expect
      .poll(async () => (await catalogPage.getNames()).join('|'))
      .not.toBe(firstPage);
  });
});